import { Button } from '@/components/Button';
import { useSquircleClipPath } from '@/styles/useSquircleClipPath';
import { SquircleDefs } from '@/styles/SquircleDefs';

/** One author; `href` is set when the author is a scientist on the site. */
export interface PaperAuthor {
  name: string;
  href?: string;
}

export interface PaperCardProps {
  title: string;
  /** Plain description, when the card has no authors line. */
  description?: string;
  /** Authors line: the label ("Author(-s):") and the names; a name with an `href` links to the profile. */
  authorsLabel?: string;
  authors?: PaperAuthor[];
  /** Publication date as shown ("30.07.26"), and `dateTime` for the machine-readable form. */
  date?: string;
  dateTime?: string;
  /** The blue "Recent" chip beside the date. */
  isNew?: boolean;
  newLabel?: string;
  /** Topic / policy theme line. */
  topic?: string;
  /** Who this paper is useful for. */
  usefulFor?: string;
  /** Optional usage proof. */
  downloads?: string;
  citedBy?: string;
  fileType?: string;
  href?: string;
  downloadHref?: string;
  ctaLabel?: string;
  downloadLabel?: string;
  /** Heading level — lower it to 3 when the card sits under a section heading. */
  headingLevel?: 2 | 3;
  className?: string;
  borderedTop?: boolean;
}

/** The blue "Recent" chip — a squircle, like every filled shape on the site (the static pages draw it from `data-squircle`). */
function RecentChip({ children }: { children: string }) {
  const sq = useSquircleClipPath({ radius: 16, smoothing: 0.9 });
  return (
    <>
      <span
        ref={sq.ref}
        data-squircle=""
        style={sq.style}
        className="inline-flex rounded-[15px] bg-[var(--color-blue)] px-3 py-[3px] font-ui text-[length:var(--step-text2)] leading-[1.3]"
      >
        {children}
      </span>
      <SquircleDefs clipId={sq.clipId} pathD={sq.pathD} />
    </>
  );
}

const TEXT = 'font-text text-[length:var(--step-read)] leading-[var(--step-read-lh)]';

/**
 * Research list row — one component for the home page and the Research page; only the width of
 * the column it stands in differs. A line with the date, the "Recent" chip and the file type,
 * the title, the authors (scientists on the site link to their profile), and on hover the
 * "More details" and "Download" buttons.
 *
 * The Research page's cards are rendered from this component by `scripts/build-research-cards.mjs`.
 */
export function PaperCard({
  title,
  description,
  authorsLabel,
  authors = [],
  date,
  dateTime,
  isNew = false,
  newLabel = 'Recent',
  topic,
  usefulFor,
  downloads,
  citedBy,
  fileType = '.pdf',
  href = '#',
  downloadHref,
  ctaLabel = 'More details',
  downloadLabel = 'Download',
  headingLevel = 2,
  className = '',
  borderedTop = false,
}: PaperCardProps) {
  const Heading = headingLevel === 3 ? 'h3' : 'h2';
  const proof = [downloads, citedBy].filter(Boolean).join(' · ');

  return (
    <article
      className={`group relative border-b-2 border-brand-black pb-6 pt-3 md:pb-11 ${
        borderedTop ? 'border-t-2' : ''
      } ${className}`.trim()}
    >
      <div className="flex flex-col gap-3 md:flex-row md:justify-between md:gap-6">
        <div className="md:w-7/12 xl:w-6/12">
          {isNew ? (
            <div className="mb-3">
              <RecentChip>{newLabel}</RecentChip>
            </div>
          ) : null}
          {topic ? <p className="mb-2 font-ui text-breadcrumbs text-brand-muted">{topic}</p> : null}
          <Heading className="font-heading text-h2-mobile text-brand-black md:text-h2-desktop">
            <span className="satr-hover-underline group-hover:[background-size:100%_1px]">
              {title}
            </span>
          </Heading>
          {authors.length ? (
            <p className={`mt-4 ${TEXT}`}>
              {authorsLabel ? `${authorsLabel} ` : null}
              {authors.map((author, i) => (
                <span key={author.name}>
                  {i > 0 ? ', ' : null}
                  {author.href ? (
                    <a href={author.href} className="relative z-20 text-inherit underline">
                      {author.name}
                    </a>
                  ) : (
                    author.name
                  )}
                </span>
              ))}
            </p>
          ) : description ? (
            <p className={`mt-4 ${TEXT}`}>{description}</p>
          ) : null}
          {usefulFor ? (
            <p className="mt-3 font-ui text-text2-mobile md:text-text2-desktop">
              <span className="font-ui text-breadcrumbs text-brand-muted">Useful for: </span>
              {usefulFor}
            </p>
          ) : null}
          {proof ? <p className="mt-2 font-ui text-breadcrumbs text-brand-muted">{proof}</p> : null}
        </div>
        <p className="order-first whitespace-nowrap font-ui text-[length:var(--step-read)] leading-[var(--step-read-lh)] md:order-none md:text-right">
          {date ? (
            <>
              <time dateTime={dateTime}>{date}</time>
              <span className="md:hidden">{' · '}</span>
            </>
          ) : null}
          <span className="md:hidden">{fileType}</span>
        </p>
      </div>
      <div className="absolute bottom-[26px] right-0 z-20 hidden gap-3 opacity-0 transition-opacity group-hover:opacity-100 md:flex">
        <Button variant="bordered" href={href}>
          {ctaLabel}
        </Button>
        {downloadHref ? (
          <Button variant="black" href={downloadHref} target="_blank" rel="noopener">
            {downloadLabel} {fileType}
          </Button>
        ) : null}
      </div>
      <a href={href} className="absolute inset-0 z-10" aria-label={title} />
    </article>
  );
}

export default PaperCard;
