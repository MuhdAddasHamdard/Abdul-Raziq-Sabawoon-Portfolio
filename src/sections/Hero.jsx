import {IMG} from '../data/images';
import {I} from '../components/Icon';
import {Btn} from '../components/ui';

const focus = ['SEO & organic growth','Google & Meta Ads','Social media strategy','Digital marketing training'];

export function Hero(){
  return <section id="home" className="dark relative isolate overflow-hidden bg-[#091522] pb-16 pt-28 sm:pb-20 sm:pt-32 lg:pb-24 lg:pt-36">
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
      <div className="absolute -right-40 -top-36 h-[34rem] w-[34rem] rounded-full bg-teal/20 blur-[110px]"/>
      <div className="absolute -bottom-56 left-[28%] h-[30rem] w-[30rem] rounded-full bg-cyan-500/10 blur-[120px]"/>
      <div className="absolute inset-0 opacity-[.055]" style={{backgroundImage:'linear-gradient(rgba(255,255,255,.7) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.7) 1px,transparent 1px)',backgroundSize:'56px 56px'}}/>
      <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent"/>
    </div>

    <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-[1.08fr_.92fr] lg:gap-16">
      <div className="max-w-2xl">
        <div className="inline-flex items-center gap-2 rounded-full border border-teal/30 bg-teal/10 px-3.5 py-2 text-[11px] font-bold uppercase tracking-[.17em] text-mint">
          <span className="h-1.5 w-1.5 rounded-full bg-mint shadow-[0_0_12px_#5EEAD4]"/>
          Digital marketing · SEO · Professional training
        </div>

        <p className="mt-8 text-sm font-semibold tracking-wide text-slate-400">Hello, I’m Abdul Raziq Sabawoon</p>
        <h1 className="mt-3 text-[2.65rem] font-extrabold leading-[1.06] tracking-[-.045em] text-white sm:text-5xl lg:text-[3.8rem]">
          Turning digital strategy into <span className="bg-gradient-to-r from-mint via-teal-200 to-white bg-clip-text text-transparent">meaningful growth.</span>
        </h1>
        <p className="mt-6 max-w-xl text-base leading-8 text-slate-300 sm:text-lg">
          I help businesses build stronger online visibility, reach the right audiences and turn campaigns into meaningful customer opportunities. Alongside client work, I deliver practical training that helps people build real digital marketing skills.
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <Btn href="#portfolio" v="m">Explore selected work <I n="arrow" c="h-4 w-4"/></Btn>
          <Btn href="#contact" v="g">Discuss a project <I n="arrow-up-right" c="h-4 w-4"/></Btn>
        </div>

        <div className="mt-11 border-t border-white/10 pt-6">
          <p className="text-[10px] font-extrabold uppercase tracking-[.2em] text-slate-500">Areas of focus</p>
          <ul className="mt-4 grid gap-x-5 gap-y-3 sm:grid-cols-2">
            {focus.map(item=><li key={item} className="flex items-center gap-2.5 text-sm font-medium text-slate-300"><span className="flex h-5 w-5 items-center justify-center rounded-full bg-teal/15 text-mint"><I n="check" c="h-3 w-3"/></span>{item}</li>)}
          </ul>
        </div>
      </div>

      <div className="relative mx-auto w-full max-w-[27rem] lg:mr-0">
        <div aria-hidden="true" className="absolute -inset-5 rounded-[2.5rem] border border-white/[.08] rotate-[-5deg]"/>
        <div className="absolute -inset-1 rounded-[2rem] bg-gradient-to-br from-mint/40 via-teal/10 to-transparent blur-xl"/>
        <div className="relative overflow-hidden rounded-[1.8rem] border border-white/15 bg-[#142536] p-2 shadow-[0_30px_90px_rgba(0,0,0,.4)]">
          <div className="relative overflow-hidden rounded-[1.35rem]">
            <img src={IMG.me} alt="Portrait of Abdul Raziq Sabawoon" className="aspect-[4/5] w-full object-cover object-top"/>
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#07121f] via-[#07121f]/75 to-transparent px-6 pb-6 pt-24">
              <p className="text-xs font-bold uppercase tracking-[.2em] text-mint">Digital marketing specialist</p>
              <p className="mt-1 text-2xl font-extrabold tracking-tight text-white">Abdul Raziq Sabawoon</p>
              <p className="mt-1 text-sm text-slate-300">Kabul, Afghanistan</p>
            </div>
          </div>
        </div>

        <div className="absolute -left-5 top-10 hidden rounded-2xl border border-white/10 bg-[#102235]/95 px-4 py-3 shadow-xl backdrop-blur-md sm:block sm:-left-12">
          <p className="text-[10px] font-bold uppercase tracking-[.16em] text-slate-400">Experience</p>
          <p className="mt-1 text-3xl font-extrabold leading-none text-white">4<span className="text-mint">+</span></p>
          <p className="mt-1 text-xs font-medium text-slate-400">Years in digital marketing</p>
        </div>

        <div className="absolute -bottom-6 -right-2 max-w-[14rem] rounded-2xl border border-white/10 bg-white p-4 shadow-2xl sm:-right-8">
          <div className="flex items-center gap-2 text-teal"><I n="target" c="h-4 w-4"/><span className="text-[10px] font-extrabold uppercase tracking-[.16em]">My approach</span></div>
          <p className="mt-2 text-sm font-bold leading-snug text-[#102235]">Clear strategy. Thoughtful execution. Continuous improvement.</p>
        </div>
      </div>
    </div>

    <div className="mx-auto mt-20 max-w-6xl px-5 sm:px-8">
      <div className="grid grid-cols-1 gap-4 border-t border-white/10 pt-6 sm:grid-cols-3 sm:gap-8">
        <div><p className="text-[10px] font-extrabold uppercase tracking-[.2em] text-slate-500">01 / Strategy</p><p className="mt-1 text-sm font-semibold text-slate-200">Understand the audience and the objective.</p></div>
        <div><p className="text-[10px] font-extrabold uppercase tracking-[.2em] text-slate-500">02 / Execution</p><p className="mt-1 text-sm font-semibold text-slate-200">Build focused campaigns across the right channels.</p></div>
        <div><p className="text-[10px] font-extrabold uppercase tracking-[.2em] text-slate-500">03 / Optimization</p><p className="mt-1 text-sm font-semibold text-slate-200">Learn from performance and improve over time.</p></div>
      </div>
    </div>
  </section>;
}
