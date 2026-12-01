import {useState,useEffect,useRef} from 'react';
import {useLocation} from 'react-router-dom';
import {PROFILE,FORM_ENDPOINT,TODO,NAV,route,SERVICES,JOBS,PROJECTS,SOCIAL,ADS,SKILLS,SOFT,TOOLS,TRAIN,TEACH} from '../data/content';
import {IMG} from '../data/images';
import {I} from '../components/Icon';
import {Reveal,Sec,Btn,Tag,A} from '../components/ui';

function Case({p}){const [o,s]=useState(false);const id='c-'+p.n.replace(/\W/g,'');
return <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:shadow-lg">
{p.img?<figure><img loading="lazy" src={IMG[p.img]} alt={p.cap+' for '+p.n} className="aspect-[16/8] w-full object-cover object-top"/></figure>:<div className="flex aspect-[16/8] items-center justify-center border-b border-dashed border-slate-300 bg-slate-50 text-xs font-semibold text-slate-400">Add campaign screenshots</div>}
<div className="flex flex-1 flex-col p-5"><p className="text-xs font-bold uppercase tracking-wider text-teal">{p.ind}</p><h3 className="mt-1 text-lg font-bold text-navy">{p.n}</h3><p className="text-sm">{p.type}</p>
<div className="mt-3 flex flex-wrap gap-1.5">{p.svc.map(x=><Tag key={x}>{x}</Tag>)}</div>
<button aria-expanded={o} aria-controls={id} onClick={()=>s(!o)} className="mt-4 self-start text-sm font-bold text-teal hover:underline">{o?'Hide details':'View case details'}</button>
{o&&<dl id={id} className="mt-3 space-y-2 border-t border-slate-100 pt-3 text-sm">{['objective','strategy','execution','results'].map(k=><div key={k}><dt className="text-xs font-bold uppercase text-slate-400">{k}</dt><dd className={p[k]?'':'italic text-slate-400'}>{p[k]||TODO[k]}</dd></div>)}</dl>}</div></article>}

const Gal=({title,items,cols})=><div className="mt-14"><h3 className="mb-5 text-xl font-bold text-navy">{title}</h3><ul className={'grid gap-4 '+cols}>{items.map(([k,n])=><li key={k}><figure className="overflow-hidden rounded-xl border border-slate-200 bg-white"><img loading="lazy" src={IMG[k]} alt={title+': '+n} className="w-full object-cover"/><figcaption className="px-3 py-2 text-xs font-bold text-navy">{n}</figcaption></figure></li>)}</ul></div>;

export function Portfolio(){return <Sec id="portfolio" eyebrow="Portfolio" title="Selected Projects & Campaigns"><p className="-mt-6 mb-10 max-w-2xl text-sm">Client and project names come from my professional experience. Open a card to see its case-study structure; objective, strategy and results are added per project.</p>
<ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">{PROJECTS.map(p=><li key={p.n}><Reveal className="h-full"><Case p={p}/></Reveal></li>)}</ul>
<Gal title="Social media management work" items={SOCIAL} cols="grid-cols-2 md:grid-cols-4"/><Gal title="Meta Ads campaign dashboards" items={ADS} cols="grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"/></Sec>}
