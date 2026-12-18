const fs=require('fs'),vm=require('vm'),assert=require('assert/strict');
const html=fs.readFileSync('dist/index.html','utf8');
let script=html.split('<script>')[1].split('</script>')[0];
script=script.replace(/window\.addEventListener\('beforeunload'[\s\S]*?intro\(\);\s*$/,'');
const store=new Map(),context={window:{},document:{},setInterval(){},localStorage:{getItem:k=>store.get(k)??null,setItem:(k,v)=>store.set(k,String(v))}};
vm.createContext(context);vm.runInContext(script,context);
const {bank,sources,counts,deck,historyKey,seenKey}=JSON.parse(vm.runInContext('JSON.stringify({bank:activeBank(),sources:SOURCES,counts:Object.fromEntries(Object.keys(DOMAINS).map(d=>[d,activeBank().filter(q=>q.d===d).length])),deck:makeDeck().map(q=>q.id),historyKey:HISTORY_KEY,seenKey:SEEN_KEY})',context));
assert.equal(bank.length,100);
assert.deepEqual(counts,{AVA:17,ETI:16,EFE:15,PRO:15,PAT:14,CIN:12,ANA:11});
assert.equal(new Set(deck).size,100);
assert.equal(historyKey,'mblex-rounds-v3');assert.equal(seenKey,'mblex-seen-v3');
assert(!html.includes('const EXTRA_QUESTIONS=')&&!html.includes('const TRIAL_BANK=')&&!html.includes('VARIANT_BANK'));
assert(html.includes('Baixar históricos anteriores'));
const british=/\b(?:colour|centre|organis(?:e|ed|ation)|analysed|behaviour|programme|practise|licence|paediatric|oedema|lymphoedema|anaemia|haemorrhage|specialised|individualised|towards|mobilisation|recognise|authorise|fibre|theatre|travelling)\b/i;
const oldArchives=['arquivo/banco-555-2026-12-04/index.html','arquivo/banco-100-v2-2026-12-04/index.html'];
const old=oldArchives.filter(file=>fs.existsSync(file)).map(file=>fs.readFileSync(file,'utf8'));
const issues=[];
for(const q of bank){
 const en=[q.q[0],q.why[0],...q.o.map(o=>o[0]),...q.o.slice(1).map(o=>o[2])];
 if(!/^H26-\d{3}$/.test(q.id))issues.push(q.id+': ID');
 if(!sources[q.s]||!/^https:\/\//.test(sources[q.s][1]))issues.push(q.id+': source');
 if(!q.topic||q.l!==4)issues.push(q.id+': metadata');
 if(q.q.length!==2||q.why.length!==2||q.q.some(x=>!x)||q.why.some(x=>!x))issues.push(q.id+': languages');
 if(![3,4].includes(q.o.length)||q.o[0].length!==2||q.o.slice(1).some(o=>o.length!==4||o.some(x=>!x)))issues.push(q.id+': options');
 if(new Set(q.o.map(o=>o[0].toLowerCase())).size!==q.o.length)issues.push(q.id+': duplicate choice');
 if(en.some(x=>british.test(x||'')))issues.push(q.id+': British English');
 if(old.some(archive=>archive.includes(q.q[0])))issues.push(q.id+': copied old stem');
 for(let i=0;i<q.o.length;i++){
  const rendered=vm.runInContext(`explanation(makeDeck().find(q=>q.id===${JSON.stringify(q.id)}),${i},'EN')`,context);
  if(!rendered.includes('Por que as outras não')||!rendered.includes('Fontes:'))issues.push(q.id+': feedback render '+i);
 }
}
if(new Set(bank.map(q=>q.q[0].toLowerCase())).size!==100)issues.push('duplicate stems');
if(new Set(bank.map(q=>q.topic)).size!==100)issues.push('duplicate topics');
for(const d of Object.keys(counts)){
 const chosen=JSON.parse(vm.runInContext(`JSON.stringify(makeDeck(${JSON.stringify(d)}).map(q=>q.id))`,context));
 if(chosen.length!==counts[d]||new Set(chosen).size!==counts[d])issues.push(d+': filter');
}
for(const [filter,domains,expected] of [['weak',['EFE','AVA','ETI'],48],['borderline',['CIN','PRO'],27]]){
 const selected=JSON.parse(vm.runInContext(`JSON.stringify(makeDeck(${JSON.stringify(filter)}).map(q=>({id:q.id,d:q.d})))`,context));
 if(selected.length!==expected||new Set(selected.map(q=>q.id)).size!==expected||selected.some(q=>!domains.includes(q.d)))issues.push(filter+': focus filter');
}
store.set('mblex-seen-v3',JSON.stringify(['H26-001']));
const fresh=JSON.parse(vm.runInContext('JSON.stringify(eligibleBank().map(q=>q.id))',context));
if(fresh.length!==99||fresh.includes('H26-001'))issues.push('seen persistence');
console.log(JSON.stringify({count:bank.length,counts,threeChoices:bank.filter(q=>q.o.length===3).length,fourChoices:bank.filter(q=>q.o.length===4).length,legacyComparison:old.length+'/2 archives',issues},null,2));
if(issues.length)process.exitCode=1;
