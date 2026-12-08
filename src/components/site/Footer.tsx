import Image from 'next/image';
import Link from 'next/link';

import { companyInfo } from '@/lib/companyInfo';
import { navLinks } from '@/lib/navLinks';
import { cn } from '@/lib/utils';

import s from './site.module.css';
import { btnPrimary } from './ui';

const footerGroups = navLinks.filter((n) => n.children && n.name !== 'Services');

export function Footer() {
  return (
    <footer className={cn(s.onDark, 'bg-[var(--deeper)] text-white')}>
      <div className="mx-auto max-w-[1440px] px-4 py-16 lg:px-12 lg:py-24">
        <div className="grid gap-10 border-b border-white/15 pb-14 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <h2 className="max-w-2xl text-[34px] font-semibold leading-[1.08] tracking-[-0.02em] lg:text-[56px]">
              Ready when you are.
            </h2>
            <p className="mt-4 max-w-xl text-[17px] leading-relaxed text-white/75">
              Request an appointment online, or call the office nearest you. Questions first? Use the contact form.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href={companyInfo.mainCTA.href} className={btnPrimary}>
              {companyInfo.mainCTA.name}
            </Link>
            <Link href={companyInfo.contactForm} className="inline-flex items-center rounded-full border border-white/40 px-6 py-3 text-[15px] font-semibold hover:bg-white/10">
              Contact form
            </Link>
          </div>
        </div>

        <div className="grid gap-10 pt-14 sm:grid-cols-2 lg:grid-cols-[1.3fr_repeat(4,1fr)]">
          <div>
            <Image src="/logos/logo-white.png" alt="" width={96} height={91} className="h-24 w-auto" />
            <p className="mt-4 max-w-xs text-[14px] leading-relaxed text-white/70">{companyInfo.name}</p>
            <p className="mt-2 flex gap-4 text-[14px] font-semibold text-[var(--teal-light)]">
              {companyInfo.social.facebook && (
                <a href={companyInfo.social.facebook} target="_blank" rel="noopener noreferrer" className="inline-block py-2.5 underline underline-offset-4">
                  Facebook
                </a>
              )}
              {companyInfo.social.instagram && (
                <a href={companyInfo.social.instagram} target="_blank" rel="noopener noreferrer" className="inline-block py-2.5 underline underline-offset-4">
                  Instagram
                </a>
              )}
            </p>
          </div>
          {footerGroups.map((g) => (
            <nav key={g.name} aria-label={g.name}>
              <p className={cn(s.mono, 'text-[12px] text-[var(--teal-light)]')}>{g.name}</p>
              <ul className="mt-3 text-[14px] text-white/80">
                {g.children!.map((c) =>
                  c.href ? (
                    <li key={c.name}>
                      <Link href={c.href} className="inline-block py-1.5 underline-offset-4 hover:text-white hover:underline">
                        {c.name}
                      </Link>
                    </li>
                  ) : null,
                )}
              </ul>
            </nav>
          ))}
        </div>
        <p className="mt-10 flex flex-wrap gap-x-6 text-[13px] text-white/55">
          <span className="py-2">Copyright {new Date().getFullYear()} {companyInfo.name}</span>
          <Link href="/privacy-policy" className="inline-block py-2 hover:text-white">Privacy policy</Link>
          <Link href="/terms" className="inline-block py-2 hover:text-white">Terms</Link>
          <Link href="/accessibility-statement" className="inline-block py-2 hover:text-white">Accessibility</Link>
        </p>
      </div>
    </footer>
  );
}
