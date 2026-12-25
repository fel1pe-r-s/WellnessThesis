// @ts-check
import { defineConfig } from 'astro/config';
import { loadEnv } from 'vite';
import sanity from '@sanity/astro';
import sitemap from '@astrojs/sitemap';

const loaded = loadEnv(
  process.env.NODE_ENV ?? 'production',
  process.cwd(),
  '',
);

const projectId =
  process.env.PUBLIC_SANITY_PROJECT_ID || loaded.PUBLIC_SANITY_PROJECT_ID;
const dataset =
  process.env.PUBLIC_SANITY_DATASET ||
  loaded.PUBLIC_SANITY_DATASET ||
  'production';

// https://astro.build/config
export default defineConfig({
  site: 'https://wellnessthesis.com',
  integrations: [
    sanity({
      projectId,
      dataset,
      useCdn: false,
      apiVersion: '2026-12-16',
    }),
    sitemap(),
  ],
});
