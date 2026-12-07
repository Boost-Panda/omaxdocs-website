import type { Metadata } from 'next';
import Image from 'next/image';

import { PageHeader } from '@/components/site/PageHeader';
import s from '@/components/site/site.module.css';
import { wrap } from '@/components/site/ui';
import Layout from '@/components/website/Layout';
import Locations from '@/components/website/Locations';
import { staff } from '@/lib/staff';
import { cn } from '@/lib/utils';

export const metadata: Metadata = {
  title: 'Meet our staff',
  description: 'The surgeons and staff of Associated Oral & Maxillofacial Surgeons, across our three offices.',
};

const MeetOurStaff = () => {
  return (
    <Layout>
      <main>
        <PageHeader q="A" label="Our team" title="Meet our staff" actions />

        <section aria-label="Staff" className={cn(wrap, 'pt-12 lg:pt-16')}>
          <ul className="grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6">
            {staff.staff.map((member) => (
              <li key={member.name}>
                <span className="relative block aspect-[4/5] overflow-hidden rounded-[8px] bg-[var(--glass)]">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    sizes="(min-width: 1024px) 25vw, 50vw"
                    className="object-cover object-top"
                  />
                </span>
                <span className="mt-4 block text-[18px] font-semibold leading-tight lg:text-[20px]">{member.name}</span>
                <span className={cn(s.mono, 'mt-1 block text-[12px] text-[var(--teal-strong)]')}>{member.title}</span>
              </li>
            ))}
          </ul>
          <p className="mt-12 max-w-[720px] text-[18px] leading-[1.75] text-[var(--ink-soft)]">{staff.description}</p>
        </section>

        <section aria-label="Staff photos" className={cn(wrap, 'grid gap-4 py-12 sm:grid-cols-2 lg:gap-6 lg:py-16')}>
          {staff.photos.map((photo) => (
            <Image
              key={photo}
              src={photo}
              alt="AOMS staff at work"
              width={800}
              height={500}
              sizes="(min-width: 1440px) 660px, (min-width: 640px) 50vw, 100vw"
              className="h-auto w-full rounded-[10px]"
            />
          ))}
        </section>

        <div className={cn(wrap, 'pb-16 lg:pb-24')}>
          <Locations />
        </div>
      </main>
    </Layout>
  );
};

export default MeetOurStaff;
