import type { ReactNode } from 'react';
import { collectionPreviewsA } from './CVCollectionPreviewsA';
import { collectionPreviewsB } from './CVCollectionPreviewsB';

const ALL_PREVIEWS = { ...collectionPreviewsA, ...collectionPreviewsB };

export function renderCollectionPreview(templateName: string): ReactNode | null {
  const factory = ALL_PREVIEWS[templateName];
  return factory ? factory() : null;
}
