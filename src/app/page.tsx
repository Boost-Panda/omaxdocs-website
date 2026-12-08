import Link from 'next/link';

import Layout from '@/components/website/Layout';
import { Offices } from '@/components/site/home/Offices';
import Scope from '@/components/site/home/Scope';
import { Financing, Gallery, Reviews, Surgeons, Team } from '@/components/site/home/Sections';
import Surgery from '@/components/site/home/Surgery';
import s from '@/components/site/site.module.css';
import { btnPrimary } from '@/components/site/ui';
import { companyInfo } from '@/lib/companyInfo';
import { locations } from '@/lib/locations';
import { cn, formatPhoneNumber } from '@/lib/utils';

export default function Home() {
  return (
    <Layout>
      <main>
        <section aria-labelledby="hero-title">
          <div className="mx-auto grid max-w-[1440px] gap-6 px-4 pb-8 pt-10 lg:grid-cols-[1fr_minmax(0,420px)] lg:items-end lg:gap-16 lg:px-12 lg:pb-12 lg:pt-14">
            <h1
              id="hero-title"
              className="text-balance text-[40px] font-semibold leading-[1.02] tracking-[-0.03em] sm:text-[56px] lg:text-[76px]"
            >
              Precise surgery. <span className="text-[var(--teal-strong)]">A gentle team.</span>
            </h1>
            <div>
              <p className="text-[17px] leading-relaxed text-[var(--ink-soft)]">
                Oral and maxillofacial surgery for the quad-state area, from wisdom teeth to dental implants, at our
                offices in {locations.map((l) => l.city).join(', ').replace(/, ([^,]*)$/, ' and $1')}.
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
                <Link href={companyInfo.mainCTA.href} className={btnPrimary}>
                  {companyInfo.mainCTA.name}
                </Link>
                <a href={`tel:${locations[0].phone}`} className={cn(s.mono, 'inline-block py-2.5 text-[13px] underline underline-offset-4')}>
                  Call {locations[0].city} {formatPhoneNumber(locations[0].phone)}
                </a>
              </div>
            </div>
          </div>
          <Scope />
        </section>
        <Team />
        <Surgery />
        <Surgeons />
        <Reviews />
        <Financing />
        <Gallery />
        <Offices />
      </main>
    </Layout>
  );
}
