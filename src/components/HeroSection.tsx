'use client';
import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { portfolio } from '@/data/portfolio';
import { AnimatedStars } from './AnimatedStars';
import { useLanguage } from './LanguageProvider';

const roleKeys = [['role.web'], ['role.design'], ['role.content']];

export function HeroSection({ onContact }: { onContact: () => void }) {
  const { t } = useLanguage();
  const [role, setRole] = useState(0);
  const [paused, setPaused] = useState(false);
  useEffect(() => { if (paused) return; const timer = setInterval(() => setRole((value) => (value + 1) % roleKeys.length), 3200); return () => clearInterval(timer); }, [paused]);
  const currentRole = t(roleKeys[role][0]);

  return <section id="top" className="relative flex min-h-0 flex-col items-start gap-3.5 overflow-hidden pt-20 pb-8 lg:h-[100svh] lg:min-h-[600px] lg:max-h-[820px] lg:justify-between lg:pt-[76px] lg:pb-5">
    <AnimatedStars />
    <div className="relative z-10 mx-auto flex w-full max-w-[1280px] flex-col items-start gap-4 px-4 md:px-6 lg:min-h-0 lg:flex-1 lg:justify-between lg:px-8">
      <motion.div initial={{ opacity: 0, y: 24, scale: .985 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ delay: 1.05, duration: .8, ease: [.22, 1, .36, 1] }} className="pointer-events-none relative order-first mx-auto my-0 h-[250px] w-full max-w-[260px] shrink-0 overflow-hidden z-0 sm:h-[290px] sm:max-w-[300px] lg:absolute lg:bottom-0 lg:right-[14%] lg:order-none lg:h-[82svh] lg:max-h-[680px] lg:w-auto lg:max-w-none lg:overflow-visible xl:right-[16%]">
        <motion.div animate={{ rotate: 360 }} transition={{ duration: 35, repeat: Infinity, ease: 'linear' }} className="absolute left-1/2 top-[23%] h-[58%] w-[88%] -translate-x-1/2 rounded-full hero-orb" />
        <motion.div animate={{ rotate: -360 }} transition={{ duration: 28, repeat: Infinity, ease: 'linear' }} className="absolute left-1/2 top-[31%] h-[43%] w-[66%] -translate-x-1/2 rounded-[48%] border border-[color:var(--line)]" />
        <div className="absolute left-1/2 top-[25%] h-[63%] w-[82%] -translate-x-1/2 rounded-full bg-[radial-gradient(circle_at_50%_38%,color-mix(in_srgb,var(--silver)_34%,transparent),transparent_42%),radial-gradient(circle_at_50%_65%,color-mix(in_srgb,#8ea8d5_24%,transparent),transparent_68%)]" />
        <img src="/images/hero-portrait.jpg" alt="Rafi Budiansyah" className="absolute inset-0 z-[2] h-full w-full object-cover object-top lg:object-contain lg:object-bottom [mask-image:radial-gradient(ellipse_at_50%_42%,black_54%,transparent_92%),linear-gradient(to_top,transparent_0%,black_18%)] [mask-composite:intersect]" />
        <div className="absolute right-[20%] top-[18%] h-[25%] w-[28%] rounded-full border border-[color:var(--silver)]/25 bg-[color:var(--silver)]/10 backdrop-blur-md" />
        <div className="absolute bottom-0 left-1/2 z-[3] h-[24%] w-[92%] -translate-x-1/2 bg-gradient-to-t from-[color:var(--ink)] via-[color:var(--ink)]/55 to-transparent" />
      </motion.div>
      <span className="pointer-events-none absolute right-[12%] top-[38%] z-10 text-3xl text-[color:var(--silver)] animate-pulse md:text-4xl">✦</span>
      <span className="pointer-events-none absolute bottom-[31%] right-[31%] z-10 text-lg text-[color:var(--silver)]/80 animate-pulse">✦</span>

      <motion.div initial={{ opacity: 0, y: 36 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.12, duration: .85, ease: [.22, 1, .36, 1] }} onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} className="relative z-10 flex min-h-0 w-full flex-col justify-center gap-4 md:gap-5 lg:flex-1">
        <div className="display min-h-[4.2rem] whitespace-nowrap text-center text-[clamp(1.9rem,8vw,2.6rem)] leading-[1.0] lg:text-left md:min-h-[5.5rem] md:text-[clamp(2.4rem,5.2vw,5.2rem)]">
          <AnimatePresence mode="wait"><motion.div key={role} initial={{ y: 40, opacity: 0, filter: 'blur(10px)' }} animate={{ y: 0, opacity: 1, filter: 'blur(0px)' }} exit={{ y: -40, opacity: 0, filter: 'blur(10px)' }} transition={{ duration: .62, ease: [.22, 1, .36, 1] }}><span className="hero-role-gradient">{currentRole}</span></motion.div></AnimatePresence>
        </div>
        <div className="flex max-w-md flex-col gap-4 lg:hidden"><p className="text-sm leading-relaxed text-[color:var(--ash)]">{t('hero.intro')}</p><div className="flex flex-wrap gap-3"><a href="#work" className="button-shine inline-flex items-center gap-3 rounded-md px-5 py-3 text-[11px] font-semibold tracking-[.1em]">{t('hero.view')} <ArrowUpRight size={15} /></a><a href="/resume.pdf" className="inline-flex items-center gap-2 text-[12px] tracking-[.12em] text-[color:var(--ash)]">{t('hero.resume')} <ArrowDown size={14} /></a></div></div>
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.42 }} className="relative z-10 mt-2 flex w-full shrink-0 items-center justify-between rounded-xl border border-white/15 bg-white/[0.06] px-4 py-3 backdrop-blur-md lg:hidden"><div className="flex items-center gap-3"><span className="h-2 w-2 shrink-0 rounded-full bg-emerald-400 animate-pulse"/><div><span className="eyebrow block text-[10px]">{t('hero.available')}</span><strong className="display block text-lg leading-none">{portfolio.hero.availability}</strong></div></div><button onClick={onContact} className="whitespace-nowrap text-xs font-medium text-[color:var(--silver)]">{t('hero.projects')} ↗</button></motion.div>

      <div className="relative z-10 hidden shrink-0 items-end justify-between gap-5 pb-7 md:gap-6 md:pb-8 lg:flex"><div className="flex flex-wrap items-center gap-3 md:gap-4"><a href="#work" className="button-shine inline-flex items-center gap-3 rounded-md px-5 py-3 text-[11px] font-semibold tracking-[.1em]">{t('hero.view')} <ArrowUpRight size={15} /></a><a href="/resume.pdf" className="inline-flex items-center gap-2 text-[12px] tracking-[.12em] text-[color:var(--ash)]">{t('hero.resume')} <ArrowDown size={14} /></a></div><motion.button initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 1.52, duration: .65 }} onClick={onContact} className="text-right"><span className="eyebrow">{t('hero.available')}</span><strong className="display block text-3xl md:text-4xl">{portfolio.hero.availability}</strong><span className="eyebrow text-[color:var(--silver)]">{t('hero.projects')} ↗</span></motion.button></div>
      <div className="scroll-invite max-lg:hidden lg:flex"><span>{t('hero.scroll')}</span><span className="scroll-line" /></div>
    </div>
  </section>;
}
