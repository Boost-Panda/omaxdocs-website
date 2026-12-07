import Layout from '@/components/website/Layout';
import Locations from '@/components/website/Locations';
import { cn } from '@/lib/utils';

import { HeaderPhoto } from './HeaderPhoto';
import { HelpAside } from './HelpAside';
import { PageHeader } from './PageHeader';
import { PatientMore } from './PatientMore';
import { Prose } from './Prose';
import { QuadKey, wrap } from './ui';

type PageShellProps = {
  q: QuadKey;
  label: string;
  title: string;
  /** Extra content under the text, such as a button row or a card grid. */
  after?: React.ReactNode;
  /** Set when the children are MDX that starts with its own "# Title" line. */
  mdx?: boolean;
  /** A real photo that fits the page, shown under the header. */
  photo?: string;
  /** Insurance and payment pages: the side column adds the insurance coordinator and CareCredit. */
  billing?: boolean;
  children: React.ReactNode;
};

/** A patient page: header with appointment actions, the text beside a contact column, more patient pages, then the offices. */
export default function PageShell({ q, label, title, after, mdx, photo, billing, children }: PageShellProps) {
  return (
    <Layout>
      <main>
        <PageHeader q={q} label={label} title={title} actions>
          {photo && <HeaderPhoto src={photo} />}
        </PageHeader>
        <div
          className={cn(
            wrap,
            'grid gap-12 pb-12 pt-10 lg:grid-cols-[minmax(0,720px)_minmax(0,380px)] lg:justify-between lg:pb-20 lg:pt-14',
          )}
        >
          <div>
            <Prose hideTitle={mdx}>{children}</Prose>
            {after}
          </div>
          <HelpAside billing={billing} />
        </div>
        <PatientMore />
        <div className={cn(wrap, 'py-12 lg:py-20')}>
          <Locations />
        </div>
      </main>
    </Layout>
  );
}
