import {normalize} from './logic.js';
import {letterMask,popcount} from './alphabet.js';

export function prepare(sequence){
  return sequence.map(q=>{
    const seen=new Set();
    return q.answers.flatMap(answer=>{
      const n=normalize(answer);
      if(!n||seen.has(n))return [];
      seen.add(n);
      return [{answer,n,start:n[0],end:n.at(-1),mask:letterMask(answer)}];
    });
  });
}
// Exact branch and bound; suffix masks are optimistic upper bounds.
export function maximizeCoverage(sequence){
  const rows=prepare(sequence), suffix=Array(rows.length+1).fill(0);
  for(let i=rows.length-1;i>=0;i--)suffix[i]=rows[i].reduce((m,a)=>m|a.mask,suffix[i+1]);
  const indexed=rows.map(row=>{const byStart=new Map();for(const a of row){if(!byStart.has(a.start))byStart.set(a.start,[]);byStart.get(a.start).push(a);}return byStart;});
  let best=null,visited=0;
  const used=new Set(),chain=[];
  function visit(i,end,mask){
    visited++;
    if(best&&popcount(mask|suffix[i])<=best.score)return;
    if(i===rows.length){best={score:popcount(mask),answers:[...chain]};return;}
    const options=(end?(indexed[i].get(end)||[]):rows[i]).filter(a=>!used.has(a.n))
      .sort((a,b)=>popcount(mask|b.mask)-popcount(mask|a.mask));
    for(const a of options){
      used.add(a.n);chain.push(a.answer);
      visit(i+1,a.end,mask|a.mask);
      chain.pop();used.delete(a.n);
      if(best?.score===26)return;
    }
  }
  visit(0,'',0);
  return best?{...best,visited}:null;
}
