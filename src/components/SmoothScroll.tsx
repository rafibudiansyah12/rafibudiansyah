'use client';
import { useEffect, useRef } from 'react';
import Lenis from 'lenis';

export function SmoothScroll(){
  const progress = useRef<HTMLDivElement>(null);
  useEffect(()=>{
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if(prefersReduced) return;
    const lenis = new Lenis({ duration: 1.15, easing: (t:number)=>1-Math.pow(1-t, 4), smoothWheel: true, syncTouch: false, wheelMultiplier: .9, touchMultiplier: 1.1 });
    let frame = 0;
    const raf = (time:number)=>{ lenis.raf(time); frame=requestAnimationFrame(raf); };
    frame=requestAnimationFrame(raf);
    const onAnchor = (event:Event)=>{
      const target=event.currentTarget as HTMLAnchorElement;
      const href=target.getAttribute('href');
      if(!href?.startsWith('#')) return;
      const node=document.querySelector(href);
      if(!node) return;
      event.preventDefault();
      lenis.scrollTo(node as HTMLElement,{offset:-24,duration:1.2});
      history.replaceState(null,'',href);
    };
    const anchors=Array.from(document.querySelectorAll<HTMLAnchorElement>('a[href^="#"]'));
    anchors.forEach(anchor=>anchor.addEventListener('click',onAnchor));
    const updateProgress=()=>{const max=document.documentElement.scrollHeight-window.innerHeight; if(progress.current) progress.current.style.transform=`scaleX(${max?window.scrollY/max:0})`;};
    addEventListener('scroll',updateProgress,{passive:true}); updateProgress();
    return()=>{cancelAnimationFrame(frame);lenis.destroy();anchors.forEach(anchor=>anchor.removeEventListener('click',onAnchor));removeEventListener('scroll',updateProgress);};
  },[]);
  return <div ref={progress} aria-hidden="true" className="scroll-progress"/>;
}
