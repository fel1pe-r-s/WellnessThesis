/**
 * WordPress REST API -> Sanity NDJSON migration script.
 *
 * Usage:
 *   node scripts/migrate-wp.mjs
 * Then import into Sanity from studio/:
 *   cd studio && npx sanity dataset import ../scripts/.tmp/migration.ndjson production --replace
 */
import { mkdir, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { htmlToPortableText } from '@portabletext/html';
import { JSDOM } from 'jsdom';

const WP_BASE =
  process.env.WP_API_BASE ?? 'https://painel.wellnessthesis.com/wp-json/wp/v2';

const __dirname = dirname(fileURLToPath(import.meta.url));
const OUT_DIR = resolve(__dirname, '.tmp');
const SNAPSHOT_PATH = resolve(OUT_DIR, 'wp-snapshot.json');
const NDJSON_PATH = resolve(OUT_DIR, 'migration.ndjson');

export function decodeHtmlEntities(input) {
  if (!input) return '';
  const dom = new JSDOM(`<!doctype html><body>${input}</body>`);
  return (dom.window.document.body.textContent ?? '').trim();
}

export function stripHtml(input) {
  return decodeHtmlEntities(input).replace(/\s+/g, ' ').trim();
}

export function convertHtmlToPortableText(html) {
  if (!html || !html.trim()) return [];
  const blocks = htmlToPortableText(html, {
    parseHtml: (markup) => new JSDOM(markup).window.document,
    rules: [
      {
        deserialize(el, _next, block) {
          if (!el || el.nodeType !== 1) return undefined;
          const tag = el.tagName?.toLowerCase();
          if (tag === 'figure') {
            const img = el.querySelector('img');
            const src = img?.getAttribute('src');
            if (!src || !/^https?:\/\//i.test(src)) return undefined;
            const alt = img.getAttribute('alt')?.trim();
            const caption = el.querySelector('figcaption')?.textContent?.trim();
            return block({
              _type: 'image',
              _sanityAsset: `image@${src}`,
              ...(alt ? { alt } : {}),
              ...(caption ? { caption } : {}),
            });
          }
          if (tag === 'img') {
            const src = el.getAttribute('src');
            if (!src || !/^https?:\/\//i.test(src)) return undefined;
            const alt = el.getAttribute('alt')?.trim();
            return block({
              _type: 'image',
              _sanityAsset: `image@${src}`,
              ...(alt ? { alt } : {}),
            });
          }
          return undefined;
        },
      },
    ],
  });

  // Drop empty paragraph blocks and legacy Mitolyn/ClickBank promotional blocks
  return blocks.filter((block) => {
    if (block._type !== 'block' || !Array.isArray(block.children)) return true;
    const text = block.children
      .map((child) => (typeof child.text === 'string' ? child.text : ''))
      .join('')
      .trim();
    if (!text.length) return false;
    const hasClickBankMark =
      Array.isArray(block.markDefs) &&
      block.markDefs.some(
        (def) => typeof def?.href === 'string' && /clickbank\.net/i.test(def.href),
      );
    if (/mitolyn/i.test(text) || hasClickBankMark) return false;
    return true;
  });
}

async function fetchAllPages(endpoint) {
  const results = [];
  let page = 1;
  let totalPages = 1;

  while (page <= totalPages) {
    const separator = endpoint.includes('?') ? '&' : '?';
    const url = `${WP_BASE}${endpoint}${separator}per_page=100&page=${page}`;
    const res = await fetch(url);
    if (!res.ok) {
      throw new Error(`WordPress API error ${res.status} on ${url}`);
    }
    const headerTotal = Number(res.headers.get('x-wp-totalpages') ?? '1');
    if (!Number.isNaN(headerTotal) && headerTotal > 0) {
      totalPages = headerTotal;
    }
    const batch = await res.json();
    if (!Array.isArray(batch) || batch.length === 0) break;
    results.push(...batch);
    page += 1;
  }

  return results;
}

export function transformWordPressData(categories, posts) {
  const categoryDocs = categories.map((cat) => ({
    _id: `category-${cat.id}`,
    _type: 'category',
    title: decodeHtmlEntities(cat.name),
    slug: { _type: 'slug', current: cat.slug },
  }));

  const warnings = [];
  const postDocs = posts.map((post) => {
    const title = decodeHtmlEntities(post.title?.rendered);
    const excerpt = stripHtml(post.excerpt?.rendered);
    const body = convertHtmlToPortableText(post.content?.rendered ?? '');
    const publishedAt = post.date_gmt
      ? `${post.date_gmt.replace(/Z$/, '')}Z`
      : post.date;

    const media = post._embedded?.['wp:featuredmedia']?.[0];
    const mediaUrl = media?.source_url;
    const mediaAlt =
      stripHtml(media?.alt_text) || stripHtml(media?.title?.rendered) || title;

    if (!mediaUrl) {
      warnings.push(`Post "${post.slug}" (id=${post.id}) has no featured image.`);
    }
    if (!excerpt) {
      warnings.push(`Post "${post.slug}" (id=${post.id}) has empty excerpt.`);
    }

    const doc = {
      _id: `post-${post.id}`,
      _type: 'post',
      title,
      slug: { _type: 'slug', current: post.slug },
      publishedAt,
      isFeatured: Boolean(post.sticky),
      body,
    };

    if (Array.isArray(post.categories) && post.categories.length > 0) {
      doc.categories = post.categories.map((catId) => ({
        _type: 'reference',
        _ref: `category-${catId}`,
        _key: `cat-${catId}`,
      }));
    }

    if (mediaUrl && /^https?:\/\//i.test(mediaUrl)) {
      doc.mainImage = {
        _type: 'image',
        _sanityAsset: `image@${mediaUrl}`,
        alt: mediaAlt || title,
      };
    }

    if (excerpt) {
      doc.excerpt = excerpt;
    }

    return doc;
  });

  return { categoryDocs, postDocs, warnings };
}

async function main() {
  console.log(`Fetching categories and posts from ${WP_BASE}...`);
  const [categories, posts] = await Promise.all([
    fetchAllPages('/categories'),
    fetchAllPages('/posts?_embed&status=publish'),
  ]);

  await mkdir(OUT_DIR, { recursive: true });
  await writeFile(
    SNAPSHOT_PATH,
    JSON.stringify({ fetchedAt: new Date().toISOString(), categories, posts }, null, 2),
    'utf8',
  );

  const { categoryDocs, postDocs, warnings } = transformWordPressData(
    categories,
    posts,
  );

  // Categories must precede posts that reference them
  const ndjson = [...categoryDocs, ...postDocs]
    .map((doc) => JSON.stringify(doc))
    .join('\n');

  await writeFile(NDJSON_PATH, `${ndjson}\n`, 'utf8');

  console.log(`Snapshot saved: ${SNAPSHOT_PATH}`);
  console.log(`NDJSON saved:   ${NDJSON_PATH}`);
  console.log(`Categories: ${categoryDocs.length}`);
  console.log(`Posts:      ${postDocs.length}`);
  for (const post of postDocs) {
    console.log(`  - /post/${post.slug.current} (${post.body.length} blocks)`);
  }
  if (warnings.length > 0) {
    console.warn('Warnings:');
    for (const w of warnings) console.warn(`  ! ${w}`);
  }
}

const isDirectRun =
  process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isDirectRun) {
  main().catch((err) => {
    console.error(err);
    process.exit(1);
  });
}
