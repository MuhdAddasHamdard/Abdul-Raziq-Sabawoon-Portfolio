import {useEffect} from 'react';
import {Outlet,useLocation} from 'react-router-dom';
import {motion} from 'framer-motion';
import {Navbar} from '../sections/Navbar';
import {Footer} from '../sections/Footer';
import {NAV,route} from '../data/content';
export default function Layout(){const {pathname}=useLocation();
  useEffect(()=>{scrollTo(0,0);const n=NAV.find(x=>route(x)===pathname);document.title=(n&&n!=='Home'?n+' — ':'')+'Abdul Raziq Sabawoon | Digital Marketing Specialist'},[pathname]);
  return <><a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded focus:bg-white focus:p-3">Skip to content</a><Navbar/>
  <motion.main id="main" key={pathname} initial={{opacity:0,y:8}} animate={{opacity:1,y:0}} transition={{duration:.35}} className={pathname==='/'?'':'pt-16'}><Outlet/></motion.main><Footer/></>}
