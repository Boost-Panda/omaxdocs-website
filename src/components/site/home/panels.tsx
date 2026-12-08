import Image from 'next/image';
import Link from 'next/link';

import { companyInfo } from '@/lib/companyInfo';
import { doctors } from '@/lib/doctors';
import { locations } from '@/lib/locations';
import { services } from '@/lib/services';
import { cn, formatPhoneNumber } from '@/lib/utils';

import s from '../site.module.css';
import { QuadKey } from '../ui';

// Service pages that exist on the site, keyed by the service names in lib/services.
export const serviceHref: Record<string, string | undefined> = {
  'Dental Implants and Bone Grafts': '/services/dental-implants',
  'Wisdom Tooth Removal': '/services/wisdom-tooth-removal',
  Sedation: '/services/sedation-dentistry',
  'Lesions & Cancer Of The Mouth': '/services/oral-pathology',
  'Facial Fractures': '/services/facial-fractures',
};

const cityList = locations.map((l) => l.city);

export const QUADS: Record<QuadKey, { title: string; summary: string; photo: string }> = {
  A: {
    title: 'Appointments',
    summary: 'Request a visit, fill in forms ahead of time, or send us a referral.',
    photo: '/site-images/gallery/17.webp',
  },
  O: {
    title: 'Our surgeons',
    summary: `${doctors.length} oral and maxillofacial surgeons, one team.`,
    photo: '/site-images/team-photo.webp',
  },
  M: {
    title: 'Map of offices',
    summary: `${cityList.slice(0, -1).join(', ')} and ${cityList.at(-1)}.`,
    photo: '/site-images/gallery/11.webp',
  },
  S: {
    title: 'Surgery',
    summary: 'Implants, wisdom teeth, sedation, facial injuries and more.',
    photo: '/site-images/gallery/10.webp',
  },
};

const linkRow =
  'group flex items-baseline justify-between gap-4 border-b border-[color:var(--rule)] py-2.5 hover:underline underline-offset-4';

function Appointments() {
  const links = [
    { name: companyInfo.mainCTA.name, href: companyInfo.mainCTA.href },
    { name: 'Patient registration', href: '/patient-resources/patient-registration' },
    { name: 'Referral forms for dentists', href: '/referral-forms' },
    { name: 'Surgical instructions', href: '/patient-resources/surgical-instructions' },
    { name: 'Insurance', href: '/information/insurance' },
  ];
  return (
    <ul className="grid max-w-xl text-[15px]">
      {links.map((l) => (
        <li key={l.href}>
          <Link href={l.href} className={linkRow}>
            <span className="font-medium">{l.name}</span>
            <span className={cn(s.mono, 'text-[11px] opacity-60 group-hover:opacity-100')}>open</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

function Surgeons() {
  return (
    <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:max-w-3xl">
      {doctors.map((d) => (
        <li key={d.slug}>
          <Link href={`/about/${d.slug}`} className="group block">
            <span className="relative block aspect-[4/5] overflow-hidden rounded-[6px] bg-[var(--glass)]">
              <Image
                src={d.image}
                alt=""
                fill
                sizes="(min-width: 1024px) 180px, 45vw"
                className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.04]"
              />
            </span>
            <span className="mt-2 block text-[14px] font-semibold leading-tight">Dr. {d.name}</span>
            <span className={cn(s.mono, 'text-[11px] opacity-70')}>{d.title}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

function Offices() {
  return (
    <ul className="grid gap-5 sm:grid-cols-3 lg:max-w-3xl">
      {locations.map((l) => (
        <li key={l.name} className="text-[14px] leading-relaxed">
          <p className="text-[16px] font-semibold">{l.name}</p>
          <p className="opacity-80">{l.street}</p>
          <p className="opacity-80">
            {l.city}, {l.state} {l.zip}
          </p>
          <a href={`tel:${l.phone}`} className={cn(s.mono, '-mb-2 inline-block py-2 text-[12px] underline underline-offset-4')}>
            {formatPhoneNumber(l.phone)}
          </a>
        </li>
      ))}
    </ul>
  );
}

function Surgery() {
  return (
    <ul className="grid gap-x-8 sm:grid-cols-2 lg:max-w-2xl">
      {services.map((sv) => {
        const href = serviceHref[sv.name];
        return (
          <li key={sv.name} className="border-b border-[color:var(--rule)] py-2.5 text-[15px] font-medium">
            {href ? (
              <Link href={href} className="underline-offset-4 hover:underline">
                {sv.name}
              </Link>
            ) : (
              <a href="#surgery" className="underline-offset-4 hover:underline">
                {sv.name}
              </a>
            )}
          </li>
        );
      })}
    </ul>
  );
}

export function QuadDetail({ q }: { q: QuadKey }) {
  switch (q) {
    case 'A':
      return <Appointments />;
    case 'O':
      return <Surgeons />;
    case 'M':
      return <Offices />;
    case 'S':
      return <Surgery />;
  }
}
