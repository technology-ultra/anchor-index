import type { APIRoute } from 'astro';
import { getAllEntries, scoreTotal } from '../lib/entries';

export const GET: APIRoute = async ({ site }) => {
  const entries = await getAllEntries();
  const base = site?.toString().replace(/\/$/, '') ?? 'https://publicinfo.dpdns.org';
  const manifest = {
    name: 'The Anchor Index — Public Information Digest',
    url: `${base}/`,
    generated_at: new Date().toISOString(),
    entry_count: entries.length,
    entries: entries.map((e) => ({
      id: e.id,
      kind: e.kind,
      title: e.data.title,
      url: `${base}/entry/${e.id}/`,
      tier: e.data.tier,
      score: scoreTotal(e),
      event_date: e.data.event_date.toISOString().slice(0, 10),
      published_at: e.data.published_at.toISOString().slice(0, 10),
      last_verified_at: e.data.last_verified_at.toISOString().slice(0, 10),
      artifacts: e.data.artifacts.map((a) => ({
        filename: a.filename,
        sha256: a.sha256 ?? null,
        hash_origin: a.hash_origin,
      })),
      sources: e.data.sources.map((s) => s.url),
    })),
  };
  return new Response(JSON.stringify(manifest, null, 2), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
};
