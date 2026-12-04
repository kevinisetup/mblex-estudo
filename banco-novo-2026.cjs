// Banco autoral para o treino pessoal. Cada linha tem uma fonte do conceito.
// A primeira alternativa é o gabarito editorial; a interface embaralha as opções.
const SOURCES_V2={
 autonomic:['OpenStax · sistema nervoso autônomo','https://openstax.org/books/anatomy-and-physiology-2e/pages/15-1-divisions-of-the-autonomic-nervous-system'],
 receptors:['OpenStax · receptores sensoriais','https://openstax.org/books/anatomy-and-physiology-2e/pages/14-1-sensory-perception'],
 shoulder:['OpenStax · músculos da cintura escapular','https://openstax.org/books/anatomy-and-physiology-2e/pages/11-5-muscles-of-the-pectoral-girdle-and-upper-limbs'],
 spine:['OpenStax · coluna vertebral','https://openstax.org/books/anatomy-and-physiology-2e/pages/7-3-the-vertebral-column'],
 nervous:['OpenStax · medula espinal e nervos','https://openstax.org/books/anatomy-and-physiology-2e/pages/13-4-the-spinal-cord'],
 lymph:['OpenStax · órgãos linfáticos','https://openstax.org/books/anatomy-and-physiology-2e/pages/21-1-anatomy-of-the-lymphatic-and-immune-systems'],
 skin:['OpenStax · camadas da pele','https://openstax.org/books/anatomy-and-physiology-2e/pages/5-1-layers-of-the-skin'],
 heart:['OpenStax · vasos sanguíneos','https://openstax.org/books/anatomy-and-physiology-2e/pages/20-2-blood-flow-blood-pressure-and-resistance'],
 contraction:['OpenStax · contrações musculares','https://openstax.org/books/anatomy-and-physiology-2e/pages/10-4-nervous-system-control-of-muscle-tension'],
 joints:['OpenStax · articulações sinoviais','https://openstax.org/books/anatomy-and-physiology-2e/pages/9-4-synovial-joints'],
 shingles:['CDC · herpes-zóster','https://www.cdc.gov/shingles/about/index.html'],
 ms:['MedlinePlus · esclerose múltipla','https://medlineplus.gov/multiplesclerosis.html'],
 arthritis:['NIAMS · artrite reumatoide','https://www.niams.nih.gov/health-topics/rheumatoid-arthritis'],
 osteoarthritis:['NIAMS · osteoartrite','https://www.niams.nih.gov/health-topics/osteoarthritis'],
 sprain:['MedlinePlus · entorses e distensões','https://medlineplus.gov/sprainsandstrains.html'],
 bolster:['ABMP · apoio em decúbito ventral','https://www.abmp.com/massage-and-bodywork-magazine/issues/novemberdecember-2018/6-ways-bolster-budget'],
 hipaa:['HHS · HIPAA','https://www.hhs.gov/hipaa/for-professionals/privacy/index.html'],
 license:['FSMTB · exame e licenciamento','https://fsmtb.org/examination/'],
 handwashing:['CDC · higiene das mãos','https://www.cdc.gov/clean-hands/hcp/clinical-safety/index.html'],
 business:['SBA · plano de negócios','https://legacy.sba.gov/business-guide/plan-your-business/write-your-business-plan'],
 businesssummary:['SCORE · resumo executivo','https://www.score.org/articles/developing-a-strategy-business-plan/'],
 partnership:['SBA · estrutura de empresa','https://www.sba.gov/business-guide/launch-your-business/choose-business-structure'],
 cellulitis:['MedlinePlus · celulite infecciosa','https://medlineplus.gov/ency/article/000855.htm'],
 psoriasis:['NIAMS · psoríase','https://www.niams.nih.gov/health-topics/psoriasis'],
 thermal:['NCBI Bookshelf · efeitos de calor e frio','https://www.ncbi.nlm.nih.gov/books/NBK52308/'],
 jointplay:['Manual de mobilização · movimento articular acessório','https://www.clinicians-view.com/University/PDF/JMC01/JMC01TextPreview.pdf'],
 gout:['NIAMS · gota','https://www.niams.nih.gov/health-topics/gout'],
 capillaries:['OpenStax · trocas capilares','https://openstax.org/books/anatomy-and-physiology-2e/pages/20-3-capillary-exchange'],
 w2:['IRS · formulário W-2','https://www.irs.gov/instructions/iw2w3'],
 correction:['CMS · correção de prontuários','https://www.cms.gov/files/document/r10365pi.pdf#page=54']
};

// [rótulo EN, rótulo PT, motivo de descarte quando for distrator EN, PT]
const V={
 sympathetic:['Sympathetic division','Divisão simpática','It mobilizes the body during a threat.','Mobiliza o corpo diante de ameaça.'],
 parasympathetic:['Parasympathetic division','Divisão parassimpática','It supports rest and digestion.','Favorece repouso e digestão.'],
 somatic:['Somatic motor system','Sistema motor somático','It drives skeletal muscle contraction.','Controla a contração do músculo esquelético.'],
 sensory:['Sensory pathway','Via sensorial','It carries information toward the central nervous system.','Conduz informações ao sistema nervoso central.'],
 dorsal:['Dorsal root','Raiz dorsal','It carries sensory input into the spinal cord.','Conduz informação sensorial para a medula.'],
 ventral:['Ventral root','Raiz ventral','It carries motor output away from the spinal cord.','Conduz comandos motores para fora da medula.'],
 vagus:['Vagus nerve','Nervo vago','It carries major parasympathetic output to thoracic and abdominal organs.','Conduz importante saída parassimpática para órgãos torácicos e abdominais.'],
 adrenal:['Adrenal medulla','Medula suprarrenal','It releases catecholamines during sympathetic activation.','Libera catecolaminas durante ativação simpática.'],
 node:['Lymph node','Linfonodo','It filters lymph along lymphatic vessels.','Filtra a linfa ao longo dos vasos linfáticos.'],
 spleen:['Spleen','Baço','It filters blood and contributes to immune surveillance.','Filtra o sangue e participa da vigilância imune.'],
 thymus:['Thymus','Timo','It supports maturation of T lymphocytes.','Participa da maturação dos linfócitos T.'],
 thoracicduct:['Thoracic duct','Ducto torácico','It returns lymph to the venous circulation.','Devolve linfa à circulação venosa.'],
 dermis:['Dermis','Derme','It contains vessels, nerves, and many skin appendages.','Contém vasos, nervos e vários anexos da pele.'],
 epidermis:['Epidermis','Epiderme','It forms the superficial epithelial layer.','Forma a camada epitelial superficial.'],
 hypodermis:['Hypodermis','Hipoderme','It is subcutaneous tissue beneath the dermis.','É o tecido subcutâneo abaixo da derme.'],
 artery:['Artery','Artéria','It carries blood away from the heart.','Leva sangue para fora do coração.'],
 vein:['Vein','Veia','It carries blood toward the heart.','Leva sangue em direção ao coração.'],
 capillary:['Capillary','Capilar','Its thin wall permits exchange with tissues.','Sua parede fina permite trocas com os tecidos.'],
 manubrium:['Manubrium','Manúbrio','It is the superior part of the sternum.','É a parte superior do esterno.'],
 sternalbody:['Body of sternum','Corpo do esterno','It forms the long middle part of the sternum.','Forma a parte média e longa do esterno.'],
 xiphoid:['Xiphoid process','Processo xifoide','It is the inferior part of the sternum.','É a parte inferior do esterno.'],
 spindle:['Muscle spindle','Fuso muscular','It senses changes in skeletal muscle length.','Detecta mudanças no comprimento do músculo.'],
 golgi:['Golgi tendon organ','Órgão tendinoso de Golgi','It senses tension transmitted through a tendon.','Detecta tensão transmitida pelo tendão.'],
 pacinian:['Pacinian corpuscle','Corpúsculo de Pacini','It responds to deep pressure and rapid vibration.','Responde à pressão profunda e à vibração rápida.'],
 ruffini:['Ruffini ending','Terminação de Ruffini','It responds to skin or joint-capsule stretch.','Responde ao estiramento da pele ou cápsula articular.'],
 eccentric:['Eccentric contraction','Contração excêntrica','The active muscle lengthens while controlling force.','O músculo ativo alonga enquanto controla a força.'],
 concentric:['Concentric contraction','Contração concêntrica','The active muscle shortens while producing force.','O músculo ativo encurta enquanto produz força.'],
 isometric:['Isometric contraction','Contração isométrica','The muscle produces tension without visible joint movement.','O músculo gera tensão sem movimento articular visível.'],
 passive:['Passive movement','Movimento passivo','An external force moves the relaxed joint.','Uma força externa move a articulação relaxada.'],
 active:['Active range of motion','Amplitude de movimento ativa','The client moves the joint using their own muscles.','O cliente move a articulação com seus músculos.'],
 passiveROM:['Passive range of motion','Amplitude de movimento passiva','The examiner moves the relaxed joint.','O examinador move a articulação relaxada.'],
 resisted:['Resisted movement','Movimento resistido','The client moves or holds against opposing force.','O cliente move ou sustenta contra uma força oposta.'],
 reciprocal:['Reciprocal inhibition','Inibição recíproca','Agonist activity reduces activation of its antagonist.','A atividade do agonista reduz a ativação do antagonista.'],
 autogenic:['Autogenic inhibition','Inibição autogênica','Tendon-tension feedback reduces activity in the same muscle.','O retorno da tensão tendínea reduz a atividade do mesmo músculo.'],
 synergist:['Synergist','Sinergista','It assists the muscle producing the main action.','Auxilia o músculo que produz a ação principal.'],
 antagonist:['Antagonist','Antagonista','It produces an action opposing the agonist.','Produz ação oposta à do agonista.'],
 deltoidTub:['Deltoid tuberosity of the humerus','Tuberosidade deltoidea do úmero','It receives the deltoid insertion.','Recebe a inserção do deltoide.'],
 acromion:['Acromion of the scapula','Acrômio da escápula','It contributes to deltoid origin.','Participa da origem do deltoide.'],
 clavicle:['Lateral clavicle','Porção lateral da clavícula','It contributes to deltoid origin.','Participa da origem do deltoide.'],
 scapSpine:['Spine of the scapula','Espinha da escápula','It contributes to posterior deltoid origin.','Participa da origem posterior do deltoide.'],
 subscapFossa:['Subscapular fossa','Fossa subescapular','It is the origin on the anterior scapula for subscapularis.','É a origem do subescapular na face anterior da escápula.'],
 supraFossa:['Supraspinous fossa','Fossa supraespinal','It lies above the scapular spine and gives origin to supraspinatus.','Fica acima da espinha escapular e origina o supraespinal.'],
 infraFossa:['Infraspinous fossa','Fossa infraespinal','It lies below the scapular spine and gives origin to infraspinatus.','Fica abaixo da espinha escapular e origina o infraespinal.'],
 lesserTub:['Lesser tubercle of the humerus','Tubérculo menor do úmero','It receives the subscapularis insertion.','Recebe a inserção do subescapular.'],
 greaterTub:['Greater tubercle of the humerus','Tubérculo maior do úmero','It receives insertions of several rotator-cuff muscles.','Recebe inserções de vários músculos do manguito rotador.'],
 rhomboids:['Rhomboids','Romboides','They retract the scapula through medial-border attachments.','Retraem a escápula por fixações na borda medial.'],
 serratus:['Serratus anterior','Serrátil anterior','It protracts and upwardly rotates the scapula.','Faz protração e rotação superior da escápula.'],
 levator:['Levator scapulae','Levantador da escápula','It elevates and downwardly rotates the scapula.','Eleva e faz rotação inferior da escápula.'],
 upperTrap:['Upper trapezius','Trapézio superior','It elevates and helps upwardly rotate the scapula.','Eleva e ajuda na rotação superior da escápula.'],
 jointplay:['Joint play','Movimento acessório articular','It is small accessory movement within a joint.','É o pequeno movimento acessório dentro da articulação.'],
 flexion:['Flexion','Flexão','It usually decreases a joint angle.','Geralmente diminui o ângulo articular.'],
 extension:['Extension','Extensão','It usually increases a joint angle.','Geralmente aumenta o ângulo articular.'],
 abduction:['Abduction','Abdução','It moves away from the midline.','Afasta da linha média.'],
 adduction:['Adduction','Adução','It moves toward the midline.','Aproxima da linha média.'],
 pronation:['Pronation','Pronação','It turns the forearm so the palm faces posteriorly in anatomical position.','Gira o antebraço e leva a palma para trás na posição anatômica.'],
 supination:['Supination','Supinação','It turns the forearm so the palm faces anteriorly in anatomical position.','Gira o antebraço e leva a palma para frente na posição anatômica.'],
 dorsiflexion:['Dorsiflexion','Dorsiflexão','It brings the top of the foot toward the shin.','Aproxima o dorso do pé da canela.'],
 plantarflexion:['Plantar flexion','Flexão plantar','It points the foot away from the shin.','Afasta o pé da canela.'],
 inversion:['Inversion','Inversão','It turns the sole medially.','Gira a planta do pé para dentro.'],
 eversion:['Eversion','Eversão','It turns the sole laterally.','Gira a planta do pé para fora.'],
 shingles:['Shingles','Herpes-zóster','It results from reactivation of varicella-zoster virus.','Resulta da reativação do vírus varicela-zóster.'],
 psoriasis:['Psoriasis','Psoríase','It is a chronic inflammatory skin disease, not viral reactivation.','É uma doença inflamatória crônica da pele.'],
 cellulitis:['Cellulitis','Celulite infecciosa','It is a bacterial infection of deeper skin tissue.','É infecção bacteriana de tecidos mais profundos da pele.'],
 impetigo:['Impetigo','Impetigo','It is a superficial bacterial skin infection.','É infecção bacteriana superficial da pele.'],
 ms:['Multiple sclerosis','Esclerose múltipla','It is an immune-mediated disease of central nervous system myelin.','É doença imunomediada da mielina no sistema nervoso central.'],
 ra:['Rheumatoid arthritis','Artrite reumatoide','It is inflammatory autoimmune arthritis involving synovium.','É artrite autoimune inflamatória que envolve a sinóvia.'],
 oa:['Osteoarthritis','Osteoartrite','It involves degeneration of joint structures and cartilage.','Envolve degeneração das estruturas articulares e da cartilagem.'],
 gout:['Gout','Gota','It involves urate-crystal inflammation of a joint.','Envolve inflamação articular por cristais de urato.'],
 sprain:['Sprain','Entorse','It injures a ligament.','Lesiona um ligamento.'],
 strain:['Strain','Distensão muscular','It injures a muscle or tendon.','Lesiona músculo ou tendão.'],
 contusion:['Contusion','Contusão','It is tissue injury from a blow without the defining ligament tear.','É lesão por impacto sem a lesão ligamentar que define entorse.'],
 effleurage:['Effleurage','Deslizamento','It uses broad gliding contact.','Usa contato deslizante amplo.'],
 petrissage:['Petrissage','Amassamento','It lifts and kneads soft tissue.','Eleva e amassa tecidos moles.'],
 tapotement:['Tapotement','Percussão','It uses rhythmic striking movements.','Usa batidas rítmicas.'],
 friction:['Friction','Fricção','It uses localized rubbing with little glide.','Usa movimento localizado com pouco deslizamento.'],
 vibration:['Vibration','Vibração','It uses fine oscillating movement.','Usa movimento oscilatório fino.'],
 compression:['Compression','Compressão','It directs pressure into tissue without broad glide.','Direciona pressão ao tecido sem deslizamento amplo.'],
 heat:['Superficial heat','Calor superficial','It tends to increase local blood flow through vasodilation.','Tende a aumentar fluxo local por vasodilatação.'],
 cold:['Local cold','Frio local','It tends to reduce local blood flow through vasoconstriction.','Tende a reduzir fluxo local por vasoconstrição.'],
 reflexive:['Reflexive effect','Efeito reflexo','It describes an involuntary response mediated by neural pathways.','Descreve resposta involuntária mediada por vias nervosas.'],
 mechanical:['Mechanical effect','Efeito mecânico','It results directly from physical force on tissue.','Resulta diretamente de força física sobre o tecido.'],
 sensoryeffect:['Sensory effect','Efeito sensorial','It concerns perception of touch, pressure, or temperature.','Diz respeito à percepção de toque, pressão ou temperatura.'],
 subjective:['Subjective','Subjetivo','It records what the client reports.','Registra o que o cliente relata.'],
 objective:['Objective','Objetivo','It records observed or measured findings.','Registra achados observados ou medidos.'],
 assessment:['Assessment','Avaliação','It interprets findings within professional scope.','Interpreta achados dentro do escopo profissional.'],
 plan:['Plan','Plano','It records intended treatment and follow-up.','Registra conduta prevista e acompanhamento.'],
 informed:['Informed consent','Consentimento informado','It requires understanding and voluntary permission.','Exige compreensão e autorização voluntária.'],
 autonomy:['Client autonomy','Autonomia do cliente','It protects the client’s ability to choose and refuse.','Protege a capacidade do cliente de escolher e recusar.'],
 transference:['Transference','Transferência','It involves the client projecting feelings from another relationship onto the practitioner.','Envolve projeção, pelo cliente, de sentimentos de outra relação no profissional.'],
 countertransference:['Countertransference','Contratransferência','It involves the practitioner’s personal feelings affecting care.','Envolve sentimentos pessoais do profissional interferindo no atendimento.'],
 dual:['Dual relationship','Relação dupla','It adds another role to the therapeutic relationship.','Acrescenta outro papel à relação terapêutica.'],
 license:['State license','Licença estadual','The state regulator grants permission to practice.','O órgão estadual concede autorização para atuar.'],
 examPass:['Passing MBLEx result','Aprovação no MBLEx','Passing an exam alone does not grant a state license.','Passar na prova por si só não concede licença estadual.'],
 certificate:['Course certificate','Certificado de curso','It records training completion, not state authorization.','Registra conclusão de curso, sem autorizar atuação pelo estado.'],
 cleaning:['Cleaning','Limpeza','It removes soil before further surface processing.','Remove sujeira antes de outras etapas na superfície.'],
 disinfection:['Disinfection','Desinfecção','It destroys many pathogens on inanimate surfaces.','Elimina muitos patógenos em superfícies inanimadas.'],
 sterilization:['Sterilization','Esterilização','It eliminates all forms of microbial life, including spores.','Elimina todas as formas de vida microbiana, inclusive esporos.'],
 executive:['Executive summary','Resumo executivo','It opens a business plan but is often written after the other sections.','Abre o plano de negócios, mas costuma ser escrito após as outras seções.'],
 market:['Market analysis','Análise de mercado','It examines customers and competitors.','Examina clientes e concorrentes.'],
 operations:['Operations plan','Plano operacional','It describes how the business runs.','Descreve como a empresa funciona.'],
 partnership:['General partnership','Sociedade geral','It is a simple business structure for two or more owners.','É uma estrutura simples para dois ou mais proprietários.'],
 proprietorship:['Sole proprietorship','Empresa individual','It has one owner.','Tem um proprietário.'],
 corporation:['Corporation','Corporação','It requires a separate corporate structure.','Exige estrutura empresarial separada.']
};

const rows=[];
function t(d,l,s,topic,en,pt,key,other){
 const keys=[key,...other.split(' ')],choices=keys.map((k,i)=>{if(!V[k])throw Error('Missing term '+k);return i?[...V[k]]:V[k].slice(0,2)});
 rows.push({id:`B26-${String(rows.length+1).padStart(3,'0')}`,d,l,s,topic,q:[en,pt],o:choices,why:V[key].slice(2),origin:'banco autoral 2026'});
}
function c(d,l,s,topic,en,pt,correct,wrong,why){
 const options=[correct,...wrong].map((x,i)=>i?x:x.slice(0,2));
 rows.push({id:`B26-${String(rows.length+1).padStart(3,'0')}`,d,l,s,topic,q:[en,pt],o:options,why,origin:'banco autoral 2026'});
}

// Anatomy and physiology: 11.
t('ANA',4,'autonomic','heart-rate','During an acute threat, which division raises heart rate?','Durante uma ameaça aguda, qual divisão aumenta a frequência cardíaca?','sympathetic','parasympathetic somatic');
t('ANA',4,'autonomic','digestive-motility','A client rests after eating. Which division chiefly supports intestinal activity?','Um cliente repousa após comer. Qual divisão favorece a atividade intestinal?','parasympathetic','sympathetic somatic');
t('ANA',3,'autonomic','skeletal-motor','Which system supplies motor commands to skeletal muscle?','Qual sistema envia comandos motores ao músculo esquelético?','somatic','parasympathetic sympathetic sensory');
t('ANA',4,'nervous','sensory-root','A signal from skin enters the spinal cord through which root?','Por qual raiz entra na medula o sinal vindo da pele?','dorsal','ventral vagus');
t('ANA',4,'nervous','motor-root','A spinal motor command leaves through which root?','Por qual raiz sai um comando motor da medula?','ventral','dorsal vagus');
t('ANA',3,'lymph','blood-filter','Which organ filters blood rather than lymph?','Qual órgão filtra sangue em vez de linfa?','spleen','node thymus');
t('ANA',3,'lymph','lymph-filter','A small organ lies along a lymphatic vessel and filters its contents. What is it?','Um pequeno órgão fica no trajeto de um vaso linfático e filtra seu conteúdo. Qual é?','node','spleen thymus thoracicduct');
t('ANA',3,'skin','skin-vessels','Which skin layer contains blood vessels beneath the epidermis?','Qual camada da pele contém vasos abaixo da epiderme?','dermis','epidermis hypodermis');
t('ANA',3,'capillaries','exchange-vessel','At which vessel type do gases and nutrients cross between blood and tissue?','Em qual tipo de vaso gases e nutrientes passam entre sangue e tecido?','capillary','artery vein');
t('ANA',4,'sternum','sternal-angle','The sternal angle marks the junction of the manubrium with which part?','O ângulo esternal marca a junção do manúbrio com qual parte?','sternalbody','xiphoid manubrium');
t('ANA',4,'autonomic','catecholamine-source','Which structure releases catecholamines during sympathetic activation?','Qual estrutura libera catecolaminas durante ativação simpática?','adrenal','vagus thymus');

// Kinesiology: 12.
t('CIN',4,'receptors','tendon-tension','Which receptor monitors force transmitted through a tendon?','Qual receptor monitora a força transmitida por um tendão?','golgi','spindle pacinian ruffini');
t('CIN',4,'receptors','muscle-length','A quick muscle stretch activates which proprioceptor within the muscle belly?','Um alongamento rápido ativa qual proprioceptor no ventre muscular?','spindle','golgi pacinian');
t('CIN',4,'contraction','opposing-muscle','During elbow flexion, activation of the flexors reduces activation of the extensors. Which process explains this?','Na flexão do cotovelo, a ativação dos flexores reduz a dos extensores. Qual processo explica isso?','reciprocal','autogenic concentric isometric');
t('CIN',4,'contraction','same-muscle-inhibition','Tension feedback from a muscle tendon reduces activation of that same muscle. Which term fits?','O retorno da tensão de um tendão reduz a ativação do mesmo músculo. Qual termo corresponde?','autogenic','reciprocal eccentric isometric');
t('CIN',4,'contraction','controlled-lowering','The elbow flexors stay active as a client lowers a weight and the elbow extends. What contraction do the flexors perform?','Os flexores seguem ativos enquanto o cliente abaixa um peso e o cotovelo estende. Qual contração ocorre?','eccentric','concentric isometric passive');
t('CIN',3,'contraction','lifting-shortening','The elbow flexors shorten while lifting a weight. What contraction is this?','Os flexores do cotovelo encurtam ao levantar um peso. Qual é a contração?','concentric','eccentric isometric passive');
t('CIN',3,'contraction','static-hold','The client holds a weight still with the elbow at 90 degrees. Which contraction predominates in the elbow flexors?','O cliente sustenta um peso com o cotovelo parado a 90 graus. Qual contração predomina nos flexores?','isometric','concentric eccentric passive');
t('CIN',4,'shoulder','deltoid-distal-attachment','Which landmark receives the distal attachment of deltoid?','Qual marco ósseo recebe a fixação distal do deltoide?','deltoidTub','acromion clavicle scapSpine');
t('CIN',4,'shoulder','subscapularis-origin','Which surface gives origin to subscapularis?','Qual superfície dá origem ao subescapular?','subscapFossa','infraFossa supraFossa lesserTub');
t('CIN',4,'shoulder','scapular-retraction','Which muscle group inserts on the medial scapular border and retracts the scapula?','Qual grupo muscular se fixa na borda medial e retrai a escápula?','rhomboids','serratus levator upperTrap');
t('CIN',3,'jointplay','accessory-motion','Small passive gliding between joint surfaces is an example of what?','Pequeno deslizamento passivo entre superfícies articulares exemplifica o quê?','jointplay','active passiveROM resisted');
t('CIN',4,'shoulder','deltoid-origin','Which landmark belongs to the deltoid origin rather than its humeral insertion?','Qual marco pertence à origem do deltoide, em vez da sua inserção no úmero?','acromion','deltoidTub lesserTub greaterTub');

// Pathology and precautions: 14.
t('PAT',4,'shingles','varicella-reactivation','A unilateral painful vesicular eruption follows reactivation of varicella-zoster virus. Which condition fits?','Uma erupção dolorosa unilateral com vesículas decorre da reativação do vírus varicela-zóster. Qual condição corresponde?','shingles','psoriasis cellulitis impetigo');
t('PAT',4,'ms','autoimmune-myelin','Which condition is immune mediated and damages central nervous system myelin?','Qual condição é imunomediada e danifica a mielina do sistema nervoso central?','ms','ra oa gout');
t('PAT',4,'arthritis','inflamed-synovium','Persistent inflammatory synovitis in multiple joints most closely fits which condition?','Sinovite inflamatória persistente em várias articulações corresponde mais a qual condição?','ra','oa gout ms');
t('PAT',3,'osteoarthritis','degenerative-joint','Which condition features degeneration of joint cartilage and related structures?','Qual condição envolve degeneração da cartilagem e de outras estruturas articulares?','oa','ra gout ms');
t('PAT',4,'sprain','ligament-injury','A twisting injury damages a ligament at the ankle. Which term names the injury?','Uma torção lesa um ligamento do tornozelo. Qual termo nomeia a lesão?','sprain','strain contusion');
t('PAT',3,'sprain','muscle-tendon-injury','A sudden load injures fibers in the calf muscle. Which term applies?','Uma carga súbita lesa fibras do músculo da panturrilha. Qual termo se aplica?','strain','sprain contusion');
t('PAT',4,'gout','crystal-arthritis','A joint becomes acutely inflamed because of urate crystals. Which condition fits?','Uma articulação inflama de modo agudo por cristais de urato. Qual condição corresponde?','gout','ra oa sprain');
t('PAT',3,'psoriasis','nonviral-inflammatory-skin','Which disorder is inflammatory and commonly forms scaly plaques without viral reactivation?','Qual condição é inflamatória e costuma formar placas com escamas, sem reativação viral?','psoriasis','shingles cellulitis impetigo');
t('PAT',4,'cellulitis','deeper-skin-infection','Which condition names a bacterial infection spreading through deeper skin tissue?','Qual condição designa infecção bacteriana que se espalha por tecido cutâneo mais profundo?','cellulitis','impetigo psoriasis shingles');
c('PAT',4,'clots','new-calf-swelling','A client reports a newly swollen, warm calf after a long flight. What should happen before any leg work?','Após voo longo, o cliente relata panturrilha inchada e quente há pouco tempo. O que fazer antes de trabalhar a perna?',
 ['Defer massage and arrange prompt medical assessment','Adiar a massagem e orientar avaliação médica rápida'],[
 ['Massage proximally to move fluid away','Massagear acima da área para deslocar líquido','A possible clot makes local or proximal massage unsafe.','Suspeita de trombo torna insegura a massagem local ou próxima.'],
 ['Use heat first and reassess swelling','Aplicar calor antes e reavaliar o inchaço','Heat does not rule out a clot.','Calor não exclui trombo.'],
 ['Treat the other leg and ignore the symptom','Atender a outra perna e ignorar o sintoma','A new unilateral symptom requires assessment before an elective session.','O sintoma unilateral novo exige avaliação antes da sessão.']
 ],['New unilateral warmth and swelling warrant medical assessment for a possible clot before massage.','Inchaço e calor unilateral novos pedem avaliação médica de possível trombo antes da massagem.']);
c('PAT',4,'bleeding','anticoagulant-pressure','A client taking an anticoagulant shows new bruises after routine pressure. Which adjustment best addresses the risk?','Um cliente que usa anticoagulante apresenta novos hematomas após pressão habitual. Qual ajuste responde melhor ao risco?',
 ['Reduce pressure, avoid bruised areas, and reassess','Reduzir a pressão, evitar áreas com hematoma e reavaliar'],[
 ['Increase pressure until the tissue warms','Aumentar a pressão até o tecido aquecer','More pressure raises the chance of bruising.','Mais pressão aumenta o risco de hematomas.'],
 ['Continue the same plan because bruising is expected','Manter o plano porque hematomas são esperados','New bruising calls for reassessment.','Hematomas novos pedem reavaliação.'],
 ['Tell the client to stop the medication','Mandar o cliente parar o medicamento','Changing prescribed medication exceeds massage scope.','Alterar medicação prescrita excede o escopo da massagem.']
 ],['Anticoagulants increase bleeding concerns. The practitioner adjusts touch and refers medication questions to the prescriber.','Anticoagulantes aumentam a preocupação com sangramento. O profissional ajusta o toque e encaminha dúvidas sobre remédio ao prescritor.']);
c('PAT',4,'respiratory','fever-before-session','A client arrives with fever and a new productive cough. Which action fits an elective massage visit?','O cliente chega com febre e tosse produtiva nova. Qual conduta cabe numa sessão eletiva?',
 ['Postpone the session and advise medical assessment as appropriate','Adiar a sessão e orientar avaliação médica quando cabível'],[
 ['Massage only the back while avoiding the chest','Massagear só as costas e evitar o tórax','A systemic illness changes the whole visit.','Uma doença sistêmica muda a sessão inteira.'],
 ['Use a mask and continue the full session','Usar máscara e manter a sessão completa','A mask alone does not settle the illness or exposure risk.','A máscara sozinha não resolve a doença nem o risco de exposição.'],
 ['Diagnose influenza before deciding','Diagnosticar gripe antes de decidir','The therapist can defer without making a diagnosis.','O profissional pode adiar sem diagnosticar.']
 ],['Fever with new respiratory symptoms calls for postponing elective close-contact care.','Febre e sintomas respiratórios novos pedem adiamento de atendimento eletivo com contato próximo.']);
c('PAT',4,'numbness','reduced-sensation-heat','A client cannot reliably sense temperature in one foot. What should the therapist do with a planned hot pack there?','O cliente não percebe bem a temperatura em um dos pés. O que fazer com a compressa quente planejada para esse pé?',
 ['Omit the hot pack on that foot and reassess the plan','Não usar a compressa quente nesse pé e reavaliar o plano'],[
 ['Increase heat until the client feels it','Aumentar o calor até o cliente sentir','Reduced sensation removes reliable warning of a burn.','Sensibilidade reduzida tira o alerta confiável de queimadura.'],
 ['Leave the pack longer at a lower setting','Deixar a compressa por mais tempo em temperatura menor','Longer exposure still risks injury when sensation is impaired.','Mais tempo ainda traz risco com sensibilidade alterada.'],
 ['Ask the client to report discomfort and proceed','Pedir que avise se doer e prosseguir','The client may not detect harmful heat.','O cliente pode não perceber calor lesivo.']
 ],['Impaired temperature sensation makes local heat unsafe because the client cannot monitor it reliably.','Sensibilidade térmica alterada torna o calor local inseguro, pois o cliente não consegue monitorá-lo bem.']);
c('PAT',4,'hypo','hypoglycemia-signs','During intake, a client with diabetes becomes shaky, sweaty, and confused. What is the immediate priority?','Na avaliação, um cliente com diabetes fica trêmulo, suando e confuso. Qual é a prioridade imediata?',
 ['Stop the session and follow the client’s hypoglycemia emergency plan','Parar a sessão e seguir o plano de emergência do cliente para hipoglicemia'],[
 ['Begin deep massage to improve circulation','Começar massagem profunda para melhorar a circulação','Massage does not treat suspected low blood sugar.','Massagem não trata possível queda de glicose.'],
 ['Wait for the confusion to pass without acting','Esperar a confusão passar sem agir','Confusion warrants prompt action.','Confusão exige ação rápida.'],
 ['Give insulin from the client’s bag','Aplicar insulina da bolsa do cliente','Insulin can worsen low blood sugar and administration exceeds this role.','Insulina pode piorar glicose baixa, e aplicá-la excede esse papel.']
 ],['Shaking, sweating, and confusion can indicate hypoglycemia. Stop care and use the established emergency plan; seek emergency help if needed.','Tremor, suor e confusão podem indicar hipoglicemia. Pare o atendimento, siga o plano de emergência e peça socorro se necessário.']);

// Benefits and effects of soft-tissue manipulation: 15.
t('EFE',3,'techniques','broad-glide','Which stroke glides across a broad area while maintaining continuous hand contact?','Qual manobra desliza por uma área ampla com contato contínuo das mãos?','effleurage','petrissage friction compression');
t('EFE',3,'techniques','lifting-kneading','Which stroke lifts and kneads soft tissue?','Qual manobra eleva e amassa tecidos moles?','petrissage','effleurage friction vibration');
t('EFE',3,'techniques','rhythmic-striking','Which technique uses rhythmic striking contacts?','Qual técnica usa contatos rítmicos de percussão?','tapotement','vibration compression friction');
t('EFE',4,'techniques','localized-rubbing','A practitioner works over a small area with minimal glide between hand and skin. Which technique fits?','O profissional trabalha uma área pequena com pouco deslizamento entre mão e pele. Qual técnica corresponde?','friction','effleurage petrissage tapotement');
t('EFE',4,'techniques','fine-oscillation','Which technique delivers fine oscillating movements without rhythmic striking?','Qual técnica produz oscilações finas sem batidas rítmicas?','vibration','tapotement friction compression');
t('EFE',3,'techniques','stationary-pressure','Pressure enters the tissue while the hand stays in place. Which technique fits?','A pressão entra no tecido enquanto a mão permanece no lugar. Qual técnica corresponde?','compression','effleurage petrissage friction');
t('EFE',4,'thermal','heat-vessel-response','Which application tends to increase superficial local blood flow through vasodilation?','Qual aplicação tende a aumentar o fluxo sanguíneo superficial local por vasodilatação?','heat','cold compression friction');
t('EFE',4,'thermal','cold-vessel-response','Which application tends to constrict superficial blood vessels initially?','Qual aplicação tende inicialmente a contrair vasos sanguíneos superficiais?','cold','heat vibration effleurage');
t('EFE',4,'receptors','involuntary-effect','An involuntary response to sensory input is classified as which type of effect?','Uma resposta involuntária à informação sensorial recebe qual classificação?','reflexive','mechanical sensoryeffect');
t('EFE',4,'techniques','physical-displacement','A technique directly displaces soft tissue under the hand. Which effect is described?','Uma técnica desloca diretamente tecido mole sob a mão. Qual efeito está descrito?','mechanical','reflexive sensoryeffect');
t('EFE',3,'receptors','perceived-touch','The client identifies the location of a light touch. Which effect is being described?','O cliente identifica onde sentiu um toque leve. Qual efeito está descrito?','sensoryeffect','mechanical reflexive');
c('EFE',4,'techniques','gentle-opening','Before focused work, a client asks for broad, light strokes across the back. Which start matches the request?','Antes de trabalho localizado, o cliente pede movimentos leves e amplos nas costas. Qual início atende ao pedido?',
 ['Light effleurage','Deslizamento leve'],[
 ['Deep cross-fiber friction','Fricção transversa profunda','It is focused and more intense than requested.','É localizada e mais intensa do que o pedido.'],
 ['Sustained point compression','Compressão sustentada em um ponto','It concentrates pressure in a small area.','Concentra a pressão em área pequena.'],
 ['Rapid tapotement','Percussão rápida','Its brisk striking does not match a gentle opening.','As batidas rápidas não combinam com um começo suave.']
 ],['Broad, light gliding strokes match the requested area and pressure.','Deslizamentos amplos e leves correspondem à área e à pressão pedidas.']);
c('EFE',4,'techniques','tendon-adjacent-technique','A practitioner wants a small, controlled movement over a specific tendon rather than broad gliding. Which technique is most precise?','O profissional quer movimento pequeno e controlado sobre um tendão específico, em vez de deslizamento amplo. Qual técnica é mais precisa?',
 ['Localized friction','Fricção localizada'],[
 ['Broad effleurage','Deslizamento amplo','It covers a larger area.','Cobre área maior.'],
 ['General petrissage','Amassamento geral','It lifts tissue rather than making a small targeted rub.','Eleva tecido em vez de fazer movimento pequeno e localizado.'],
 ['Rapid tapotement','Percussão rápida','Striking does not provide controlled local rubbing.','As batidas não produzem fricção local controlada.']
 ],['Friction permits a small rubbing movement at the selected site. Adjust pressure to comfort and clinical context.','A fricção permite movimento pequeno no local escolhido. Ajuste a pressão ao conforto e ao contexto clínico.']);
c('EFE',4,'massage','toxin-claim','After a deep session, a client is sore and asks if the soreness proves toxins were released. Which reply is accurate?','Após uma sessão profunda, o cliente sente dor muscular e pergunta se isso prova liberação de toxinas. Qual resposta é correta?',
 ['Soreness can follow pressure; it does not establish toxin release','Dor pode seguir a pressão; isso não prova liberação de toxinas'],[
 ['Soreness confirms toxins left the muscle','A dor confirma que toxinas saíram do músculo','Soreness is not a measure of toxin elimination.','Dor não mede eliminação de toxinas.'],
 ['More pressure is needed to clear remaining toxins','Mais pressão é necessária para eliminar toxinas restantes','More pressure may aggravate soreness.','Mais pressão pode agravar a dor.'],
 ['The client must stop drinking water','O cliente deve parar de beber água','Water restriction does not follow from this symptom.','O sintoma não justifica restringir água.']
 ],['Post-session soreness does not identify a toxin mechanism. Reassess pressure and symptoms before another session.','Dor após a sessão não demonstra mecanismo de toxinas. Reavalie pressão e sintomas antes de outra sessão.']);
c('EFE',4,'techniques','tapotement-choice','A practitioner plans brief, rhythmic percussion over a large muscle belly. Which named stroke matches?','O profissional planeja percussão rítmica breve sobre o ventre de um músculo grande. Qual manobra corresponde?',
 ['Tapotement','Percussão'],[
 ['Petrissage','Amassamento','It lifts and kneads tissue.','Eleva e amassa o tecido.'],
 ['Effleurage','Deslizamento','It glides rather than strikes.','Desliza em vez de bater.'],
 ['Static compression','Compressão estática','It maintains pressure without rhythmic strikes.','Mantém pressão sem batidas rítmicas.']
 ],['Tapotement names rhythmic percussive contact. The practitioner still adjusts it to the client and site.','Percussão nomeia o contato com batidas rítmicas. O profissional ainda ajusta a técnica ao cliente e ao local.']);

// Client assessment, reassessment, and planning: 17.
t('AVA',3,'soap','pain-report','A client rates neck pain as 6 out of 10. Which SOAP field records that statement?','O cliente classifica a dor cervical como 6 de 10. Qual campo SOAP registra esse relato?','subjective','objective assessment plan');
t('AVA',3,'soap','measured-angle','A goniometer records 45 degrees of neck rotation. Which SOAP field contains the measurement?','Um goniômetro registra 45 graus de rotação cervical. Qual campo SOAP contém a medida?','objective','subjective assessment plan');
t('AVA',4,'soap','clinical-interpretation','The note interprets a gap between active and passive range without naming a diagnosis. Which SOAP field fits?','A anotação interpreta diferença entre amplitude ativa e passiva sem dar diagnóstico. Qual campo SOAP corresponde?','assessment','subjective objective plan');
t('AVA',3,'soap','future-check','The practitioner records “recheck comfortable rotation next visit.” Which SOAP field fits?','O profissional registra “reavaliar rotação confortável na próxima visita”. Qual campo SOAP corresponde?','plan','subjective objective assessment');
t('AVA',4,'motion','self-moved-joint','A client lifts the arm without help while the practitioner observes. Which assessment is this?','O cliente eleva o braço sem ajuda enquanto o profissional observa. Qual avaliação é essa?','active','passiveROM resisted isometric');
t('AVA',4,'motion','examiner-moved-joint','The practitioner moves a relaxed shoulder while the client does not assist. Which assessment is this?','O profissional move um ombro relaxado sem ajuda do cliente. Qual avaliação é essa?','passiveROM','active resisted isometric');
t('AVA',4,'motion','movement-against-force','A client abducts the arm while the practitioner applies an opposing force. Which assessment is this?','O cliente abduz o braço enquanto o profissional aplica força contrária. Qual avaliação é essa?','resisted','active passiveROM isometric');
c('AVA',4,'bolster','prone-lumbar-comfort','A client lies prone and reports increased lumbar arching. Which initial support best addresses that position?','O cliente deita de bruços e relata aumento da curvatura lombar. Qual apoio inicial responde melhor a essa posição?',
 ['Place a low bolster beneath the anterior pelvis and reassess comfort','Colocar apoio baixo sob a parte anterior da pelve e reavaliar o conforto'],[
 ['Place a thick bolster beneath the posterior pelvis','Colocar apoio grosso sob a parte posterior da pelve','That surface faces upward in prone and does not support the pelvis from below.','Essa superfície fica voltada para cima em decúbito ventral e não apoia a pelve por baixo.'],
 ['Add only a high pillow beneath the head','Adicionar apenas travesseiro alto sob a cabeça','Head height alone does not address lumbar arching.','A altura da cabeça sozinha não resolve o aumento da curvatura lombar.'],
 ['Leave the lumbar area unsupported despite discomfort','Deixar a lombar sem apoio apesar do desconforto','The reported discomfort calls for an adjustment.','O desconforto relatado pede ajuste.']
 ],['A low support under the anterior pelvis can reduce lumbar extension in prone. Recheck comfort rather than forcing one position.','Apoio baixo sob a parte anterior da pelve pode reduzir a extensão lombar em decúbito ventral. Reavalie o conforto.']);
c('AVA',4,'bolster','supine-knee-support','A client lies supine and feels pulling in the lower back with legs straight. Which first adjustment may improve comfort?','O cliente deita de barriga para cima e sente tensão lombar com as pernas estendidas. Qual primeiro ajuste pode melhorar o conforto?',
 ['Support the knees in slight flexion and ask about symptoms','Apoiar os joelhos em leve flexão e perguntar sobre os sintomas'],[
 ['Press both knees flat into the table','Pressionar os dois joelhos contra a maca','Forced extension can increase discomfort.','Extensão forçada pode aumentar o desconforto.'],
 ['Raise only the head until the neck flexes sharply','Elevar só a cabeça até flexionar muito o pescoço','A neck change does not target the reported leg and back position.','Mudar o pescoço não resolve a posição das pernas e lombar.'],
 ['Keep the position unchanged until the session ends','Manter a posição até terminar a sessão','The client has reported discomfort that needs reassessment.','O cliente relatou desconforto que pede reavaliação.']
 ],['Mild knee support can reduce tension on the lower back in supine. The client’s response decides whether it helps.','Apoiar levemente os joelhos pode aliviar a tensão lombar em decúbito dorsal. A resposta do cliente determina se ajuda.']);
c('AVA',4,'pregnancy','third-trimester-position','During the third trimester, a client becomes dizzy lying flat on her back. Which setup is a safer starting point?','No terceiro trimestre, a cliente fica tonta ao deitar de costas. Qual posição é um início mais seguro?',
 ['Supported side-lying with ongoing comfort checks','Decúbito lateral apoiado com conferência contínua do conforto'],[
 ['Prolonged flat supine with a pillow under the head','Decúbito dorsal plano prolongado com travesseiro sob a cabeça','A head pillow does not address the dizziness reported in supine.','Travesseiro sob a cabeça não resolve a tontura relatada nessa posição.'],
 ['Prone without space for the abdomen','Decúbito ventral sem espaço para o abdome','That position compresses the abdomen.','Essa posição comprime o abdome.'],
 ['Any position if a consent form was signed','Qualquer posição se houver consentimento assinado','Consent does not remove the need to respond to symptoms.','Consentimento não elimina a necessidade de responder aos sintomas.']
 ],['Move out of the position that provokes dizziness. Supported side-lying allows reassessment of comfort and symptoms.','Saia da posição que provoca tontura. O decúbito lateral apoiado permite reavaliar conforto e sintomas.']);
c('AVA',4,'motion','repeatable-range','Neck rotation was measured seated last visit. Today the client is supine. How should the practitioner compare results?','A rotação cervical foi medida com o cliente sentado na última visita. Hoje ele está deitado. Como comparar os resultados?',
 ['Repeat the measure in the same position or document the changed setup','Repetir a medida na mesma posição ou registrar a mudança de preparo'],[
 ['Compare angles as if the setup were identical','Comparar os ângulos como se o preparo fosse igual','Different positions may affect the measure.','Posições diferentes podem afetar a medida.'],
 ['Replace the old number with today’s impression','Substituir a medida antiga pela impressão de hoje','An impression does not reproduce the measurement.','Impressão não reproduz a medida.'],
 ['Measure only the opposite side','Medir apenas o lado oposto','That does not repeat the target comparison.','Isso não repete a comparação principal.']
 ],['Use comparable positions for range measurements or record the difference before interpreting change.','Use posições comparáveis ao medir amplitude ou registre a diferença antes de interpretar a mudança.']);
c('AVA',4,'pain','sharp-pain-during-movement','During gentle movement, a client reports sudden sharp pain. What should the practitioner do first?','Durante movimento suave, o cliente relata dor aguda súbita. O que o profissional deve fazer primeiro?',
 ['Stop the provoking movement and reassess','Parar o movimento que provoca dor e reavaliar'],[
 ['Push through to determine the full range','Forçar até medir toda a amplitude','Forcing the painful movement may worsen the problem.','Forçar o movimento doloroso pode piorar o problema.'],
 ['Increase resistance to test strength','Aumentar a resistência para testar força','More load is inappropriate before reassessment.','Mais carga é inadequada antes de reavaliar.'],
 ['Record the event only after finishing','Registrar o episódio só depois de terminar','Immediate response matters during the painful movement.','É preciso agir durante o movimento doloroso.']
 ],['Sharp pain during a task is a reason to stop that task and reassess before deciding whether to continue.','Dor aguda durante uma tarefa pede parar e reavaliar antes de decidir se continua.']);
c('AVA',4,'numbness','new-hand-tingling','Pressure near a client’s medial elbow causes tingling in the ring and little fingers. What should guide the next step?','Pressão perto da parte medial do cotovelo causa formigamento no anelar e no mínimo. O que orienta o próximo passo?',
 ['Stop the local pressure and document the response','Parar a pressão local e registrar a resposta'],[
 ['Increase pressure to release the nerve','Aumentar a pressão para soltar o nervo','More pressure is provoking the symptom.','Mais pressão provoca o sintoma.'],
 ['Stretch the arm until tingling disappears','Alongar o braço até o formigamento sumir','Forcing a provoking position may worsen symptoms.','Forçar posição provocadora pode piorar os sintomas.'],
 ['Ignore it because the fingers are distant','Ignorar porque os dedos estão longe','Nerve symptoms can be felt away from the pressure site.','Sintomas nervosos podem aparecer longe do ponto de pressão.']
 ],['The distribution suggests irritation along the ulnar pathway. Stop the trigger and refer persistent symptoms for appropriate assessment.','A distribuição sugere irritação no trajeto ulnar. Pare o estímulo e encaminhe sintomas persistentes para avaliação.']);
c('AVA',4,'soap','reported-vs-measured-change','After two visits, the client says driving is easier; measured rotation remains 45 degrees. Which note is most accurate?','Após duas visitas, o cliente diz que dirigir ficou mais fácil; a rotação medida continua em 45 graus. Qual anotação é mais correta?',
 ['Record improved function and unchanged measured range separately','Registrar a melhora funcional e a amplitude medida sem mudança separadamente'],[
 ['Record improved range because driving feels easier','Registrar aumento da amplitude porque dirigir parece mais fácil','Improved function does not change the measured angle.','Melhora funcional não altera o ângulo medido.'],
 ['Discard the client report because the angle did not change','Descartar o relato porque o ângulo não mudou','The functional report is relevant data.','O relato funcional é dado relevante.'],
 ['Replace the angle with a verbal estimate','Substituir o ângulo por estimativa verbal','An estimate loses the measured finding.','Uma estimativa perde o achado medido.']
 ],['Subjective function and objective range answer different questions. Record both accurately.','Função relatada e amplitude medida respondem a perguntas diferentes. Registre ambas corretamente.']);
c('AVA',4,'rights','goal-selection','The client wants to sit through a work shift with less neck discomfort. Which treatment goal is most useful?','O cliente quer passar o turno de trabalho sentado com menos desconforto cervical. Qual meta de atendimento é mais útil?',
 ['Track comfortable sitting time and symptoms across visits','Acompanhar tempo sentado com conforto e sintomas entre visitas'],[
 ['Promise permanent elimination of all neck pain','Prometer eliminar para sempre toda dor cervical','A permanent cure cannot be promised.','Não se pode prometer cura permanente.'],
 ['Treat only the therapist’s preferred muscle','Tratar apenas o músculo preferido do profissional','The goal should reflect the client’s functional concern.','A meta deve refletir a dificuldade funcional do cliente.'],
 ['Skip reassessment if the client enjoyed the session','Dispensar reavaliação se o cliente gostou da sessão','Enjoyment does not measure the stated goal.','Gostar da sessão não mede a meta proposta.']
 ],['A goal tied to sitting time and symptoms can be checked at later visits.','Uma meta ligada ao tempo sentado e aos sintomas pode ser conferida nas próximas visitas.']);
c('AVA',4,'clots','changed-presentation','A returning client reports new one-sided calf swelling today. Which step comes before the usual massage plan?','Um cliente habitual relata novo inchaço em uma panturrilha hoje. Qual passo vem antes do plano habitual de massagem?',
 ['Pause the plan and screen for urgent medical referral','Pausar o plano e avaliar necessidade de encaminhamento médico urgente'],[
 ['Use the previous plan because it was tolerated before','Usar o plano anterior porque antes foi bem tolerado','A new symptom changes the safety assessment.','Um sintoma novo muda a avaliação de segurança.'],
 ['Massage the swollen calf to check its texture','Massagear a panturrilha inchada para avaliar textura','A possible clot should not be massaged.','Não se deve massagear possível trombo.'],
 ['Apply heat and wait for swelling to fall','Aplicar calor e esperar o inchaço ceder','Heat cannot rule out a dangerous cause.','Calor não exclui causa perigosa.']
 ],['New unilateral calf swelling warrants assessment for a possible clot before elective massage.','Inchaço unilateral novo na panturrilha pede avaliar possível trombo antes de massagem eletiva.']);
c('AVA',4,'motion','active-passive-gap','A client actively lifts an arm to 90 degrees. Relaxed passive lifting reaches 140 degrees without pain. What should the therapist record?','O cliente eleva ativamente o braço a 90 graus. De modo passivo e sem dor, chega a 140 graus. O que registrar?',
 ['Both ranges and the difference, without naming a tissue injury','As duas amplitudes e a diferença, sem nomear lesão de tecido'],[
 ['A confirmed rotator-cuff tear','Ruptura confirmada do manguito rotador','The range difference alone cannot confirm a tear.','A diferença de amplitude sozinha não confirma ruptura.'],
 ['Only the larger passive range','Apenas a maior amplitude passiva','The active limitation is relevant.','A limitação ativa é relevante.'],
 ['Only the active range because passive movement is irrelevant','Apenas a ativa porque a passiva é irrelevante','Both observations inform the assessment.','As duas observações informam a avaliação.']
 ],['Active and passive range are distinct findings. The difference guides further assessment without establishing a diagnosis.','Amplitude ativa e passiva são achados diferentes. A diferença orienta avaliação sem definir diagnóstico.']);

// Ethics, boundaries, laws, and regulations: 16.
t('ETI',4,'rights','permission-after-explanation','A client receives a clear description of the proposed touch and freely agrees. Which principle is shown?','O cliente recebe explicação clara do toque proposto e concorda livremente. Qual princípio aparece?','informed','autonomy dual transference');
t('ETI',3,'rights','right-to-refuse','Which principle protects a client’s choice to refuse work on the abdomen?','Qual princípio protege a escolha do cliente de recusar trabalho no abdome?','autonomy','informed dual countertransference');
t('ETI',4,'transfer','projected-feelings','A client reacts to a therapist as if the therapist were a parent from an earlier relationship. Which term fits?','O cliente reage ao terapeuta como se ele fosse um pai de relação anterior. Qual termo corresponde?','transference','countertransference dual autonomy');
t('ETI',4,'transfer','therapist-reaction','A therapist’s unresolved feelings about a family member alter how the therapist treats a client. Which term fits?','Sentimentos não resolvidos do terapeuta sobre um familiar alteram o atendimento. Qual termo corresponde?','countertransference','transference dual autonomy');
t('ETI',4,'abmp','two-roles','The therapist also rents an apartment from a current client. Which relationship issue is present?','O terapeuta também aluga um apartamento de cliente atual. Qual questão de relacionamento existe?','dual','transference countertransference autonomy');
t('ETI',4,'license','exam-vs-license','A candidate passes the MBLEx but has not received state authorization. Which document permits practice in a regulated state?','Uma candidata passa no MBLEx, mas não recebeu autorização estadual. Qual documento permite atuar em estado regulamentado?','license','examPass certificate');
c('ETI',4,'rights','withdrawn-consent','Mid-session, a client says “stop touching my shoulder.” What should the practitioner do immediately?','No meio da sessão, o cliente diz “pare de tocar meu ombro”. O que o profissional deve fazer na hora?',
 ['Remove the hands and ask how the client wants to proceed','Retirar as mãos e perguntar como o cliente quer prosseguir'],[
 ['Finish the agreed sequence before stopping','Terminar a sequência combinada antes de parar','The client has withdrawn permission now.','O cliente retirou a permissão agora.'],
 ['Explain that consent cannot change mid-session','Dizer que o consentimento não muda durante a sessão','Consent remains revocable.','O consentimento pode ser retirado.'],
 ['Switch to deeper pressure without asking','Mudar para pressão maior sem perguntar','A new technique also requires permission.','Uma nova técnica também exige permissão.']
 ],['Consent continues throughout care. Stop touch when the client withdraws it.','O consentimento vale durante todo o atendimento. Pare o toque quando o cliente o retira.']);
c('ETI',4,'rights','draping-request','A client agrees to leg work but asks that the abdomen remain covered. Which action respects the request?','O cliente aceita trabalho nas pernas, mas pede que o abdome fique coberto. Qual ação respeita o pedido?',
 ['Keep the abdomen covered and confirm before changing draping','Manter o abdome coberto e confirmar antes de mudar a cobertura'],[
 ['Uncover it because leg work was accepted','Descobrir porque o trabalho nas pernas foi aceito','Permission for the legs does not include the abdomen.','Permissão para as pernas não inclui o abdome.'],
 ['Uncover briefly without telling the client','Descobrir por pouco tempo sem avisar','Duration does not replace permission.','Pouco tempo não substitui permissão.'],
 ['End the session without discussing options','Encerrar a sessão sem conversar sobre opções','A covered position may still allow the requested work.','A região coberta ainda pode permitir o trabalho pedido.']
 ],['The client defines the coverage boundary. Explain any needed change and obtain permission first.','O cliente define o limite da cobertura. Explique qualquer mudança necessária e peça permissão antes.']);
c('ETI',4,'rights','private-records','A client’s partner asks for the treatment notes while the client is absent. What should the practitioner do?','O companheiro do cliente pede as anotações do atendimento quando ele está ausente. O que o profissional deve fazer?',
 ['Withhold the notes until the client authorizes the disclosure','Não entregar as anotações até o cliente autorizar a divulgação'],[
 ['Share because partners usually know the history','Entregar porque companheiros costumam conhecer o histórico','Relationship status does not authorize access.','O vínculo afetivo não autoriza acesso.'],
 ['Share only the diagnosis written in the notes','Entregar apenas o diagnóstico anotado','That still discloses protected information.','Isso ainda divulga informação protegida.'],
 ['Post a summary in a group message','Publicar um resumo em mensagem de grupo','A group message broadens disclosure.','Mensagem de grupo amplia a divulgação.']
 ],['Client records require appropriate authorization before disclosure to a partner.','Prontuários exigem autorização adequada antes de divulgação ao companheiro.']);
c('ETI',4,'ethics','sexual-boundary','A current client asks the therapist for a sexual relationship. What is the professional response?','Um cliente atual propõe uma relação sexual ao terapeuta. Qual é a resposta profissional?',
 ['Decline and maintain the therapeutic boundary','Recusar e manter o limite terapêutico'],[
 ['Agree if both adults sign a consent form','Aceitar se ambos assinarem consentimento','A form does not remove the professional boundary.','Um formulário não elimina o limite profissional.'],
 ['Agree after one more massage session','Aceitar após mais uma sessão','Delaying one session does not resolve the current therapeutic relationship.','Adiar uma sessão não resolve a relação terapêutica atual.'],
 ['Keep the proposal secret and continue flirting','Esconder a proposta e continuar flertando','Flirting maintains the boundary problem.','Flertar mantém o problema de limites.']
 ],['Sexual involvement with a current client violates professional boundaries.','Envolvimento sexual com cliente atual viola limites profissionais.']);
c('ETI',4,'abmp','landlord-client','A client also owns the building the therapist rents and raises the rent during a session. Which step protects the therapeutic relationship?','Um cliente também é dono do imóvel alugado pelo terapeuta e fala de aumento do aluguel na sessão. Qual passo protege a relação terapêutica?',
 ['Name the two roles and move lease discussion outside treatment','Nomear os dois papéis e tratar do aluguel fora do atendimento'],[
 ['Negotiate rent while continuing massage','Negociar aluguel durante a massagem','Mixing the two roles can affect care and consent.','Misturar os dois papéis pode afetar atendimento e consentimento.'],
 ['Change the treatment fee without discussion','Mudar o preço da sessão sem conversar','A hidden fee change adds another conflict.','Mudança oculta de preço cria outro conflito.'],
 ['Pretend the lease issue has no effect','Fingir que o aluguel não interfere','The dual role merits a clear boundary.','O papel duplo pede limite claro.']
 ],['A dual relationship calls for explicit boundaries and separate conversations for the two roles.','Relação dupla pede limites claros e conversas separadas para cada papel.']);
c('ETI',4,'rights','client-asks-diagnosis','A client asks the massage therapist to identify the cause of new arm numbness. Which reply stays within scope?','O cliente pede ao massoterapeuta que identifique a causa de dormência nova no braço. Qual resposta respeita o escopo?',
 ['Describe the observation and recommend medical evaluation','Descrever o achado e recomendar avaliação médica'],[
 ['Diagnose a pinched nerve from the symptom alone','Diagnosticar nervo comprimido só pelo sintoma','The symptom alone does not establish a diagnosis.','O sintoma sozinho não define diagnóstico.'],
 ['Prescribe a drug for nerve pain','Prescrever remédio para dor no nervo','Prescribing medication exceeds massage scope.','Prescrever remédio excede o escopo da massagem.'],
 ['Promise massage will cure the numbness','Prometer que a massagem curará a dormência','The cause and response remain unknown.','A causa e a resposta continuam desconhecidas.']
 ],['Report what was observed, avoid diagnosis, and direct new numbness to a qualified clinician.','Relate o que observou, evite diagnosticar e encaminhe dormência nova a profissional habilitado.']);
c('ETI',4,'rights','requested-pressure','A client asks for much deeper pressure over an area that has become tender. The therapist expects more pain. What should happen?','O cliente pede pressão muito maior numa área que ficou sensível. O terapeuta prevê mais dor. O que fazer?',
 ['Explain the concern and agree on a safer adjustment','Explicar a preocupação e combinar ajuste mais seguro'],[
 ['Apply the requested pressure despite the concern','Aplicar a pressão pedida apesar da preocupação','A request does not require unsafe care.','O pedido não obriga a uma conduta insegura.'],
 ['Say nothing and keep the current plan','Não dizer nada e manter o plano','Silence prevents an informed adjustment.','O silêncio impede ajuste informado.'],
 ['End the session without offering a choice','Encerrar sem oferecer opção','A safer option may meet the client’s goal.','Uma opção segura pode atender à meta do cliente.']
 ],['The therapist can explain safety concerns while the client chooses among safe options.','O terapeuta explica a preocupação de segurança e o cliente escolhe entre opções seguras.']);
c('ETI',4,'rights','confidential-conversation','Two clients know one another. One asks how the other client’s session went. What should the therapist say?','Dois clientes se conhecem. Um pergunta como foi a sessão do outro. O que o terapeuta deve dizer?',
 ['Decline to discuss the other client’s care','Recusar comentar o atendimento do outro cliente'],[
 ['Share only whether the other client improved','Dizer apenas se o outro melhorou','That still reveals treatment information.','Isso ainda revela informação de atendimento.'],
 ['Share details if both clients seem friendly','Contar detalhes se parecem amigos','Friendship does not authorize disclosure.','Amizade não autoriza divulgação.'],
 ['Describe the other client without naming them','Descrever o outro sem citar o nome','The context may still identify the person.','O contexto ainda pode identificar a pessoa.']
 ],['Do not disclose another client’s treatment information without appropriate authorization.','Não divulgue informações do atendimento de outro cliente sem autorização adequada.']);
c('ETI',4,'ethics','false-credentials','A therapist completed a weekend course and advertises a state license that has not been issued. What should change?','Um terapeuta fez curso de fim de semana e anuncia licença estadual que não recebeu. O que deve mudar?',
 ['Remove the license claim and describe only verified credentials','Retirar a alegação de licença e informar só credenciais comprovadas'],[
 ['Keep the claim because the course was completed','Manter a alegação porque concluiu o curso','Training completion does not grant a license.','Concluir curso não concede licença.'],
 ['Use “pending” as if the license were active','Usar “pendente” como se a licença estivesse ativa','A pending application does not permit an active-license claim.','Pedido pendente não autoriza alegar licença ativa.'],
 ['Ask clients to accept the risk in writing','Pedir que clientes aceitem o risco por escrito','Client consent does not create a license.','Consentimento do cliente não cria licença.']
 ],['Professional advertising should state credentials accurately. State licensure requires the regulator’s approval.','A publicidade profissional deve informar credenciais corretas. Licença estadual exige aprovação do órgão regulador.']);
c('ETI',4,'transfer','personal-reaction','A therapist feels unusually angry when one client declines a suggested technique. Which next step addresses the therapist’s reaction?','O terapeuta sente raiva incomum quando um cliente recusa a técnica sugerida. Qual passo lida com a reação do profissional?',
 ['Respect the refusal and seek supervision about the personal reaction','Respeitar a recusa e buscar supervisão sobre a reação pessoal'],[
 ['Tell the client the refusal caused the anger','Dizer ao cliente que a recusa provocou a raiva','It places the therapist’s emotional burden on the client.','Isso transfere ao cliente o peso emocional do terapeuta.'],
 ['Apply the technique to prove it works','Aplicar a técnica para provar que funciona','The client refused consent.','O cliente recusou consentimento.'],
 ['Label the client’s refusal as transference','Chamar a recusa de transferência','A refusal alone does not show projection from an earlier relationship.','A recusa sozinha não mostra projeção de relação anterior.']
 ],['The therapist should protect consent and address possible countertransference outside the session.','O terapeuta deve proteger o consentimento e lidar com possível contratransferência fora da sessão.']);

// Guidelines for professional practice: 15.
t('PRO',3,'cdc','soil-removal','A reusable table surface has visible oil residue. Which step removes the soil before disinfection?','A superfície reutilizável da maca tem resíduo visível de óleo. Qual etapa remove a sujeira antes da desinfecção?','cleaning','disinfection sterilization');
t('PRO',3,'cdc','surface-pathogens','After cleaning, which process targets many pathogens on a nonliving table surface?','Após limpar, qual processo elimina muitos patógenos da superfície inanimada de uma maca?','disinfection','cleaning sterilization');
t('PRO',4,'cdc','spore-elimination','Which process is defined by eliminating all forms of microbial life, including spores?','Qual processo elimina todas as formas de vida microbiana, inclusive esporos?','sterilization','disinfection cleaning');
t('PRO',4,'business','plan-first-written-last','Which section usually appears first in a business plan but is drafted after the other sections?','Qual seção costuma aparecer primeiro num plano de negócios, mas é redigida após as demais?','executive','market operations');
t('PRO',4,'partnership','two-owners-simple-structure','Two practitioners will co-own a practice. Which listed structure allows two owners with the simplest formation?','Dois profissionais serão proprietários de um consultório. Qual estrutura da lista permite dois donos com formação mais simples?','partnership','proprietorship corporation');
c('PRO',4,'hipaa','hipaa-expansion','What does HIPAA stand for in U.S. health information law?','O que significa HIPAA na legislação americana de informações de saúde?',
 ['Health Insurance Portability and Accountability Act','Lei de Portabilidade e Responsabilidade de Seguros de Saúde'],[
 ['Health Information Portability and Accountability Act','Lei de Portabilidade e Responsabilidade da Informação em Saúde','The first word is Insurance.','A primeira palavra é Insurance, referente a seguro.'],
 ['Health Insurance Privacy and Assurance Act','Lei de Privacidade e Garantia de Seguros de Saúde','The final terms are Portability and Accountability.','Os termos finais são Portability e Accountability.'],
 ['Healthcare Information Protection and Access Act','Lei de Proteção e Acesso à Informação de Saúde','Those words are not the statute’s title.','Essas palavras não compõem o nome da lei.']
 ],['HIPAA is the Health Insurance Portability and Accountability Act. Applicability to a specific practice depends on its legal status and transactions.','HIPAA significa Health Insurance Portability and Accountability Act. Sua aplicação a um consultório depende do enquadramento e das transações.']);
c('PRO',4,'handwashing','gloves-and-phone','After handling soiled linen with gloves, the practitioner touches a phone. What must happen before preparing the next client?','Após manusear roupa suja com luvas, o profissional toca no celular. O que fazer antes de preparar o próximo cliente?',
 ['Remove gloves, clean hands, and address the contaminated phone','Retirar as luvas, higienizar as mãos e limpar o celular contaminado'],[
 ['Keep the same gloves because they look clean','Manter as mesmas luvas porque parecem limpas','Appearance does not establish that gloves are clean.','A aparência não comprova que as luvas estão limpas.'],
 ['Spray the gloves and skip hand hygiene','Borrifar produto nas luvas e dispensar higiene das mãos','Disinfectant on gloves does not replace hand hygiene.','Produto nas luvas não substitui higiene das mãos.'],
 ['Ignore the phone because only linen is soiled','Ignorar o celular porque só a roupa está suja','The phone was touched with used gloves.','O celular foi tocado com luvas usadas.']
 ],['Used gloves can transfer contamination. Remove them, clean hands, and handle the phone before clean setup.','Luvas usadas podem transferir contaminação. Retire-as, higienize as mãos e cuide do celular antes do preparo limpo.']);
c('PRO',4,'surfaces','disinfectant-contact-time','A cleaned table is sprayed with disinfectant. The label requires five minutes of wet contact. What should the practitioner do?','Uma maca limpa recebe desinfetante. O rótulo exige cinco minutos de contato úmido. O que fazer?',
 ['Keep the surface wet for the labeled time before reuse','Manter a superfície úmida pelo tempo do rótulo antes de reutilizar'],[
 ['Wipe it dry immediately after spraying','Secar a maca logo após borrifar','Immediate drying cuts the required contact time.','Secar logo reduz o tempo de contato exigido.'],
 ['Double the concentration to shorten the wait','Dobrar a concentração para reduzir a espera','Changing dilution does not replace label directions.','Mudar a diluição não substitui as instruções do rótulo.'],
 ['Cover the wet product with a clean sheet and begin','Cobrir o produto úmido com lençol e começar','The product still needs its full contact time.','O produto ainda precisa do tempo total de contato.']
 ],['Follow the product label for wet contact time and safe reuse of the surface.','Siga o rótulo quanto ao tempo de contato úmido e à reutilização segura da superfície.']);
c('PRO',4,'surfaces','used-linens','After a session, used linens are removed from the table. Where should they go before the next client?','Após a sessão, as roupas usadas saem da maca. Onde devem ficar antes do próximo cliente?',
 ['In a designated container for used laundry','Em recipiente destinado à roupa usada'],[
 ['On the clean-linen shelf until wash day','Na prateleira de roupa limpa até o dia da lavagem','It contaminates the clean-linen area.','Isso contamina a área de roupas limpas.'],
 ['On the table under the next clean sheet','Na maca sob o próximo lençol limpo','A new sheet does not make used linen clean.','Lençol novo não torna roupa usada limpa.'],
 ['In the practitioner’s personal bag','Na bolsa pessoal do profissional','Personal items should stay apart from used laundry.','Objetos pessoais devem ficar separados da roupa usada.']
 ],['Separate used linens from clean supplies and place them in the designated laundry container.','Separe roupas usadas dos materiais limpos e coloque-as no recipiente destinado à lavagem.']);
c('PRO',4,'soap','chart-correction','A client says yesterday’s note lists the wrong side of treatment. How should the practitioner correct the record?','O cliente diz que a anotação de ontem informa o lado errado do atendimento. Como corrigir o registro?',
 ['Add a dated correction that preserves the original entry','Acrescentar correção datada preservando a anotação original'],[
 ['Erase the original entry without a trace','Apagar a anotação original sem deixar registro','The chart would lose its audit trail.','O prontuário perderia o histórico da correção.'],
 ['Change the date to make it look contemporaneous','Mudar a data para parecer feita na hora','Backdating falsifies the record.','Retroagir a data falsifica o registro.'],
 ['Ignore a confirmed laterality error','Ignorar um erro confirmado de lado','Wrong-side documentation can mislead future care.','Registro do lado errado pode prejudicar atendimentos futuros.']
 ],['Correct factual errors with a dated, traceable addendum. Keep the original record intact.','Corrija erro factual com adendo datado e rastreável. Preserve o registro original.']);
c('PRO',4,'partnership','business-owners','A therapist opens a practice alone and has no co-owner. Which structure fits that ownership description?','Uma terapeuta abre consultório sozinha e não tem sócios. Qual estrutura corresponde a essa propriedade?',
 ['Sole proprietorship','Empresa individual'],[
 ['General partnership','Sociedade geral','A partnership has at least two owners.','Sociedade tem pelo menos dois proprietários.'],
 ['Joint venture with a partner','Empreendimento conjunto com sócio','The question specifies no co-owner.','O enunciado informa que não há sócio.'],
 ['Two-member corporation','Corporação com dois membros','It adds a second owner not in the scenario.','Acrescenta outro dono ausente no cenário.']
 ],['One owner fits a sole proprietorship. Legal and tax details require jurisdiction-specific review.','Um único dono corresponde à empresa individual. Detalhes jurídicos e tributários dependem da jurisdição.']);
c('PRO',4,'ftc','paid-positive-review','A client offers a five-star review in exchange for a discount. Which response avoids a rating tied to payment?','Um cliente oferece avaliação de cinco estrelas em troca de desconto. Qual resposta evita vincular nota a pagamento?',
 ['Decline the deal that requires a favorable rating','Recusar o acordo que exige avaliação favorável'],[
 ['Accept if the discount is disclosed','Aceitar se o desconto for divulgado','Disclosure does not permit conditioning an incentive on a positive rating.','Divulgação não permite condicionar incentivo à nota positiva.'],
 ['Give the discount only after the review appears','Dar desconto só depois que a avaliação aparecer','The condition remains tied to the rating.','A condição continua ligada à nota.'],
 ['Ask the client to omit the discount','Pedir que o cliente omita o desconto','Omission hides the incentive as well.','A omissão também esconde o incentivo.']
 ],['Do not condition an incentive on a specific positive review sentiment.','Não condicione incentivo a uma avaliação favorável específica.']);
c('PRO',4,'business','market-section','A business plan compares nearby clinics, pricing, and likely clients. Which section should hold that work?','Um plano compara clínicas próximas, preços e clientes prováveis. Qual seção deve conter essa análise?',
 ['Market analysis','Análise de mercado'],[
 ['Executive summary','Resumo executivo','It summarizes the overall plan rather than housing detailed competitor research.','Resume o plano geral em vez de trazer a pesquisa detalhada dos concorrentes.'],
 ['Operations plan','Plano operacional','It describes delivery and daily running of the business.','Descreve atendimento e rotina da empresa.'],
 ['Treatment note','Anotação de atendimento','It records individual client care, not business research.','Registra atendimento individual, não pesquisa de mercado.']
 ],['Customer and competitor research belongs in market analysis.','Pesquisa sobre clientes e concorrentes pertence à análise de mercado.']);
c('PRO',4,'surfaces','stable-bolster','Before positioning a client, the practitioner finds that a bolster slips across the table cover. What should happen?','Antes de posicionar o cliente, o profissional percebe que o apoio desliza sobre a cobertura da maca. O que fazer?',
 ['Secure or replace the support before the client gets on the table','Firmar ou trocar o apoio antes de o cliente subir na maca'],[
 ['Ask the client to hold it still throughout the session','Pedir ao cliente que segure o apoio durante toda a sessão','The support remains unstable.','O apoio continua instável.'],
 ['Place it under the client and hope weight prevents movement','Colocar sob o cliente e esperar que o peso impeça o deslizamento','Unverified stability risks a fall or awkward position.','Estabilidade não verificada cria risco de queda ou posição ruim.'],
 ['Remove all support even if the position is painful','Retirar todo apoio mesmo que a posição doa','A safe replacement may preserve comfort.','Outro apoio seguro pode preservar o conforto.']
 ],['Check equipment stability before positioning the client.','Confira a estabilidade do equipamento antes de posicionar o cliente.']);
c('PRO',4,'license','license-claim','A newly qualified therapist has passed the MBLEx but the state license is still pending. Which advertisement is accurate?','Uma terapeuta passou no MBLEx, mas a licença estadual ainda está pendente. Qual anúncio é correto?',
 ['State the exam result without claiming an active license','Informar a aprovação na prova sem alegar licença ativa'],[
 ['Advertise as state licensed now','Anunciar licença estadual ativa agora','Passing the MBLEx does not issue a license.','Passar no MBLEx não emite licença.'],
 ['Call the course certificate a state license','Chamar certificado de curso de licença estadual','A certificate records training, not state authorization.','Certificado registra formação, não autorização estadual.'],
 ['Offer regulated services before approval','Oferecer serviços regulamentados antes da aprovação','Authorization depends on the state regulator.','Autorização depende do órgão estadual.']
 ],['Describe verified credentials and wait for state authorization before claiming licensure.','Informe credenciais comprovadas e espere autorização estadual antes de alegar licença.']);

function replace(n,fields){Object.assign(rows[n-1],fields);}
replace(70,{q:['A therapist explains the proposed touch, its purpose, and the client’s choices before the client agrees. What is this process called?','O terapeuta explica o toque proposto, sua finalidade e as escolhas disponíveis antes de o cliente concordar. Como se chama esse processo?']});
replace(89,{s:'businesssummary'});
replace(95,{s:'correction',q:['The therapist verifies that yesterday’s note lists the wrong side of treatment. How should the record be corrected?','O terapeuta confirma que a anotação de ontem indica o lado errado do atendimento. Como corrigir o registro?']});
replace(37,{
 o:[['Stop the session and seek emergency help; use the client’s plan only when safe','Parar a sessão e pedir socorro; seguir o plano do cliente apenas quando for seguro'],...rows[36].o.slice(1)],
 why:['Shaking, sweating, and confusion can signal severe hypoglycemia. Stop care and seek urgent help. Do not give anything by mouth if swallowing is unsafe.','Tremor, suor e confusão podem indicar hipoglicemia grave. Pare e peça ajuda urgente. Não ofereça nada pela boca se a deglutição não for segura.']
});
replace(49,{
 s:'massage',topic:'reported-calm-vs-pulse',
 q:['After massage, a client says she feels calmer. Her measured pulse is unchanged. Which conclusion fits both findings?','Após a massagem, a cliente diz que se sente mais calma. O pulso medido não mudou. Qual conclusão respeita os dois achados?'],
 o:[
  ['She reported feeling calmer; no pulse change was measured','Ela relatou mais calma; não houve mudança medida no pulso'],
  ['Her pulse proves parasympathetic activity increased','O pulso prova aumento da atividade parassimpática','The measured pulse did not change, and a single pulse value cannot establish autonomic activity.','O pulso medido não mudou, e um valor isolado não define atividade autonômica.'],
  ['She cannot feel calmer if pulse remains unchanged','Ela não pode sentir mais calma se o pulso não mudou','A subjective feeling can change without a pulse change.','Uma sensação pode mudar sem mudança do pulso.'],
  ['Massage eliminated her stress response permanently','A massagem eliminou para sempre a resposta ao estresse','Neither observation establishes a permanent effect.','Nenhum achado demonstra efeito permanente.']
 ],
 why:['The client report supports a subjective change. The pulse measurement supports only that no pulse change was detected.','O relato sustenta mudança subjetiva. A medida mostra apenas que não se detectou mudança do pulso.']
});
replace(52,{
 s:'massage',topic:'structural-claim-vs-symptom',
 q:['A client with scoliosis asks whether one massage will straighten the spine. Which statement stays within supported benefit claims?','Um cliente com escoliose pergunta se uma massagem vai endireitar a coluna. Qual afirmação respeita os benefícios sustentados?'],
 o:[
  ['Massage may improve comfort, but it cannot be claimed to straighten the spine','A massagem pode melhorar o conforto, mas não se pode afirmar que endireita a coluna'],
  ['One session realigns the vertebrae permanently','Uma sessão realinha as vértebras para sempre','Massage evidence does not support permanent structural correction.','As evidências sobre massagem não sustentam correção estrutural permanente.'],
  ['Pain relief proves the spinal curve has decreased','Alívio da dor prova que a curvatura diminuiu','A symptom change does not measure spinal curvature.','Mudança de sintoma não mede a curvatura da coluna.'],
  ['The therapist can diagnose a corrected curve by touch','O terapeuta pode diagnosticar a correção pelo toque','Palpation alone cannot establish correction of scoliosis.','Palpação sozinha não demonstra correção da escoliose.']
 ],
 why:['Comfort and pain may change after massage. Structural scoliosis requires separate evaluation; no correction can be inferred from one session.','Conforto e dor podem mudar após massagem. A escoliose estrutural exige avaliação própria; uma sessão não comprova correção.']
});
replace(68,{
 s:'spine',topic:'observed-lordosis-vs-diagnosis',
 q:['A standing postural check shows an increased lumbar curve. Which note stays within what was observed?','Na avaliação postural em pé, a curvatura lombar parece aumentada. Qual anotação fica dentro do que foi observado?'],
 o:[
  ['Increased lumbar lordosis observed; cause not established','Aumento da lordose lombar observado; causa não definida'],
  ['Iliopsoas spasm confirmed by posture alone','Espasmo do iliopsoas confirmado só pela postura','Posture alone cannot identify the muscle or cause.','A postura sozinha não identifica o músculo nem a causa.'],
  ['Scoliosis confirmed from the sagittal lumbar curve','Escoliose confirmada pela curva lombar sagital','Scoliosis describes a different spinal deviation.','Escoliose descreve outro desvio da coluna.'],
  ['Disk degeneration confirmed without examination','Degeneração discal confirmada sem exame','A visual posture check cannot establish disk pathology.','Observação postural não confirma patologia discal.']
 ],
 why:['Describe the visible lumbar curve and keep the cause open for appropriate assessment.','Descreva a curva lombar observada e deixe a causa para avaliação adequada.']
});
replace(75,{
 s:'abmp',topic:'gifts-and-special-treatment',
 q:['A client brings a costly gift each week and asks the therapist to skip the normal intake. What should guide the response?','Um cliente traz presente caro toda semana e pede para pular a avaliação inicial. O que deve orientar a resposta?'],
 o:[
  ['Keep the usual intake and discuss the gift boundary','Manter a avaliação habitual e conversar sobre o limite dos presentes'],
  ['Skip intake because the client gives gifts','Pular a avaliação porque o cliente dá presentes','A gift does not remove safety and documentation duties.','Presente não elimina deveres de segurança e registro.'],
  ['Accept gifts in exchange for extra undocumented care','Aceitar presentes por atendimento extra sem registro','Undocumented favors compromise the professional boundary.','Favores sem registro comprometem o limite profissional.'],
  ['Diagnose transference from gift giving alone','Diagnosticar transferência só pelos presentes','The gifts alone do not establish projected feelings.','Os presentes sozinhos não demonstram projeção de sentimentos.']
 ],
 why:['The practitioner keeps the same intake standard and addresses repeated costly gifts as a boundary concern.','O profissional mantém o padrão da avaliação e conversa sobre presentes caros recorrentes como questão de limite.']
});
replace(100,{
 s:'w2',topic:'employee-wage-form',
 q:['A massage clinic pays wages to a therapist it employs. Which U.S. tax form reports those employee wages?','Uma clínica paga salário a uma massoterapeuta contratada como empregada. Qual formulário dos EUA informa esses salários?'],
 o:[
  ['Form W-2','Formulário W-2'],
  ['Form 1099-NEC','Formulário 1099-NEC','It reports qualifying nonemployee compensation.','Informa remuneração qualificada de prestador que não é empregado.'],
  ['Form W-9','Formulário W-9','It provides a taxpayer identification number to a payer.','Fornece identificação fiscal ao pagador.'],
  ['Form 1040','Formulário 1040','It is an individual income tax return, not the employer wage statement.','É declaração individual de imposto, não informe salarial do empregador.']
 ],
 why:['Employers report wages paid to employees on Form W-2.','Empregadores informam salários pagos a empregados no formulário W-2.']
});
module.exports={rows,SOURCES_V2};
