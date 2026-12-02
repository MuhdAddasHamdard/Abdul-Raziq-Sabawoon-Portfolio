import {useState} from 'react';
import {PROJECTS,SOCIAL,ADS} from '../data/content';
import {IMG} from '../data/images';
import {Reveal,Sec,Tag} from '../components/ui';

function Case({p}){
  const [open,setOpen]=useState(false);
  const id='case-'+p.n.toLowerCase().replace(/[^a-z0-9]+/g,'-');
  const details=[['Objective',p.objective],['Strategy',p.strategy],['Execution',p.execution],['Results',p.results]].filter(([,v])=>v);
  return <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:border-teal/30 hover:shadow-xl">
    {p.img?<figure className="overflow-hidden bg-slate-100"><img loading="lazy" src={IMG[p.img]} alt={p.cap+' for '+p.n} className="aspect-[16/9] w-full object-cover object-top transition duration-500 group-hover:scale-[1.025]"/></figure>:<div className="flex aspect-[16/9] items-center justify-center bg-gradient-to-br from-navy to-slate-800 px-6 text-center"><span className="text-2xl font-extrabold tracking-tight text-white">{p.n}</span></div>}
    <div className="flex flex-1 flex-col p-5 sm:p-6"><p className="text-[11px] font-extrabold uppercase tracking-[.16em] text-teal">{p.ind}</p><h3 className="mt-2 text-xl font-extrabold tracking-tight text-navy">{p.n}</h3><p className="mt-1 text-sm text-slate-500">{p.type}</p>
      <div className="mt-4 flex flex-wrap gap-1.5">{p.svc.map(x=><Tag key={x}>{x}</Tag>)}</div>
      <div className="mt-auto pt-5"><button type="button" aria-expanded={open} aria-controls={id} onClick={()=>setOpen(v=>!v)} className="inline-flex items-center gap-2 text-sm font-bold text-teal transition hover:gap-3">{open?'Hide details':'Explore project'}<span aria-hidden="true">{open?'−':'↗'}</span></button>
      {open&&<div id={id} className="mt-4 border-t border-slate-100 pt-4">{details.length?<dl className="space-y-3 text-sm">{details.map(([label,value])=><div key={label}><dt className="text-[11px] font-extrabold uppercase tracking-wider text-slate-400">{label}</dt><dd className="mt-1 leading-relaxed text-slate-600">{value}</dd></div>)}</dl>:<p className="text-sm leading-relaxed text-slate-500">Further campaign details and performance information can be discussed on request.</p>}</div>}</div>
    </div>
  </article>;
}
const Gallery=({title,items,cols})=><div className="mt-16"><div className="mb-6 flex flex-wrap items-end justify-between gap-3"><div><p className="text-xs font-extrabold uppercase tracking-[.18em] text-teal">Campaign gallery</p><h2 className="mt-2 text-2xl font-extrabold tracking-tight text-navy">{title}</h2></div><p className="text-xs text-slate-400">{items.length} examples</p></div><ul className={'grid gap-4 '+cols}>{items.map(([key,name])=><li key={key}><figure className="h-full overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:shadow-md"><img loading="lazy" src={IMG[key]} alt={title+': '+name} className="w-full object-cover"/><figcaption className="px-4 py-3 text-sm font-bold text-navy">{name}</figcaption></figure></li>)}</ul></div>;
export function Portfolio(){return <Sec id="portfolio" eyebrow="Selected work" title="Projects & campaigns"><p className="-mt-5 mb-10 max-w-2xl text-base leading-relaxed text-slate-600">A selection of client engagements and marketing work across different industries. Project descriptions reflect the available portfolio information; detailed campaign metrics can be shared where appropriate.</p>
<ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{PROJECTS.map(p=><li key={p.n}><Reveal className="h-full"><Case p={p}/></Reveal></li>)}</ul>
<Gallery title="Social media management" items={SOCIAL} cols="grid-cols-2 sm:grid-cols-3 lg:grid-cols-4"/><Gallery title="Meta Ads campaign dashboards" items={ADS} cols="grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"/></Sec>}
