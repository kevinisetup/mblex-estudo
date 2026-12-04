const fs=require('fs'),vm=require('vm');
let script=fs.readFileSync('dist/index.html','utf8').split('<script>')[1].split('</script>')[0];
script=script.replace(/window\.addEventListener\('beforeunload'[\s\S]*?intro\(\);\s*$/,'');
const context={window:{},document:{},setInterval(){},localStorage:{getItem(){return null},setItem(){}}};
vm.createContext(context);vm.runInContext(script,context);
const {bank,domains,levels,sources}=JSON.parse(vm.runInContext('JSON.stringify({bank:activeBank(),domains:DOMAINS,levels:LEVELS,sources:SOURCES})',context));
const lines=['# Questões completas do simulado MBLEx','','Banco ativo: '+bank.length+' questões originais. O banco anterior está fora do aplicativo e preservado no arquivo local.','','O gabarito e cada alternativa têm motivo de revisão. As fontes sustentam o conceito; as questões não são itens oficiais.',''];
for(const d of Object.keys(domains)){
 lines.push('## '+domains[d],'');
 for(const q of bank.filter(q=>q.d===d)){
  lines.push('### '+q.id+' · '+q.topic+' · '+levels[q.l-1],'','**EN:** '+q.q[0],'','**PT:** '+q.q[1],'');
  q.o.forEach((o,i)=>lines.push('- '+String.fromCharCode(65+i)+'. '+o[0]+' / '+o[1]+(i===0?' **[correta no arquivo; embaralhada no app]**':'')));
  lines.push('','**Fundamento:** '+q.why.join(' / '),'','**Outras alternativas:**');
  q.o.slice(1).forEach((o,i)=>lines.push('- '+String.fromCharCode(66+i)+': '+o[2]+' / '+o[3]));
  lines.push('','**Fonte:** ['+sources[q.s][0]+']('+sources[q.s][1]+')','');
 }
}
fs.writeFileSync('dist/questoes-completas.md',lines.join('\n').replace(/\n*$/,'\n'),'utf8');
console.log('Cataloged '+bank.length+' questions');
