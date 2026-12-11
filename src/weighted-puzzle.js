import {seeded,countChains} from './logic.js';
import {prepare} from './alphabet-solver.js';
import {weightedScore} from './weighted-score.js';
export function simulateWeighted(sequence,{trials=2000,seed=1}={}){
  if(!Number.isInteger(trials)||trials<1)throw Error('Invalid trials');
  const rows=prepare(sequence).map(row=>{const byStart=new Map();for(const a of row){if(!byStart.has(a.start))byStart.set(a.start,[]);byStart.get(a.start).push(a);}return {row,byStart};});
  const rng=seeded(seed),scores=[];let best=null;
  for(let t=0;t<trials;t++){
    const used=new Set(),answers=[];let end='';
    for(const {row,byStart} of rows){
      const options=(end?byStart.get(end)||[]:row).filter(a=>!used.has(a.n));
      if(!options.length)break;
      const a=options[Math.floor(rng()*options.length)];
      used.add(a.n);answers.push(a.answer);end=a.end;
    }
    if(answers.length!==rows.length)continue;
    const score=weightedScore(answers).points;scores.push(score);
    if(!best||score>best.score)best={score,answers};
  }
  scores.sort((a,b)=>a-b);
  return {scores,best,completionRate:scores.length/trials};
}
export function weightedPuzzle(bank,date,{trials=2000,percentile=.6}={}){
  const seed=Math.floor(Date.parse(date+'T00:00:00Z')/86400000),rng=seeded(seed);
  if(!Number.isFinite(seed)||percentile<=0||percentile>1)throw Error('Invalid puzzle parameters');
  for(let attempt=0;attempt<1500;attempt++){
    const pool=[...bank];
    for(let i=pool.length-1;i>0;i--){const j=Math.floor(rng()*(i+1));[pool[i],pool[j]]=[pool[j],pool[i]];}
    const selected=pool.slice(0,5);
    if(selected.length!==5||countChains(selected,10)<10)continue;
    const sample=simulateWeighted(selected,{trials,seed:seed+attempt});
    if(sample.completionRate<.2)continue;
    const par=sample.scores[Math.ceil(sample.scores.length*percentile)-1];
    if(sample.best.score<par+200)continue;
    return {selected,par,editor:sample.best,sample};
  }
  throw Error('No suitable weighted puzzle');
}
