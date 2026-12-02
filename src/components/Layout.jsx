import {useEffect} from 'react';
import {Outlet,useLocation} from 'react-router-dom';
import {motion,useReducedMotion} from 'framer-motion';
import {Navbar} from '../sections/Navbar';
import {Footer} from '../sections/Footer';
import {NAV,route} from '../data/content';

const PAGE_META={
  '/':'Digital marketing strategy, SEO, paid advertising and professional training by Abdul Raziq Sabawoon in Kabul, Afghanistan.',
  '/about':'Learn about Abdul Raziq Sabawoon, his digital marketing experience, expertise and professional approach.',
  '/services':'Explore SEO, Google Ads, Meta Ads, social media management, lead generation and digital marketing training services.',
  '/experience':'Professional experience and career history of digital marketing specialist Abdul Raziq Sabawoon.',
  '/portfolio':'Selected digital marketing projects, campaign examples, social media work and advertising dashboards.',
  '/skills':'Digital marketing skills, platforms, tools and professional expertise.',
  '/training':'Digital marketing training, teaching experience, education and professional development.',
  '/contact':'Contact Abdul Raziq Sabawoon for digital marketing projects, consulting and professional training.'
};
export default function Layout(){
  const {pathname}=useLocation();
  const reduce=useReducedMotion();
  useEffect(()=>{
    window.scrollTo({top:0,behavior:reduce?'auto':'smooth'});
    const page=NAV.find(n=>route(n)===pathname);
    document.title=(page&&page!=='Home'?page+' | ':'')+'Abdul Raziq Sabawoon — Digital Marketing';
    let meta=document.querySelector('meta[name="description"]');
    if(!meta){meta=document.createElement('meta');meta.name='description';document.head.appendChild(meta);}
    meta.content=PAGE_META[pathname]||'Digital marketing portfolio of Abdul Raziq Sabawoon.';
  },[pathname,reduce]);
  return <><a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-white focus:p-3 focus:text-navy focus:shadow-lg">Skip to content</a><Navbar/>
    <motion.main id="main" key={pathname} initial={reduce?false:{opacity:0,y:10}} animate={{opacity:1,y:0}} transition={{duration:.28}} className={pathname==='/'?'':'pt-16'}><Outlet/></motion.main>
    <Footer/>
  </>;
}
