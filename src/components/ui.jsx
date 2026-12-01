import {NavLink} from 'react-router-dom';
import {motion,useReducedMotion} from 'framer-motion';
export function A({href,act,className='',...p}){
  if(typeof href==='string'&&href.startsWith('#')){const to=href==='#home'?'/':'/'+href.slice(1);
    return <NavLink end to={to} className={({isActive})=>className+(act&&isActive?' underline decoration-mint decoration-2 underline-offset-8':'')} {...p}/>}
  return <a href={href} className={className} {...p}/>}
export function Reveal({children,className=''}){const r=useReducedMotion();
  return <motion.div className={className} initial={r?false:{opacity:0,y:18}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.1}} transition={{duration:.55,ease:'easeOut'}}>{children}</motion.div>}
export const Sec=({id,eyebrow,title,children,dark})=><section id={id} className={(dark?'bg-navy text-slate-300 ':'')+'py-20 md:py-28'}><div className="mx-auto max-w-6xl px-5 sm:px-8"><Reveal className="mb-12 max-w-2xl"><p className={'text-sm font-bold uppercase tracking-widest '+(dark?'text-mint':'text-teal')}>{eyebrow}</p><h1 className={'mt-2 text-3xl md:text-4xl font-extrabold tracking-tight '+(dark?'text-white':'text-navy')}>{title}</h1></Reveal>{children}</div></section>;
export const Btn=({href,children,v='p',...p})=><A href={href} {...p} className={'inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3 text-sm font-bold transition hover:-translate-y-0.5 active:translate-y-0 '+(v==='p'?'bg-teal text-white hover:bg-[#0d6a63]':v==='m'?'bg-mint text-navy hover:bg-[#7ff0dd]':v==='g'?'border border-white/25 text-white hover:bg-white/10':'border border-slate-300 text-navy hover:border-teal hover:text-teal bg-white')}>{children}</A>;
export const Tag=({children,d})=><span className={'rounded-full px-3 py-1 text-xs font-semibold '+(d?'bg-white/10 text-slate-200 ring-1 ring-white/15':'bg-teal/10 text-teal')}>{children}</span>;
