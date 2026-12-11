import {alphabetScore} from './alphabet.js';
export function summarize(records,today){
 const byDate=new Map();
 for(const r of records){if(!r.completed||!Number.isFinite(r.best?.score)||!Array.isArray(r.best.answers))continue;const old=byDate.get(r.date);if(!old||r.version>old.version)byDate.set(r.date,r);}
 const days=[...byDate.values()].filter(r=>r.date<=today).sort((a,b)=>b.date.localeCompare(a.date));
 const previous=d=>new Date(Date.parse(d+'T00:00:00Z')-86400000).toISOString().slice(0,10);
 let streak=0,expected=byDate.has(today)?today:previous(today);
 for(const r of days){if(r.date!==expected)break;streak++;expected=previous(expected);}
 const weighted=days.filter(r=>r.version===4),withPar=weighted.filter(r=>Number.isFinite(r.par));
 return {played:days.length,streak,best:weighted.length?Math.max(...weighted.map(r=>r.best.score)):null,average:weighted.length?Math.round(weighted.reduce((n,r)=>n+r.best.score,0)/weighted.length):null,averagePar:withPar.length?Math.round(withPar.reduce((n,r)=>n+r.best.score-r.par,0)/withPar.length):null,coverage:days.length?Math.max(...days.map(r=>alphabetScore(r.best.answers))):null,recent:days.slice(0,10)};
}
export function readStats(storage,today){
 const records=[];
 try{for(let i=0;i<storage.length;i++){const key=storage.key(i),m=key?.match(/^tetherd:v([234]):(\d{4}-\d{2}-\d{2})$/);if(!m)continue;try{records.push({...JSON.parse(storage.getItem(key)),version:Number(m[1]),date:m[2]});}catch{}}}catch{}
 return summarize(records,today);
}
