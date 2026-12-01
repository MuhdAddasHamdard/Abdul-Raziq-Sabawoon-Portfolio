import {useState,useEffect,useRef} from 'react';
import {useLocation} from 'react-router-dom';
import {PROFILE,FORM_ENDPOINT,TODO,NAV,route,SERVICES,JOBS,PROJECTS,SOCIAL,ADS,SKILLS,SOFT,TOOLS,TRAIN,TEACH} from '../data/content';
import {IMG} from '../data/images';
import {I} from '../components/Icon';
import {Reveal,Sec,Btn,Tag,A} from '../components/ui';

export function Skills(){return <Sec id="skills" eyebrow="Skills" title="Marketing Expertise"><div className="grid gap-8 lg:grid-cols-[1.4fr_.6fr]"><div><h3 className="mb-4 font-bold text-navy">Professional Skills</h3><ul className="grid gap-3 sm:grid-cols-2">{SKILLS.map(s=><li key={s} className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-navy transition hover:border-teal/50"><I n="check" c="h-4 w-4 shrink-0 text-teal"/>{s}</li>)}</ul></div>
<div><h3 className="mb-4 font-bold text-navy">Interpersonal Skills</h3><ul className="flex flex-wrap gap-2">{SOFT.map(s=><li key={s}><Tag>{s}</Tag></li>)}</ul></div></div>
<h3 className="mb-4 mt-14 font-bold text-navy">Tools & Platforms</h3><ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-7">{TOOLS.map(([i,t])=><li key={t} className="rounded-2xl border border-slate-200 bg-white p-4 text-center transition hover:-translate-y-1 hover:shadow-md"><span className="mx-auto mb-2 flex h-10 w-10 items-center justify-center rounded-xl bg-navy text-mint"><I n={i}/></span><span className="text-xs font-bold text-navy">{t}</span></li>)}</ul></Sec>}
