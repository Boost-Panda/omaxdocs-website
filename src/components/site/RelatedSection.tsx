import Link from 'next/link';

import { QuadKey, SectionLabel, wrap } from './ui';

export type RelatedLink = { name: string; href: string; external?: boolean };

const rowClass = 'group flex items-center justify-between gap-4 py-4 text-[19px] font-medium hover:text-[var(--maroon)]';

/** The closing band of a page: a label, a heading and a list of other pages worth reading next. */
export function RelatedSection({
  q,
  label,
  title,
  links,
}: {
  q: QuadKey;
  label: string;
  title: string;
  links: RelatedLink[];
}) {
  return (
    <section aria-labelledby="related-title" className="bg-[var(--ice)] py-16 lg:py-24">
      <div className={wrap}>
        <SectionLabel q={q}>{label}</SectionLabel>
        <h2 id="related-title" className="mt-5 max-w-2xl text-[30px] font-semibold leading-[1.08] tracking-[-0.02em] lg:text-[40px]">
          {title}
        </h2>
        <ul className="mt-10 grid border-t border-[var(--line)] lg:grid-cols-2 lg:gap-x-12">
          {links.map((l) => (
            <li key={l.href} className="border-b border-[var(--line)]">
              {l.external ? (
                <a href={l.href} target="_blank" rel="noopener noreferrer" className={rowClass}>
                  {l.name}
                  <span className="shrink-0 text-[14px] font-semibold text-[var(--teal-strong)] group-hover:text-[var(--maroon)]">
                    Opens in a new tab <span aria-hidden="true">&rarr;</span>
                  </span>
                </a>
              ) : (
                <Link href={l.href} className={rowClass}>
                  {l.name}
                  <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">
                    &rarr;
                  </span>
                </Link>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
