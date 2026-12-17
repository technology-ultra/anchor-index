import { getCollection, type CollectionEntry } from 'astro:content';

export type EntryKind = 'security' | 'software' | 'models';

export interface Entry {
  kind: EntryKind;
  id: string;
  data:
    | CollectionEntry<'security'>['data']
    | CollectionEntry<'software'>['data']
    | CollectionEntry<'models'>['data'];
}

export const KIND_LABEL: Record<EntryKind, string> = {
  security: 'Security',
  software: 'Software & Projects',
  models: 'AI Models',
};

export function scoreTotal(e: Entry): number {
  const s = e.data.score;
  return s.impact + s.irreversibility + s.longevity + s.verifiability + s.scarcity;
}

export async function getAllEntries(): Promise<Entry[]> {
  const kinds: EntryKind[] = ['security', 'software', 'models'];
  const all: Entry[] = [];
  for (const kind of kinds) {
    const items = await getCollection(kind, ({ data }) => !data.draft);
    for (const item of items) {
      all.push({ kind, id: item.id, data: item.data });
    }
  }
  return all.sort(
    (a, b) => b.data.published_at.getTime() - a.data.published_at.getTime(),
  );
}

export async function getEntriesByKind(kind: EntryKind): Promise<Entry[]> {
  return (await getAllEntries()).filter((e) => e.kind === kind);
}

export function fmtDate(d: Date): string {
  return d.toISOString().slice(0, 10);
}
