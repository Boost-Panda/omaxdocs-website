import type { Metadata } from 'next';

import { PageHeader } from '@/components/site/PageHeader';
import { btnPrimary, wrap } from '@/components/site/ui';
import Layout from '@/components/website/Layout';
import Locations from '@/components/website/Locations';
import { locations } from '@/lib/locations';
import { cn, formatPhoneNumber } from '@/lib/utils';

export const metadata: Metadata = {
  title: 'Patient registration',
  description: 'Pre-register as a new patient with the secure online registration form for the office you will visit.',
};

const PatientRegistration = () => {
  return (
    <Layout>
      <main>
        <PageHeader
          q="A"
          label="Patient resources"
          title="Patient registration."
          intro={
            <>
              <p>
                You may pre-register with our office by utilizing the convenience of our secure online Patient
                Registration Form. This user-friendly form ensures your data remains safeguarded throughout the process.
                Once you have diligently filled out all necessary fields, kindly press the Submit button positioned at the
                bottom to seamlessly share your information with us.
              </p>
              <p>
                Rest assured that upon your first visit to our office, we will already have your completed form readily
                available for your signature, saving you valuable time and effort. At our practice, we prioritize
                protecting the security and privacy of every patient’s personal data as if it were our own. Hence, we have
                implemented stringent measures to ensure its complete confidentiality.
              </p>
            </>
          }
        />
        <div className={cn(wrap, 'pt-12 lg:pt-16')}>
          <h2 className="text-[24px] font-semibold tracking-[-0.01em]">Choose the office you will visit</h2>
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
                {l.registrationForm && (
                  <a href={l.registrationForm} target="_blank" rel="noopener noreferrer" className={btnPrimary}>
                    Open {l.name} registration form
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

export default PatientRegistration;
