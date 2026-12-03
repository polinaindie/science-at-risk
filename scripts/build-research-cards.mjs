/**
 * Renders the Research page's cards from the React `PaperCard` — the same component the home page uses.
 *
 * The Research page is a static page whose list is drawn by `public/js/research-filter.js`. That script cannot run
 * React, so the cards are rendered here, once per document and language, and written to `public/js/research-cards.json`:
 *
 *   { "<slug>": { "en": { "plain": "<html>", "recent": "<html>" }, "uk": { … } } }
 *
 * "recent" is the same card with the blue chip (whether a document is recent depends on today's date, which only the
 * browser knows, so both are kept). Links in the markup are relative to the site root; the script puts its `data-base`
 * in front of them.
 *
 *   npm run cards            # write the file
 *   npm run cards -- --check # exit 1 if it is out of date
 */
import { createServer } from 'vite';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const out = path.join(root, 'public/js/research-cards.json');
const check = process.argv.includes('--check');

const vite = await createServer({ root, appType: 'custom', server: { middlewareMode: true }, logLevel: 'error' });
try {
  const [{ PaperCard }, data] = await Promise.all([
    vite.ssrLoadModule('/src/components/PaperCard/index.ts'),
    vite.ssrLoadModule('/src/components/PaperCard/researchPaper.ts'),
  ]);
  const render = (props) =>
    renderToStaticMarkup(createElement(PaperCard, { ...props, headingLevel: 2 })).replace(/<link rel="preload"[^>]*>/g, '');

  const cards = {};
  for (const doc of data.researchDocs) {
    cards[doc.slug] = {};
    for (const lang of ['en', 'uk']) {
      const props = data.researchPaperProps(doc.slug, lang);
      cards[doc.slug][lang] = {
        plain: render({ ...props, isNew: false }),
        recent: render({ ...props, isNew: true }),
      };
    }
  }
  const next = JSON.stringify(cards, null, 1) + '\n';
  const prev = await readFile(out, 'utf8').catch(() => '');
  if (check) {
    if (prev !== next) {
      console.log('public/js/research-cards.json is out of date');
      process.exitCode = 1;
    }
  } else {
    if (prev !== next) await writeFile(out, next);
    console.log(`research-cards.json: ${data.researchDocs.length} documents.`);
  }
} finally {
  await vite.close();
}
