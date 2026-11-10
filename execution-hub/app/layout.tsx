import type {Metadata} from 'next';
import './globals.css';
export const metadata:Metadata={title:'SearchECOmm · Execution Hub',description:'From a healthier marketplace vision to a focused quarterly plan.'};
export default function Layout({children}:{children:React.ReactNode}){return <html lang="en"><body>{children}</body></html>}
