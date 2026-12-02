import {useEffect} from 'react';
import {Outlet,useLocation} from 'react-router-dom';
import {motion,useReducedMotion} from 'framer-motion';
import {Navbar} from '../sections/Navbar';
import {Footer} from '../sections/Footer';

export default function Layout(){
  const {pathname}=useLocation();
  const reduce=useReducedMotion();
  useEffect(()=>{
    document.title='Abdul Raziq Sabawoon — Digital Marketing Specialist & Trainer';
    let meta=document.querySelector('meta[name="description"]');
    if(!meta){meta=document.createElement('meta');meta.name='description';document.head.appendChild(meta);}
    meta.content='Explore the work, services, professional experience, marketing skills and training of Abdul Raziq Sabawoon, a digital marketing specialist based in Kabul, Afghanistan.';
  },[]);
  return <><a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-white focus:p-3 focus:text-navy focus:shadow-lg">Skip to content</a><Navbar/>
    <motion.main id="main" key={pathname} initial={reduce?false:{opacity:0,y:10}} animate={{opacity:1,y:0}} transition={{duration:.28}} className={pathname==='/'?'':'pt-16'}><Outlet/></motion.main>
    <Footer/>
  </>;
}
