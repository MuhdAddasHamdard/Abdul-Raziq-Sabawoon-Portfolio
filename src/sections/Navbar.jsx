import {useState,useEffect,useRef} from 'react';
import {useLocation} from 'react-router-dom';
import {PROFILE,FORM_ENDPOINT,TODO,NAV,route,SERVICES,JOBS,PROJECTS,SOCIAL,ADS,SKILLS,SOFT,TOOLS,TRAIN,TEACH} from '../data/content';
import {IMG} from '../data/images';
import {I} from '../components/Icon';
import {Reveal,Sec,Btn,Tag,A} from '../components/ui';

export function Navbar(){const [o,s]=useState(false),[sc0,ss]=useState(false);const {pathname}=useLocation();const sc=sc0||pathname!=='/';useEffect(()=>{const f=()=>ss(scrollY>20);f();addEventListener('scroll',f);return()=>removeEventListener('scroll',f)},[]);
return <header className={'fixed inset-x-0 top-0 z-50 transition '+(sc||o?'bg-white/95 shadow-sm backdrop-blur':'bg-transparent')} style={{paddingTop:'env(safe-area-inset-top,0px)'}}>
<nav aria-label="Main" className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
<A href="#home" className={'text-lg font-extrabold tracking-tight '+(sc||o?'text-navy':'text-white')}>Abdul Raziq<span className="text-mint">.</span></A>
<ul className="hidden lg:flex items-center gap-7">{NAV.map(n=><li key={n}><A act href={'#'+n.toLowerCase()} className={'text-sm font-semibold transition hover:text-teal '+(sc?'text-slate2':'text-slate-200')}>{n}</A></li>)}</ul>
<div className="flex items-center gap-3"><A href="#contact" className="hidden sm:inline-flex rounded-xl bg-teal px-5 py-2.5 text-sm font-bold text-white transition hover:bg-[#0d6a63]">Let’s Work Together</A>
<button aria-label={o?'Close menu':'Open menu'} aria-expanded={o} onClick={()=>s(!o)} className={'lg:hidden rounded-lg p-2 '+(sc||o?'text-navy':'text-white')}><I n={o?'x':'menu'} c="w-6 h-6"/></button></div></nav>
<div className={'lg:hidden overflow-hidden bg-white transition-all duration-300 '+(o?'max-h-[28rem] border-t':'max-h-0')}><ul className="px-5 py-3">{NAV.map(n=><li key={n}><A tabIndex={o?0:-1} onClick={()=>s(false)} act href={'#'+n.toLowerCase()} className="block py-3 font-semibold text-navy border-b border-slate-100">{n}</A></li>)}<li className="py-3"><A tabIndex={o?0:-1} onClick={()=>s(false)} href="#contact" className="block rounded-xl bg-teal py-3 text-center font-bold text-white">Let’s Work Together</A></li></ul></div></header>}
