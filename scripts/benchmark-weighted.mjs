import {questions} from '../src/questions.js';
import {seeded} from '../src/logic.js';
import {simulateWeighted} from '../src/weighted-puzzle.js';
import {weightedScore} from '../src/weighted-score.js';
const candidates=Number(process.argv[2]||1000),trials=Number(process.argv[3]||1000);
if(![candidates,trials].every(n=>Number.isSafeInteger(n)&&n>0))throw Error('Positive integer counts required');
const rng=seeded(20261211),report=[];
for(const length of [5,6,7]){
 const start=performance.now(),scores=[],pairs={},bestCoverage=Array(27).fill(0);let completed=0,deadPuzzles=0;
 for(let i=0;i<candidates;i++){
  const pool=[...questions];
  for(let j=pool.length-1;j>0;j--){const k=Math.floor(rng()*(j+1));[pool[j],pool[k]]=[pool[k],pool[j]];}
  const sequence=pool.slice(0,length),sample=simulateWeighted(sequence,{trials,seed:i+1});
  for(const score of sample.scores)scores.push(score);
  completed+=sample.scores.length;
  if(!sample.best)deadPuzzles++;else bestCoverage[weightedScore(sample.best.answers).unique]++;
  for(let j=1;j<sequence.length;j++){const key=sequence[j-1].id+'>'+sequence[j].id,p=pairs[key]??={count:0,completion:0};p.count++;p.completion+=sample.completionRate;}
 }
 scores.sort((a,b)=>a-b);
 const quantile=p=>scores.length?scores[Math.ceil(scores.length*p)-1]:null;
 report.push({length,candidates,trials,completionRate:completed/(candidates*trials),deadPuzzles,p50:quantile(.5),p60:quantile(.6),p90:quantile(.9),bestCoverage,worstPairs:Object.entries(pairs).map(([pair,p])=>({pair,count:p.count,meanPuzzleCompletion:p.completion/p.count})).filter(p=>p.count>=5).sort((a,b)=>a.meanPuzzleCompletion-b.meanPuzzleCompletion).slice(0,10),elapsedMs:Math.round(performance.now()-start)});
}
console.log(JSON.stringify(report,null,2));
