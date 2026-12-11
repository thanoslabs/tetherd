import {canComplete,last,normalize} from './logic.js';
export function continuationStatus(sequence,answers,index,answer){
 const prefix=answers.map((a,i)=>i<index?a:i===index?answer:'');
 if(!canComplete(sequence,prefix))return 'dead-end';
 const fixed=[...answers];fixed[index]=answer;
 return canComplete(sequence,fixed)?'possible':'edit-later';
}
export function highlightLast(answer,escape){
 const chars=Array.from(answer);
 let i=chars.length-1;while(i>=0&&!normalize(chars[i]))i--;
 if(i<0)return escape(answer);
 return escape(chars.slice(0,i).join(''))+'<span class="handoff-letter">'+escape(chars[i])+'</span>'+escape(chars.slice(i+1).join(''));
}
export function handoffMarkup(answer,escape,animate=false){
 const letter=last(answer).toUpperCase();
 return letter?'<span class="letter-handoff '+(animate?'handoff-animate':'')+'"><span class="handoff-source">'+highlightLast(answer,escape)+'</span><span aria-hidden="true"> → </span><strong class="handoff-target">'+letter+'</strong><span class="handoff-label">Next answer starts with '+letter+'</span></span>':'';
}
export function warningMarkup(answer,escape,status){
 return '<dialog class="completion-modal chain-warning" aria-labelledby="chain-warning-title"><div class="eyebrow">CHAIN CHECK</div><h2 id="chain-warning-title">A valid answer, but '+(status==='dead-end'?'a dead end':'a broken chain')+'</h2><p><strong>'+escape(answer)+'</strong> is a great answer, but '+(status==='dead-end'?'there are no more possible word chains with your answers so far.':'you will need to edit later answers to complete your chain.')+'</p><p>Submit it anyway, or try another answer?</p><form method="dialog" class="modal-actions"><button class="ghost" value="submit">Submit anyway</button><button class="primary" value="retry" autofocus>Try another answer</button></form></dialog>';
}
export function confirmContinuation(sequence,answers,index,answer,escape,commit){
 const status=continuationStatus(sequence,answers,index,answer);
 if(status==='possible'){commit();return;}
 if(document.querySelector('.chain-warning'))return;
 document.body.insertAdjacentHTML('beforeend',warningMarkup(answer,escape,status));
 const dialog=document.querySelector('.chain-warning');
 dialog.addEventListener('close',()=>{const accepted=dialog.returnValue==='submit';dialog.remove();if(accepted)commit();else document.querySelector('#answer, #tutorial-answer')?.focus();},{once:true});
 dialog.showModal();
}
