import {useState,useEffect} from 'react';
import {useLocation} from 'react-router-dom';
import {NAV} from '../data/content';
import {I} from '../components/Icon';
import {A} from '../components/ui';

export function Navbar(){
  const [open,setOpen]=useState(false);
  const [scrolled,setScrolled]=useState(false);
  const {pathname}=useLocation();
  const onHome=pathname==='/';
  const sectionHref=id=>onHome?'#'+id:'/#'+id;
  useEffect(()=>{
    const update=()=>setScrolled(window.scrollY>18);
    update();
    window.addEventListener('scroll',update,{passive:true});
    return()=>window.removeEventListener('scroll',update);
  },[pathname]);
  useEffect(()=>{
    if(!open)return;
    const close=e=>{if(e.key==='Escape')setOpen(false);};
    window.addEventListener('keydown',close);
    return()=>window.removeEventListener('keydown',close);
  },[open]);
  const solid=scrolled||open||!onHome;
  return <header className={'fixed inset-x-0 top-0 z-50 border-b transition-all duration-300 '+(solid?'border-slate-200/80 bg-white/95 shadow-sm backdrop-blur-xl':'border-white/10 bg-navy/20 backdrop-blur-sm')} style={{paddingTop:'env(safe-area-inset-top,0px)'}}>
    <nav aria-label="Main navigation" className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
      <A href={sectionHref('home')} onClick={()=>setOpen(false)} className={'text-lg font-extrabold tracking-tight '+(solid?'text-navy':'text-white')}>Abdul Raziq<span className="text-teal">.</span></A>
      <ul className="hidden items-center gap-5 xl:gap-7 lg:flex">{NAV.filter(n=>n!=='Home').map(n=><li key={n}><A href={sectionHref(n.toLowerCase())} className={'text-sm font-bold transition-colors hover:text-teal '+(solid?'text-slate-600':'text-slate-200')}>{n}</A></li>)}</ul>
      <button type="button" aria-label={open?'Close navigation menu':'Open navigation menu'} aria-expanded={open} aria-controls="mobile-navigation" onClick={()=>setOpen(v=>!v)} className={'rounded-lg p-2 transition hover:bg-teal/10 lg:hidden '+(solid?'text-navy':'text-white')}><I n={open?'x':'menu'} c="h-6 w-6"/></button>
    </nav>
    <div id="mobile-navigation" aria-hidden={!open} className={'overflow-y-auto bg-white shadow-xl transition-[max-height,opacity] duration-300 lg:hidden '+(open?'max-h-[min(70vh,28rem)] border-t border-slate-100 opacity-100':'max-h-0 opacity-0')}>
      <ul className="mx-auto max-w-6xl px-5 py-3 sm:px-8">{NAV.map(n=><li key={n}><A tabIndex={open?0:-1} onClick={()=>setOpen(false)} href={sectionHref(n.toLowerCase())} className="block border-b border-slate-100 py-3.5 text-sm font-bold text-slate-700 transition hover:text-teal">{n}</A></li>)}</ul>
    </div>
  </header>;
}
