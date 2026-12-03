import research from '../../../public/js/research-index.json';
import i18n from '../../../public/js/research-i18n.json';
import type { PaperAuthor, PaperCardProps } from './PaperCard';

/**
 * The Research page's data (`public/js/research-index.json`, labels in `research-i18n.json`) turned into
 * `PaperCard` props — the home page and the Research page both build their cards through this, so a
 * document has one date, one set of authors, one link everywhere.
 */
export type ResearchLang = 'en' | 'uk';
type Name = string | [display: string, key: string];

interface Doc {
  slug: string;
  title: string;
  pdf: string;
  authors?: string;
  date?: string;
}

const docs = research.docs as Doc[];
const people = research.people as Record<string, string>;
const RECENT_MONTHS = 6;

/** A document published in the last six months: the date does it, no flag to keep up. */
export function isRecent(date: string | undefined, now = new Date()): boolean {
  const m = /^(\d{4})-(\d\d)-(\d\d)$/.exec(date ?? '');
  if (!m) return false;
  const edge = new Date(now);
  edge.setMonth(edge.getMonth() - RECENT_MONTHS);
  return new Date(+m[1], +m[2] - 1, +m[3]) >= edge;
}

/** 2026-07-30 -> 30.07.26, the way the stories list writes a date. */
export function shortDate(iso: string | undefined): string {
  const m = /^(\d{4})-(\d\d)-(\d\d)$/.exec(iso ?? '');
  return m ? `${m[3]}.${m[2]}.${m[1].slice(2)}` : '';
}

/** Authors of a paper; a name that is a scientist on the site links to the profile. Pass `[display, key]` where the
 *  display spelling differs from the one in the list (the Ukrainian names on the home page). */
export function paperAuthors(names: Name[], base = ''): PaperAuthor[] {
  return names.map((n) => {
    const [name, key] = typeof n === 'string' ? [n, n] : n;
    const slug = people[key.trim()];
    return slug ? { name, href: `${base}expert/${slug}.html` } : { name };
  });
}

/** "A, B and C" -> names, as the Research page splits them. */
const splitNames = (text: string) => text.split(/,\s*|\s+and\s+/).map((s) => s.trim()).filter(Boolean);

export const researchDocs = docs;

/** Props for one document. `base` is the link prefix ('' at the site root, '../' one level down). */
export function researchPaperProps(
  slug: string,
  lang: ResearchLang,
  { base = '', names, title, now }: { base?: string; names?: Name[]; title?: string; now?: Date } = {},
): PaperCardProps {
  const doc = docs.find((d) => d.slug === slug);
  if (!doc) throw new Error(`research-index.json has no document "${slug}"`);
  const t = i18n[lang];
  return {
    title: title ?? doc.title,
    authorsLabel: doc.authors || names ? t.authors : undefined,
    authors: paperAuthors(names ?? splitNames(doc.authors ?? ''), base),
    date: shortDate(doc.date) || undefined,
    dateTime: doc.date,
    isNew: isRecent(doc.date, now),
    newLabel: t.recent,
    fileType: t.pdf,
    href: `${base}research/${doc.slug}.html`,
    downloadHref: `${base}${doc.pdf}`,
    ctaLabel: t.details,
    downloadLabel: t.download,
  };
}
