# The Anchor Index — Public Information Digest

High-signal public information, preserved with proof.

A curated, verifiable index of security events, high-value software and
projects, and AI models — each entry with its sources, its inclusion score,
and, where it applies, the SHA-256 hash of the artifact itself.

Live site: https://publicinfo.dpdns.org

## Maintainer and purpose

The Anchor Index is a personal, non-commercial, open-source software project
by werbo, who develops on GitHub as
[technology-ultra](https://github.com/technology-ultra). It is built and
maintained with AI assistance; entries are checked against their official
sources before publishing. There are no ads, no paywall, no accounts, and
nothing for sale.

The site's [developer page](https://publicinfo.dpdns.org/developer/) covers
the maintainer, the stack, engineering notes, and a dated development log.

## Design decisions

- **Static-first.** Astro generates plain HTML. No server, no database, no
  accounts. The site cannot go down because a usage quota ran out, and it can
  be moved to any static host at any time.
- **Content in Git.** Every entry is a Markdown file validated against a
  schema at build time (`src/content.config.ts`). The history of every
  judgment and correction is public.
- **Hashes with provenance.** Every hash states whether it was published by
  the official source, computed by us, or not provided. Security events carry
  checkable anchors (CVE, KEV, official advisories) instead of a decorative
  hash of a news article.
- **Public standard.** Inclusion criteria and scoring live on the site at
  `/standards/` and are meant to be challenged.

## Develop

```bash
npm install
npm run dev
```

## Build

```bash
npm run build   # astro build + Pagefind search index into dist/
npm run preview
```

## Add an entry

Copy the template in `docs/entry-template.md` into the right collection:

- `src/content/security/`
- `src/content/software/`
- `src/content/models/`

The build fails if required fields are missing or a hash is malformed.
Nothing auto-publishes: monitoring tools may draft candidates, a human
approves every entry.

## Deploy

Deployed as a static website on Railway from this repository; pushes to the
main branch redeploy automatically. The custom domain is configured in
Railway (CNAME + TXT verification records in Cloudflare DNS).

## Contact

- Email: contact@publicinfo.dpdns.org
- Corrections: corrections@publicinfo.dpdns.org
- GitHub: https://github.com/technology-ultra
