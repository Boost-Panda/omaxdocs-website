import type { Metadata } from 'next';
import localFont from 'next/font/local';
import './globals.css';
import { mono, sans } from '@/components/site/fonts';
import SiteNoticeDialog from '@/components/website/SiteNoticeDialog';

const geistSans = localFont({
  src: './fonts/GeistVF.woff',
  variable: '--font-geist-sans',
  weight: '100 900',
});
const geistMono = localFont({
  src: './fonts/GeistMonoVF.woff',
  variable: '--font-geist-mono',
  weight: '100 900',
});

const siteName = 'Associated Oral & Maxillofacial Surgeons';

export const metadata: Metadata = {
  title: { default: siteName, template: `%s | ${siteName}` },
  description: 'Excellence in Oral & Maxillofacial Surgery',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} ${sans.variable} ${mono.variable} antialiased`}>
        {children}
        <SiteNoticeDialog />
      </body>
    </html>
  );
}
