import {catalog} from '../../../content/catalog';
import Reader from '../../reader';
import {notFound} from 'next/navigation';
export function generateStaticParams(){return catalog.map(w=>({slug:w.series.id}))}
export default async function WorkPage({params}:{params:Promise<{slug:string}>}){const {slug}=await params;const work=catalog.find(w=>w.series.id===slug);if(!work)notFound();return <Reader work={work}/>}
