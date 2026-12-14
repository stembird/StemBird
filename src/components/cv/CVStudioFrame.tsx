'use client';

import type { ReactNode } from 'react';
import { designCssVars, mergeDesign } from '@/lib/cvDesign';
import type { CVDesign } from '@/types/careerDocuments';

export default function CVStudioFrame({
  design,
  children,
}: {
  design?: CVDesign;
  children: ReactNode;
}) {
  const merged = mergeDesign(undefined, design);
  return (
    <div
      className="cv-studio-doc"
      data-font={merged.fontFamily || 'sans'}
      data-size={merged.fontSize || 'md'}
      style={{
        ...designCssVars(merged),
        fontFamily: 'var(--cv-font)',
        lineHeight: 'var(--cv-line-height)',
      }}
    >
      <style>{`
        .cv-studio-doc > * { font-family: inherit; }
        .cv-studio-doc header { border-color: var(--cv-primary) !important; }
        .cv-studio-doc p, .cv-studio-doc li { line-height: inherit; }
        .cv-studio-doc .text-xs { font-size: calc(0.75rem * var(--cv-size-scale, 1)) !important; }
        .cv-studio-doc .text-sm { font-size: calc(0.875rem * var(--cv-size-scale, 1)) !important; }
        .cv-studio-doc .text-base { font-size: calc(1rem * var(--cv-size-scale, 1)) !important; }
        .cv-studio-doc .text-lg { font-size: calc(1.125rem * var(--cv-size-scale, 1)) !important; }
        .cv-studio-doc .text-xl { font-size: calc(1.25rem * var(--cv-size-scale, 1)) !important; }
        .cv-studio-doc .text-2xl { font-size: calc(1.5rem * var(--cv-size-scale, 1)) !important; }
        .cv-studio-doc .text-3xl { font-size: calc(1.875rem * var(--cv-size-scale, 1)) !important; }
        .cv-studio-doc .text-4xl { font-size: calc(2.25rem * var(--cv-size-scale, 1)) !important; }
        .cv-studio-doc .text-5xl { font-size: calc(3rem * var(--cv-size-scale, 1)) !important; }
        .cv-studio-doc .text-6xl { font-size: calc(3.75rem * var(--cv-size-scale, 1)) !important; }
      `}</style>
      {children}
    </div>
  );
}
