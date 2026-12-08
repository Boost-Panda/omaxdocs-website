'use client';

import { useSyncExternalStore } from 'react';

import { locations } from '@/lib/locations';
import { Location } from '@/lib/types';
import { cn, formatPhoneNumber } from '@/lib/utils';

import s from '../site.module.css';
import { SectionLabel } from '../ui';

const DAYS = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'] as const;
const WEEK = [...DAYS.slice(1), DAYS[0]];

// Today's weekday in the offices' own time zone; -1 during the static prerender.
const noop = () => () => {};
const todayIndex = () =>
  DAYS.indexOf(
    new Date().toLocaleDateString('en-US', { weekday: 'long', timeZone: 'America/New_York' }).toLowerCase() as (typeof DAYS)[number],
  );

function Hours({ hours, today }: { hours: NonNullable<Location['hours']>; today: number }) {
  return (
    <table className="mt-6 w-full text-[14px]">
      <caption className="sr-only">Opening hours</caption>
      <tbody>
        {WEEK.map((d) => {
          const isToday = today >= 0 && DAYS[today] === d;
          const closed = hours[d] === 'Closed';
          return (
            <tr key={d} className={cn(isToday && 'bg-[var(--ice)] text-[var(--ink)]')}>
              <th scope="row" className={cn('py-1.5 pl-2 text-left font-medium capitalize', !isToday && 'text-white/80')}>
                {d}
                {isToday && <span className={cn(s.mono, 'ml-2 text-[10px] text-[var(--maroon)]')}>today</span>}
              </th>
              <td className={cn(s.mono, 'py-1.5 pr-2 text-right text-[12px]', closed && !isToday && 'text-white/45')}>
                {hours[d]}
              </td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}

/** The three offices as one panel: address, phone, email, hours with today marked, and links. */
export function OfficeList({ className }: { className?: string }) {
  const today = useSyncExternalStore(noop, todayIndex, () => -1);
  return (
    <ul className={cn(s.onDark, 'grid gap-px overflow-hidden rounded-[10px] bg-white/15 text-white lg:grid-cols-3', className)}>
      {locations.map((l) => (
        <li key={l.name} className="bg-[var(--deep)] p-6 lg:p-8">
          <h3 className="text-[24px] font-semibold">{l.name}</h3>
          <address className="mt-3 not-italic leading-relaxed text-white/80">
            {l.street}
            <br />
            {l.city}, {l.state} {l.zip}
          </address>
          <p className="mt-2 flex flex-col text-[15px]">
            <a href={`tel:${l.phone}`} className="py-2 font-semibold underline-offset-4 hover:underline">
              {formatPhoneNumber(l.phone)}
            </a>
            <a href={`mailto:${l.email}`} className="py-2 break-all text-white/80 underline-offset-4 hover:underline">
              {l.email}
            </a>
          </p>
          {l.hours && <Hours hours={l.hours} today={today} />}
          <p className="mt-4 flex flex-wrap gap-x-5 text-[14px] font-semibold text-[var(--teal-light)]">
            {l.mapLink && (
              <a href={l.mapLink} target="_blank" rel="noopener noreferrer" className="inline-block py-2.5 underline underline-offset-4">
                Directions
              </a>
            )}
            {l.registrationForm && (
              <a href={l.registrationForm} target="_blank" rel="noopener noreferrer" className="inline-block py-2.5 underline underline-offset-4">
                Register as a patient
              </a>
            )}
          </p>
        </li>
      ))}
    </ul>
  );
}

export function Offices() {
  return (
    <section
      id="offices"
      aria-labelledby="offices-title"
      className={cn(s.onDark, 'bg-[var(--deep)] py-20 text-white lg:py-28')}
    >
      <div className="mx-auto max-w-[1440px] px-4 lg:px-12">
        <SectionLabel q="M" dark>
          Map of offices
        </SectionLabel>
        <h2 id="offices-title" className="mt-5 max-w-2xl text-[34px] font-semibold leading-[1.08] tracking-[-0.02em] lg:text-[48px]">
          Three offices across the quad-state area.
        </h2>
        <OfficeList className="mt-12" />
      </div>
    </section>
  );
}
