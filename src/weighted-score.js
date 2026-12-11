import {normalize} from './logic.js';
export const WEIGHTED_RULES=Object.freeze({version:4,length:5,newLetterPoints:100});
export const LETTER_VALUES=Object.freeze(Object.fromEntries(['AEILNORSTU','DG','BCMP','FHVWY','K','','','JX','','QZ'].flatMap((group,i)=>Array.from(group,l=>[l.toLowerCase(),i+1]))));
export function weightedScore(answers){
  const seen=new Set();
  const marginal=answers.map(answer=>{
    let unique=0,bonus=0;
    for(const letter of normalize(answer)){
      if(seen.has(letter))bonus+=LETTER_VALUES[letter];
      else{seen.add(letter);unique++;}
    }
    return {unique,bonus,points:unique*100+bonus};
  });
  const bonus=marginal.reduce((n,a)=>n+a.bonus,0);
  return {unique:seen.size,bonus,points:seen.size*100+bonus,marginal};
}
