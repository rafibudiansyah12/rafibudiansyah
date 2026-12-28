'use client';
import { useEffect } from 'react';
export function SmoothScroll(){ useEffect(()=>{ let lenis: { raf:(t:number)=>void; destroy:()=>void } | undefined; let frame=0; import('@studio-freight/lenis').then(({default:Lenis})=>{ lenis=new Lenis({duration:1.15, smoothWheel:true}); const raf=(t:number)=>{lenis?.raf(t);frame=requestAnimationFrame(raf)}; frame=requestAnimationFrame(raf); }); return()=>{cancelAnimationFrame(frame);lenis?.destroy()}; },[]); return null; }
