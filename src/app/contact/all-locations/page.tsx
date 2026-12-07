import type { Metadata } from 'next';

import { PageHeader } from '@/components/site/PageHeader';
import { wrap } from '@/components/site/ui';
import Layout from '@/components/website/Layout';
import Locations from '@/components/website/Locations';
import { cn } from '@/lib/utils';

export const metadata: Metadata = {
  title: 'All locations',
  description: 'Addresses, phone numbers and opening hours for our three offices in Maryland and West Virginia.',
};

const AllLocations = () => {
  return (
    <Layout>
      <main>
        <PageHeader
          q="M"
          label="Locations"
          title="All locations."
          intro={
            <p>
              Our oral surgery practice is proud to serve in multiple locations. Click on the location nearest you to
              schedule an appointment.
            </p>
          }
          actions
        />
        <div className={cn(wrap, 'py-16 lg:py-24')}>
          <Locations />
        </div>
      </main>
    </Layout>
  );
};

export default AllLocations;
