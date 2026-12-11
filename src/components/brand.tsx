import { useId } from 'react';

/** Logo GoWise Education: wordmark + chevron ascendente, em SVG inline. */
export function Brand({
  className = '',
  tone = 'dark',
}: {
  className?: string;
  tone?: 'dark' | 'light';
}) {
  const id = useId();
  const text = tone === 'dark' ? 'var(--color-on-dark)' : 'var(--color-on-light)';

  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <svg
        viewBox="0 0 34 26"
        aria-hidden
        className="h-5 w-7 shrink-0 overflow-visible"
        fill="none"
      >
        <path
          d="M3 22 L11 6 L17 16 L23 4 L31 22"
          stroke="var(--color-amber)"
          strokeWidth="3.2"
          strokeLinecap="square"
          strokeLinejoin="miter"
        />
        <path
          d="M11 6 L17 16 L23 4"
          stroke={`url(#${id}-fade)`}
          strokeWidth="1.4"
          strokeLinecap="square"
          opacity="0.5"
        />
        <defs>
          <linearGradient id={`${id}-fade`} x1="11" y1="6" x2="23" y2="16" gradientUnits="userSpaceOnUse">
            <stop stopColor="var(--color-amber-glow)" />
            <stop offset="1" stopColor="var(--color-amber)" stopOpacity="0.2" />
          </linearGradient>
        </defs>
      </svg>
      <span
        className="font-sans text-[0.95rem] font-extrabold tracking-[-0.03em]"
        style={{ color: text }}
      >
        GoWise<span className="font-medium opacity-70"> Education</span>
      </span>
    </span>
  );
}
