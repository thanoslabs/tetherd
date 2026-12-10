import {seeded,countChains} from './logic.js';
import {maximizeCoverage} from './alphabet-solver.js';
import {simulate} from './alphabet-simulation.js';
export function alphabetPuzzle(bank,date,{trials=500,percentile=.6}={}){
  const seed=Math.floor(Date.parse(date+'T00:00:00Z')/86400000),rng=seeded(seed);
  if(!Number.isFinite(seed)||percentile<=0||percentile>1)throw Error('Invalid puzzle parameters');
  for(let attempt=0;attempt<1500;attempt++){
    const pool=[...bank];
    for(let i=pool.length-1;i>0;i--){const j=Math.floor(rng()*(i+1));[pool[i],pool[j]]=[pool[j],pool[i]];}
    const selected=pool.slice(0,5);
    if(selected.length!==5||countChains(selected,10)<10)continue;
    const sample=simulate(selected,{trials,seed:seed+attempt});
    if(sample.completed<Math.max(1,trials*.2))continue;
    let cumulative=0,par=0;
    for(;par<=26;par++){cumulative+=sample.histogram[par];if(cumulative>=sample.completed*percentile)break;}
    const optimal=maximizeCoverage(selected);
    if(!optimal||optimal.score<par+2)continue;
    return {selected,par,optimal,sample};
  }
  throw Error('No suitable alphabet puzzle');
}
