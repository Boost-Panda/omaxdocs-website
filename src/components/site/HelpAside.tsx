import Image from 'next/image';

import { locations } from '@/lib/locations';
import { staff } from '@/lib/staff';
import { cn, formatPhoneNumber } from '@/lib/utils';

import s from './site.module.css';

const coordinator = staff.staff.find((p) => p.title === 'Insurance Coordinator');

const card = 'rounded-[10px] border border-[var(--line)] bg-white p-6';
const heading = cn(s.mono, 'text-[13px] text-[var(--teal-strong)]');

/** Beside the text of a page: who to call. Billing pages add the insurance coordinator and CareCredit. */
export function HelpAside({ billing }: { billing?: boolean }) {
  return (
    <aside aria-label="Contact" className="space-y-6 lg:sticky lg:top-24">
      {billing && (
        <>
          {coordinator && (
            <div className={card}>
              <p className={heading}>Insurance questions</p>
              <div className="mt-4 flex items-center gap-4">
                <Image src={coordinator.image} alt="" width={64} height={64} className="h-16 w-16 rounded-full object-cover object-top" />
                <p>
                  <span className="block text-[18px] font-semibold">{coordinator.name}</span>
                  <span className="text-[15px] text-[var(--ink-soft)]">{coordinator.title}</span>
                </p>
              </div>
            </div>
          )}
          <a
            href="https://www.carecredit.com/"
            target="_blank"
            rel="noopener noreferrer"
            className={cn(card, 'block hover:border-[var(--maroon)]')}
          >
            <span className={heading}>Financing</span>
            <Image src="/logos/carecredit.webp" alt="CareCredit (opens carecredit.com)" width={240} height={36} className="mt-4 h-9 w-auto" />
          </a>
        </>
      )}
      <div className={card}>
        <p className={heading}>Questions? Call an office</p>
        <ul className="mt-4 divide-y divide-[var(--line)]">
          {locations.map((l) => (
            <li key={l.name} className="flex items-baseline justify-between gap-4 py-3">
              <span className="text-[16px]">{l.name}</span>
              <a href={`tel:${l.phone}`} className="inline-block py-1.5 text-[16px] font-semibold underline-offset-4 hover:text-[var(--maroon)] hover:underline">
                {formatPhoneNumber(l.phone)}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
}
