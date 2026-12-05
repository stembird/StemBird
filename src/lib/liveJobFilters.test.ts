import assert from "node:assert/strict";
import { applyLiveJobFilters } from "./liveJobFilters";

class QueryRecorder {
  calls: Array<[string, ...unknown[]]> = [];

  eq(column: string, value: unknown) {
    this.calls.push(["eq", column, value]);
    return this;
  }

  or(filters: string) {
    this.calls.push(["or", filters]);
    return this;
  }
}

const now = new Date("2026-12-05T12:30:00.000Z");
const withKind = new QueryRecorder();
assert.equal(applyLiveJobFilters(withKind, true, now), withKind);
assert.deepEqual(withKind.calls, [
  ["eq", "status", "active"],
  [
    "or",
    "and(or(expires_at.is.null,expires_at.gt.2026-12-05T12:30:00.000Z),or(valid_through.is.null,valid_through.gte.2026-12-05))",
  ],
  ["eq", "listing_kind", "job"],
]);

const withoutKind = new QueryRecorder();
applyLiveJobFilters(withoutKind, false, now, "industry.eq.science");
assert.equal(withoutKind.calls.some((call) => call[1] === "listing_kind"), false);
assert.match(String(withoutKind.calls[1][1]), /or\(industry\.eq\.science\)/);

console.log("liveJobFilters.test.ts: all assertions passed");
