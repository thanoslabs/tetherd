import {normalize} from './logic.js';

// New puzzles opt in explicitly; historical manifests keep their original scoring.
export const ALPHABET_RULES = Object.freeze({version:3, length:5, tagline:'Chain your answers. Collect the alphabet.'});
export function letterMask(answer) {
  let mask=0;
  for(const c of normalize(answer)) mask |= 1 << (c.charCodeAt(0)-97);
  return mask;
}
export function popcount(mask) {
  let count=0;
  while(mask){mask &= mask-1;count++;}
  return count;
}
export function alphabetMask(answers) {
  return answers.reduce((mask,answer)=>mask|letterMask(answer),0);
}
export function alphabetScore(answers) {return popcount(alphabetMask(answers));}
export function collectedLetters(answers) {
  const mask=alphabetMask(answers);
  return Array.from('ABCDEFGHIJKLMNOPQRSTUVWXYZ').filter((_,i)=>mask&(1<<i));
}
export function marginalScores(answers) {
  let mask=0;
  return answers.map(answer=>{
    const next=mask|letterMask(answer);
    const gain=popcount(next)-popcount(mask);
    mask=next;
    return gain;
  });
}
export function scoreAgainstPar(answers,par) {
  if(!Number.isInteger(par)||par<0||par>26) throw new RangeError('Invalid par');
  return alphabetScore(answers)-par;
}
