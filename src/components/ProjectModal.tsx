'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, X } from 'lucide-react';
import { Project } from '@/data/portfolio';
import { useLanguage } from './LanguageProvider';

const idDescriptions: Record<string, string> = {
  'SyncLife Hub': 'Ruang produktivitas terarah yang menyatukan perencanaan, progres, dan ritme kerja harian dalam satu antarmuka tenang.',
  'Teras Kayu Idea': 'Toko online dan dashboard admin kustomisasi mekanisme table saw & perlengkapan kayu dengan integrasi ongkir J&T Cargo.',
  "KQCMS - Villa K'boen Qoe": 'Sistem operasional hospitality yang membantu tim vila memahami okupansi dan reservasi dengan lebih jelas.',
  SCRAPMATCH: 'Platform marketplace material sisa produksi yang menghubungkan UMKM dengan perajin dan pelajar.',
  PANDU: 'Verifikasi kualitas industri onchain yang dibangun dengan Arbitrum dan RISC Zero zkVM.',
  'TeachSpace LMS': 'Sistem LMS sekolah modular dengan portal belajar dan antarmuka glassmorphism yang terstruktur.',
};

export function ProjectModal({ project, onClose }: { project: Project | null; onClose: () => void }) {
  const { language, t } = useLanguage();
  const description = language === 'id'
    ? project?.idDescription || idDescriptions[project?.title || ''] || project?.description
    : project?.enDescription || project?.description;

  return (
    <AnimatePresence>
      {project && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 grid place-items-center bg-black/70 p-5 backdrop-blur-sm">
          <motion.div initial={{ scale: .96, y: 20 }} animate={{ scale: 1, y: 0 }} exit={{ scale: .96, y: 20 }} className="panel relative max-h-[90vh] w-full max-w-2xl overflow-y-auto bg-[color:var(--panel)] p-6 md:p-9">
            <button aria-label="Close case study" onClick={onClose} className="absolute right-5 top-5"><X size={18} /></button>
            {project.coverImage && <div className="mockup mb-6 h-56 overflow-hidden rounded-xl"><img src={project.coverImage} alt={project.title} className="h-full w-full object-cover" /></div>}
            <div className="eyebrow">{t('modal.case')} / {project.category}</div>
            <h2 className="display mt-3 text-6xl">{project.title}</h2>
            <p className="mt-5 max-w-xl text-[15px] leading-6 text-[color:var(--ash)]">{description}</p>
            <div className="mt-6 flex flex-wrap gap-2">{project.stack.map((item) => <span key={item} className="rounded-full border border-[color:var(--line)] px-3 py-1 text-[12px] text-[color:var(--ash)]">{item}</span>)}</div>
            <div className="mt-8 flex gap-3">
              <a href={project.live || '#'} target="_blank" rel="noreferrer" className="button-shine rounded-md px-4 py-3 text-[11px] font-semibold">{t('modal.live')} <ArrowUpRight size={13} className="ml-2 inline" /></a>
              <a href={project.repo || '#'} target="_blank" rel="noreferrer" className="rounded-md border border-[color:var(--line)] px-4 py-3 text-[11px]">{t('modal.repo')} ↗</a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
