import {useState,useEffect,useRef} from 'react';
import {useLocation} from 'react-router-dom';
import {PROFILE,FORM_ENDPOINT,TODO,NAV,route,SERVICES,JOBS,PROJECTS,SOCIAL,ADS,SKILLS,SOFT,TOOLS,TRAIN,TEACH} from '../data/content';
import {IMG} from '../data/images';
import {I} from '../components/Icon';
import {Reveal,Sec,Btn,Tag,A} from '../components/ui';

export function About(){const hl=[['target','Digital Marketing Strategy'],['search','Search Engine Optimization'],['chart','Paid Advertising'],['share','Social Media Management'],['funnel','Lead Generation'],['grad','Digital Marketing Training']];
return <Sec id="about" eyebrow="About" title="About Me"><div className="grid gap-10 lg:grid-cols-[1.2fr_.8fr]"><Reveal className="space-y-5 text-base leading-relaxed md:text-lg">
<p className="font-semibold text-navy text-xl">Results-driven marketing professional with over four years of experience in digital marketing, marketing strategy, SEO, performance advertising, social media management, lead generation, and e-commerce.</p>
<p>Experienced in developing and executing integrated marketing campaigns, managing multi-platform digital channels, strengthening brand positioning, and supporting business growth across hospitality, travel, cargo, education, and professional services.</p>
<p>Proficient in Google Ads, Meta Ads, SEO, content marketing, website optimization, email marketing, and marketing analytics. Experienced in managing client projects, coordinating marketing activities, developing campaign strategies, and delivering professional digital marketing training.</p>
<p>Strong understanding of customer acquisition, campaign performance optimization, and data-driven decision-making, with a commitment to delivering measurable marketing results.</p></Reveal>
<Reveal><ul className="grid grid-cols-2 gap-3">{hl.map(([i,t])=><li key={t} className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition hover:border-teal/40 hover:shadow-md"><span className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-teal/10 text-teal"><I n={i}/></span><span className="text-sm font-bold text-navy">{t}</span></li>)}</ul></Reveal></div></Sec>}
