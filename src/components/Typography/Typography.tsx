import { typeStyles, typeDecisions, type TypeRole, type TypeStyle } from '@/tokens/typography.generated';

export interface TypographyProps {
  /** Sample text for every style; empty shows the style's own name */
  sampleText?: string;
  /** Which roles to show */
  roles?: TypeRole[] | 'all';
  /** Which width to show the sizes for */
  width?: 'desktop' | 'mobile';
}

const ROLE_TITLE: Record<TypeRole, string> = {
  heading: 'heading: Noto Serif 400',
  text: 'text: e-Ukraine Light 300 (Bold 700 for strong)',
  ui: 'ui: IBM Plex Mono 400 (Bold 700 for strong)',
};

function spec(style: TypeStyle, width: 'desktop' | 'mobile'): string {
  const s = style[width];
  const tracking = s.letterSpacing === '0' || s.letterSpacing === 'normal' ? 'tracking 0' : `tracking ${s.letterSpacing}`;
  return `${style.font} ${style.weight}, ${s.size}/${s.lineHeight}px, ${tracking}${style.step ? ` · --step-${style.step}` : ''}`;
}

/**
 * The type library, rendered from design/typography.json (generated into src/tokens/typography.generated.ts).
 * Every row is a text style: a ROLE (heading / text / ui), a step of the fluid scale, a tracking and a weight.
 */
export function Typography({ sampleText = '', roles = 'all', width = 'desktop' }: TypographyProps) {
  const shown = (['heading', 'text', 'ui'] as TypeRole[]).filter((r) => roles === 'all' || roles.includes(r));

  return (
    <div className="flex flex-col gap-16 bg-brand-white p-8 text-brand-black">
      {shown.map((role) => (
        <section key={role} aria-labelledby={`type-${role}`} className="flex flex-col gap-8">
          <h2 id={`type-${role}`} className="font-ui text-[1.125rem] text-brand-muted">
            {ROLE_TITLE[role]}
          </h2>
          <ul className="m-0 flex list-none flex-col gap-10 p-0">
            {typeStyles
              .filter((s) => s.role === role)
              .map((s) => (
                <li key={s.id} className="grid gap-2 md:grid-cols-[minmax(0,1fr)_minmax(0,28rem)] md:gap-10">
                  <p className={`m-0 ${s.className}`}>{sampleText || s.id}</p>
                  <div>
                    <p className="m-0 font-ui text-[1rem] text-brand-black">
                      <code>.{s.className}</code>
                    </p>
                    <p className="m-0 mt-1 font-ui text-[0.875rem] text-brand-muted">{spec(s, width)}</p>
                    <p className="m-0 mt-1 font-ui text-[0.875rem] text-brand-muted">{s.use}</p>
                  </div>
                </li>
              ))}
          </ul>
        </section>
      ))}
      <section aria-labelledby="type-decisions" className="flex flex-col gap-3">
        <h2 id="type-decisions" className="font-ui text-[1.125rem] text-brand-muted">
          Decisions
        </h2>
        <ul className="m-0 list-disc pl-5 font-ui text-[0.875rem] text-brand-black">
          {typeDecisions.map((d) => (
            <li key={d}>{d}</li>
          ))}
        </ul>
      </section>
    </div>
  );
}

export default Typography;
