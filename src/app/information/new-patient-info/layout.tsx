import type { Metadata } from 'next';
import PageShell from '@/components/site/PageShell';

export const metadata: Metadata = {
  title: "What To Expect During Your First Visit",
  description: "What happens at a first consultation, what to bring to your appointment, and how X-rays and 3D scans are used.",
};

export default function MdxLayout({ children }: { children: React.ReactNode }) {
  return (
    <PageShell mdx q="A" label="Your first visit" title="What To Expect During Your First Visit">
      {children}
    </PageShell>
  );
}
