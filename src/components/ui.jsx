import {NavLink} from 'react-router-dom';
import {motion,useReducedMotion} from 'framer-motion';

export function A({href,act,className='',...p}){
  if(typeof href==='string'&&href.startsWith('#')){
    const to=href==='#home'?'/':'/'+href.slice(1);
    return <NavLink end to={to} className={({isActive})=>className+(act&&isActive?' text-teal underline decoration-mint decoration-2 underline-offset-8':'')} {...p}/>;
  }
  return <a href={href} className={className} {...p}/>;
}
export function Reveal({children,className=''}) {
  const reduce=useReducedMotion();
  return <motion.div className={className} initial={reduce?false:{opacity:0,y:16}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.08}} transition={{duration:.45,ease:'easeOut'}}>{children}</motion.div>;
}
export const Sec=({id,eyebrow,title,children,dark})=><section id={id} className={(dark?'bg-navy text-slate-300 ':'bg-warm ' )+'relative overflow-hidden py-16 sm:py-20 lg:py-24'}><div className="mx-auto max-w-6xl px-5 sm:px-8"><Reveal className="mb-10 max-w-3xl sm:mb-14"><p className={'inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[.2em] '+(dark?'text-mint':'text-teal')}><span className={'h-px w-7 '+(dark?'bg-mint':'bg-teal')}/>{eyebrow}</p><h1 className={'mt-4 text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl lg:text-5xl '+(dark?'text-white':'text-navy')}>{title}</h1></Reveal>{children}</div></section>;
export const Btn=({href,children,v='p',...p})=><A href={href} {...p} className={'inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-bold transition duration-200 hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 '+(v==='p'?'bg-teal text-white shadow-lg shadow-teal/15 hover:bg-[#0d6a63]':v==='m'?'bg-mint text-navy hover:bg-[#7ff0dd]':v==='g'?'border border-white/25 bg-white/5 text-white hover:bg-white/10':'border border-slate-300 bg-white text-navy hover:border-teal hover:text-teal')}>{children}</A>;
export const Tag=({children,d})=><span className={'inline-flex rounded-full px-3 py-1.5 text-xs font-semibold '+(d?'bg-white/10 text-slate-200 ring-1 ring-white/15':'bg-teal/10 text-teal')}>{children}</span>;
