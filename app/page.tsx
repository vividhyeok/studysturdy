import Reader from './reader';
import {catalog} from '../content/catalog';
export default function Page(){ return <Reader work={catalog[0]}/> }
