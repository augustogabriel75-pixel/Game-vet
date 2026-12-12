/* VetCasos: casos clínicos organizados por nível.
   Para criar um caso, copie um existente e mude os campos (veja o README). */
window.NIVEIS=[
 {id:'facil',nome:'Fácil',desc:'Rotina da clínica: prevenção, dermatologia e intoxicações. 3 alternativas.',mult:1,casos:[
{
 id:'vacina',tit:'Primeira consulta do filhote',
 nome:'Bolinha',esp:'gato',raca:'Sem raça definida',sexo:'Macho',idade:'8 semanas',peso:'0,9 kg',size:.7,cor:'#f2f2f2',cor2:'#3a3a3a',cor3:'#ffffff',
 queixa:'Acabamos de adotar e queremos fazer tudo certinho: vacinas, vermífugo e os cuidados que ele precisa.',
 perola:'Na consulta do filhote, o exame físico vem primeiro. As vacinas se repetem até depois das 16 semanas porque os anticorpos da mãe podem bloquear as primeiras doses.',
 etapas:[
  {t:'Exame físico',q:'Qual o primeiro passo da consulta?',o:[
   {x:'Exame físico completo: temperatura, auscultação, pele, olhos, ouvidos e boca',a:'auscultar',p:100,f:'Filhote saudável, só com algumas pulgas e a barriguinha um pouco distendida.'},
   {x:'Vacinar logo, sem examinar',a:'injetar',p:40,f:'A vacina só deve ser aplicada num animal saudável: o exame vem antes.'},
   {x:'Dar banho com antipulgas de cachorro',a:'limpar',p:0,f:'Vários antipulgas de cães (como a permetrina) são tóxicos para gatos!'}]},
  {t:'Vermes',q:'E a vermifugação?',o:[
   {x:'Vermífugo próprio para filhotes de gato, com o peso conferido e doses repetidas nos primeiros meses',a:'medicar',p:100,f:'Filhotes costumam ter vermes passados pela mãe, mesmo sem sinais, por isso a vermifugação se repete.'},
   {x:'Só fazer exame de fezes se tiver diarreia',a:'esperar',p:40,f:'Muitos filhotes têm vermes sem nenhum sinal. A vermifugação preventiva é recomendada.'},
   {x:'Remédio caseiro com alho',a:'medicar',p:0,f:'Alho é tóxico para gatos e pode causar anemia.'}]},
  {t:'Vacinação',q:'Qual o protocolo de vacinas?',o:[
   {x:'Vacina polivalente felina a partir de 6 a 8 semanas, repetindo a cada 3 a 4 semanas até 16 semanas ou mais, e antirrábica a partir de 12 semanas',a:'injetar',p:100,f:'Exatamente. Depois vêm os reforços, conforme o protocolo do veterinário e o estilo de vida do gato.'},
   {x:'Uma dose só já protege para sempre',a:'injetar',p:0,f:'Uma única dose num filhote pode ser bloqueada pelos anticorpos da mãe e deixá-lo desprotegido.'},
   {x:'Vacinar só quando ele for adulto',a:'esperar',p:0,f:'Filhotes são os mais vulneráveis à panleucopenia e às doenças respiratórias.'}]}
 ]},
{
 id:'otite',tit:'Coceira na orelha',
 nome:'Bidu',esp:'cao',raca:'Cocker Spaniel',sexo:'Macho',idade:'6 anos',peso:'14 kg',size:.9,cor:'#d9a066',cor2:'#a8703a',cor3:'#f3d2a8',
 queixa:'Balança a cabeça o tempo todo, coça a orelha esquerda e sai um cheiro ruim dela.',
 perola:'Otite externa é muito comum em cães de orelha caída. A citologia mostra qual microrganismo tratar, e é preciso investigar a causa de base: a alergia é a mais comum.',
 etapas:[
  {t:'Exame',q:'O que examinar primeiro?',o:[
   {x:'Otoscopia: olhar o conduto auditivo e conferir se a membrana timpânica está íntegra',a:'otoscopio',p:100,f:'Conduto avermelhado, com cerume escuro e abundante. A membrana timpânica está íntegra, o que é importante para escolher o medicamento.'},
   {x:'Limpar bem fundo com cotonete',a:'gotas',p:0,f:'O cotonete empurra o cerume para o fundo e pode machucar o conduto e o tímpano.'},
   {x:'Radiografia do crânio',a:'raiox',p:0,f:'Não é o primeiro passo numa otite externa.'}]},
  {t:'Diagnóstico',q:'Qual exame ajuda a escolher o tratamento?',o:[
   {x:'Citologia do cerume no microscópio',a:'microscopio',p:100,f:'Muitas leveduras em formato de amendoim: Malassezia. Poucas bactérias.'},
   {x:'Hemograma completo',a:'sangue',p:0,f:'Não diz qual microrganismo está no ouvido.'},
   {x:'Nenhum: usar qualquer pomada da farmácia',a:'medicar',p:0,f:'Sem citologia o tratamento é um chute, e alguns produtos são perigosos se o tímpano estiver rompido.'}]},
  {t:'Tratamento',q:'Como tratar?',o:[
   {x:'Limpeza com ceruminolítico e gotas otológicas com antifúngico e anti-inflamatório; reavaliar em 2 semanas e investigar alergia',a:'gotas',p:100,f:'Bidu parou de balançar a cabeça em poucos dias!'},
   {x:'Álcool ou água oxigenada no ouvido',a:'gotas',p:0,f:'Irritam o conduto inflamado e causam muita dor.'},
   {x:'Só cortar os pelos da orelha',a:'pente',p:0,f:'Pode ajudar a ventilar, mas não trata a infecção.'}]}
 ]},
{
 id:'pulgas',tit:'Coceira no fim das costas',
 nome:'Nina',esp:'cao',raca:'Sem raça definida',sexo:'Fêmea castrada',idade:'5 anos',peso:'9 kg',size:.85,cor:'#2f2f33',cor2:'#1c1c1f',cor3:'#c9b8a3',
 queixa:'Coça muito o final das costas e a base do rabo, está com falhas no pelo e feridinhas. Os gatos da casa também se coçam.',
 perola:'Coceira no fim das costas e na base da cauda sugere dermatite alérgica à picada de pulga. Trate todos os animais da casa e o ambiente, onde fica a maior parte das pulgas.',
 etapas:[
  {t:'Exame',q:'Como investigar a coceira?',o:[
   {x:'Pente fino no pelo e teste do papel úmido',a:'pente',p:100,f:'Pulgas e um "pozinho preto" que fica avermelhado no papel úmido: são fezes de pulga (sangue digerido).'},
   {x:'Só raspado de pele profundo',a:'microscopio',p:40,f:'É útil para sarna demodécica, mas o padrão nas costas e os outros animais coçando apontam para pulgas.'},
   {x:'Biópsia de pele',a:'cirurgia',p:0,f:'É invasiva e desnecessária neste momento.'}]},
  {t:'Diagnóstico',q:'Qual o diagnóstico mais provável?',o:[
   {x:'Dermatite alérgica à picada de pulga (DAPP)',a:'prancheta',p:100,f:'Na DAPP, a alergia à saliva da pulga faz uma única picada causar coceira intensa.'},
   {x:'Alergia alimentar',a:'prancheta',p:40,f:'É um diferencial de coceira, mas as pulgas encontradas e o local favorecem a DAPP.'},
   {x:'Sarna sarcóptica',a:'prancheta',p:40,f:'Ela costuma atingir orelhas, cotovelos e jarretes; não é o padrão aqui.'}]},
  {t:'Tratamento',q:'Qual o plano de tratamento?',o:[
   {x:'Antipulgas de ação rápida em TODOS os cães e gatos da casa, todo mês, e limpeza do ambiente',a:'medicar',p:100,f:'Ovos, larvas e pupas ficam no ambiente: só tratando tudo o ciclo é quebrado.'},
   {x:'Tratar só a Nina',a:'medicar',p:40,f:'Os outros animais continuam mantendo as pulgas na casa.'},
   {x:'Usar o antipulgas de cachorro também nos gatos',a:'medicar',p:0,f:'Alguns antipulgas para cães, como a permetrina, são tóxicos para gatos!'}]}
 ]},
{
 id:'chocolate',tit:'Comeu chocolate',
nome:'Mel',esp:'cao',raca:'Beagle',sexo:'Fêmea',idade:'2 anos',peso:'12 kg',size:.92,cor:'#c9853f',cor2:'#3a2a20',cor3:'#ffffff',
 queixa:'Comeu uma barra inteira de chocolate amargo (100 g) há 1 hora. Por enquanto parece normal.',
 perola:'Na intoxicação por chocolate a dose de metilxantinas por kg orienta tudo. Com até cerca de 2 horas e paciente assintomático, induza vômito; depois, carvão ativado, fluidos e monitorização cardíaca.',
 etapas:[
  {t:'Avaliação',q:'Qual a primeira conduta?',o:[
   {x:'Calcular a dose de teobromina ingerida e fazer o exame físico',a:'prancheta',p:100,f:'Chocolate amargo tem cerca de 5 a 8 mg de metilxantinas por grama: 100 g dão cerca de 40 a 65 mg/kg para Mel. Há risco de sinais cardíacos e até de convulsões.'},
   {x:'Esperar aparecerem sintomas',a:'esperar',p:0,f:'Esperar faz perder a janela para a descontaminação.'},
   {x:'Dar leite para "cortar" o chocolate',a:'medicar',p:0,f:'É um mito: o leite não neutraliza a teobromina.'}]},
  {t:'Descontaminação',q:'Ingestão há cerca de 1 h e Mel sem sintomas. O que fazer?',o:[
   {x:'Induzir o vômito com apomorfina',a:'injetar',p:100,f:'Com menos de 2 h de ingestão e paciente assintomático, a indução de vômito é indicada. Saiu bastante chocolate!'},
   {x:'Dar sal na boca para provocar vômito',a:'medicar',p:0,f:'O sal pode causar hipernatremia grave. Não é recomendado.'},
   {x:'Dar óleo mineral como laxante',a:'medicar',p:0,f:'Não remove a teobromina e há risco de pneumonia aspirativa.'}]},
  {t:'Tratamento de suporte',q:'Após o vômito, o que mais?',o:[
   {x:'Carvão ativado em doses repetidas, fluidoterapia e esvaziar a bexiga com frequência',a:'fluido',p:100,f:'A teobromina passa pela circulação entero-hepática (o carvão repetido interrompe esse ciclo) e pode ser reabsorvida da bexiga.'},
   {x:'Alta imediata, já que vomitou',a:'casa',p:40,f:'Parte da toxina já foi absorvida. Carvão ativado e monitorização ainda são indicados.'},
   {x:'Anti-inflamatório',a:'medicar',p:0,f:'Não tem indicação aqui e pode lesar o estômago.'}]},
  {t:'Monitorização',q:'Como acompanhar Mel nas próximas horas?',o:[
   {x:'Monitorar FC, ECG, pressão e temperatura por 12 a 24 h',a:'auscultar',p:100,f:'Taquicardia e arritmias podem aparecer; se surgirem, há tratamento específico. Mel teve alta no dia seguinte, bem!'},
   {x:'Só avaliar se piorar em casa',a:'casa',p:0,f:'As arritmias podem surgir horas depois e precisam de monitorização.'},
   {x:'Sedar profundamente por precaução',a:'injetar',p:0,f:'Sedação sem indicação mascara sinais e traz riscos.'}]}
 ]},
{
 id:'parvo',tit:'Filhote com diarreia com sangue',
nome:'Pipoca',esp:'cao',raca:'Sem raça definida',sexo:'Fêmea',idade:'3 meses',peso:'4,1 kg',size:.78,cor:'#3d2b22',cor2:'#2a1d17',cor3:'#c98b52',
 queixa:'Parou de comer, vomita várias vezes ao dia e tem diarreia com sangue e cheiro muito forte há 2 dias. Está muito quieta.',
 perola:'Filhote não vacinado com vômito e diarreia hemorrágica: pense em parvovirose. O teste fecal confirma, e o tratamento intensivo de suporte salva a maioria dos pacientes.',
 etapas:[
  {t:'Anamnese',q:'Qual pergunta ao tutor é mais importante agora?',o:[
   {x:'"Ela já tomou vacinas e vermífugo? Teve contato com outros cães?"',a:'conversar',fala:'Vacinas?',resp:'Nenhuma...',p:100,f:'Não vacinada e foi passear num parque com outros cães há uma semana. Risco alto de parvovirose.'},
   {x:'"Qual a marca da ração?"',a:'conversar',fala:'Ração?',resp:'Hã?',p:40,f:'Pode ser relevante em outros casos, mas não explica um quadro tão grave.'},
   {x:'"Ela dorme na sua cama?"',a:'conversar',fala:'Cama?',resp:'Às vezes',p:0,f:'Não ajuda a esclarecer o quadro.'}]},
  {t:'Diagnóstico',q:'Qual exame faz agora?',o:[
   {x:'Teste rápido de antígeno de parvovírus nas fezes e hemograma',a:'teste',p:100,f:'Teste POSITIVO. O hemograma mostra leucopenia grave.'},
   {x:'Radiografia abdominal',a:'raiox',p:40,f:'Corpo estranho é um diagnóstico diferencial em filhotes, mas o histórico aponta para parvovirose, e o teste rápido é mais direto.'},
   {x:'Nenhum: dar vermífugo e mandar para casa',a:'casa',p:0,f:'Verminose não explica um quadro tão grave. Sem tratamento, a parvovirose tem alta mortalidade.'}]},
  {t:'Tratamento',q:'Parvovirose confirmada. Qual a conduta?',o:[
   {x:'Internar em isolamento: fluidoterapia IV, antiemético (maropitant), antibiótico de amplo espectro, analgesia e nutrição enteral precoce',a:'fluido',p:100,f:'Excelente. A alimentação precoce acelera a recuperação intestinal, e o antibiótico protege contra infecção vinda do intestino num paciente com leucopenia.'},
   {x:'Tratar em casa só com soro caseiro',a:'casa',p:0,f:'Não é suficiente para a desidratação e as perdas da parvovirose grave.'},
   {x:'Jejum absoluto de 5 dias',a:'esperar',p:0,f:'O jejum prolongado atrasa a recuperação do intestino. Hoje se recomenda nutrição enteral precoce.'}]},
  {t:'Biossegurança',q:'Como limpar o ambiente da clínica e da casa?',o:[
   {x:'Hipoclorito de sódio diluído (água sanitária cerca de 1:30) e vacinar os outros cães da casa',a:'limpar',p:100,f:'O parvovírus resiste a muitos desinfetantes e persiste por meses no ambiente; o hipoclorito é eficaz.'},
   {x:'Álcool 70%',a:'limpar',p:0,f:'O parvovírus não é envelopado e resiste ao álcool.'},
   {x:'Só varrer bem',a:'limpar',p:0,f:'O vírus continua no ambiente e pode infectar outros filhotes.'}]}
 ]}
 ]},
 {id:'medio',nome:'Médio',desc:'Emergências e doenças clássicas. Respostas parciais e pontos ×1,5.',mult:1.5,casos:[
{
 id:'dvg',tit:'Barriga inchada de repente',
nome:'Thor',esp:'cao',raca:'Dogue Alemão',sexo:'Macho',idade:'5 anos',peso:'62 kg',size:1.12,cor:'#7f8c99',cor2:'#5d6873',cor3:'#a7b1bb',
 queixa:'Jantou muito e logo depois correu no quintal. Há 1 hora está inquieto, babando, tentando vomitar sem conseguir e com a barriga cada vez mais inchada.',
 perola:'Cão de raça grande e tórax profundo, com ânsia improdutiva e distensão abdominal, tem dilatação-vólvulo gástrica (DVG) até prova em contrário. É emergência cirúrgica: estabilize, descomprima, confirme e opere.',
 etapas:[
  {t:'Atendimento inicial',q:'Thor chegou agora. Qual sua primeira conduta?',o:[
   {x:'Exame físico rápido: frequência cardíaca, pulso, mucosas, TPC e palpação e percussão do abdome',a:'palpar',p:100,f:'Abdome cranial muito distendido e timpânico, FC 180 bpm, pulso fraco, mucosas pálidas e TPC de 3 s. São sinais de choque, com forte suspeita de DVG.'},
   {x:'Aplicar um antiemético e mandar para casa em observação',a:'casa',p:0,f:'Ânsia de vômito sem conseguir vomitar, com abdome distendido, em cão de tórax profundo é emergência. Esperar aumenta a necrose gástrica e a mortalidade.'},
   {x:'Agendar endoscopia para amanhã cedo',a:'esperar',p:0,f:'Não há tempo: a torção compromete a circulação do estômago e o retorno venoso em poucas horas.'}]},
  {t:'Estabilização',q:'Thor está em choque. O que fazer agora?',o:[
   {x:'Acesso venoso em veia cefálica, fluidoterapia agressiva e descompressão gástrica (trocarte ou sonda orogástrica)',a:'fluido',p:100,f:'Perfeito. A perfusão melhora e a descompressão alivia a pressão do estômago dilatado sobre o diafragma e a veia cava.'},
   {x:'Fluidoterapia por acesso em veia safena (membro pélvico)',a:'injetar',p:40,f:'Fluidoterapia é indicada, mas na DVG o estômago comprime a veia cava caudal: o fluido dado pelos membros pélvicos chega mal à circulação. Prefira a cefálica ou a jugular.'},
   {x:'Levar direto para a radiografia, sem estabilizar',a:'raiox',p:40,f:'O diagnóstico importa, mas o paciente em choque precisa ser estabilizado primeiro.'}]},
  {t:'Diagnóstico',q:'Qual exame confirma a suspeita?',o:[
   {x:'Radiografia abdominal em decúbito lateral direito',a:'raiox',p:100,f:'O sinal da "bolha dupla" (ou "braço de Popeye"), com o piloro deslocado dorsal e cranialmente, confirma o vólvulo.'},
   {x:'Hemograma e lactato',a:'sangue',p:40,f:'Ajudam a avaliar o paciente (o lactato tem valor prognóstico), mas não confirmam a torção.'},
   {x:'Urinálise',a:'sonda',p:0,f:'A urinálise não tem papel no diagnóstico da DVG.'}]},
  {t:'Tratamento definitivo',q:'Thor está estável e a DVG foi confirmada. E agora?',o:[
   {x:'Cirurgia: reposicionar o estômago, avaliar viabilidade gástrica e do baço e fazer a gastropexia',a:'cirurgia',p:100,f:'Correto! A gastropexia fixa o estômago na parede abdominal e reduz a recidiva de até cerca de 80% para menos de 5%.'},
   {x:'Só manter a sonda de descompressão e dar alta amanhã',a:'casa',p:0,f:'Sem desfazer a torção cirurgicamente o estômago continua torcido; e sem gastropexia a recidiva é muito alta.'},
   {x:'Antibiótico e repouso',a:'medicar',p:0,f:'A DVG é um problema mecânico: só a cirurgia resolve.'}]}
 ]},
{
 id:'obstrucao',tit:'Não consegue fazer xixi',
nome:'Paçoca',esp:'gato',raca:'Sem raça definida',sexo:'Macho castrado',idade:'4 anos',peso:'5,2 kg',size:1,cor:'#e8994a',cor2:'#c4762c',cor3:'#fbe3c8',
 queixa:'Desde ontem vai toda hora à caixa de areia, faz força, mia de dor e sai pouca ou nenhuma urina. Hoje está prostrado e vomitou duas vezes.',
 perola:'Gato macho com esforço para urinar e pouca urina é obstrução uretral até prova em contrário. A hipercalemia é o que mata: estabilize o coração antes de desobstruir.',
 etapas:[
  {t:'Exame físico',q:'O que você faz primeiro no exame de Paçoca?',o:[
   {x:'Palpar a bexiga com cuidado',a:'palpar',p:100,f:'Bexiga grande, firme, dolorosa e que não esvazia com pressão leve: obstrução uretral.'},
   {x:'Dar furosemida para ele urinar mais',a:'injetar',p:0,f:'Diurético com a uretra obstruída aumenta a pressão dentro da bexiga e o risco de ruptura.'},
   {x:'Indicar ração úmida e reavaliar em 1 semana',a:'dieta',p:0,f:'Mudança de dieta ajuda na prevenção, mas um gato obstruído é emergência: pode morrer em 24 a 72 h.'}]},
  {t:'Exames prioritários',q:'Ele está obstruído há mais de 24 h e prostrado. Qual exame é prioridade?',o:[
   {x:'Eletrólitos (potássio), função renal e eletrocardiograma',a:'sangue',p:100,f:'Potássio de 8,2 mEq/L e bradicardia no ECG: hipercalemia grave, com risco de arritmia fatal. Há também azotemia pós-renal.'},
   {x:'Radiografia abdominal primeiro',a:'raiox',p:40,f:'É útil para procurar urólitos, mas a hipercalemia pode matar antes. Priorize eletrólitos e ECG.'},
   {x:'Cultura de urina e aguardar o resultado',a:'esperar',p:0,f:'A cultura leva dias. O paciente é instável agora.'}]},
  {t:'Estabilização',q:'Como corrigir a hipercalemia?',o:[
   {x:'Fluidoterapia, gluconato de cálcio IV lento (protege o coração) e insulina regular com glicose',a:'fluido',p:100,f:'Isso. O cálcio estabiliza a membrana cardíaca em minutos; a insulina com glicose leva o potássio para dentro das células.'},
   {x:'Fluidoterapia com cloreto de potássio',a:'fluido',p:0,f:'Nunca suplemente potássio num paciente hipercalêmico: pode causar parada cardíaca.'},
   {x:'Sedar e desobstruir imediatamente, sem estabilizar',a:'sonda',p:40,f:'A desobstrução é essencial, mas sedar um gato com hipercalemia grave sem estabilizar antes é arriscado.'}]},
  {t:'Tratamento',q:'Paçoca está estável. Qual o próximo passo?',o:[
   {x:'Sob sedação: sonda uretral, lavagem da bexiga, sistema coletor fechado, controle do débito urinário e analgesia',a:'sonda',p:100,f:'Desobstruído! Na alta: mais água, ração úmida e enriquecimento ambiental, porque o estresse pesa muito na cistite idiopática felina.'},
   {x:'Comprimir a bexiga com força para "empurrar" a obstrução',a:'palpar',p:0,f:'A compressão forçada de uma bexiga obstruída pode rompê-la.'},
   {x:'Alta com antibiótico oral',a:'medicar',p:0,f:'A maioria das obstruções felinas não é bacteriana, e o paciente continuaria obstruído.'}]}
 ]},
{
 id:'piometra',tit:'Secreção depois do cio',
 nome:'Luna',esp:'cao',raca:'Sem raça definida',sexo:'Fêmea não castrada',idade:'8 anos',peso:'18 kg',size:1,cor:'#e6c79c',cor2:'#b8915f',cor3:'#fff6e8',
 queixa:'O cio terminou há uns 40 dias. Agora ela bebe muita água, faz muito xixi, não quer comer e saiu uma secreção com pus pela vulva.',
 perola:'Cadela idosa não castrada, com doença algumas semanas depois do cio, tem piometra até prova em contrário. O tratamento de escolha é estabilizar e castrar.',
 etapas:[
  {t:'Exame físico',q:'O que priorizar no exame?',o:[
   {x:'Temperatura, hidratação, mucosas e palpação delicada do abdome',a:'palpar',p:100,f:'Febre, desidratação de cerca de 8% e abdome caudal aumentado e dolorido.'},
   {x:'Palpação vigorosa do abdome para sentir o útero',a:'palpar',p:0,f:'Um útero cheio de pus pode romper e causar peritonite.'},
   {x:'Coletar a secreção e mandar para casa',a:'casa',p:0,f:'É um quadro potencialmente grave, que precisa de investigação imediata.'}]},
  {t:'Diagnóstico',q:'Qual exame confirma a suspeita?',o:[
   {x:'Ultrassom abdominal',a:'ultrassom',p:100,f:'Útero muito distendido, cheio de líquido: piometra.'},
   {x:'Só citologia vaginal',a:'microscopio',p:40,f:'Mostra neutrófilos e bactérias, mas não avalia o útero nem o risco de ruptura.'},
   {x:'Urina por cistocentese',a:'injetar',p:0,f:'Com o útero aumentado, a agulha pode perfurá-lo por engano.'}]},
  {t:'Preparo',q:'O que fazer antes de operar?',o:[
   {x:'Hemograma e bioquímica, fluidoterapia e antibiótico IV',a:'fluido',p:100,f:'Leucocitose com desvio à esquerda e azotemia leve. Estabilizada, Luna está pronta para a cirurgia.'},
   {x:'Operar sem exames nem estabilização',a:'cirurgia',p:40,f:'A cirurgia é o tratamento, mas pacientes com sepse precisam ser estabilizados para reduzir o risco anestésico.'},
   {x:'Esperar 1 semana só com antibiótico',a:'esperar',p:0,f:'O útero pode romper nesse tempo.'}]},
  {t:'Tratamento',q:'Qual o tratamento definitivo?',o:[
   {x:'Ovariohisterectomia (castração)',a:'cirurgia',p:100,f:'Retira o útero infectado e impede que volte a acontecer. Luna teve alta em 3 dias!'},
   {x:'Só antibiótico',a:'medicar',p:0,f:'O antibiótico sozinho não drena o útero, que pode romper e causar sepse.'},
   {x:'Tratamento hormonal para drenar o útero',a:'injetar',p:40,f:'É opção em casos selecionados (piometra aberta, fêmea jovem e estável, para reprodução). Luna é idosa e está doente: a cirurgia é a melhor escolha.'}]}
 ]},
{
 id:'diabetes',tit:'Muita sede e olhos brancos',
 nome:'Fifi',esp:'cao',raca:'Poodle',sexo:'Fêmea castrada',idade:'9 anos',peso:'7 kg',size:.8,cor:'#f4f1ec',cor2:'#d8d1c6',cor3:'#ffffff',
 queixa:'Bebe muita água, faz muito xixi, come muito e mesmo assim está emagrecendo. Os olhos ficaram esbranquiçados.',
 perola:'Cão diabético quase sempre precisa de insulina pelo resto da vida. Educar o tutor sobre hipoglicemia e sobre as seringas é parte do tratamento.',
 etapas:[
  {t:'Exames',q:'Quais exames pedir?',o:[
   {x:'Glicemia, frutosamina, urinálise com urocultura, hemograma e bioquímica',a:'sangue',p:100,f:'Glicemia de 420 mg/dL, glicose na urina e frutosamina alta, sem cetonas: diabetes melito sem cetoacidose. A catarata é complicação comum em cães diabéticos.'},
   {x:'Só uma glicemia na fita',a:'sangue',p:40,f:'Uma glicemia isolada não basta: a frutosamina confirma, e a urinálise procura cetonas e infecção urinária.'},
   {x:'Radiografia de tórax',a:'raiox',p:0,f:'Não investiga os sinais de Fifi.'}]},
  {t:'Tratamento',q:'Qual tratamento iniciar?',o:[
   {x:'Insulina duas vezes ao dia, logo após as refeições, com dieta rica em fibras e horários fixos',a:'injetar',p:100,f:'Perfeito. Horários regulares de comida e insulina facilitam o controle.'},
   {x:'Hipoglicemiante oral (glipizida)',a:'medicar',p:0,f:'Em cães o diabetes depende de insulina; os comprimidos não funcionam.'},
   {x:'Só dieta, sem medicamento',a:'dieta',p:0,f:'A dieta ajuda, mas sozinha não controla o diabetes no cão.'}]},
  {t:'Orientação',q:'O que ensinar ao tutor?',o:[
   {x:'Reconhecer hipoglicemia (fraqueza, tremores, convulsão): passar mel ou xarope de glicose na gengiva e ligar para o veterinário',a:'conversar',fala:'Hipoglicemia...',resp:'Entendi!',p:100,f:'Essa orientação salva vidas.'},
   {x:'Dobrar a dose sempre que esquecer uma aplicação',a:'conversar',fala:'Dobra a dose',resp:'Tá bom',p:0,f:'Nunca dobre: se esquecer, pule a dose e siga o horário normal.'},
   {x:'Pode usar qualquer seringa de insulina',a:'conversar',fala:'Qualquer seringa',resp:'Ok!',p:0,f:'A seringa precisa ser compatível com a concentração da insulina (U-40 ou U-100); a errada muda a dose.'}]},
  {t:'Acompanhamento',q:'Como ajustar a dose?',o:[
   {x:'Curva glicêmica (ou sensor contínuo de glicose) e frutosamina',a:'sangue',p:100,f:'Com os ajustes, Fifi voltou a beber água normalmente e ganhou peso.'},
   {x:'O tutor aumenta a dose em casa até a sede passar',a:'injetar',p:0,f:'Ajustar sem monitoramento pode causar hipoglicemia grave.'},
   {x:'Não precisa voltar à clínica',a:'casa',p:0,f:'O diabetes exige acompanhamento regular.'}]}
 ]},
{
 id:'erliquiose',tit:'Sangramento pelo nariz',
 nome:'Bob',esp:'cao',raca:'Sem raça definida',sexo:'Macho',idade:'4 anos',peso:'22 kg',size:1,cor:'#b5651d',cor2:'#7a4312',cor3:'#e8c29a',
 queixa:'Está desanimado, sem fome e com febre há 4 dias. Hoje sangrou pelo nariz. No mês passado estava cheio de carrapatos.',
 perola:'Febre, sangramentos e trombocitopenia num cão com carrapatos sugerem erliquiose. O tratamento é doxiciclina por 28 dias, e a prevenção é o controle de carrapatos.',
 etapas:[
  {t:'Exame físico',q:'O que fazer primeiro?',o:[
   {x:'Exame completo procurando carrapatos, manchas de sangue na pele, linfonodos e mucosas',a:'palpar',p:100,f:'Petéquias na barriga, mucosas pálidas, linfonodos aumentados e um carrapato-marrom na orelha.'},
   {x:'Só cauterizar o nariz',a:'cirurgia',p:0,f:'Trata o sangramento, não a causa.'},
   {x:'Anti-inflamatório para a febre',a:'medicar',p:0,f:'Os anti-inflamatórios atrapalham as plaquetas e podem piorar o sangramento.'}]},
  {t:'Exames',q:'Quais exames pedir?',o:[
   {x:'Hemograma com plaquetas, esfregaço de sangue e teste para Ehrlichia (sorologia ou PCR)',a:'sangue',p:100,f:'Plaquetas em 35.000/µL, anemia leve e teste positivo para Ehrlichia canis.'},
   {x:'Biópsia de medula óssea logo de início',a:'cirurgia',p:0,f:'É invasiva e não é o primeiro passo.'},
   {x:'Só ultrassom abdominal',a:'ultrassom',p:40,f:'Pode mostrar o baço aumentado, mas não confirma a doença.'}]},
  {t:'Tratamento',q:'Qual o tratamento?',o:[
   {x:'Doxiciclina 10 mg/kg uma vez ao dia por 28 dias',a:'medicar',p:100,f:'A febre some em 1 a 2 dias e as plaquetas começam a subir logo depois.'},
   {x:'Amoxicilina por 7 dias',a:'medicar',p:0,f:'Não é eficaz contra a Ehrlichia, uma bactéria que vive dentro das células.'},
   {x:'Doxiciclina por só 5 dias',a:'medicar',p:40,f:'O remédio é o certo, mas o tratamento curto aumenta o risco de falha e de doença crônica.'}]},
  {t:'Prevenção',q:'Como evitar que aconteça de novo?',o:[
   {x:'Carrapaticida em todos os cães da casa e tratamento do ambiente',a:'limpar',p:100,f:'Sem carrapatos, sem reinfecção.'},
   {x:'Vacina contra erliquiose',a:'injetar',p:0,f:'Não existe vacina comercial contra a erliquiose canina.'},
   {x:'Nada: ele já ficou imune',a:'casa',p:0,f:'A infecção não deixa imunidade duradoura; Bob pode se infectar de novo.'}]}
 ]}
 ]},
 {id:'avancado',nome:'Avançado',desc:'Casos complexos, 4 alternativas parecidas e pontos ×2. O paciente piora mais rápido.',mult:2,casos:[
{
 id:'hipertireoidismo',tit:'Come muito e emagrece',
nome:'Dona Miúda',esp:'gato',raca:'Sem raça definida',sexo:'Fêmea castrada',idade:'14 anos',peso:'3,1 kg (era 4,5 kg)',size:.92,cor:'#9aa0a6',cor2:'#6f757b',cor3:'#eceff1',
 queixa:'Come muito mais do que antes mas continua emagrecendo, bebe muita água, urina muito e às vezes vomita. Anda agitada e mia à noite.',
 perola:'Gato idoso com polifagia, perda de peso, PU/PD e taquicardia: pense em hipertireoidismo. Avalie sempre os rins e a pressão arterial, porque o hipertireoidismo pode mascarar doença renal crônica.',
 etapas:[
  {t:'Exame físico',q:'No exame de Dona Miúda, o que é essencial?',o:[
   {x:'Auscultação cardíaca e palpação da região cervical (tireoide)',a:'auscultar',p:100,f:'Nódulo tireoidiano palpável, FC de 240 bpm e um sopro sistólico leve.'},
   {x:'Só pesar e aumentar a ração',a:'dieta',p:0,f:'O emagrecimento com apetite aumentado indica uma doença por trás.'},
   {x:'Só vermifugar',a:'medicar',p:0,f:'Verminose não explica o quadro de uma gata idosa com esses sinais.'},
   {x:'Coletar sangue antes de examinar, para ganhar tempo',a:'sangue',p:40,f:'Os exames serão necessários, mas o exame físico (nódulo, taquicardia, sopro) direciona o que pedir.'}]},
  {t:'Diagnóstico',q:'Quais exames você pede?',o:[
   {x:'T4 total sérico, hemograma, bioquímica (creatinina e SDMA) e urinálise',a:'sangue',p:100,f:'T4 total elevado: hipertireoidismo confirmado. Função renal no limite, a ser reavaliada após o tratamento.'},
   {x:'Só a glicemia',a:'sangue',p:40,f:'Diabetes é um diferencial para polifagia e PU/PD, mas não explica o nódulo e a taquicardia.'},
   {x:'Só o ultrassom abdominal',a:'ultrassom',p:40,f:'Pode ajudar em outros diferenciais, mas não diagnostica hipertireoidismo.'},
   {x:'Só T4 livre',a:'sangue',p:40,f:'O T4 livre ajuda quando o T4 total vem normal com suspeita forte, mas sozinho pode dar falso positivo em outras doenças. Comece pelo T4 total com o perfil completo.'}]},
  {t:'Avaliação complementar',q:'Antes de iniciar o tratamento, o que mais avaliar?',o:[
   {x:'Pressão arterial sistólica (Doppler)',a:'pressao',p:100,f:'190 mmHg: hipertensão secundária, com risco de lesão nos olhos, nos rins e no coração. Ela também será tratada.'},
   {x:'Nada, iniciar logo',a:'esperar',p:0,f:'A hipertensão é comum nesses pacientes e causa lesões em órgãos-alvo.'},
   {x:'Radiografia do crânio',a:'raiox',p:0,f:'Não tem indicação neste caso.'},
   {x:'Ecocardiograma antes de tudo',a:'ultrassom',p:40,f:'Pode ser indicado pelo sopro, mas a pressão arterial é uma avaliação rápida e obrigatória nesses pacientes.'}]},
  {t:'Tratamento',q:'Qual o tratamento inicial?',o:[
   {x:'Metimazol oral em dose baixa, reavaliando T4 e função renal em 2 a 4 semanas',a:'medicar',p:100,f:'Outras opções são o iodo radioativo (curativo), a dieta restrita em iodo e a tireoidectomia. Dona Miúda voltou a ganhar peso!'},
   {x:'Levotiroxina',a:'medicar',p:0,f:'Levotiroxina é hormônio tireoidiano: pioraria o hipertireoidismo!'},
   {x:'Prednisolona',a:'medicar',p:0,f:'Corticoide não trata hipertireoidismo.'},
   {x:'Tireoidectomia imediata',a:'cirurgia',p:40,f:'É uma opção definitiva, mas tratar com remédio primeiro mostra como os rins reagem e estabiliza o coração antes da anestesia.'}]}
 ]},
{
 id:'trauma',tit:'Atropelado',
 nome:'Rex',esp:'cao',raca:'Sem raça definida',sexo:'Macho',idade:'3 anos',peso:'25 kg',size:1.05,cor:'#8a6a4a',cor2:'#2e2219',cor3:'#d9bf9f',
 queixa:'Foi atropelado há 20 minutos. Está respirando com muita dificuldade.',
 perola:'No trauma, siga o ABC: via aérea, respiração e circulação. Pneumotórax se trata com toracocentese antes de qualquer radiografia, e a analgesia é feita com opioides.',
 etapas:[
  {t:'Avaliação primária',q:'Qual a primeira prioridade?',o:[
   {x:'Avaliação ABC (via aérea, respiração, circulação) com oxigênio por fluxo livre',a:'auscultar',p:100,f:'Via aérea livre, respiração rápida e curta, sons pulmonares abafados à direita. FC 170 e pulso fraco. Suspeita de pneumotórax.'},
   {x:'Radiografar as patas e a coluna',a:'raiox',p:0,f:'Fraturas raramente matam na primeira hora; a respiração e a circulação, sim.'},
   {x:'Contenção firme para um exame completo',a:'palpar',p:0,f:'O estresse da contenção pode levar um paciente com dispneia à parada respiratória.'},
   {x:'Dar analgésico e esperar ele se acalmar',a:'injetar',p:40,f:'A analgesia é importante, mas a falta de ar é a ameaça imediata.'}]},
  {t:'Respiração',q:'O ultrassom rápido do tórax (T-FAST) não mostra o deslizamento do pulmão. O que fazer?',o:[
   {x:'Toracocentese no lado afetado',a:'injetar',p:100,f:'Saiu bastante ar e a respiração melhorou na hora!'},
   {x:'Esperar a radiografia para confirmar',a:'raiox',p:40,f:'Num paciente instável a toracocentese diagnostica e trata ao mesmo tempo; a radiografia pode esperar.'},
   {x:'Intubar e ventilar com pressão positiva, sem drenar',a:'sonda',p:0,f:'Ventilar sem drenar pode transformar o pneumotórax em hipertensivo.'},
   {x:'Furosemida',a:'injetar',p:0,f:'Diurético não trata pneumotórax.'}]},
  {t:'Circulação',q:'A respiração melhorou, mas o pulso continua fraco e as mucosas pálidas. Conduta?',o:[
   {x:'Bolus de cristaloide (10 a 20 mL/kg) reavaliando a cada dose, e ultrassom abdominal (A-FAST)',a:'fluido',p:100,f:'Um pouco de líquido livre no abdome. Com os bolus, o pulso e a pressão melhoraram.'},
   {x:'A dose de choque inteira (90 mL/kg) de uma vez',a:'fluido',p:40,f:'Volumes grandes de uma vez podem piorar contusões pulmonares e sangramentos. Prefira bolus menores e reavaliação.'},
   {x:'Corticoide em dose alta para o choque',a:'injetar',p:0,f:'Não é recomendado no trauma e aumenta as complicações.'},
   {x:'Nada: ele já está respirando melhor',a:'esperar',p:0,f:'O choque continua e precisa ser tratado.'}]},
  {t:'Analgesia',q:'Qual analgesia usar?',o:[
   {x:'Opioide (metadona ou fentanil) em dose ajustada',a:'injetar',p:100,f:'Potente, reversível e seguro num paciente instável. Rex foi para a UTI confortável.'},
   {x:'Meloxicam',a:'injetar',p:0,f:'Anti-inflamatórios são contraindicados em hipovolemia e com risco de lesão renal ou sangramento.'},
   {x:'Nenhuma, para não mascarar sinais',a:'esperar',p:0,f:'A dor não tratada piora o choque.'},
   {x:'Só dipirona',a:'injetar',p:40,f:'Pode complementar, mas sozinha não basta para a dor de um politraumatizado.'}]}
 ]},
{
 id:'addison',tit:'Desmaiou',
 nome:'Duquesa',esp:'cao',raca:'Poodle Standard',sexo:'Fêmea',idade:'4 anos',peso:'20 kg',size:1,cor:'#2b2b2e',cor2:'#151517',cor3:'#5a5a60',
 queixa:'Há meses tem vômitos e diarreia que vão e voltam, perdeu peso e piora quando fica estressada. Hoje desmaiou e está muito fraca.',
 perola:'Hipoadrenocorticismo (doença de Addison) é "o grande imitador": sinais que vão e voltam, bradicardia em choque, hipercalemia com hiponatremia e falta de leucograma de estresse. A dexametasona trata a crise sem atrapalhar o teste com ACTH.',
 etapas:[
  {t:'Exame físico',q:'Como começar?',o:[
   {x:'Exame completo, com atenção à frequência cardíaca, ao pulso e à hidratação',a:'auscultar',p:100,f:'Desidratada e com pulso fraco, mas a FC é de 60 bpm: bradicardia num paciente em choque, algo estranho!'},
   {x:'Gastrite: antiemético e alta',a:'casa',p:0,f:'Um desmaio e meses de sinais intermitentes merecem investigação.'},
   {x:'Radiografia abdominal para procurar corpo estranho',a:'raiox',p:40,f:'Pode ser considerada, mas os sinais que vão e voltam e a bradicardia pedem outra investigação primeiro.'},
   {x:'Ultrassom abdominal primeiro',a:'ultrassom',p:40,f:'Pode mostrar adrenais pequenas, mas a paciente está instável e precisa de exames rápidos de sangue.'}]},
  {t:'Exames',q:'Quais exames pedir agora?',o:[
   {x:'Eletrólitos, hemograma, bioquímica e ECG',a:'sangue',p:100,f:'Sódio 128 e potássio 7,8 (relação Na:K de 16), azotemia e nenhum leucograma de estresse. Forte suspeita de doença de Addison.'},
   {x:'Só hemograma',a:'sangue',p:40,f:'A falta de leucograma de estresse é uma pista, mas os eletrólitos são essenciais.'},
   {x:'Urocultura',a:'sonda',p:0,f:'Não explica o quadro.'},
   {x:'Ecocardiograma por causa da bradicardia',a:'ultrassom',p:40,f:'A bradicardia vem da hipercalemia; o coração não é o problema primário.'}]},
  {t:'Crise',q:'Como tratar a crise e confirmar o diagnóstico?',o:[
   {x:'Fluidoterapia com NaCl 0,9% e dexametasona IV, seguidas do teste de estimulação com ACTH',a:'fluido',p:100,f:'A dexametasona trata a crise sem interferir na dosagem de cortisol. Cortisol abaixo de 2 µg/dL antes e depois do ACTH: Addison confirmado.'},
   {x:'Prednisolona antes de fazer o teste',a:'injetar',p:40,f:'Trata a crise, mas a prednisolona é medida junto com o cortisol e invalida o teste com ACTH.'},
   {x:'Fluidoterapia com cloreto de potássio',a:'fluido',p:0,f:'A paciente já está hipercalêmica!'},
   {x:'Dosar cortisol basal e dar alta',a:'sangue',p:0,f:'A paciente está em crise e precisa ficar internada. E um cortisol basal baixo não confirma a doença sozinho.'}]},
  {t:'Longo prazo',q:'Qual o tratamento de manutenção?',o:[
   {x:'Mineralocorticoide (DOCP ou fludrocortisona) e prednisolona em dose baixa, com dose extra em situações de estresse',a:'medicar',p:100,f:'Bem controlados, cães com Addison levam vida normal. Duquesa voltou a brincar!'},
   {x:'Só prednisolona',a:'medicar',p:40,f:'Repõe o cortisol, mas sem mineralocorticoide o sódio e o potássio voltam a se desequilibrar.'},
   {x:'Tratar só nas crises',a:'esperar',p:0,f:'A falta de hormônios é permanente; o tratamento é contínuo.'},
   {x:'Castração resolve',a:'cirurgia',p:0,f:'É uma doença autoimune das adrenais; a castração não muda nada.'}]}
 ]},
{
 id:'tea',tit:'Patas traseiras paralisadas',
 nome:'Sushi',esp:'gato',raca:'Maine Coon',sexo:'Macho castrado',idade:'7 anos',peso:'7 kg',size:1.15,cor:'#8a6f5a',cor2:'#4e3b2e',cor3:'#e9dccf',
 queixa:'De repente começou a gritar de dor e a arrastar as patas de trás. Não consegue andar.',
 perola:'Gato com paralisia súbita dos membros pélvicos, dor intensa, patas frias e sem pulso femoral: tromboembolismo arterial, quase sempre por cardiomiopatia. Primeiro a analgesia; depois o coração e a prevenção de novos trombos.',
 etapas:[
  {t:'Exame',q:'O que examinar?',o:[
   {x:'Pulso femoral, temperatura e cor dos coxins das patas de trás, e auscultação do coração',a:'palpar',p:100,f:'Patas frias, coxins arroxeados, sem pulso femoral e muita dor. Ritmo de galope: tromboembolismo arterial com doença cardíaca.'},
   {x:'Radiografar a coluna por suspeita de trauma',a:'raiox',p:40,f:'Trauma é um diferencial, mas a falta de pulso e as patas frias indicam trombo.'},
   {x:'Testar reflexos e dar alta com anti-inflamatório',a:'casa',p:0,f:'É uma emergência dolorosa e grave.'},
   {x:'Massagear as patas com força',a:'palpar',p:0,f:'Causa dor intensa e não resolve o trombo.'}]},
  {t:'Prioridade',q:'Qual a primeira prioridade no tratamento?',o:[
   {x:'Analgesia potente com opioide (metadona, buprenorfina ou fentanil)',a:'injetar',p:100,f:'A dor do tromboembolismo é extrema; aliviá-la vem primeiro.'},
   {x:'Só dipirona',a:'injetar',p:40,f:'Pode complementar, mas não controla uma dor tão intensa.'},
   {x:'Meloxicam',a:'injetar',p:0,f:'Anti-inflamatórios num gato cardiopata e com possível lesão renal são arriscados.'},
   {x:'Esperar o trombo dissolver sozinho',a:'esperar',p:0,f:'Sem analgesia e sem tratamento, o sofrimento é enorme.'}]},
  {t:'Diagnóstico',q:'Qual exame investiga a causa?',o:[
   {x:'Ecocardiograma',a:'ultrassom',p:100,f:'Cardiomiopatia hipertrófica com átrio esquerdo muito aumentado e "fumaça" (contraste espontâneo): é ali que o trombo se forma.'},
   {x:'Ressonância da coluna',a:'raiox',p:0,f:'Não investiga a causa do trombo.'},
   {x:'Comparar a glicose do sangue da pata com a de uma veia central',a:'sangue',p:40,f:'Ajuda a confirmar a falta de circulação, mas não mostra a causa.'},
   {x:'Biópsia muscular',a:'cirurgia',p:0,f:'Invasiva e sem indicação.'}]},
  {t:'Tratamento',q:'E agora?',o:[
   {x:'Clopidogrel (com ou sem heparina), tratamento da cardiopatia e conversa franca sobre o prognóstico reservado',a:'medicar',p:100,f:'O clopidogrel reduz o risco de um novo trombo. Sushi voltou a mexer as patas em alguns dias.'},
   {x:'Cirurgia para retirar o trombo',a:'cirurgia',p:0,f:'Em gatos tem alta mortalidade anestésica e risco de lesão de reperfusão; raramente é indicada.'},
   {x:'Ácido acetilsalicílico na dose de cachorro',a:'medicar',p:0,f:'Gatos metabolizam mal a aspirina; doses inadequadas são tóxicas.'},
   {x:'Só furosemida',a:'injetar',p:40,f:'É indicada se houver insuficiência cardíaca congestiva, mas não previne novos trombos.'}]}
 ]},
{
 id:'lipidose',tit:'Não come e ficou amarela',
 nome:'Pudim',esp:'gato',raca:'Sem raça definida',sexo:'Fêmea castrada',idade:'6 anos',peso:'6,5 kg',size:1.05,gordo:true,cor:'#c7b299',cor2:'#8f7a62',cor3:'#f3ece2',
 queixa:'Ficou 8 dias sem comer desde que mudamos de casa. Está com a pele e os olhos amarelados.',
 perola:'Gata acima do peso que para de comer pode desenvolver lipidose hepática. O tratamento é nutrição por sonda, começando aos poucos para evitar a síndrome de realimentação.',
 etapas:[
  {t:'Exame',q:'Como começar?',o:[
   {x:'Exame físico com avaliação de icterícia, hidratação e palpação do fígado',a:'palpar',p:100,f:'Mucosas amareladas, desidratação e fígado aumentado. Gata acima do peso que parou de comer: suspeita de lipidose hepática.'},
   {x:'Forçar comida pela boca com seringa',a:'medicar',p:0,f:'Pode causar aversão à comida e aspiração.'},
   {x:'Só estimulante de apetite e alta',a:'casa',p:0,f:'Ela está ictérica e desidratada: precisa de internação e suporte nutricional.'},
   {x:'Dieta para emagrecer',a:'dieta',p:0,f:'A restrição de calorias é justamente o que causa a lipidose!'}]},
  {t:'Exames',q:'Quais exames pedir?',o:[
   {x:'Bioquímica hepática (ALT, FA, GGT, bilirrubina), eletrólitos com fósforo e potássio, e ultrassom abdominal',a:'sangue',p:100,f:'FA muito alta com GGT pouco alterada e fígado difusamente brilhante no ultrassom: compatível com lipidose. Potássio e fósforo baixos.'},
   {x:'Biópsia hepática cirúrgica imediata',a:'cirurgia',p:0,f:'A paciente está instável e pode ter distúrbio de coagulação. A citologia por agulha fina é menos invasiva.'},
   {x:'Só hemograma',a:'sangue',p:40,f:'Ajuda, mas não avalia o fígado nem os eletrólitos.'},
   {x:'Radiografia de tórax',a:'raiox',p:0,f:'Não investiga a icterícia.'}]},
  {t:'Nutrição',q:'Como alimentar Pudim?',o:[
   {x:'Sonda de esofagostomia para alimentação enteral',a:'sonda',p:100,f:'A alimentação por sonda é a base do tratamento e também permite dar água e medicamentos.'},
   {x:'Sonda nasoesofágica com dieta líquida por alguns dias',a:'sonda',p:40,f:'Serve como ponte curta, mas a recuperação leva semanas; a sonda esofágica é mais confortável e permite dietas mais calóricas.'},
   {x:'Esperar ela querer comer sozinha',a:'esperar',p:0,f:'Cada dia sem comer piora a lipidose.'},
   {x:'Só soro com glicose',a:'fluido',p:0,f:'Não supre as necessidades de proteína e energia.'}]},
  {t:'Realimentação',q:'Quanto oferecer nos primeiros dias?',o:[
   {x:'Começar com 25 a 33% das calorias necessárias e aumentar em 3 a 4 dias, monitorando fósforo, potássio e glicose',a:'prancheta',p:100,f:'Assim se evita a síndrome de realimentação. Pudim voltou a comer sozinha em 4 semanas!'},
   {x:'100% das calorias desde o primeiro dia',a:'dieta',p:0,f:'Risco de síndrome de realimentação: fósforo e potássio despencam e pode haver hemólise.'},
   {x:'Dieta pobre em proteína',a:'dieta',p:40,f:'Só se houver encefalopatia hepática; a maioria precisa de proteína adequada.'},
   {x:'Suplementar potássio e fósforo sem monitorar',a:'medicar',p:40,f:'A suplementação costuma ser necessária, mas precisa de monitoramento.'}]}
 ]}
 ]},
];
