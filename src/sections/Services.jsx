import {useState,useEffect,useRef} from 'react';
import {useLocation} from 'react-router-dom';
import {PROFILE,FORM_ENDPOINT,TODO,NAV,route,SERVICES,JOBS,PROJECTS,SOCIAL,ADS,SKILLS,SOFT,TOOLS,TRAIN,TEACH} from '../data/content';
import {IMG} from '../data/images';
import {I} from '../components/Icon';
import {Reveal,Sec,Btn,Tag,A} from '../components/ui';

export function Services(){return <Sec id="services" eyebrow="Services" title="What I Do"><ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{SERVICES.map(([i,t,d],k)=><li key={t}><Reveal className="h-full"><article className={'group h-full rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-teal/40 hover:shadow-lg '+(k===9?'sm:col-span-2 lg:col-span-1':'')}><div className="flex items-center justify-between"><span className={'flex h-11 w-11 items-center justify-center rounded-xl transition group-hover:bg-teal group-hover:text-white '+(k%4===3?'bg-amber/15 text-amber':'bg-teal/10 text-teal')}><I n={i} c="w-5 h-5"/></span><span className="text-xs font-bold text-slate-300">{String(k+1).padStart(2,'0')}</span></div><h3 className="mt-5 text-lg font-bold text-navy">{t}</h3><p className="mt-2 text-sm leading-relaxed">{d}</p></article></Reveal></li>)}</ul></Sec>}
