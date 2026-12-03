import { useState, type ButtonHTMLAttributes, type ReactNode } from 'react';
import { useSquircleClipPath } from '@/styles/useSquircleClipPath';
import { SquircleDefs } from '@/styles/SquircleDefs';

export type ButtonVariant = 'black' | 'white' | 'bordered';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  /** Draws the same button as a link (a card's "More details" / "Download"). */
  href?: string;
  target?: string;
  rel?: string;
  children?: ReactNode;
}

const variantClass: Record<ButtonVariant, string> = {
  black: 'satr-squircle--black',
  white: 'satr-squircle--white',
  bordered: 'satr-squircle--bordered',
};

/**
 * Squircle button — Figma note: not a rounded rectangle (node 292:1540).
 * The squircle shape lives on a decorative background layer (`__bg`), not
 * the button itself: the bordered variant's ring (`strokeWidth`) would
 * otherwise clip away the label text sitting in the hole.
 */
export function Button({
  variant = 'black',
  className = '',
  children = 'Детальніше',
  type = 'button',
  href,
  target,
  rel,
  onMouseEnter,
  onMouseLeave,
  ...props
}: ButtonProps) {
  const [hovered, setHovered] = useState(false);
  const strokeWidth = variant === 'bordered' && !hovered ? 2 : 0;
  const squircle = useSquircleClipPath({ radius: 16, smoothing: 0.9, strokeWidth });

  // The same element drawn as a link when it has an href (typed as the button it otherwise is).
  const Root = (href ? 'a' : 'button') as 'button';
  const own = href ? { href, target, rel } : { type };
  return (
    <Root
      {...own}
      className={`satr-squircle ${variantClass[variant]} ${className}`.trim()}
      // Read by public/js/satr-shape.js on the static pages; React draws the shape itself.
      data-squircle="bg"
      data-ring={variant === 'bordered' ? 2 : undefined}
      onMouseEnter={(e) => {
        setHovered(true);
        onMouseEnter?.(e);
      }}
      onMouseLeave={(e) => {
        setHovered(false);
        onMouseLeave?.(e);
      }}
      {...props}
    >
      <span ref={squircle.ref} className="satr-squircle__bg" style={squircle.style} aria-hidden />
      <SquircleDefs clipId={squircle.clipId} pathD={squircle.pathD} />
      {children}
    </Root>
  );
}

export default Button;
