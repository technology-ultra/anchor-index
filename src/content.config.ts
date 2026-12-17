import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

/**
 * Entry schema for The Anchor Index.
 * Every published entry must pass this schema at build time.
 * An entry that does not meet the standard cannot ship.
 */

const source = z.object({
  name: z.string().min(1),
  url: z.string().url(),
  kind: z.enum(['official', 'authoritative', 'primary-data']),
  retrieved_at: z.coerce.date(),
});

const artifact = z.object({
  filename: z.string().min(1),
  version: z.string().optional(),
  size_bytes: z.number().int().positive().optional(),
  sha256: z
    .string()
    .regex(/^[a-f0-9]{64}$/, 'SHA-256 must be 64 lowercase hex characters')
    .optional(),
  hash_origin: z.enum(['official', 'computed-by-us', 'not-provided']),
  computed_at: z.coerce.date().optional(),
  download_page: z.string().url().optional(),
});

const correction = z.object({
  date: z.coerce.date(),
  note: z.string().min(1),
});

const score = z.object({
  impact: z.number().int().min(0).max(2),
  irreversibility: z.number().int().min(0).max(2),
  longevity: z.number().int().min(0).max(2),
  verifiability: z.number().int().min(0).max(2),
  scarcity: z.number().int().min(0).max(2),
});

const base = {
  title: z.string().min(1),
  summary: z.string().min(1),
  why_it_matters: z.string().min(1),
  impact: z.string().min(1),
  event_date: z.coerce.date(),
  published_at: z.coerce.date(),
  last_verified_at: z.coerce.date(),
  tier: z.enum(['S', 'A']),
  score,
  tags: z.array(z.string()).default([]),
  sources: z.array(source).min(1),
  artifacts: z.array(artifact).default([]),
  corrections: z.array(correction).default([]),
  draft: z.boolean().default(false),
};

const security = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/security' }),
  schema: z.object({
    ...base,
    cve: z.array(z.string()).default([]),
    kev_listed: z.boolean().optional(),
    affected_versions: z.string().optional(),
  }),
});

const software = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/software' }),
  schema: z.object({
    ...base,
    license: z.string().min(1),
    repo: z.string().url().optional(),
    maintainer: z.string().optional(),
  }),
});

const models = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/models' }),
  schema: z.object({
    ...base,
    license: z.string().min(1),
    parameters: z.string().optional(),
    context_length: z.string().optional(),
    revision: z.string().optional(),
    model_card: z.string().url().optional(),
  }),
});

export const collections = { security, software, models };
