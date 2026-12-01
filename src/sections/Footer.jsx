import {useState,useEffect,useRef} from 'react';
import {useLocation} from 'react-router-dom';
import {PROFILE,FORM_ENDPOINT,TODO,NAV,route,SERVICES,JOBS,PROJECTS,SOCIAL,ADS,SKILLS,SOFT,TOOLS,TRAIN,TEACH} from '../data/content';
import {IMG} from '../data/images';
import {I} from '../components/Icon';
import {Reveal,Sec,Btn,Tag,A} from '../components/ui';

export function Footer(){const [b,sb]=useState(false);useEffect(()=>{const f=()=>sb(scrollY>600);addEventListener('scroll',f);return()=>removeEventListener('scroll',f)},[]);
return <footer className="dark bg-navy pt-14 pb-8 text-sm text-slate-400" style={{paddingBottom:'calc(2rem + env(safe-area-inset-bottom,0px))'}}><div className="mx-auto grid max-w-6xl gap-8 px-5 sm:px-8 md:grid-cols-3"><div><p className="text-lg font-extrabold text-white">Abdul Raziq Sabawoon</p><p className="mt-1">Digital Marketing Specialist | SEO Expert | Trainer</p></div>
<nav aria-label="Footer"><ul className="grid grid-cols-2 gap-2">{NAV.map(n=><li key={n}><A href={'#'+n.toLowerCase()} className="hover:text-mint">{n}</A></li>)}</ul></nav>
<ul className="space-y-2"><li><A className="hover:text-mint" href={'tel:'+PROFILE.phone.replace(/\s/g,'')}>{PROFILE.phone}</A></li><li><A className="break-all hover:text-mint" href={'mailto:'+PROFILE.email}>{PROFILE.email}</A></li><li>{PROFILE.loc}</li><li><A className="hover:text-mint" target="_blank" rel="noopener noreferrer" href={PROFILE.linkedin}>LinkedIn</A></li></ul></div>
<p className="mx-auto mt-10 max-w-6xl border-t border-white/10 px-5 pt-6 sm:px-8">© {new Date().getFullYear()} Abdul Raziq Sabawoon. All rights reserved.</p>
<button type="button" onClick={()=>scrollTo({top:0,behavior:'smooth'})} aria-label="Back to top" className={'fixed bottom-5 right-5 z-40 flex h-11 w-11 items-center justify-center rounded-full bg-teal text-white shadow-lg transition '+(b?'opacity-100':'pointer-events-none opacity-0')}><I n="up"/></button></footer>}
