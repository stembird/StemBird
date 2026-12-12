#!/usr/bin/env bash
# ============================================================
# StemBird — apply the host-level fixes for Coolify 504 / "site not loading"
#
# Run ON THE CONTABO VPS, as root:
#   bash scripts/fix-coolify-host.sh
#
# Safe by default: it only adds swap (idempotent) and reports. The two riskier
# fixes need an explicit flag:
#   bash scripts/fix-coolify-host.sh --prune       # reclaim docker disk
#   bash scripts/fix-coolify-host.sh --set-mtu 1400 # fix silent packet drops
#
# Everything it does is reversible; nothing touches your containers' data.
# ============================================================

set -uo pipefail

DO_PRUNE=0
DOCKER_MTU=""

while [ $# -gt 0 ]; do
  case "$1" in
    --prune) DO_PRUNE=1; shift ;;
    --set-mtu) DOCKER_MTU="${2:-1400}"; shift 2 ;;
    *) echo "unknown option: $1"; exit 1 ;;
  esac
done

step() { printf '\n\033[1m==> %s\033[0m\n' "$1"; }
ok()   { printf '    \033[32mok\033[0m    %s\n' "$1"; }
warn() { printf '    \033[33mwarn\033[0m  %s\n' "$1"; }
bad()  { printf '    \033[31mFIX\033[0m   %s\n' "$1"; }

# ---------------------------------------------------------------- swap
step "Swap"
SWAP_MB=$(free -m | awk '/^Swap:/ {print $2}')
if [ "${SWAP_MB:-0}" -lt 512 ]; then
  warn "only ${SWAP_MB}MB of swap — a scrape spike will OOM-kill a container"
  if [ -f /swapfile ]; then
    ok "/swapfile already exists, enabling it"
    swapon /swapfile 2>/dev/null || true
  else
    echo "    creating a 4GB swapfile..."
    if fallocate -l 4G /swapfile 2>/dev/null || dd if=/dev/zero of=/swapfile bs=1M count=4096 status=none; then
      chmod 600 /swapfile
      mkswap /swapfile >/dev/null
      swapon /swapfile
      grep -q '^/swapfile' /etc/fstab || echo '/swapfile none swap sw 0 0' >> /etc/fstab
      ok "4GB swap active and persisted in /etc/fstab"
    else
      bad "could not create swap (no space?). Check: df -h /"
    fi
  fi
else
  ok "${SWAP_MB}MB swap already configured"
fi
# Prefer RAM, but use swap rather than dying.
sysctl -q vm.swappiness=10 && ok "vm.swappiness=10"

# ---------------------------------------------------------------- memory/disk
step "Memory and disk"
free -h
TOTAL_MB=$(free -m | awk '/^Mem:/ {print $2}')
if [ "${TOTAL_MB:-0}" -lt 3500 ]; then
  warn "${TOTAL_MB}MB RAM is below the 4GB floor from COOLIFY_TROUBLESHOOTING.md"
  warn "lower mem_limit in docker-compose.coolify.yml and NODE_OPTIONS together"
else
  ok "${TOTAL_MB}MB RAM"
fi

DISK_PCT=$(df / | awk 'NR==2 {gsub(/%/,"",$5); print $5}')
if [ "${DISK_PCT:-0}" -ge 85 ]; then
  bad "root filesystem ${DISK_PCT}% full — this alone causes gateway timeouts"
  if [ "$DO_PRUNE" -eq 1 ]; then
    docker system prune -af --volumes=false && ok "docker disk reclaimed"
  else
    echo "    re-run with --prune to reclaim docker images/build cache"
  fi
elif [ "${DISK_PCT:-0}" -ge 70 ]; then
  warn "root filesystem ${DISK_PCT}% full"
else
  ok "root filesystem ${DISK_PCT}% full"
fi

# ---------------------------------------------------------------- OOM history
step "OOM kills (this boot)"
if dmesg -T 2>/dev/null | grep -qiE 'killed process|out of memory'; then
  bad "the kernel has OOM-killed something — this is cause C"
  dmesg -T 2>/dev/null | grep -iE 'killed process|out of memory' | tail -n 5 | sed 's/^/    /'
else
  ok "no OOM events — cause C is unlikely"
fi

# ---------------------------------------------------------------- containers
step "Container health"
docker ps --format 'table {{.Names}}\t{{.Status}}' 2>/dev/null || bad "docker not available"
for c in $(docker ps -q 2>/dev/null); do
  read -r name health restarts oom <<<"$(docker inspect "$c" \
    --format '{{.Name}} {{if .State.Health}}{{.State.Health.Status}}{{else}}none{{end}} {{.RestartCount}} {{.State.OOMKilled}}')"
  name="${name#/}"
  if [ "$restarts" != "0" ] || [ "$oom" = "true" ]; then
    bad "$name health=$health restarts=$restarts oom=$oom — it is restarting, not just slow"
  else
    ok "$name health=$health restarts=$restarts"
  fi
done

# ---------------------------------------------------------------- MTU
step "Docker MTU (silent large-packet drops look exactly like a timeout)"
HOST_MTU=$(cat "/sys/class/net/$(ip route | awk '/default/ {print $5; exit}')/mtu" 2>/dev/null)
DOCKER_MTU_NOW=$(docker network inspect bridge --format '{{index .Options "com.docker.network.driver.mtu"}}' 2>/dev/null)
echo "    host MTU=${HOST_MTU:-unknown}  docker bridge MTU=${DOCKER_MTU_NOW:-default(1500)}"

if [ -n "$DOCKER_MTU" ]; then
  mkdir -p /etc/docker
  if [ -f /etc/docker/daemon.json ]; then
    cp /etc/docker/daemon.json "/etc/docker/daemon.json.bak.$(date +%s)"
    echo "    backed up existing /etc/docker/daemon.json"
  fi
  if command -v jq >/dev/null 2>&1 && [ -s /etc/docker/daemon.json ]; then
    tmp=$(mktemp)
    jq --argjson mtu "$DOCKER_MTU" '. + {mtu: $mtu}' /etc/docker/daemon.json >"$tmp" && mv "$tmp" /etc/docker/daemon.json
  else
    printf '{\n  "mtu": %s\n}\n' "$DOCKER_MTU" >/etc/docker/daemon.json
  fi
  systemctl restart docker
  ok "docker MTU set to $DOCKER_MTU — now redeploy the stack in Coolify"
  warn "restarting docker stopped all containers; Coolify will bring them back"
else
  if [ -n "$HOST_MTU" ] && [ "$HOST_MTU" -lt 1500 ] && [ -z "$DOCKER_MTU_NOW" ]; then
    warn "host MTU $HOST_MTU < 1500 but docker uses 1500 — run: bash $0 --set-mtu $HOST_MTU"
  else
    ok "no MTU mismatch detected"
  fi
fi

# ---------------------------------------------------------------- DNS / CDN
step "DNS and CDN"
DOMAIN="${DOMAIN:-stembird.com}"
if command -v dig >/dev/null 2>&1; then
  IPS=$(dig +short "$DOMAIN" | tr '\n' ' ')
  echo "    $DOMAIN -> ${IPS:-no A record}"
  case "$IPS" in
    *104.*|*172.6[0-9].*|*172.7[0-9].*)
      warn "that is a Cloudflare address: 504/524 can come from Cloudflare, not Coolify" ;;
    *)
      ok "not behind Cloudflare — the timeout is your origin" ;;
  esac
else
  warn "dig not installed (apt install dnsutils)"
fi

# ---------------------------------------------------------------- proof
step "Proof the app answers"
WEB=$(docker ps --format '{{.Names}}' | grep -iE 'web' | head -n1)
if [ -n "${WEB}" ]; then
  docker exec "$WEB" node -e "
    const t=Date.now();
    fetch('http://127.0.0.1:3000/api/health')
      .then(async r=>{console.log('    /api/health ->',r.status,'in',Date.now()-t,'ms');})
      .catch(e=>{console.log('    /api/health FAILED in',Date.now()-t,'ms:',e.message);process.exit(1);});
  " 2>&1 | sed 's/^/    /'
  docker exec "$WEB" node -e "
    const t=Date.now();
    fetch('http://127.0.0.1:3000/')
      .then(async r=>{const b=await r.text();console.log('    / ->',r.status,'in',Date.now()-t,'ms,',b.length,'bytes');})
      .catch(e=>{console.log('    / FAILED in',Date.now()-t,'ms:',e.message);process.exit(1);});
  " 2>&1 | sed 's/^/    /'
else
  bad "no running 'web' container — the app is down, read: docker ps -a"
fi

step "Next steps"
cat <<'EOF'
  1. Run scripts/coolify-heavy-crons.mjs from your laptop to move the heavy
     crons off the web app (needs COOLIFY_URL + COOLIFY_TOKEN).
  2. Redeploy the stack so the new Dockerfile.web / compose changes apply.
  3. Warm the cache:
       for p in / /jobs /companies /scholarships; do
         curl -s -o /dev/null -w "%{http_code} %{time_total}s $p\n" "https://stembird.com$p"
       done
  4. Re-run scripts/diagnose-coolify.sh and compare.
EOF

