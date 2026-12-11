import {prepare} from './alphabet-solver.js';
import {popcount} from './alphabet.js';
import {LETTER_VALUES,weightedScore} from './weighted-score.js';
export function weightedBeam(sequence,{width=128}={}){
 if(!Number.isSafeInteger(width)||width<1)throw Error('Invalid beam width');
 const rows=prepare(sequence).map(row=>row.map(a=>({...a,value:[...a.n].reduce((s,l)=>s+LETTER_VALUES[l],0)})));
 const suffix=Array(rows.length+1).fill(0),maxValue=Array(rows.length+1).fill(0);
 for(let i=rows.length-1;i>=0;i--){suffix[i]=rows[i].reduce((m,a)=>m|a.mask,suffix[i+1]);maxValue[i]=maxValue[i+1]+rows[i].reduce((m,a)=>Math.max(m,a.value),0);}
 const uniqueValue=mask=>{let value=0;for(let i=0;i<26;i++)if(mask&(1<<i))value+=LETTER_VALUES[String.fromCharCode(97+i)];return 100*popcount(mask)-value;};
 let beam=[{answers:[],used:new Set(),end:'',mask:0,value:0,score:0}],pruned=false;
 for(let i=0;i<rows.length;i++){
  const byStart=new Map();for(const a of rows[i]){if(!byStart.has(a.start))byStart.set(a.start,[]);byStart.get(a.start).push(a);}
  const next=[];
  for(const state of beam)for(const a of state.end?byStart.get(state.end)||[]:rows[i]){
   if(state.used.has(a.n)||(i+1<rows.length&&!rows[i+1].some(b=>b.start===a.end)))continue;
   const mask=state.mask|a.mask,value=state.value+a.value,score=uniqueValue(mask)+value;
   const bound=uniqueValue(mask|suffix[i+1])+value+maxValue[i+1];
   next.push({parent:state,a,mask,value,score,bound});
   if(next.length>=width*4){next.sort((a,b)=>b.bound-a.bound||b.score-a.score);next.length=width;pruned=true;}
  }
  next.sort((a,b)=>b.bound-a.bound||b.score-a.score);
  if(next.length>width)pruned=true;
  beam=next.slice(0,width).map(({parent,a,mask,value,score})=>({answers:[...parent.answers,a.answer],used:new Set([...parent.used,a.n]),end:a.end,mask,value,score}));
  if(!beam.length)return null;
 }
 const best=beam.sort((a,b)=>b.score-a.score)[0];
 return {answers:best.answers,score:weightedScore(best.answers).points,optimal:!pruned};
}
