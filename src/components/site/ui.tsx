import { cn } from '@/lib/utils';

import s from './site.module.css';

export type QuadKey = 'A' | 'O' | 'M' | 'S';

// Order matches the logo: A top-left, O top-right, M bottom-left, S bottom-right.
export const QUAD_ORDER: QuadKey[] = ['A', 'O', 'M', 'S'];

/** Small circle with one quarter filled, like the logo: marks which part of the practice a section belongs to. */
export function QuadMark({ q, className, dark }: { q: QuadKey; className?: string; dark?: boolean }) {
  const i = QUAD_ORDER.indexOf(q);
  const x = i % 2 === 0 ? 2 : 12;
  const y = i < 2 ? 2 : 12;
  const stroke = dark ? '#7fd0e0' : '#2a9db5';
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={cn('h-5 w-5 shrink-0', className)}>
      <clipPath id={`qm-${q}`}>
        <circle cx="12" cy="12" r="10" />
      </clipPath>
      <rect x={x} y={y} width="10" height="10" fill="#6b0f12" clipPath={`url(#qm-${q})`} />
      <circle cx="12" cy="12" r="10" fill="none" stroke={stroke} strokeWidth="1.5" />
    </svg>
  );
}

/** Section label: glyph plus a plain sentence-case name. */
export function SectionLabel({ q, children, dark }: { q: QuadKey; children: React.ReactNode; dark?: boolean }) {
  return (
    <p
      className={cn(
        s.mono,
        'flex items-center gap-3 text-[13px]',
        dark ? 'text-[var(--teal-light)]' : 'text-[var(--teal-strong)]',
      )}
    >
      <QuadMark q={q} dark={dark} />
      <span>
        {q} <span className="opacity-50">/</span> {children}
      </span>
    </p>
  );
}

/** Page-width column used by every section. */
export const wrap = 'mx-auto max-w-[1440px] px-4 lg:px-12';

export const btnPrimary =
  'inline-flex items-center justify-center gap-2 rounded-full bg-[var(--maroon)] px-6 py-3 text-[15px] font-semibold text-white transition-colors hover:bg-[var(--berry)]';

export const btnGhost =
  'inline-flex items-center justify-center gap-2 rounded-full border border-current px-6 py-3 text-[15px] font-semibold transition-colors';

export function PlusIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true" className={cn('h-3.5 w-3.5', className)}>
      <path d="M8 1v14M1 8h14" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}
