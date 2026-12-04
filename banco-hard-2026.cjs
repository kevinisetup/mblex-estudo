const {rows:previous,SOURCES_V2:previousSources}=require('./banco-novo-2026.cjs');
const SOURCES_V2={
 ...previousSources,
 bodymechanics:['AMTA · mecânica corporal','https://my.amtamassage.org/uploads/cms/documents/ipp_body_mechanics_resource_guidelines_for_effective_body_mechanics_3.01.17.pdf'],
 bleeding:['American Heart Association · anticoagulantes e hematomas','https://www.heart.org/en/health-topics/atrial-fibrillation/treatment-and-prevention-of-atrial-fibrillation/atrial-fibrillation-medications'],
 jointplay:['Estudo em PMC · movimento articular acessório','https://pmc.ncbi.nlm.nih.gov/articles/PMC6983015/'],
 pain:['ABMP · ajuste diante de dor aguda','https://www.abmp.com/Massage-and-Bodywork-Magazine/Issues/novemberdecember-2023/put-your-shoulder-into-it-part-2'],
 numbness:['ABMP · sintomas neurológicos durante massagem','https://www.abmp.com/Massage-and-Bodywork-Magazine/Issues/novemberdecember-2023/put-your-shoulder-into-it-part-2']
};
const stems=require('./hard-stems-2026.cjs');
if(stems.length!==previous.length||previous.length!==100)throw Error('Hard bank needs 100 stems');
const rows=previous.map((item,i)=>({
 ...item,
 id:`H26-${String(i+1).padStart(3,'0')}`,
 l:4,
 topic:`hard-${item.topic}`,
 q:stems[i],
 origin:'banco autoral hard 2026',
 o:item.o.map(option=>[...option]),
 why:[...item.why]
}));
const wrong=(en,pt,whyEn,whyPt)=>[en,pt,whyEn,whyPt];
function options(n,wrongOptions,{right,why,source}={}){
 const q=rows[n-1];
 if(!q||wrongOptions.length!==q.o.length-1||wrongOptions.some(o=>o.length!==4))throw Error('Invalid alternatives '+n);
 q.o=[right||q.o[0],...wrongOptions];
 if(why)q.why=why;
 if(source)q.s=source;
}
module.exports={rows,SOURCES_V2,options,wrong};
