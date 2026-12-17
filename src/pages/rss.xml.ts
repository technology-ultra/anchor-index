import type { APIRoute } from 'astro';
import { getAllEntries } from '../lib/entries';

function esc(s: string): string {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export const GET: APIRoute = async ({ site }) => {
  const entries = await getAllEntries();
  const base = site?.toString().replace(/\/$/, '') ?? 'https://publicinfo.dpdns.org';
  const items = entries
    .map(
      (e) => `    <item>
      <title>${esc(e.data.title)}</title>
      <link>${base}/entry/${e.id}/</link>
      <guid>${base}/entry/${e.id}/</guid>
      <pubDate>${e.data.published_at.toUTCString()}</pubDate>
      <description>${esc(e.data.summary)}</description>
    </item>`,
    )
    .join('\n');
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>The Anchor Index — Public Information Digest</title>
    <link>${base}/</link>
    <description>High-signal public information, preserved with proof.</description>
    <language>en</language>
${items}
  </channel>
</rss>
`;
  return new Response(xml, {
    headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' },
  });
};
