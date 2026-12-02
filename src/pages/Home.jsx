import {Hero} from '../sections/Hero';
import {About} from '../sections/About';
import {Services} from '../sections/Services';
import {Experience} from '../sections/Experience';
import {Portfolio} from '../sections/Portfolio';
import {Skills} from '../sections/Skills';
import {Training} from '../sections/Training';
import {Contact} from '../sections/Contact';

export default function Home(){
  return <>
    <Hero/>
    <About/>
    <Services/>
    <Experience/>
    <Portfolio/>
    <Skills/>
    <Training/>
    <Contact/>
  </>;
}
