import {lazy,Suspense} from 'react';
import {BrowserRouter,Routes,Route} from 'react-router-dom';
import Layout from './components/Layout';
const P={Home:lazy(()=>import('./pages/Home')),About:lazy(()=>import('./pages/About')),Services:lazy(()=>import('./pages/Services')),Experience:lazy(()=>import('./pages/Experience')),Portfolio:lazy(()=>import('./pages/Portfolio')),Skills:lazy(()=>import('./pages/Skills')),Training:lazy(()=>import('./pages/Training')),Contact:lazy(()=>import('./pages/Contact')),NotFound:lazy(()=>import('./pages/NotFound'))};
export default function App(){return <BrowserRouter><Suspense fallback={<div className="min-h-screen"/>}><Routes><Route element={<Layout/>}>
<Route index element={<P.Home/>}/>{['About','Services','Experience','Portfolio','Skills','Training','Contact'].map(n=>{const C=P[n];return <Route key={n} path={n.toLowerCase()} element={<C/>}/>})}<Route path="*" element={<P.NotFound/>}/></Route></Routes></Suspense></BrowserRouter>}
