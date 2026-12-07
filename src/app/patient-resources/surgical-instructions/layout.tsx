import type { Metadata } from 'next';
import PageShell from '@/components/site/PageShell';

export const metadata: Metadata = {
  title: "Surgical Instructions",
  description: "Instructions to follow before and after oral surgery.",
};

export default function MdxLayout({ children }: { children: React.ReactNode }) {
  return (
    <PageShell mdx q="S" label="Surgical instructions" title="Surgical Instructions">
      {children}
    </PageShell>
  );
}
