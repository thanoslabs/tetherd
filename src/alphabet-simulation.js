import {prepare} from './alphabet-solver.js';
import {popcount} from './alphabet.js';
import {seeded} from './logic.js';

export function simulate(sequence,{trials=1000,seed=1,strategy='random'}={}){
  if(!Number.isInteger(trials)||trials<1)throw new RangeError('Invalid trials');
  if(!['random','greedy'].includes(strategy))throw new RangeError('Invalid strategy');
  const rows=prepare(sequence),rng=seeded(seed),histogram=Array(27).fill(0);
  const gains=Array(rows.length).fill(0);
  let completed=0;
  for(let t=0;t<trials;t++){
    let mask=0,end='',used=new Set(),marginal=[];
    for(const row of rows){
      let options=row.filter(a=>(!end||a.start===end)&&!used.has(a.n));
      if(!options.length)break;
      if(strategy==='greedy'){
        const best=Math.max(...options.map(a=>popcount(mask|a.mask)));
        options=options.filter(a=>popcount(mask|a.mask)===best);
      }
      const a=options[Math.floor(rng()*options.length)];
      marginal.push(popcount(mask|a.mask)-popcount(mask));
      mask|=a.mask;end=a.end;used.add(a.n);
    }
    if(marginal.length!==rows.length)continue;
    completed++;histogram[popcount(mask)]++;
    marginal.forEach((v,i)=>gains[i]+=v);
  }
  return {trials,completed,histogram,completionRate:completed/trials,meanMarginal:gains.map(v=>completed?v/completed:null)};
}
