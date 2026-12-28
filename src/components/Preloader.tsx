'use client';
import { motion } from 'framer-motion'; import { portfolio } from '@/data/portfolio';
export function Preloader(){ return <motion.div initial={{clipPath:'inset(0 0 0 0)'}} animate={{clipPath:'inset(0 0 100% 0)'}} transition={{delay:.65,duration:.8,ease:[.76,0,.24,1]}} className="fixed inset-0 z-[60] bg-[#121316] flex items-center justify-center pointer-events-none"><div className="text-center"><div className="font-serif text-5xl italic">{portfolio.monogram}</div><div className="eyebrow mt-3">100%</div></div></motion.div> }
