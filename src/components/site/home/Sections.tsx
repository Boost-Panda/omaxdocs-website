import Image from 'next/image';
import Link from 'next/link';

import { certs } from '@/lib/certs';
import { doctors } from '@/lib/doctors';
import { galleryImages } from '@/lib/gallery';
import { locations } from '@/lib/locations';
import { reviews } from '@/lib/reviews';
import { cn, formatPhoneNumber } from '@/lib/utils';

import s from '../site.module.css';
import { btnGhost, btnPrimary, SectionLabel, wrap } from '../ui';

const h2 = 'text-[34px] font-semibold leading-[1.08] tracking-[-0.02em] lg:text-[48px]';

export function Team() {
  return (
    <section aria-label="Our team" className={cn(wrap, 'pt-16 lg:pt-24')}>
      <figure className="relative overflow-hidden rounded-[10px]">
        <Image
          src="/site-images/team-photo.webp"
          alt="The AOMS surgeons and staff, in maroon scrubs and white coats, outside the office"
          width={1600}
          height={853}
          sizes="(min-width: 1440px) 1344px, 100vw"
          className="h-auto w-full"
        />
      </figure>
      <div className="mt-6 grid gap-8 lg:grid-cols-[minmax(0,420px)_1fr] lg:items-center">
        <p className="max-w-xl text-[17px] leading-relaxed text-[var(--ink-soft)]">
          Our surgeons and staff, one team across three offices in Maryland and West Virginia.
        </p>
        <ul
          aria-label="Hospital affiliation and professional memberships"
          className="grid grid-cols-2 items-center gap-x-8 gap-y-6 sm:grid-cols-3 lg:flex lg:justify-end"
        >
          {certs.map((c) => (
            <li key={c.title}>
              <a href={c.url} target="_blank" rel="noopener noreferrer" title={c.title} className="block">
                <Image
                  src={c.src}
                  alt={c.title}
                  width={160}
                  height={48}
                  className="h-11 w-auto max-w-[150px] object-contain object-left opacity-80 grayscale transition hover:opacity-100 hover:grayscale-0"
                />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** The surgeons grid. A doctor's own page passes their slug as `exclude` and a heading for the others. */
export function Surgeons({ exclude, heading = 'Meet the surgeons.' }: { exclude?: string; heading?: string }) {
  const list = doctors.filter((d) => d.slug !== exclude);
  return (
    <section aria-labelledby="surgeons-title" className="bg-[var(--ice)] py-20 lg:py-28">
      <div className={wrap}>
        <SectionLabel q="O">Our surgeons</SectionLabel>
        <h2 id="surgeons-title" className={cn(h2, 'mt-5 max-w-2xl')}>
          {heading}
        </h2>
        <ul className={cn('mt-12 grid grid-cols-2 gap-4 lg:gap-6', list.length === 3 ? 'lg:grid-cols-3' : 'lg:grid-cols-4')}>
          {list.map((d) => (
            <li key={d.slug}>
              <Link href={`/about/${d.slug}`} className="group relative block">
                <span className="relative block aspect-[4/5] overflow-hidden rounded-[8px] bg-[var(--glass)]">
                  <Image
                    src={d.image}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 25vw, 50vw"
                    className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                </span>
                <span className="mt-4 block text-[18px] font-semibold leading-tight lg:text-[20px]">Dr. {d.name}</span>
                <span className={cn(s.mono, 'mt-1 block text-[12px] text-[var(--teal-strong)]')}>{d.title}</span>
                <span className="mt-2 block text-[14px] text-[var(--ink-soft)] underline-offset-4 group-hover:underline">
                  Read profile
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Reviews() {
  return (
    <section aria-labelledby="reviews-title" className={cn(wrap, 'py-20 lg:py-28')}>
      <div className="grid gap-10 lg:grid-cols-[minmax(0,360px)_1fr] lg:gap-20">
        <div>
          <p className={cn(s.mono, 'text-[13px] text-[var(--teal-strong)]')}>Patient reviews</p>
          <h2 id="reviews-title" className={cn(h2, 'mt-5')}>
            In their words.
          </h2>
          <p className="mt-5 text-[17px] leading-relaxed text-[var(--ink-soft)]">
            Here is what some patients said after their visit.
          </p>
        </div>
        <ul className="columns-1 gap-10 sm:columns-2">
          {reviews.map((r) => (
            <li key={r.author} className="mb-10 break-inside-avoid border-l-2 border-[var(--teal)] pl-5">
              <blockquote className="text-[17px] leading-relaxed">{r.text}</blockquote>
              <p className={cn(s.mono, 'mt-3 text-[12px] text-[var(--ink-soft)]')}>
                {r.author}, {r.date}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Financing() {
  return (
    <section aria-labelledby="financing-title" className={cn(wrap, 'pb-20 lg:pb-28')}>
      <div className="relative overflow-hidden rounded-[14px] bg-gradient-to-br from-[var(--glass)] to-[var(--ice)] p-8 lg:p-14">
        <div className="relative grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <SectionLabel q="A">Paying for care</SectionLabel>
            <h2 id="financing-title" className={cn(h2, 'mt-5 max-w-2xl')}>
              Cost should not stand between you and treatment.
            </h2>
            <p className="mt-5 max-w-2xl text-[17px] leading-relaxed text-[var(--ink-soft)]">
              We work hand in hand with you to get the most from your insurance for covered procedures. CareCredit is
              also available for patients who would like to finance their care.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={`tel:${locations[0].phone}`} className={btnPrimary}>
                Call {formatPhoneNumber(locations[0].phone)}
              </a>
              <Link href="/information/financial-policy" className={cn(btnGhost, 'text-[var(--ink)] hover:bg-white')}>
                Financial policy
              </Link>
            </div>
          </div>
          <a
            href="https://www.carecredit.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="block rounded-[10px] bg-white px-8 py-6 shadow-[0_20px_40px_-30px_rgba(10,46,54,0.6)]"
          >
            <Image src="/logos/carecredit.webp" alt="CareCredit (opens carecredit.com)" width={240} height={36} className="h-9 w-auto" />
          </a>
        </div>
      </div>
    </section>
  );
}

export function Gallery() {
  return (
    <section aria-labelledby="gallery-title" className="pb-20 lg:pb-28">
      <div className={cn(wrap, 'flex items-end justify-between gap-6')}>
        <div>
          <p className={cn(s.mono, 'text-[13px] text-[var(--teal-strong)]')}>Inside our offices</p>
          <h2 id="gallery-title" className={cn(h2, 'mt-5')}>
            A calm place to be looked after.
          </h2>
        </div>
      </div>
      <ul className="mt-10 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-2 lg:mx-auto lg:grid lg:max-w-[1440px] lg:grid-cols-6 lg:overflow-visible lg:px-12">
        {galleryImages.map((g, i) => (
          <li
            key={g.src}
            className={cn(
              'relative aspect-[4/3] w-[78vw] shrink-0 snap-center overflow-hidden rounded-[6px] sm:w-[46vw] lg:w-auto',
              (i === 0 || i === 7) && 'lg:col-span-2 lg:row-span-2 lg:aspect-auto',
            )}
          >
            <Image src={g.src} alt={`${g.alt} photo ${i + 1}`} fill sizes="(min-width: 1024px) 25vw, 78vw" className="object-cover" />
          </li>
        ))}
      </ul>
    </section>
  );
}

