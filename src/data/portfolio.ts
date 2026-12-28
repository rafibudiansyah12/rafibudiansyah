export type Project = { title: string; category: string; tags: string[]; description: string; stack: string[]; live?: string; repo?: string; coverImage?: string; kind: 'dashboard' | 'sculpture' | 'phone' | 'minimal'; };
export const portfolio = {
  name: 'Rafi Budiansyah', monogram: 'RB', year: '2026',
  hero: { eyebrow: 'DIGITAL EXPERIENCES THAT INSPIRE', headline: ['DIGITAL', 'DEVELOPER'], intro: 'I build elegant, high-performing digital experiences that merge engineering, aesthetics, and real-world impact.', availability: 'FREELANCE' },
  stats: [{ value: 3, suffix: '+', label: 'YEARS EXPERIENCE', icon: 'sparkles' }, { value: 20, suffix: '+', label: 'PROJECTS COMPLETED', icon: 'users' }, { value: 10, suffix: '+', label: 'CLIENTS & COLLABS', icon: 'trophy' }, { value: 5, suffix: '+', label: 'TECH DOMAINS', icon: 'globe' }],
  projects: [
    { title: 'SyncLife Hub', category: 'FULL-STACK', tags: ['FULL-STACK WEB', 'PRODUCTIVITY APP'], description: 'A focused productivity workspace where planning, progress, and daily momentum meet in one calm interface.', stack: ['Next.js', 'TypeScript', 'Supabase'], kind: 'dashboard' },
    { title: 'Teras Kayu Idea', category: 'UI/UX', tags: ['E-COMMERCE', 'LARAVEL & BRANDING'], description: 'A refined digital storefront for an architectural timber studio, balancing craft, texture, and conversion.', stack: ['Laravel', 'PHP', 'Figma'], kind: 'sculpture' },
    { title: "KQCMS - Villa K'boen Qoe", category: 'FULL-STACK', tags: ['BOOKING SYSTEM', 'ADMIN DASHBOARD'], description: 'A hospitality operations system that gives a boutique villa team clarity over occupancy and reservations.', stack: ['Laravel', 'MySQL', 'Tailwind'], kind: 'phone' },
    { title: 'SCRAPMATCH', category: 'UI/UX', tags: ['FULL-STACK', 'UI/UX'], description: 'A B2B/B2C marketplace helping UMKM businesses find value in leftover materials.', stack: ['Next.js', 'Prisma', 'Postgres'], kind: 'minimal' },
    { title: 'PANDU', category: 'AI & WEB3', tags: ['AI & WEB3'], description: 'Onchain industrial quality verification built around Arbitrum and RISC Zero zkVM.', stack: ['Rust', 'Arbitrum', 'RISC Zero'], kind: 'minimal' },
    { title: 'TeachSpace LMS', category: 'FULL-STACK', tags: ['FULL-STACK', 'UI/UX'], description: 'A modular school LMS and portal system with glassmorphism UI and clear learning flows.', stack: ['Next.js', 'Laravel', 'Figma'], kind: 'minimal' }
  ] as Project[],
  capabilities: [ ['UI/UX DESIGN','Crafting intuitive, user-centered interfaces that drive engagement and clarity.','pen'], ['WEB DEVELOPMENT','Building responsive, high-speed web apps engineered with modern frameworks.','monitor'], ['BRANDING','Shaping visual identities that connect, inspire, and leave lasting impressions.','compass'], ['INTERACTION DESIGN','Designing fluid, meaningful motion systems that elevate every screen.','cursor'], ['DESIGN SYSTEMS','Building scalable component architectures for consistency and speed.','layers'], ['PROTOTYPING & AI','Turning ideas into interactive AI-assisted prototypes to validate rapidly.','box'] ],
  tools: ['Laravel','Next.js','TypeScript','Tailwind CSS','Figma','Supabase','Git & GitHub','Docker'],
  education: [['Bachelor of Informatics Engineering (S1)','Universitas Indraprasta PGRI · 2024 – Present'],['Google Student Ambassador 2026 & Juara 2 Gen Z EduAI','Google & Penerbit Erlangga · 2026']],
  process: [['DISCOVER','Understand goals, users, and core problem deeply.','search'],['DEFINE','Map architecture, flows, and clear technical direction.','target'],['DESIGN','Craft refined interfaces, systems, and micro-interactions.','pen'],['DEVELOP','Engineer clean, responsive, animated production code.','code'],['DELIVER','Test, optimize, deploy to Vercel, and iterate smoothly.','rocket']],
  experience: [
    { idRole: 'Pemilik', enRole: 'Owner', company: 'Twish Technology & Twish Design', dateId: '2023 – Sekarang', dateEn: '2023 – Present' },
    { idRole: 'Staf Gudang & Sales Boy PRJ', enRole: 'Warehouse Staff & Sales Boy PRJ', company: 'PT [NAMA_PT]', dateId: '2024', dateEn: '2024' },
    { idRole: 'Pekerja Harian', enRole: 'Daily Worker', company: 'Shopee Express Depok DC', dateId: '2024', dateEn: '2024' },
    { idRole: 'Staf Gudang & Sales Boy PRJ', enRole: 'Warehouse Staff & Sales Boy PRJ', company: 'PT [NAMA_PT]', dateId: '2023', dateEn: '2023' },
    { idRole: 'Penulis Konten', enRole: 'Content Writer', company: 'Gila Teknologi', dateId: '2022 – 2023', dateEn: '2022 – 2023' },
    { idRole: 'Magang Industri', enRole: 'Industrial Internship', company: 'Access Comp', dateId: '2022', dateEn: '2022' }
  ],
  awards: [
    { idTitle: 'Lulusan Terbaik Ke-3 Teknik Komputer dan Jaringan 2023', enTitle: '3rd Best Graduate of Computer and Network Engineering 2023', issuer: 'SMK Muhammadiyah Belik', url: '' },
    { idTitle: 'Sertifikasi KKNI BNSP Level 2 Teknik Komputer dan Jaringan 2023', enTitle: 'KKNI BNSP Level Two Computer and Network Engineering 2023', issuer: 'SMK Muhammadiyah Belik', url: '' },
    { idTitle: 'Sertifikat Magang Industri Access Comp', enTitle: 'Access Comp Industrial Internship Certificate', issuer: 'Access Comp', url: '' },
    { idTitle: 'Sertifikat Pengembangan Web Front-End', enTitle: 'Front-End Web Development Certificate', issuer: 'My Skill', url: '' }
  ],
  contact: { email: 'contact@rafibudiansyah.my.id', phoneDisplay: 'WhatsApp Inquiry', whatsappUrl: 'https://wa.me/628123456789', location: 'Depok, Jawa Barat, Indonesia', website: 'rafibudiansyah.my.id' },
  socials: [['GitHub','https://github.com/'],['LinkedIn','https://linkedin.com/'],['Instagram','https://instagram.com/'],['YouTube','https://youtube.com/']]
};
