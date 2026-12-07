'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';

import { services } from '@/lib/services';
import { cn } from '@/lib/utils';

import s from '../site.module.css';
import { serviceHref } from './panels';
import { SectionLabel } from '../ui';

/** Services as a list beside a photo; whichever row you point at shows its photo. */
export default function Surgery() {
  const [active, setActive] = useState(0);
  const current = services[active];

  return (
    <section id="surgery" aria-labelledby="surgery-title" className="mx-auto max-w-[1440px] px-4 py-20 lg:px-12 lg:py-28">
      <div className="grid gap-12 lg:grid-cols-[1fr_minmax(0,520px)] lg:gap-20">
        <div>
          <SectionLabel q="S">Surgery</SectionLabel>
          <h2 id="surgery-title" className="mt-5 max-w-xl text-[36px] font-semibold leading-[1.08] tracking-[-0.02em] lg:text-[52px]">
            Careful work on teeth, jaws and the face.
          </h2>
          <p className="mt-5 max-w-lg text-[17px] leading-relaxed text-[var(--ink-soft)]">
            Your dentist may send you to us, or you can come to us yourself. Every procedure can be done with sedation if
            you prefer.
          </p>

          <ol className="mt-10 border-t border-[var(--line)]">
            {services.map((sv, i) => {
              const on = i === active;
              const href = serviceHref[sv.name];
              return (
                <li key={sv.name} className="border-b border-[var(--line)]">
                  <button
                    type="button"
                    aria-expanded={on}
                    onClick={() => setActive(i)}
                    onPointerEnter={(e) => e.pointerType === 'mouse' && setActive(i)}
                    className="flex w-full items-center gap-5 py-5 text-left"
                  >
                    <span
                      className={cn(
                        s.mono,
                        'w-8 text-[12px] transition-colors',
                        on ? 'text-[var(--maroon)]' : 'text-[var(--teal-strong)]',
                      )}
                    >
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span
                      className={cn(
                        'text-[22px] font-semibold leading-tight tracking-[-0.01em] transition-transform duration-300 lg:text-[28px]',
                        on && 'translate-x-2',
                      )}
                    >
                      {sv.name}
                    </span>
                  </button>
                  {on && (
                    <div className={cn(s.detailOn, 'pb-6 pl-[52px]')}>
                      <div className="relative mb-4 aspect-[16/10] overflow-hidden rounded-[6px] lg:hidden">
                        <Image src={sv.image} alt="" fill sizes="90vw" className="object-cover" />
                      </div>
                      <p className="max-w-xl text-[16px] leading-relaxed text-[var(--ink-soft)]">{sv.description}</p>
                      {href && (
                        <Link
                          href={href}
                          className="mt-3 inline-block text-[15px] font-semibold text-[var(--teal-strong)] underline underline-offset-4"
                        >
                          More about {sv.name.toLowerCase()}
                        </Link>
                      )}
                    </div>
                  )}
                </li>
              );
            })}
          </ol>
        </div>

        <div className="hidden lg:block">
          <figure className="sticky top-28">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[8px] bg-[var(--glass)]">
              {services.map((sv, i) => (
                <Image
                  key={sv.image}
                  src={sv.image}
                  alt=""
                  fill
                  sizes="520px"
                  className={cn(s.viewImg, 'object-cover', i === active ? 'scale-100 opacity-100' : 'scale-105 opacity-0')}
                />
              ))}
            </div>
            <figcaption className={cn(s.mono, 'mt-4 flex justify-between text-[12px] text-[var(--ink-soft)]')}>
              <span>{current.name}</span>
              <span>
                {String(active + 1).padStart(2, '0')} of {String(services.length).padStart(2, '0')}
              </span>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
