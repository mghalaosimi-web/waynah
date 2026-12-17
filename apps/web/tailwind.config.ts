import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{js,ts,jsx,tsx,mdx}', './components/**/*.{js,ts,jsx,tsx,mdx}', './src/**/*.{js,ts,jsx,tsx,mdx}', '../../packages/ui/src/**/*.{js,ts,jsx,tsx,mdx}'],
  darkMode: ['class', '[data-theme="dark"]'],
  theme: { extend: {
    colors: {
      primary: { 50:'var(--color-primary-50)',100:'var(--color-primary-100)',200:'var(--color-primary-200)',300:'var(--color-primary-300)',400:'var(--color-primary-400)',500:'var(--color-primary-500)',600:'var(--color-primary-600)',700:'var(--color-primary-700)',800:'var(--color-primary-800)',900:'var(--color-primary-900)' },
      navy: { DEFAULT:'#1E3A8A', dark:'#172E6E', soft:'#EFF6FF', muted:'#DBEAFE' },
      amberbrand: { DEFAULT:'#D97706', dark:'#B45309', soft:'#FEF3C7', light:'#FFFBEB' },
      slate: { 50:'#F8FAFC',100:'#F1F5F9',200:'#E2E8F0',300:'#CBD5E1',400:'#94A3B8',500:'#64748B',600:'#475569',700:'#334155',800:'#1E293B',900:'#0F172A' },
      gold: { 500:'#E5850A',600:'#D97706' }
    },
    fontFamily: { sans:['var(--font-cairo)','var(--font-inter)','system-ui','sans-serif'], english:['var(--font-inter)','system-ui','sans-serif'] },
    borderRadius: { sm:'0.375rem',md:'0.5rem',lg:'0.75rem',xl:'1rem' }
  }},
  plugins: [],
};
export default config;
