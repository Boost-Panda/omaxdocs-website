'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';

import { cn } from '@/lib/utils';

import s from '../site.module.css';
import { QUADS, QuadDetail } from './panels';
import { QUAD_ORDER, QuadKey } from '../ui';

const isLeft = (q: QuadKey) => q === 'A' || q === 'M';
const isTop = (q: QuadKey) => q === 'A' || q === 'O';

const ruleOn = { '--rule': 'rgba(255,255,255,0.22)' } as React.CSSProperties;
const ruleOff = { '--rule': 'rgba(10,46,54,0.14)' } as React.CSSProperties;

/** The hero: the logo's four quarters at page size. Pointing at a quarter grows it to make room for its details. */
export default function Scope() {
  const [focus, setFocus] = useState<QuadKey | null>(null);
  const timers = useRef<number[]>([]);

  // On load it steps once through the quarters and rests on Appointments.
  // Any pointer or keyboard action cancels the sweep.
  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 1024px)').matches;
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!desktop || calm) return;
    const steps: QuadKey[] = ['O', 'M', 'S', 'A'];
    timers.current = steps.map((q, i) => window.setTimeout(() => setFocus(q), 1500 + i * 1100));
    const list = timers.current;
    return () => list.forEach(clearTimeout);
  }, []);

  const stopTour = () => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
  };
  const pick = (q: QuadKey) => {
    stopTour();
    setFocus(q);
  };

  const x = focus === null ? 50 : isLeft(focus) ? 62 : 38;
  const y = focus === null ? 50 : isTop(focus) ? 64 : 36;

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse') return;
    const r = e.currentTarget.getBoundingClientRect();
    const px = ((e.clientX - r.left) / r.width) * 100;
    const py = ((e.clientY - r.top) / r.height) * 100;
    const next = QUAD_ORDER[(py < y ? 0 : 2) + (px < x ? 0 : 1)];
    if (next !== focus || timers.current.length) pick(next);
  };

  return (
    <>
      {/* Desktop: full-bleed quadrants */}
      <div
        className="relative hidden h-[clamp(540px,64svh,660px)] border-y border-[var(--line)] lg:block"
        onPointerMove={onMove}
      >
        <div
          className={cn(s.scopeGrid, 'grid h-full gap-px bg-[var(--line)]')}
          style={{ gridTemplateColumns: `${x}% ${100 - x}%`, gridTemplateRows: `${y}% ${100 - y}%` }}
        >
          {QUAD_ORDER.map((q) => (
            <Quadrant key={q} q={q} on={focus === q} dim={focus !== null && focus !== q} onPick={() => pick(q)} />
          ))}
        </div>
      </div>

      {/* Phone and tablet: the logo as a dial, with the chosen quarter opening below */}
      <MobileDial focus={focus ?? 'S'} onPick={pick} />
    </>
  );
}

function Quadrant({ q, on, dim, onPick }: { q: QuadKey; on: boolean; dim: boolean; onPick: () => void }) {
  const info = QUADS[q];
  const left = isLeft(q);
  const top = isTop(q);
  const id = `quad-${q}`;
  return (
    <section
      aria-labelledby={`${id}-t`}
      onClick={onPick}
      style={on ? ruleOn : ruleOff}
      className={cn(
        s.quad,
        'relative overflow-hidden',
        on ? cn(s.onDark, 'bg-[var(--deep)] text-white') : 'bg-[var(--paper)] text-[var(--ink)]',
      )}
    >
      <Image src={info.photo} alt="" fill sizes="60vw" className={cn(s.photo, on && s.photoOn, 'object-cover')} />

      <span
        aria-hidden="true"
        className={cn(s.letter, on && s.letterOn, 'absolute text-[130px] transition-opacity duration-300', dim && 'opacity-0')}
        style={{
          [left ? 'right' : 'left']: 72,
          [top ? 'bottom' : 'top']: 30,
        }}
      >
        {q}
      </span>

      <div
        className={cn(
          'relative flex h-full flex-col gap-3 px-12 py-10',
          top ? 'justify-start' : 'justify-end',
          left ? 'pr-56' : 'pl-56',
        )}
      >
        <h2 id={`${id}-t`}>
          <button
            type="button"
            aria-expanded={on}
            aria-controls={`${id}-d`}
            onFocus={onPick}
            onClick={onPick}
            className="flex items-center gap-3 text-left text-[28px] font-semibold leading-tight tracking-[-0.01em]"
          >
            <span
              className={cn(
                s.mono,
                'grid h-8 w-8 shrink-0 place-items-center rounded-full border text-[12px]',
                on ? 'border-[var(--teal-light)] text-[var(--teal-light)]' : 'border-[var(--teal)] text-[var(--teal-strong)]',
              )}
            >
              {q}
            </span>
            {info.title}
          </button>
        </h2>
        <p className={cn('max-w-md text-[15px] leading-relaxed', on ? 'text-white/80' : 'text-[var(--ink-soft)]')}>
          {info.summary}
        </p>
        <div id={`${id}-d`} inert={!on} className={cn(on ? s.detailOn : 'hidden', 'mt-2')}>
          <QuadDetail q={q} />
        </div>
      </div>
    </section>
  );
}

function MobileDial({ focus, onPick }: { focus: QuadKey; onPick: (q: QuadKey) => void }) {
  const info = QUADS[focus];
  return (
    <div className="px-4 pb-4 lg:hidden">
      <div className="relative mx-auto aspect-square w-full max-w-[420px] [container-type:inline-size]">
        <svg viewBox="0 0 200 200" aria-hidden="true" className="absolute inset-0 h-full w-full">
          <clipPath id="dial-clip">
            <circle cx="100" cy="100" r="84" />
          </clipPath>
          {QUAD_ORDER.map((q) => (
            <rect
              key={q}
              className={s.quarter}
              x={isLeft(q) ? 16 : 100}
              y={isTop(q) ? 16 : 100}
              width="84"
              height="84"
              clipPath="url(#dial-clip)"
              fill={q === focus ? 'var(--deep)' : 'var(--ice)'}
            />
          ))}
          <circle
            className={s.drawRing}
            cx="100"
            cy="100"
            r="84"
            fill="none"
            stroke="var(--maroon)"
            strokeWidth="4"
            pathLength="400"
            transform="rotate(-90 100 100)"
          />
        </svg>
        <div className="absolute inset-[8%] grid grid-cols-2 grid-rows-2">
          {QUAD_ORDER.map((q) => {
            const on = q === focus;
            return (
              <button
                key={q}
                type="button"
                aria-pressed={on}
                aria-controls="dial-panel"
                onClick={() => onPick(q)}
                className={cn(
                  // The label sits on the side nearest the centre, where the circle is widest,
                  // so it can never meet the ring. Sizes follow the circle's width.
                  'flex justify-center gap-[1.5cqw] p-3',
                  isTop(q) ? 'flex-col pt-[8cqw]' : 'flex-col-reverse pb-[8cqw]',
                  isLeft(q) ? 'items-end pr-[5cqw] text-right' : 'items-start pl-[5cqw] text-left',
                )}
              >
                <span
                  className={cn(
                    'text-[clamp(40px,15cqw,64px)] font-extrabold leading-none transition-colors',
                    on ? 'text-white' : 'text-[var(--maroon)]',
                  )}
                >
                  {q}
                </span>
                <span
                  className={cn(s.mono, 'text-[clamp(9px,2.8cqw,11px)] leading-tight', on ? 'text-[var(--teal-light)]' : 'text-[var(--teal-strong)]')}
                >
                  {QUADS[q].title}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div
        id="dial-panel"
        aria-live="polite"
        style={ruleOn}
        className={cn(s.onDark, 'relative mt-6 overflow-hidden rounded-[10px] bg-[var(--deep)] p-6 text-white')}
      >
        <h2 className="text-[24px] font-semibold">{info.title}</h2>
        <p className="mt-1 text-[15px] leading-relaxed text-white/80">{info.summary}</p>
        <div key={focus} className="mt-4">
          <QuadDetail q={focus} />
        </div>
      </div>
    </div>
  );
}
