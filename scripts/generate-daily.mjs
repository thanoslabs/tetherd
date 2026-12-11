import {mkdir,writeFile,readFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {questions} from '../src/questions.js';
import {dailyQuestions,solve,normalize,PUZZLE_LENGTH,countChains,MIN_DAILY_CHAINS} from '../src/logic.js';
import {weightedPuzzle} from '../src/weighted-puzzle.js';
import {weightedScore} from '../src/weighted-score.js';
const args=process.argv.slice(2);
const force=args.includes('--force');
const dates=args.filter(a=>a!=='--force');
if(dates.length>1||dates.some(a=>a.startsWith('-'))||(force&&dates.length!==1))throw Error('Usage: node scripts/generate-daily.mjs [YYYY-MM-DD] [--force]');
const date=dates[0]||new Date(Date.now()+2*86400000).toISOString().slice(0,10);
const [year,month,day]=date.split('-');
const file='puzzles/'+year+'/'+month+'/'+day+'.json';
if(!/^\d{4}-\d{2}-\d{2}$/.test(date)||new Date(date+'T00:00:00Z').toISOString().slice(0,10)!==date)throw Error('Invalid UTC date');
try{await readFile(file);if(!force){console.log('Puzzle already exists:',file);process.exit(0);}console.log('Regenerating existing puzzle:',file);}catch(e){if(e.code!=='ENOENT')throw e;}
const recentSequences=[];
for(let offset=1;offset<=14;offset++){
 const previous=new Date(Date.parse(date+'T00:00:00Z')-offset*86400000).toISOString().slice(0,10);
 try{const manifest=JSON.parse(await readFile('puzzles/'+previous.replaceAll('-','/')+'.json','utf8'));if(Array.isArray(manifest.questionIds))recentSequences.push(manifest.questionIds);}
 catch(e){if(e.code!=='ENOENT')throw e;}
}
const {selected:chosen,par,editor:sampleBest}=weightedPuzzle(questions,date,{recentSequences});
const chainCount=countChains(chosen);
if(chainCount<MIN_DAILY_CHAINS)throw Error('Daily puzzle outside chain-count bounds: '+chainCount);
const editor={answers:sampleBest.answers,cost:sampleBest.score};
if(!editor||editor.answers.length!==5)throw Error('Puzzle is not solvable');
const signature=editor.answers.map(normalize).join('|');
const hash=createHash('sha256').update(signature).digest('hex');
const payload={date,questionIds:chosen.map(q=>q.id),editorChoiceHash:hash,editorChoiceLetters:weightedScore(editor.answers).unique,editorChoicePoints:editor.cost,minimumVerifiedChainCount:chainCount,par,version:4};
await mkdir('puzzles/'+year+'/'+month,{recursive:true});
await writeFile(file,JSON.stringify(payload,null,2)+'\n');
console.log('Generated',date,'questions:',payload.questionIds.join(', '),'valid chains:',chainCount,'editor points:',editor.cost);
