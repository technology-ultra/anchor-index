import type { APIRoute } from 'astro';
import { getAllEntries, scoreTotal, KIND_LABEL, type EntryKind } from '../lib/entries';

// Machine-readable index for LLM crawlers (llms.txt convention).
// Generated at build time from the same content collections as the
// manifest, so it can never drift from what is actually published.
export const GET: APIRoute = async ({ site }) => {
  const entries = await getAllEntries();
  const base = site?.toString().replace(/\/$/, '') ?? 'https://publicinfo.dpdns.org';
  const kinds: EntryKind[] = ['security', 'software', 'models'];

  const lines: string[] = [
    '# The Anchor Index — Public Information Digest',
    '',
    '> High-signal public information, preserved with proof. Curated security events,',
    '> high-value software and projects, and AI models — every entry cites its sources,',
    '> and every hash states where it came from. Only S-tier entries (score 8/10+) are published.',
    '',
    `Site: ${base}/`,
    `Machine-readable manifest (JSON, with official SHA-256 hashes and source URLs): ${base}/manifest.json`,
    `RSS: ${base}/rss.xml`,
    `Inclusion standards: ${base}/standards/`,
    `Corrections policy: ${base}/corrections/`,
    '',
  ];

  for (const kind of kinds) {
    const items = entries.filter((e) => e.kind === kind);
    if (items.length === 0) continue;
    lines.push(`## ${KIND_LABEL[kind]}`, '');
    for (const e of items) {
      const date = e.data.event_date.toISOString().slice(0, 10);
      lines.push(
        `- [${e.data.title}](${base}/entry/${e.id}/): ${date}, tier ${e.data.tier}, score ${scoreTotal(e)}/10`,
      );
    }
    lines.push('');
  }

  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
