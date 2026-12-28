'use client';
import { createContext, useContext, useEffect, useMemo, useState } from 'react'; import { Language, translations } from '@/data/translations';
type ContextValue={language:Language; setLanguage:(language:Language)=>void; t:(key:string)=>string};
const LanguageContext=createContext<ContextValue>({language:'id',setLanguage:()=>{},t:key=>translations.id[key]||key});
export function LanguageProvider({children}:{children:React.ReactNode}){const [language,setLanguageState]=useState<Language>('id'); const [mounted,setMounted]=useState(false); useEffect(()=>{const saved=localStorage.getItem('rafi-language') as Language|null; if(saved==='en'||saved==='id')setLanguageState(saved); setMounted(true)},[]); const setLanguage=(next:Language)=>{setLanguageState(next);localStorage.setItem('rafi-language',next);window.dispatchEvent(new CustomEvent('rafi-language-changed',{detail:next}))}; const value=useMemo(()=>({language:mounted?language:'id',setLanguage,t:(key:string)=>translations[mounted?language:'id'][key]||key}),[language,mounted]); return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>}
export const useLanguage=()=>useContext(LanguageContext);
