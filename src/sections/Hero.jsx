import {useState,useEffect,useRef} from 'react';
import {useLocation} from 'react-router-dom';
import {PROFILE,FORM_ENDPOINT,TODO,NAV,route,SERVICES,JOBS,PROJECTS,SOCIAL,ADS,SKILLS,SOFT,TOOLS,TRAIN,TEACH} from '../data/content';
import {IMG} from '../data/images';
import {I} from '../components/Icon';
import {Reveal,Sec,Btn,Tag,A} from '../components/ui';

export function Hero(){return <section id="home" className="dark relative overflow-hidden bg-navy pt-28 pb-20 md:pt-36 md:pb-28">
<div aria-hidden="true" className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-teal/30 blur-3xl"/><div aria-hidden="true" className="absolute inset-0 opacity-[.06]" style={{backgroundImage:'linear-gradient(#fff 1px,transparent 1px),linear-gradient(90deg,#fff 1px,transparent 1px)',backgroundSize:'48px 48px'}}/>
<div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-[1.15fr_.85fr]">
<div><p className="text-sm font-bold uppercase tracking-widest text-mint">Digital Marketing Specialist | SEO Expert | Professional Trainer</p>
<h1 className="mt-4 text-4xl font-extrabold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-6xl">Helping businesses grow through <span className="text-mint">strategic digital marketing.</span></h1>
<p className="mt-6 max-w-xl text-base leading-relaxed text-slate-300 md:text-lg">I help businesses strengthen their digital presence, attract the right audience, generate leads, and improve campaign performance through data-driven digital marketing strategies. I also empower learners with practical digital marketing skills through professional training.</p>
<div className="mt-8 flex flex-wrap gap-3"><Btn href="#portfolio" v="m">Explore My Work <I n="arrow" c="w-4 h-4"/></Btn><Btn href="#contact" v="g">Let’s Connect</Btn></div>
<ul className="mt-10 flex flex-wrap gap-x-6 gap-y-2 text-sm text-slate-400">{['SEO','Google Ads','Meta Ads','Social Media','Training'].map(t=><li key={t} className="flex items-center gap-2"><I n="check" c="w-4 h-4 text-mint"/>{t}</li>)}</ul></div>
<div className="relative mx-auto w-full max-w-sm">
<div className="overflow-hidden rounded-[2rem] border border-white/15 bg-slate-800 shadow-2xl"><img src={IMG.me} alt="Portrait of Abdul Raziq Sabawoon" className="aspect-[4/5] w-full object-cover object-top"/></div>
<div className="absolute -left-4 bottom-10 rounded-2xl bg-white px-4 py-3 shadow-xl sm:-left-10"><p className="text-2xl font-extrabold text-navy leading-none">4+</p><p className="text-xs font-semibold text-slate2">Years of Experience</p></div>
<div aria-hidden="true" className="absolute -right-3 top-8 hidden w-36 rounded-2xl bg-white p-3 shadow-xl sm:block"><p className="text-[10px] font-bold uppercase tracking-wide text-slate-400">Organic growth</p><svg viewBox="0 0 120 50" className="mt-1"><defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5EEAD4" stopOpacity=".6"/><stop offset="1" stopColor="#5EEAD4" stopOpacity="0"/></linearGradient></defs><path d="M0 42C20 40 25 30 45 32S70 18 85 14 105 8 120 4V50H0z" fill="url(#g)"/><path d="M0 42C20 40 25 30 45 32S70 18 85 14 105 8 120 4" fill="none" stroke="#0F766E" strokeWidth="2.5"/></svg><p className="text-[9px] text-slate-400">Illustrative graphic</p></div></div></div></section>}
