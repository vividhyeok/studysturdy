export type Concept = {id:string; page:number; episode:number; kind:'개념'|'예시'|'숫자'|'예외'|'판례'; text:string};
export type Panel = {id:string; scene:string; dialogue:string[]; concepts:string[]; image?:string; gap?:'short'|'long'; kind?:'art'|'caption'};
export type Strip = {id:string;image:string;width:number;height:number;alt:string;transcript:string;panelCount:number};
export type Episode = {id:number; title:string; teaser:string; plannedPanels:number; status:'preview'|'draft'|'published'; panels:Panel[]; strips:Strip[]; conceptIds:string[]};
