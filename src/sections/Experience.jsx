import {useState,useEffect,useRef} from 'react';
import {useLocation} from 'react-router-dom';
import {PROFILE,FORM_ENDPOINT,TODO,NAV,route,SERVICES,JOBS,PROJECTS,SOCIAL,ADS,SKILLS,SOFT,TOOLS,TRAIN,TEACH} from '../data/content';
import {IMG} from '../data/images';
import {I} from '../components/Icon';
import {Reveal,Sec,Btn,Tag,A} from '../components/ui';

export function Experience(){return <Sec id="experience" eyebrow="Experience" title="Professional Experience" dark><ol className="relative ml-3 border-l border-white/15">{JOBS.map(([t,org,date,loc,res],k)=><li key={t+org} className="mb-10 pl-8 last:mb-0"><span aria-hidden="true" className={'absolute -left-[7px] mt-2 h-3.5 w-3.5 rounded-full ring-4 ring-navy '+(k<2||/Present/.test(date)?'bg-mint':'bg-slate-500')}/><Reveal><div className="rounded-2xl border border-white/10 bg-white/[.04] p-6 transition hover:bg-white/[.07]"><p className="text-xs font-bold uppercase tracking-wider text-mint">{date}{/Present/.test(date)?'':''}</p><h3 className="mt-1 text-xl font-bold text-white">{t}</h3><p className="text-sm font-semibold text-slate-300">{org}</p><p className="text-xs text-slate-500">{loc}</p><ul className="mt-4 space-y-2 text-sm leading-relaxed">{res.split('|').map(r=><li key={r} className="flex gap-3"><I n="check" c="mt-0.5 h-4 w-4 shrink-0 text-mint"/><span>{r}</span></li>)}</ul></div></Reveal></li>)}</ol></Sec>}
