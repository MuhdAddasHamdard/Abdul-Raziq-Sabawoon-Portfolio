import {BrowserRouter,Routes,Route,Navigate} from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import NotFound from './pages/NotFound';
import {Skills} from './sections/Skills';
import {Training} from './sections/Training';
import {Contact} from './sections/Contact';

export default function App(){
  return <BrowserRouter><Routes><Route element={<Layout/>}>
    <Route index element={<Home/>}/>
    <Route path="skills" element={<Skills/>}/>
    <Route path="training" element={<Training/>}/>
    <Route path="contact" element={<Contact/>}/>
    {['about','services','experience','portfolio'].map(section=><Route key={section} path={section} element={<Navigate to={'/#'+section} replace/>}/>)}
    <Route path="*" element={<NotFound/>}/>
  </Route></Routes></BrowserRouter>;
}
