import { Footer } from '@/components/site/Footer';
import Header from '@/components/site/Header';
import s from '@/components/site/site.module.css';
import { cn } from '@/lib/utils';

const Layout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className={cn(s.root, 'min-h-screen overflow-x-clip')}>
      <Header />
      {children}
      <Footer />
    </div>
  );
};

export default Layout;
