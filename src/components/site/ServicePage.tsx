'use client';

import { usePathname } from 'next/navigation';

import { cn } from '@/lib/utils';

import { HeaderPhoto } from './HeaderPhoto';
import { PageHeader } from './PageHeader';
import { Prose } from './Prose';
import { findService, relatedServices, servicePhoto } from './services';
import { RelatedSection } from './RelatedSection';
import { wrap } from './ui';

/** A service page: header with the service name and appointment action, the MDX body, then related services. */
export function ServicePage({ children }: { children: React.ReactNode }) {
  const service = findService(usePathname());
  if (!service) return <Prose>{children}</Prose>;

  const photo = servicePhoto(service.name);
  const related = relatedServices(service);

  return (
    <main>
      <PageHeader q="S" label={service.group ?? 'Services'} title={service.name} actions>
        {photo && <HeaderPhoto src={photo} />}
      </PageHeader>

      <div className={cn(wrap, 'py-12 lg:py-20')}>
        <div className="max-w-[720px]">
          <Prose hideTitle>{children}</Prose>
        </div>
      </div>

      <RelatedSection q="S" label={related.label} title="Related services." links={related.links} />
    </main>
  );
}
