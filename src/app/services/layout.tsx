import { Offices } from '@/components/site/home/Offices';
import { ServicePage } from '@/components/site/ServicePage';
import Layout from '@/components/website/Layout';

export default function MdxLayout({ children }: { children: React.ReactNode }) {
  return (
    <Layout>
      <ServicePage>{children}</ServicePage>
      <Offices />
    </Layout>
  );
}
