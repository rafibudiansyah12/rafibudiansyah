import type { Metadata } from 'next';
import { Inter, Barlow_Condensed, Cormorant_Garamond } from 'next/font/google';
import './globals.css';
import { SmoothScroll } from '@/components/SmoothScroll';
export const metadata: Metadata = { title: 'Rafi Budiansyah — Digital Developer', description: 'Digital experiences that inspire.' };
const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const barlow = Barlow_Condensed({ subsets: ['latin'], weight: ['600','700','800'], variable: '--font-barlow' });
const cormorant = Cormorant_Garamond({ subsets: ['latin'], weight: ['500','600'], variable: '--font-cormorant' });
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en" suppressHydrationWarning><head><script dangerouslySetInnerHTML={{__html:`try{document.documentElement.dataset.theme=localStorage.getItem('rafi-theme')||'dark'}catch(e){document.documentElement.dataset.theme='dark'}`}} /></head><body className={`${inter.variable} ${barlow.variable} ${cormorant.variable}`}><SmoothScroll />{children}<div className="grain" /></body></html>; }
