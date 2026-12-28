import type { Metadata } from 'next';
import { Inter, Barlow_Condensed, Cormorant_Garamond } from 'next/font/google';
import './globals.css';
import { SmoothScroll } from '@/components/SmoothScroll';
import { LanguageProvider } from '@/components/LanguageProvider';
export const metadata: Metadata = { title: 'Rafi Budiansyah — Digital Developer', description: 'Digital experiences that inspire.' };
const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const barlow = Barlow_Condensed({ subsets: ['latin'], weight: ['600','700','800'], variable: '--font-barlow' });
const cormorant = Cormorant_Garamond({ subsets: ['latin'], weight: ['500','600'], variable: '--font-cormorant' });
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="id" suppressHydrationWarning><head><script dangerouslySetInnerHTML={{__html:`try{document.documentElement.dataset.theme=localStorage.getItem('rafi-theme')||'dark';document.documentElement.lang=localStorage.getItem('rafi-language')||'id'}catch(e){document.documentElement.dataset.theme='dark';document.documentElement.lang='id'}`}} /></head><body className={`${inter.variable} ${barlow.variable} ${cormorant.variable}`}><LanguageProvider><SmoothScroll />{children}<div className="grain" /></LanguageProvider></body></html>; }
