import {Menu,X,ArrowUpRight,Mail,Phone,MapPin,Target,Search,Megaphone,Share2,PenLine,Users,ShoppingCart,Send,GraduationCap,BarChart3,ArrowUp,Check,Filter,Link2,Database} from 'lucide-react';
const M={menu:Menu,x:X,arrow:ArrowUpRight,mail:Mail,phone:Phone,pin:MapPin,target:Target,search:Search,mega:Megaphone,share:Share2,pen:PenLine,users:Users,cart:ShoppingCart,send:Send,grad:GraduationCap,chart:BarChart3,up:ArrowUp,check:Check,funnel:Filter,link:Link2,crm:Database};
export const I=({n,c='w-5 h-5'})=>{const C=M[n];return <C aria-hidden="true" className={c} strokeWidth={1.8}/>};
