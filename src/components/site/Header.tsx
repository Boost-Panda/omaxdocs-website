'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';

import { companyInfo } from '@/lib/companyInfo';
import { navLinks } from '@/lib/navLinks';
import { NavLink } from '@/lib/types';
import { cn } from '@/lib/utils';

import s from './site.module.css';
import { btnPrimary, PlusIcon } from './ui';

function ItemLink({ link, className }: { link: NavLink; className?: string }) {
  if (!link.href) return <span className={className}>{link.name}</span>;
  return (
    <Link
      href={link.href}
      className={className}
      {...(link.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
    >
      {link.name}
    </Link>
  );
}

/** Children of a menu item; nested groups (Services) become labelled columns. */
function MenuBody({ items }: { items: NavLink[] }) {
  const loose = items.filter((i) => !i.children);
  const groups = items.filter((i) => i.children);
  const row = 'block rounded-[4px] px-2 py-1.5 text-[14px] hover:bg-[var(--ice)]';
  return (
    <div className={cn('grid gap-6', groups.length > 0 && 'lg:grid-cols-3')}>
      {loose.length > 0 && (
        <ul>
          {loose.map((l) => (
            <li key={l.name}>
              <ItemLink link={l} className={row} />
            </li>
          ))}
        </ul>
      )}
      {groups.map((g) => (
        <div key={g.name}>
          <p className={cn(s.mono, 'mb-1 px-2 text-[11px] text-[var(--teal-strong)]')}>{g.name}</p>
          <ul>
            {g.children!.map((l) => (
              <li key={l.name}>
                <ItemLink link={l} className={row} />
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

export default function Header() {
  const [open, setOpen] = useState<string | null>(null);
  const [mobile, setMobile] = useState(false);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const close = (e: Event) => {
      if (e instanceof KeyboardEvent ? e.key === 'Escape' : !navRef.current?.contains(e.target as Node)) {
        setOpen(null);
      }
    };
    document.addEventListener('pointerdown', close);
    document.addEventListener('keydown', close);
    return () => {
      document.removeEventListener('pointerdown', close);
      document.removeEventListener('keydown', close);
    };
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--line)] bg-[rgba(245,250,251,0.9)] backdrop-blur-md">
      <div className="mx-auto flex h-[72px] max-w-[1440px] items-center gap-6 px-4 lg:px-12">
        <Link href="/" className="flex items-center gap-3">
          <Image src="/logos/logo.webp" alt="" width={44} height={42} className="h-11 w-auto" priority />
          <span className="text-[15px] font-semibold leading-tight">
            Associated Oral &amp;
            <br />
            Maxillofacial Surgeons
          </span>
        </Link>

        <nav ref={navRef} aria-label="Main" className="ml-auto hidden xl:block">
          <ul className="flex items-center gap-1">
            {navLinks.slice(1).map((link) =>
              link.children ? (
                <li key={link.name} className="relative">
                  <button
                    type="button"
                    aria-expanded={open === link.name}
                    onClick={() => setOpen(open === link.name ? null : link.name)}
                    className="flex items-center gap-1.5 rounded-full px-3 py-2 text-[14px] font-medium hover:bg-[var(--ice)]"
                  >
                    {link.name}
                    <PlusIcon
                      className={cn('h-2.5 w-2.5 text-[var(--teal)] transition-transform', open === link.name && 'rotate-45')}
                    />
                  </button>
                  {open === link.name && (
                    <div
                      className={cn(
                        'absolute top-full mt-2 rounded-[10px] border border-[var(--line)] bg-white p-3 shadow-[0_18px_40px_-24px_rgba(10,46,54,0.5)]',
                        link.children.some((c) => c.children) ? 'right-[-200px] w-[620px]' : 'left-0 w-60',
                      )}
                    >
                      <MenuBody items={link.children} />
                    </div>
                  )}
                </li>
              ) : (
                <li key={link.name}>
                  <ItemLink link={link} className="block rounded-full px-3 py-2 text-[14px] font-medium hover:bg-[var(--ice)]" />
                </li>
              ),
            )}
          </ul>
        </nav>

        <Link href={companyInfo.mainCTA.href} className={cn(btnPrimary, 'ml-auto hidden py-2.5 sm:inline-flex xl:ml-2')}>
          {companyInfo.mainCTA.name}
        </Link>

        <button
          type="button"
          aria-expanded={mobile}
          aria-controls="site-mobile-menu"
          onClick={() => setMobile(!mobile)}
          className="ml-auto grid h-11 w-11 place-items-center rounded-full border border-[var(--line)] sm:ml-0 xl:hidden"
        >
          <span className="sr-only">{mobile ? 'Close menu' : 'Open menu'}</span>
          <PlusIcon className={cn('h-4 w-4 text-[var(--teal-strong)] transition-transform', mobile && 'rotate-45')} />
        </button>
      </div>

      {mobile && (
        <nav
          id="site-mobile-menu"
          aria-label="Main"
          className="max-h-[calc(100svh-72px)] overflow-y-auto border-t border-[var(--line)] bg-[var(--paper)] px-4 pb-8 xl:hidden"
        >
          <ul className="divide-y divide-[var(--line)]">
            {navLinks.map((link) => (
              <li key={link.name}>
                {link.children ? (
                  <details className="group py-1">
                    <summary className="flex cursor-pointer list-none items-center justify-between py-3 text-[17px] font-medium">
                      {link.name}
                      <PlusIcon className="text-[var(--teal)] transition-transform group-open:rotate-45" />
                    </summary>
                    <div className="pb-3">
                      <MenuBody items={link.children} />
                    </div>
                  </details>
                ) : (
                  <ItemLink link={link} className="block py-4 text-[17px] font-medium" />
                )}
              </li>
            ))}
          </ul>
          <Link href={companyInfo.mainCTA.href} className={cn(btnPrimary, 'mt-6 w-full sm:hidden')}>
            {companyInfo.mainCTA.name}
          </Link>
        </nav>
      )}
    </header>
  );
}
