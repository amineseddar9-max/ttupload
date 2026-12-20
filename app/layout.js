import './globals.css';
import { Bricolage_Grotesque, IBM_Plex_Sans_Arabic } from 'next/font/google';
import { Provider } from '@/lib/app';
import Shell from '@/components/Shell';
const f = Bricolage_Grotesque({ subsets: ['latin'], variable: '--f' });
const fa = IBM_Plex_Sans_Arabic({ subsets: ['arabic'], weight: ['400', '600'], variable: '--fa' });
export const metadata = { title: 'TTupload', description: 'Send a file. Get a link.' };
export default function Root({ children }) {
  return (<html lang="en" suppressHydrationWarning className={`${f.variable} ${fa.variable}`}><body><Provider><Shell>{children}</Shell></Provider></body></html>);
}
