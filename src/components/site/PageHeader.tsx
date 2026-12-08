import Link from 'next/link';

import { companyInfo } from '@/lib/companyInfo';
import { locations } from '@/lib/locations';
import { cn, formatPhoneNumber } from '@/lib/utils';

import s from './site.module.css';
import { btnPrimary, QuadKey, SectionLabel, wrap } from './ui';

type PageHeaderProps = {
  q: QuadKey;
  label: string;
  title: string;
  /** Small line under the title, such as a doctor's title. */
  subtitle?: string;
  /** Paragraph(s) under the title. */
  intro?: React.ReactNode;
  /** Show the appointment button and the call link beside the title. */
  actions?: boolean;
  /** Extra content inside the header, such as a photo. */
  children?: React.ReactNode;
};

/** The header every interior page opens with: section label, the page's one h1, then optional intro and appointment actions. */
export function PageHeader({ q, label, title, subtitle, intro, actions, children }: PageHeaderProps) {
  const office = locations[0];
  const text = (
    <div>
      <SectionLabel q={q}>{label}</SectionLabel>
      <h1 className="mt-5 max-w-4xl text-balance text-[40px] font-semibold leading-[1.02] tracking-[-0.03em] sm:text-[56px] lg:text-[68px]">
        {title}
      </h1>
      {subtitle && <p className={cn(s.mono, 'mt-3 text-[13px] text-[var(--teal-strong)]')}>{subtitle}</p>}
      {intro && <div className="mt-6 max-w-[720px] space-y-4 text-[18px] leading-relaxed">{intro}</div>}
    </div>
  );

  return (
    <header className={cn(wrap, 'pt-10 lg:pt-14')}>
      {actions ? (
        <div className="grid gap-6 lg:grid-cols-[1fr_minmax(0,420px)] lg:items-end lg:gap-16">
          {text}
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            <Link href={companyInfo.mainCTA.href} className={btnPrimary}>
              {companyInfo.mainCTA.name}
            </Link>
            <a href={`tel:${office.phone}`} className={cn(s.mono, 'inline-block py-2.5 text-[13px] underline underline-offset-4')}>
              Call {office.city} {formatPhoneNumber(office.phone)}
            </a>
          </div>
        </div>
      ) : (
        text
      )}
      {children}
    </header>
  );
}
