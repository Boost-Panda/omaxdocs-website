import type { Metadata } from 'next';

import { PageHeader } from '@/components/site/PageHeader';
import { wrap } from '@/components/site/ui';
import Layout from '@/components/website/Layout';
import Locations from '@/components/website/Locations';
import { companyInfo } from '@/lib/companyInfo';
import { cn } from '@/lib/utils';

export const metadata: Metadata = {
  title: 'Contact us',
  description: 'Send a message to our office, or find the phone number of the office nearest you.',
};

const ContactInfo = () => {
  return (
    <Layout>
      <main>
        <PageHeader q="A" label="Contact" title="Contact us." />
        <div className={cn(wrap, 'pt-10 lg:pt-14')}>
          <iframe
            src={companyInfo.contactForm}
            width="100%"
            className="h-[60rem] rounded-[10px] border border-[var(--line)] bg-white md:h-[44rem]"
            id="myIframe"
            title="Contact form"
          ></iframe>
        </div>
        <div className={cn(wrap, 'py-16 lg:py-24')}>
          <Locations />
        </div>
      </main>
    </Layout>
  );
};

export default ContactInfo;
