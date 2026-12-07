import { navLinks } from '@/lib/navLinks';
import { services } from '@/lib/services';

export type ServiceLink = { name: string; href: string; group?: string };

const servicesMenu = navLinks.find((n) => n.name === 'Services')?.children ?? [];

/** Every service page in menu order, with the menu group it sits under (Sedation has none). */
export const serviceLinks: ServiceLink[] = servicesMenu.flatMap((item) =>
  item.children
    ? item.children.flatMap((c) => (c.href ? [{ name: c.name, href: c.href, group: item.name }] : []))
    : item.href
      ? [{ name: item.name, href: item.href }]
      : [],
);

export const findService = (pathname: string) => serviceLinks.find((l) => l.href === pathname.replace(/\/$/, ''));

/** Pages in the same group; a page with no group mates gets the first few from other groups. */
export function relatedServices(current: ServiceLink) {
  const mates = current.group ? serviceLinks.filter((l) => l.group === current.group && l.href !== current.href) : [];
  if (mates.length > 0) return { label: `More in ${current.group}`, links: mates };
  return { label: 'More services', links: serviceLinks.filter((l) => l.group !== current.group).slice(0, 4) };
}

/** The practice's own photo for a service, when lib/services.tsx has one for it. */
export const servicePhoto = (name: string) =>
  services.find((sv) => name.toLowerCase().startsWith(sv.name.toLowerCase()))?.image;
