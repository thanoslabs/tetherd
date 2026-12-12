export function answerReportUrl(question,answer,date){
 const params=new URLSearchParams({title:'Missing answer: '+answer,body:'Question ID: '+question.id+'\nPrompt: '+question.prompt+'\nProposed answer: '+answer+'\nPuzzle: '+date+'\n\nReference or explanation (optional):\n'});
 return 'https://github.com/thanoslabs/tetherd/issues/new?'+params;
}
