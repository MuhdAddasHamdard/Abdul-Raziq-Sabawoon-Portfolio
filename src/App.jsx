import {BrowserRouter,Routes,Route,Navigate} from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import NotFound from './pages/NotFound';

const legacySections=['about','services','experience','portfolio','skills','training','contact'];
export default function App(){
  return <BrowserRouter><Routes><Route element={<Layout/>}>
    <Route index element={<Home/>}/>
    {legacySections.map(section=><Route key={section} path={section} element={<Navigate to={'/#'+section} replace/>}/>)}
    <Route path="*" element={<NotFound/>}/>
  </Route></Routes></BrowserRouter>;
}
