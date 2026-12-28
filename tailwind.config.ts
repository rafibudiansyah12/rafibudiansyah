import type { Config } from 'tailwindcss';
const config: Config = { content: ['./src/**/*.{ts,tsx}'], theme: { extend: { colors: { ink: '#121316', panel: '#1E1F23', silver: '#E8E7E2', ash: '#A2A5AD', faint: '#757882' }, fontFamily: { sans: ['var(--font-inter)'], display: ['var(--font-barlow)'], serif: ['var(--font-cormorant)'] } } }, plugins: [] };
export default config;
