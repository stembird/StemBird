'use client';

import { useEffect, useMemo, useRef, useState, type ComponentType } from 'react';
import { resolveCVTemplate } from './resolveCVTemplate';
import CVStudioFrame from './CVStudioFrame';
import { getTemplateDefaultContent } from '@/data/templateDefaultContent';
import { toTemplateProps } from '@/lib/cvContent';
import { collectionTemplateDesign } from '@/lib/cvDesign';

export const COLLECTION_TEMPLATE_NAMES = new Set([
  'Elegant Sidebar CV',
  'Professional Header CV',
  'Vertical Crimson CV',
  'Horizontal Azure CV',
  'Emerald Elegant CV',
  'Luxe Rose CV',
  'Metro Bold CV',
  'Modern Terracotta CV',
  'Classic Teal CV',
  'Casual Sand CV',
  'Chrono Timeline CV',
  'Simple Minimal CV',
]);

/**
 * Renders the real template with its full sample content, scaled down to card size.
 * This keeps gallery thumbnails identical to the template (rich content, exact layout).
 */
export default function CollectionTemplatePreview({ templateName }: { templateName: string }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0);
  const [left, setLeft] = useState(0);
  const [Template, setTemplate] = useState<ComponentType<{ data: any }> | null>(null);
  const data = useMemo(
    () => toTemplateProps(getTemplateDefaultContent(templateName), templateName),
    [templateName],
  );
  const design = useMemo(() => collectionTemplateDesign(templateName), [templateName]);

  useEffect(() => {
    let cancelled = false;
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
      const nextScale = Math.min(width / 794, height / 1122);
      setScale(nextScale);
      setLeft((width - 794 * nextScale) / 2);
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
          style={{ left, width: 794, height: 1122, transform: `scale(${scale})` }}
        >
          <CVStudioFrame design={design}>
            <Template data={data} />
          </CVStudioFrame>
        </div>
      )}
    </div>
  );
}
