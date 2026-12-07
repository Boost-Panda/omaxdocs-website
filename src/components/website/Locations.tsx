import { OfficeList } from '@/components/site/home/Offices';
import s from '@/components/site/site.module.css';
import { SectionLabel } from '@/components/site/ui';

/** The offices as a block inside a page's content. The homepage and service pages use the full-width `Offices` section. */
export default function Locations() {
  return (
    <section aria-labelledby="locations-title" className={s.root}>
      <SectionLabel q="M">Map of offices</SectionLabel>
      <h2 id="locations-title" className="mt-4 text-[30px] font-semibold leading-[1.1] tracking-[-0.02em] lg:text-[40px]">
        Three offices across the quad-state area.
      </h2>
      <OfficeList className="mt-8" />
    </section>
  );
}
