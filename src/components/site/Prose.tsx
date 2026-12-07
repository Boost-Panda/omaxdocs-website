import { cn } from '@/lib/utils';

import p from './prose.module.css';

/** Reading column for MDX content. `hideTitle` drops the MDX's first heading when the page header shows the title. */
export function Prose({ children, hideTitle }: { children: React.ReactNode; hideTitle?: boolean }) {
  return <div className={cn(p.prose, hideTitle && p.hideTitle)}>{children}</div>;
}
