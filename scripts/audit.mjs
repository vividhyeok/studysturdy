import fs from 'node:fs';
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
// 실제 콘텐츠 모듈을 임시 ESM으로 컴파일해 동일한 데이터에서 누락/링크/자산을 검증한다.
const dir=fs.mkdtempSync('/tmp/studytoon-audit-');
execFileSync('node',['node_modules/typescript/bin/tsc','--ignoreConfig','--target','es2022','--module','es2022','--moduleResolution','bundler','--skipLibCheck','--outDir',dir,'content/types.ts','content/inventory.ts','content/strips.ts','content/episodes.ts']);
for(const name of ['types','inventory','strips','episodes']){let output=fs.readFileSync(`${dir}/${name}.js`,'utf8');for(const other of ['types','inventory','strips','episodes'])output=output.replaceAll(`'./${other}'`,`'./${other}.mjs'`);fs.writeFileSync(`${dir}/${name}.mjs`,output)}
const {concepts}=await import(`${dir}/inventory.mjs`);const {episodes}=await import(`${dir}/episodes.mjs`);
assert.equal(episodes.length,20);assert.equal(new Set(concepts.map(c=>c.id)).size,concepts.length);
for(const c of concepts){assert(c.page>=1&&c.page<=6);assert(episodes[c.episode-1]?.conceptIds.includes(c.id))}
for(const e of episodes){assert(e.conceptIds.length>0);for(const s of e.strips){assert(fs.existsSync(`public${s.image}`),s.image);assert(s.width>0&&s.height>0&&s.panelCount>0);assert(s.transcript.trim());assert(s.alt.trim())}if(e.status==='published'){assert(e.strips.reduce((n,s)=>n+s.panelCount,0)>=e.plannedPanels);assert(fs.existsSync(`content/reviews/episode-${e.id}.md`),'Review required')}}
console.log(JSON.stringify({episodes:episodes.length,sourcePages:6,inventory:concepts.length,published:episodes.filter(e=>e.status==='published').length,strips:episodes.reduce((n,e)=>n+e.strips.length,0),panels:episodes.reduce((n,e)=>n+e.strips.reduce((a,s)=>a+s.panelCount,0),0)},null,2));
fs.rmSync(dir,{recursive:true});
