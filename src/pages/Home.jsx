import {Hero} from '../sections/Hero';
import {Reveal,A} from '../components/ui';
import {I} from '../components/Icon';
const CARDS=[['Services','What I do across SEO, paid ads, social media and strategy.'],['Portfolio','Selected projects, screenshots and campaign work.'],['Training','Teaching, mentoring and professional development.']];
export default function Home(){return <><Hero/>
<section className="py-20"><div className="mx-auto max-w-6xl px-5 sm:px-8"><h2 className="text-2xl font-extrabold text-navy md:text-3xl">Explore</h2>
<ul className="mt-8 grid gap-5 md:grid-cols-3">{CARDS.map(([t,d])=><li key={t}><Reveal className="h-full"><A href={'#'+t.toLowerCase()} className="group block h-full rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-teal/40 hover:shadow-lg"><span className="flex items-center justify-between text-lg font-bold text-navy">{t}<I n="arrow" c="h-5 w-5 text-teal transition group-hover:translate-x-0.5"/></span><span className="mt-2 block text-sm">{d}</span></A></Reveal></li>)}</ul></div></section></>}
