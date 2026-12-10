import {questions} from '../src/questions.js';
import {seeded} from '../src/logic.js';
import {simulate} from '../src/alphabet-simulation.js';
const candidates=Number(process.argv[2]||100),trials=Number(process.argv[3]||1000);
if(!Number.isInteger(candidates)||candidates<1)throw new Error('Invalid candidate count');
const rng=seeded(20261210);
for(const length of [5,6,7]){
  const summary={length,candidates,trialsPerCandidate:trials,random:Array(27).fill(0),greedy:Array(27).fill(0),completed:{random:0,greedy:0}};
  for(let i=0;i<candidates;i++){
    const pool=[...questions];
    for(let j=pool.length-1;j>0;j--){const k=Math.floor(rng()*(j+1));[pool[j],pool[k]]=[pool[k],pool[j]];}
    for(const strategy of ['random','greedy']){
      const result=simulate(pool.slice(0,length),{trials,seed:i+1,strategy});
      result.histogram.forEach((v,k)=>summary[strategy][k]+=v);
      summary.completed[strategy]+=result.completed;
    }
  }
  console.log(JSON.stringify(summary));
}
