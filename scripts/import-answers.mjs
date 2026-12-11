import {readFile,writeFile} from 'node:fs/promises';
import {normalize} from '../src/logic.js';
const [id,input]=process.argv.slice(2);
if(!/^\d+$/.test(id||'')||!input)throw Error('Usage: node scripts/import-answers.mjs QUESTION_ID SOURCE.json');
const path='questions/'+id+'.json';
const q=JSON.parse(await readFile(path,'utf8'));
const source=JSON.parse(await readFile(input,'utf8'));
if(!source.source||!source.license||!Array.isArray(source.answers))throw Error('Source attribution, license and answers required');
const seen=new Set(q.answers.map(normalize));
for(const raw of source.answers){
  if(typeof raw!=='string')throw Error('Invalid answer');
  const answer=raw.trim(),key=normalize(answer);
  if(!key||answer.length>80||/[\r\n]/.test(answer))throw Error('Invalid answer: '+answer);
  if(!seen.has(key)){seen.add(key);q.answers.push(answer);}
}
q.sources=[...new Map([...(q.sources||[]),{source:source.source,license:source.license}].map(s=>[JSON.stringify(s),s])).values()];
await writeFile(path,JSON.stringify(q,null,2)+'\n');
console.log(q.answers.length+' accepted answers');
