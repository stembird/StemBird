'use client';

/**
 * Client-side A4 PDF from a React element (CV or cover letter templates).
 * Uses html2pdf.js so Tailwind classes on the mounted node still apply.
 */

import type { ReactElement } from 'react';
import { downloadBlob } from '@/lib/downloadBlob';

type PdfOptions = {
  element: ReactElement;
  filename: string;
  waitMs?: number;
};

const delay = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));

// html2canvas draws text at `textRect.top + fontBaseline`, where `textRect` is the glyph content box
// (correct) but `fontBaseline` is measured inside an element that inherits the page line-height
// (Tailwind preflight sets `html { line-height: 1.5 }`). That overestimates the baseline by
// 0.15–0.45 em, so every text run is painted lower than the browser renders it (visible as glyphs
// spilling out of tight `leading-none` badges and headings). We compensate by shifting each text run
// up by (html2canvas baseline - real font ascent) using relative positioning, which does not reflow.
const H2C_PROBE_IMAGE =
  'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7';
const H2C_PROBE_TEXT = 'The quick brown fox jumps over the lazy dog.';

function measureHtml2CanvasBaseline(fontFamily: string, fontSize: string): number {
  // Mirrors FontMetrics.parseMetrics from html2canvas 1.4.1.
  const container = document.createElement('div');
  container.style.cssText = 'visibility:hidden;margin:0;padding:0;white-space:nowrap;';
  container.style.fontFamily = fontFamily;
  container.style.fontSize = fontSize;

  const span = document.createElement('span');
  span.style.margin = '0';
  span.style.padding = '0';
  span.style.fontFamily = fontFamily;
  span.style.fontSize = fontSize;
  span.appendChild(document.createTextNode(H2C_PROBE_TEXT));

  const img = document.createElement('img');
  img.src = H2C_PROBE_IMAGE;
  img.width = 1;
  img.height = 1;
  img.style.margin = '0';
  img.style.padding = '0';
  img.style.verticalAlign = 'baseline';

  container.appendChild(span);
  container.appendChild(img);
  document.body.appendChild(container);
  const baseline = img.offsetTop - span.offsetTop + 2;
  container.remove();
  return baseline;
}

function measureFontAscent(
  fontStyle: string,
  fontWeight: string,
  fontSize: string,
  fontFamily: string,
): number | null {
  const ctx = document.createElement('canvas').getContext('2d');
  if (!ctx) return null;
  ctx.font = `${fontStyle} ${fontWeight} ${fontSize} ${fontFamily}`;
  const metrics = ctx.measureText('Hxg') as TextMetrics & { fontBoundingBoxAscent?: number };
  const ascent = metrics.fontBoundingBoxAscent;
  return typeof ascent === 'number' && Number.isFinite(ascent) ? ascent : null;
}

function alignTextBaselines(root: HTMLElement) {
  // Snapshot first: wrapping text nodes adds spans we must not process again.
  const elements = [root, ...Array.from(root.querySelectorAll<HTMLElement>('*'))];
  const baselineCache = new Map<string, number>();
  const ascentCache = new Map<string, number | null>();

  for (const el of elements) {
    if (el instanceof SVGElement) continue;
    if (el.tagName === 'STYLE' || el.tagName === 'SCRIPT' || el.tagName === 'NOSCRIPT') continue;

    const textNodes = Array.from(el.childNodes).filter(
      (node): node is Text => node.nodeType === Node.TEXT_NODE && Boolean(node.textContent?.trim()),
    );
    if (!textNodes.length) continue;

    const style = window.getComputedStyle(el);
    const { fontFamily, fontSize, fontStyle, fontWeight } = style;
    if (!fontFamily || !fontSize) continue;

    // html2canvas caches font metrics by family + size only (weight/style are ignored there).
    const baselineKey = `${fontFamily} ${fontSize}`;
    let baseline = baselineCache.get(baselineKey);
    if (baseline === undefined) {
      baseline = measureHtml2CanvasBaseline(fontFamily, fontSize);
      baselineCache.set(baselineKey, baseline);
    }

    const ascentKey = `${fontStyle}|${fontWeight}|${fontSize}|${fontFamily}`;
    let ascent = ascentCache.get(ascentKey);
    if (ascent === undefined) {
      ascent = measureFontAscent(fontStyle, fontWeight, fontSize, fontFamily);
      ascentCache.set(ascentKey, ascent);
    }
    if (ascent === null) continue;

    const shift = baseline - ascent;
    if (Math.abs(shift) < 0.5) continue;

    for (const node of textNodes) {
      const wrapper = document.createElement('span');
      wrapper.style.position = 'relative';
      wrapper.style.top = `${(-shift).toFixed(2)}px`;
      node.parentNode?.insertBefore(wrapper, node);
      wrapper.appendChild(node);
    }
  }
}

async function waitForTemplateReady(wrapper: HTMLElement, waitMs: number) {
  const started = Date.now();
  while (!wrapper.firstElementChild && Date.now() - started < 4000) {
    await delay(16);
  }
  const templateEl = wrapper.firstElementChild as HTMLElement | null;
  if (!templateEl) {
    throw new Error('Nothing rendered to export');
  }

  const remaining = Math.max(0, waitMs - (Date.now() - started));
  if (remaining > 0) await delay(remaining);

  // Wait for fonts and images before capturing, otherwise text/images can be missing or shifted.
  if (typeof document !== 'undefined' && document.fonts?.ready) {
    await Promise.race([document.fonts.ready, delay(3000)]);
  }
  const images = Array.from(wrapper.querySelectorAll('img'));
  await Promise.all(
    images.map((img) =>
      img.complete && img.naturalWidth > 0
        ? Promise.resolve()
        : new Promise<void>((resolve) => {
            let done = false;
            const finish = () => {
              if (done) return;
              done = true;
              resolve();
            };
            img.addEventListener('load', finish, { once: true });
            img.addEventListener('error', finish, { once: true });
            setTimeout(finish, 5000);
          }),
    ),
  );
  await new Promise<void>((resolve) => {
    requestAnimationFrame(() => requestAnimationFrame(() => resolve()));
  });

  return templateEl;
}

async function renderTemplateElement(element: ReactElement, waitMs: number) {
  const [{ createRoot }] = await Promise.all([import('react-dom/client')]);

  const wrapper = document.createElement('div');
  wrapper.style.position = 'fixed';
  wrapper.style.top = '0';
  wrapper.style.left = '-9999px';
  wrapper.style.width = '794px';
  wrapper.style.background = '#ffffff';
  wrapper.style.zIndex = '-1';
  wrapper.style.pointerEvents = 'none';
  document.body.appendChild(wrapper);

  const root = createRoot(wrapper);

  try {
    root.render(element);
    const templateEl = await waitForTemplateReady(wrapper, waitMs);

    // Only normalize the root. Never override heights on descendants: fixed-height bars,
    // dots, badges, photos and checkboxes rely on their explicit dimensions.
    templateEl.style.maxHeight = 'none';
    templateEl.style.overflow = 'visible';

    // Correct html2canvas' underestimated text baseline before capturing.
    alignTextBaselines(templateEl);

    return { templateEl, cleanup: () => { root.unmount(); wrapper.remove(); } };
  } catch (error) {
    root.unmount();
    wrapper.remove();
    throw error;
  }
}

function pdfOptions(filename: string) {
  return {
    margin: 0,
    filename,
    image: { type: 'jpeg' as const, quality: 0.98 },
    html2canvas: {
      scale: 2,
      useCORS: true,
      logging: false,
      windowWidth: 794,
      backgroundColor: '#ffffff',
    },
    jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' as const },
    pagebreak: { mode: ['css', 'legacy'] },
  };
}

export async function renderReactElementToPdfBlob(options: PdfOptions): Promise<Blob> {
  const { element, filename, waitMs = 500 } = options;
  const html2pdf = (await import('html2pdf.js')).default as any;
  const { templateEl, cleanup } = await renderTemplateElement(element, waitMs);

  try {
    const blob = await html2pdf().set(pdfOptions(filename)).from(templateEl).outputPdf('blob');
    if (!(blob instanceof Blob)) {
      throw new Error('PDF export did not return a file');
    }
    return blob.type === 'application/pdf' ? blob : new Blob([blob], { type: 'application/pdf' });
  } finally {
    cleanup();
  }
}

export async function downloadReactElementAsPdf(options: PdfOptions): Promise<void> {
  const blob = await renderReactElementToPdfBlob(options);
  await downloadBlob(blob, options.filename);
}

export function pdfFilename(title: string): string {
  const base = title.trim().replace(/\s+/g, '_') || 'document';
  return base.endsWith('.pdf') ? base : `${base}.pdf`;
}
