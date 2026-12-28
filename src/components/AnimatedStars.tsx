'use client';
import { motion } from 'framer-motion';
const stars = [
  { left:'8%', top:'18%', size:12, delay:0, duration:5 }, { left:'28%', top:'72%', size:7, delay:1.4, duration:6 },
  { left:'61%', top:'15%', size:9, delay:.8, duration:4.5 }, { left:'83%', top:'30%', size:18, delay:2, duration:7 },
  { left:'91%', top:'76%', size:8, delay:1, duration:5.6 }, { left:'47%', top:'88%', size:6, delay:2.5, duration:4.2 },
];
export function AnimatedStars({variant='hero'}:{variant?:'hero'|'cta'}){return <div aria-hidden="true" className={`animated-stars ${variant==='cta'?'animated-stars-cta':''}`}>{stars.map((star,i)=><motion.span key={i} style={{left:star.left,top:star.top,fontSize:star.size}} animate={{y:[0,-12,0],rotate:[0,18,-12,0],scale:[.72,1.1,.72],opacity:[.28,.95,.28]}} transition={{duration:star.duration,delay:star.delay,repeat:Infinity,ease:'easeInOut'}} className="star">✦</motion.span>)}{Array.from({length:14}).map((_,i)=><motion.i key={`dot-${i}`} style={{left:`${(i*37)%94+3}%`,top:`${(i*53)%88+4}%`}} animate={{y:[0,-18,0],opacity:[.08,.4,.08]}} transition={{duration:6+i%4,delay:i*.25,repeat:Infinity,ease:'easeInOut'}} className="star-dust"/>)}</div>}
