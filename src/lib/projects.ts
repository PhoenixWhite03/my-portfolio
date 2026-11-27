import type { CollectionEntry } from 'astro:content';

export const PROJECT_CATEGORIES = [
  'Desarrollo Web',
  'Backend & Datos',
  'Automatización & IA',
  'Sistemas & Tools',
] as const;

export type ProjectCategory = (typeof PROJECT_CATEGORIES)[number];

export function getProjectCardMedia(data: CollectionEntry<'projects'>['data']) {
  const mediaList = data.media ?? [];
  const firstVisual = mediaList.find(
    (m) => m.type === 'image' || m.type === 'gif' || (m.type === 'video' && m.poster),
  );

  const coverImage =
    firstVisual?.type === 'video'
      ? firstVisual.poster
      : firstVisual
        ? firstVisual.src
        : data.image;

  const coverAlt = firstVisual?.alt ?? data.imageAlt;
  const mediaCount = mediaList.length > 0 ? mediaList.length : data.image ? 1 : 0;

  return { coverImage, coverAlt, mediaCount };
}
