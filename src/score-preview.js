import {weightedScore} from './weighted-score.js';
import {collectedLetters} from './alphabet.js';
export function scorePreview(answers,index,draft){
 const before=weightedScore(answers),next=[...answers];next[index]=draft;
 const after=weightedScore(next),oldLetters=new Set(collectedLetters(answers));
 return {delta:after.points-before.points,unique:after.unique,bonus:after.bonus,newLetters:collectedLetters(next).filter(l=>!oldLetters.has(l))};
}
export function paintPreview(answers,index,draft){
 const el=document.querySelector('.score-preview');if(!el)return;
 const p=scorePreview(answers,index,draft);
 el.textContent=draft.trim()? `Draft: ${p.delta>=0?'+':''}${p.delta} pts · ${p.unique}/26 letters · ${p.bonus} repeat pts`:'';
 document.querySelectorAll('.alphabet-tracker span').forEach(tile=>tile.classList.toggle('preview-letter',!!draft.trim()&&p.newLetters.includes(tile.textContent)));
}
