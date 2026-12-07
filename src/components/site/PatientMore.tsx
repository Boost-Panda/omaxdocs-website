'use client';

import { usePathname } from 'next/navigation';

import { navLinks } from '@/lib/navLinks';

import { RelatedSection } from './RelatedSection';

const groups = ['Patient Information', 'Patient Resources'];

/** Every page in the Patient Information and Patient Resources menus, in menu order. */
const patientLinks = groups.flatMap((g) =>
  (navLinks.find((n) => n.name === g)?.children ?? []).flatMap((c) =>
    c.href ? [{ name: c.name, href: c.href, external: c.external }] : [],
  ),
);

/** "More patient information": the sibling pages from the menu, without the page being read. */
export function PatientMore() {
  const path = usePathname().replace(/\/$/, '');
  return (
    <RelatedSection
      q="A"
      label="More patient information"
      title="More patient information."
      links={patientLinks.filter((l) => l.href !== path)}
    />
  );
}
