import type { Metadata } from 'next';

import { PageHeader } from '@/components/site/PageHeader';
import { btnPrimary, wrap } from '@/components/site/ui';
import Layout from '@/components/website/Layout';
import Locations from '@/components/website/Locations';
import { locations } from '@/lib/locations';
import { cn, formatPhoneNumber } from '@/lib/utils';

export const metadata: Metadata = {
  title: 'Referral forms',
  description: 'Dentists can refer patients to any of our three offices with our secure online referral form.',
};

const ReferralForms = () => {
  return (
    <Layout>
      <main>
        <PageHeader
          q="O"
          label="Referring dentists"
          title="Referral forms."
          intro={
            <p>
              You may refer patients to our office by filling out our secure online Referral Form. After you have
              completed the form, please make sure to press the Submit button at the bottom to automatically send us
              your information. The security and privacy of patient data is one of our primary concerns and we have
              taken every precaution to protect it.
            </p>
          }
        />
        <div className={cn(wrap, 'pt-12 lg:pt-16')}>
          <h2 className="text-[24px] font-semibold tracking-[-0.01em]">Choose the office you are referring to</h2>
          <ul className="mt-6 border-t border-[var(--line)]">
            {locations.map((l) => (
              <li
                key={l.name}
                className="flex flex-col gap-4 border-b border-[var(--line)] py-6 md:flex-row md:items-center md:justify-between"
              >
                <div>
                  <h3 className="text-[22px] font-semibold">{l.name}</h3>
                  <a href={`tel:${l.phone}`} className="-my-1 inline-block py-2 text-[15px] underline underline-offset-4">
                    {formatPhoneNumber(l.phone)}
                  </a>
                </div>
                {l.referralForm && (
                  <a href={l.referralForm} target="_blank" rel="noopener noreferrer" className={btnPrimary}>
                    Open {l.name} referral form
                  </a>
                )}
              </li>
            ))}
          </ul>
          <p className="mt-8 max-w-[720px] leading-relaxed">
            If you have any questions or concerns, please do not hesitate to contact us at any of our three locations. We
            are more than happy to assist you in any way possible.
          </p>
        </div>
        <div className={cn(wrap, 'py-16 lg:py-24')}>
          <Locations />
        </div>
      </main>
    </Layout>
  );
};

export default ReferralForms;
