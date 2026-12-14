'use client';

import { useEffect, useMemo, useRef, useState, type ComponentType } from 'react';
import { resolveCVTemplate } from './resolveCVTemplate';
import CVStudioFrame from './CVStudioFrame';
import { getTemplateDefaultContent } from '@/data/templateDefaultContent';
import { toTemplateProps } from '@/lib/cvContent';
import { templateDefaultDesign } from '@/lib/cvDesign';

const A4_WIDTH = 794;
const A4_HEIGHT = 1122;

/**
 * Renders the real CV template with its full sample content, scaled down into a
 * 3:4 gallery card, using the same CVStudioFrame + design defaults as the editor
 * and PDF download.
 *
 * Rendering the actual template (instead of tiny hand-written mock markup) keeps
 * the card identical to the downloaded document and stays legible on mobile
 * browsers and PWAs, where minimum font sizes inflate sub-6px mock text and clip
 * most of the card away.
 */
export default function CVTemplateCardPreview({ templateName }: { templateName: string }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0);
  const [left, setLeft] = useState(0);
  const [Template, setTemplate] = useState<ComponentType<{ data: any }> | null>(null);

  const data = useMemo(() => {
    const content = getTemplateDefaultContent(templateName);
    const seed = content.personal?.name ? content : getTemplateDefaultContent('Classic Professional');
    return toTemplateProps(seed, templateName);
  }, [templateName]);
  const design = useMemo(() => templateDefaultDesign(templateName), [templateName]);

  useEffect(() => {
    let cancelled = false;
    setTemplate(null);
    resolveCVTemplate(templateName).then((Component) => {
      if (!cancelled) setTemplate(() => Component);
    });
    return () => {
      cancelled = true;
    };
  }, [templateName]);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const update = () => {
      const width = el.clientWidth;
      const height = el.clientHeight;
      if (!width || !height) return;
      const nextScale = Math.min(width / A4_WIDTH, height / A4_HEIGHT);
      setScale(nextScale);
      setLeft((width - A4_WIDTH * nextScale) / 2);
    };
    update();
    const observer = new ResizeObserver(update);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={wrapRef}
      className="relative aspect-[3/4] w-full overflow-hidden rounded border border-gray-200 bg-white shadow-sm"
    >
      {Template && scale > 0 && (
        <div
          className="pointer-events-none absolute top-0 origin-top-left select-none"
          style={{ left, width: A4_WIDTH, height: A4_HEIGHT, transform: `scale(${scale})` }}
        >
          <CVStudioFrame design={design}>
            <Template data={data} />
          </CVStudioFrame>
        </div>
      )}
    </div>
  );
}
