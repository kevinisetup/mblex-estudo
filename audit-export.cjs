const fs=require('fs'),vm=require('vm');
let script=fs.readFileSync('dist/index.html','utf8').split('<script>')[1].split('</script>')[0];
script=script.replace(/window\.addEventListener\('beforeunload'[\s\S]*?intro\(\);\s*$/,'');
const context={window:{},document:{},setInterval(){},localStorage:{getItem(){return null},setItem(){}}};
vm.createContext(context);vm.runInContext(script,context);
const {questions,sources}=JSON.parse(vm.runInContext('JSON.stringify({questions:activeBank(),sources:SOURCES})',context));
const clean=value=>String(value??'').replace(/[\t\r\n]+/g,' ').trim();
const header=['id','dominio','dificuldade','subtema','origem','fonte','url','pergunta_EN','pergunta_PT','correta_EN','correta_PT','fundamento_EN','fundamento_PT','total_alternativas'];
for(let i=1;i<=3;i++)header.push(`distrator_${i}_EN`,`distrator_${i}_PT`,`motivo_${i}_EN`,`motivo_${i}_PT`);
const rows=questions.map(q=>{
 const wrong=q.o.slice(1),source=sources[q.s];
 if(!source||![2,3].includes(wrong.length)||wrong.some(o=>o.length!==4))throw Error('Incomplete item '+q.id);
 return [q.id,q.d,q.l,q.topic,q.origin,...source,...q.q,...q.o[0].slice(0,2),...q.why,q.o.length,...Array.from({length:3},(_,i)=>wrong[i]||['—','—','—','—']).flat()].map(clean).join('\t');
});
if(questions.length!==100)throw Error('Unexpected bank size: '+questions.length);
fs.writeFileSync('BANCO-AUDITAVEL-100-2026.tsv',[header.join('\t'),...rows].join('\n')+'\n','utf8');
console.log('Exported '+rows.length+' questions');
