import {writeFile} from 'node:fs/promises';
import {normalize} from '../src/logic.js';
// English common names (P1843), not scientific names or generated variants.
const roots={2:'Q729',10:'Q5113',13:'Q10884',17:'Q506'};
const [id,out]=process.argv.slice(2);
if(!roots[id]||!out)throw Error('Usage: node scripts/fetch-wikidata-answers.mjs QUESTION_ID OUTPUT.json');
const query=`SELECT DISTINCT ?name WHERE {
 ?taxon wdt:P171* wd:${roots[id]}; wdt:P1843 ?name.
 FILTER(LANG(?name)="en")
} ORDER BY ?name`;
const url='https://query.wikidata.org/sparql?'+new URLSearchParams({query,format:'json'});
const response=await fetch(url,{headers:{'User-Agent':'tetherd-answer-import/1.0 (https://github.com/thanoslabs/tetherd)','Accept':'application/sparql-results+json'},signal:AbortSignal.timeout(120000)});
if(!response.ok)throw Error('Wikidata HTTP '+response.status);
const data=await response.json(),seen=new Set(),answers=[];
for(const row of data.results.bindings){
 const a=row.name.value.trim(),n=normalize(a);
 if(!n||a.length>80||! /^[\\p{Script=Latin}\\p{M} '\\-]+$/u.test(a)||seen.has(n))continue;
 seen.add(n);answers.push(a);
}
if(!answers.length)throw Error('Empty source result');
await writeFile(out,JSON.stringify({source:'https://www.wikidata.org/',license:'CC0-1.0',query,retrievedAt:new Date().toISOString(),answers},null,2)+'\n');
console.log('Review snapshot before importing:',answers.length);
