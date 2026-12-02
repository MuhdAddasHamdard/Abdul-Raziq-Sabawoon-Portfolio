import {IMG} from '../data/images';
import {I} from '../components/Icon';

const skills = [
  {label:'Marketing',icon:'mega',className:'left-[1%] top-[15%] -rotate-6 sm:left-[5%] sm:top-[13%]'},
  {label:'Ads',icon:'chart',className:'right-[1%] top-[29%] rotate-6 sm:right-[7%] sm:top-[24%]'},
  {label:'Brand',icon:'target',className:'left-[7%] top-[69%] rotate-3 sm:left-[17%] sm:top-[68%]'},
  {label:'Social Media',icon:'share',className:'right-0 top-[76%] -rotate-3 sm:right-[2%] sm:top-[61%]'},
];

const highlights = [
  {value:'4+',label:'Years of Experience'},
  {value:'11',label:'Featured Projects & Accounts'},
  {value:'8',label:'Brands Featured'},
  {value:'8',label:'Professional Roles'},
];

export function Hero(){
  return <section id="home" className="relative isolate overflow-hidden bg-[#fffdf9] pb-12 pt-20 text-[#171717] sm:pt-32 lg:pb-16 lg:pt-36">
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
      <div className="absolute inset-0 opacity-[.22]" style={{backgroundImage:'radial-gradient(#d6d0c7 .7px,transparent .7px)',backgroundSize:'7px 7px'}}/>
      <div className="absolute -right-28 -top-32 h-80 w-80 rounded-full bg-orange-100/70 blur-3xl"/>
      <div className="absolute -left-28 bottom-0 h-72 w-72 rounded-full bg-orange-50 blur-3xl"/>
    </div>

    <div className="mx-auto max-w-6xl px-5 sm:px-8">
      <div className="mx-auto max-w-4xl text-center">
        <div className="inline-flex -rotate-2 items-center rounded-full border border-[#d9d4cd] bg-white/80 px-4 py-1.5 text-xs font-medium text-[#55504a] shadow-sm">
          <span className="mr-2 text-[#f28b36]">✳</span>Hello there
        </div>
        <h1 className="mt-3 text-[2.5rem] font-extrabold leading-[1.04] tracking-[-.055em] sm:text-6xl lg:text-[4.25rem]">
          I’m <span className="text-[#f28b36]">Abdul Raziq</span> <span role="img" aria-label="waving hand">👋</span>,
          <span className="mt-1 block text-[1.95rem] tracking-[-.045em] sm:text-4xl lg:text-[3.25rem]">A Brand &amp; Marketing Specialist</span>
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-sm leading-6 text-[#66615c] sm:text-base">
          Helping brands grow through thoughtful strategy, digital campaigns and meaningful audience connections.
        </p>
      </div>

      <div className="relative mx-auto -mt-7 min-h-[285px] max-w-5xl sm:mt-2 sm:min-h-[470px]">
        <div aria-hidden="true" className="absolute bottom-0 left-1/2 h-[200px] w-[225px] -translate-x-1/2 rounded-t-full bg-[#f7b36f] shadow-[0_0_35px_10px_rgba(247,179,111,0.22)] sm:h-[330px] sm:w-[390px] lg:h-[390px] lg:w-[520px] lg:shadow-[0_0_65px_22px_rgba(247,179,111,0.30)]"/>
        <div aria-hidden="true" className="absolute bottom-0 left-1/2 h-[150px] w-[170px] -translate-x-1/2 rounded-t-full border border-white/25 shadow-[0_0_24px_8px_rgba(255,255,255,0.18)] sm:h-[260px] sm:w-[310px] lg:h-[305px] lg:w-[420px] lg:border-white/20 lg:shadow-[0_0_42px_14px_rgba(255,255,255,0.20)]"/>
        <div className="absolute bottom-0 left-1/2 z-10 h-[285px] w-[235px] -translate-x-1/2 overflow-hidden sm:h-[430px] sm:w-[330px]">
          <img src={IMG.me} alt="Abdul Raziq Sabawoon" className="h-full w-full object-cover object-top [mask-image:linear-gradient(to_bottom,black_83%,transparent_100%)]"/>
        </div>

        {skills.map(skill=><div key={skill.label} className={'absolute z-20 inline-flex items-center gap-1 rounded-full bg-[#171717] px-2.5 py-1.5 text-[9px] font-semibold text-white shadow-lg sm:gap-1.5 sm:px-3 sm:text-[11px] '+skill.className}>
          <I n={skill.icon} c="h-3.5 w-3.5 text-[#f7ad64]"/>{skill.label}
        </div>)}

        <div className="absolute left-0 top-[34%] z-20 hidden max-w-[205px] text-left sm:block">
          <span className="block text-3xl leading-none text-[#4c5665]">“</span>
          <p className="mt-1 text-[11px] leading-[1.65] text-[#65615d]">
            I bring strategy and creativity together to help businesses build a stronger, more consistent digital presence.
          </p>
        </div>

        <div className="absolute right-0 top-[34%] z-20 hidden text-center sm:block">
          <p className="text-3xl font-extrabold tracking-tight text-[#171717]">4+ Years</p>
          <p className="mx-auto mt-0.5 max-w-[125px] text-[10px] leading-tight text-[#68615b]">in Digital Marketing &amp; Brand Growth</p>
        </div>

        <div className="absolute bottom-3 left-1/2 z-30 flex h-9 -translate-x-1/2 items-center whitespace-nowrap rounded-full border border-white/50 bg-[#302b26]/90 p-1 shadow-xl backdrop-blur sm:bottom-5">
          <a href="#portfolio" className="inline-flex h-7 min-h-0 items-center justify-center gap-1.5 rounded-full bg-[#a5f3e5] px-4 py-0 text-[11px] font-bold leading-none text-[#171717] transition hover:bg-[#7ff0dd]">Portfolio <I n="arrow" c="h-3 w-3"/></a>
          <a href="#contact" className="inline-flex h-7 items-center rounded-full px-4 text-[11px] font-semibold text-white transition hover:bg-white/10 hover:text-[#ffc184]">Hire me</a>
        </div>
      </div>

    </div>

    <div className="relative mt-10 overflow-hidden border-y border-[#e9e2d9] bg-white/70 py-5 sm:mt-12" aria-label="Professional highlights">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-[#fffdf9] to-transparent sm:w-24"/>
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-[#fffdf9] to-transparent sm:w-24"/>
      <div className="hero-stats-track flex w-max items-center">
        {[0,1].map(copy=><div key={copy} className="flex shrink-0 items-center" aria-hidden={copy===1}>
          {highlights.map((item,index)=><div key={item.label} className="flex items-center">
            <div className="flex min-w-[190px] items-center justify-center gap-3 px-6 sm:min-w-[245px] sm:px-10">
              <span className="text-3xl font-extrabold tracking-tight text-[#f28b36] sm:text-4xl">{item.value}</span>
              <span className="max-w-[125px] text-left text-[10px] font-bold uppercase leading-[1.5] tracking-[.13em] text-[#625b54] sm:max-w-[150px] sm:text-[11px]">{item.label}</span>
            </div>
            <span className="h-1.5 w-1.5 rounded-full bg-[#e9a365]" aria-hidden="true"/>
          </div>)}
        </div>)}
      </div>
    </div>
    <style>{`
      @keyframes hero-stat-marquee {
        from { transform: translateX(0); }
        to { transform: translateX(-50%); }
      }
      .hero-stats-track { animation: hero-stat-marquee 32s linear infinite; }
      .hero-stats-track:hover { animation-play-state: paused; }
      @media (prefers-reduced-motion: reduce) {
        .hero-stats-track { animation: none; }
      }
    `}</style>
  </section>;
}
