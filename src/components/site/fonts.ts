import { Martian_Mono, Schibsted_Grotesk } from 'next/font/google';

export const sans = Schibsted_Grotesk({ subsets: ['latin'], weight: ['400', '500', '600', '800'], variable: '--font-site-sans', display: 'swap' });
export const mono = Martian_Mono({ subsets: ['latin'], weight: ['400'], variable: '--font-site-mono', display: 'swap' });
