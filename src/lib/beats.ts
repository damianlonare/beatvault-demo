import { getCollection, type CollectionEntry } from 'astro:content';

export type Beat = CollectionEntry<'beats'>;

/** Published beats, newest first. Drafts are visible only in `npm run dev`. */
export async function getBeats(): Promise<Beat[]> {
  const all = await getCollection('beats', ({ data }) => import.meta.env.DEV || !data.draft);
  return all.sort((a, b) => b.data.released.getTime() - a.data.released.getTime());
}
