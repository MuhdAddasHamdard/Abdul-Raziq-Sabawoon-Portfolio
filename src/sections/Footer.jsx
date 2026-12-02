import {useState,useEffect} from 'react';
import {PROFILE,FOOTER_NAV} from '../data/content';
import {I} from '../components/Icon';
import {A} from '../components/ui';

export function Footer(){
  const [showTop,setShowTop]=useState(false);
  useEffect(()=>{
    const update=()=>setShowTop(window.scrollY>600);
    update();
    window.addEventListener('scroll',update,{passive:true});
    return()=>window.removeEventListener('scroll',update);
  },[]);
  return <footer className="dark bg-navy pt-12 pb-8 text-sm text-slate-400" style={{paddingBottom:'calc(2rem + env(safe-area-inset-bottom,0px))'}}>
    <div className="mx-auto grid max-w-6xl gap-9 px-5 sm:px-8 md:grid-cols-[1.2fr_.8fr_1fr]">
      <div><a href="#home" className="text-lg font-extrabold text-white">Abdul Raziq<span className="text-mint">.</span></a><p className="mt-2 max-w-xs leading-relaxed">Digital Marketing Specialist | SEO Expert | Professional Trainer</p></div>
      <nav aria-label="Additional sections"><p className="mb-3 text-xs font-extrabold uppercase tracking-[.18em] text-mint">Explore more</p><ul className="space-y-3">{FOOTER_NAV.map(n=><li key={n}><A href={'#'+n.toLowerCase()} className="font-semibold transition hover:text-mint">{n}</A></li>)}</ul></nav>
      <div><p className="mb-3 text-xs font-extrabold uppercase tracking-[.18em] text-mint">Get in touch</p><ul className="space-y-3"><li><A className="hover:text-mint" href={'tel:'+PROFILE.phone.replace(/\s/g,'')}>{PROFILE.phone}</A></li><li><A className="break-all hover:text-mint" href={'mailto:'+PROFILE.email}>{PROFILE.email}</A></li><li>{PROFILE.loc}</li><li><A className="hover:text-mint" target="_blank" rel="noopener noreferrer" href={PROFILE.linkedin}>LinkedIn</A></li></ul></div>
    </div>
    <p className="mx-auto mt-10 max-w-6xl border-t border-white/10 px-5 pt-6 sm:px-8">© {new Date().getFullYear()} Abdul Raziq Sabawoon. All rights reserved.</p>
    <button type="button" onClick={()=>window.scrollTo({top:0,behavior:'smooth'})} aria-label="Back to top" className={'fixed bottom-5 right-5 z-40 flex h-11 w-11 items-center justify-center rounded-full bg-teal text-white shadow-lg transition '+(showTop?'opacity-100':'pointer-events-none opacity-0')}><I n="up"/></button>
  </footer>;
}
