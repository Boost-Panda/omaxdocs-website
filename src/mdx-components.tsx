import type { ComponentProps } from 'react';

import Link from 'next/link';
import type { MDXComponents } from 'mdx/types';

// Each page header owns the one <h1>, so MDX "# Title" lines render as <h2>. See Prose for how the first one is hidden.
export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    h1: (props: ComponentProps<'h1'>) => <h2 data-mdx-title="" {...props} />,
    a: ({ href = '', ...props }: ComponentProps<'a'>) =>
      href.startsWith('/') ? (
        <Link href={href} {...props} />
      ) : (
        <a href={href} target="_blank" rel="noopener noreferrer" {...props} />
      ),
    ...components,
  };
}
