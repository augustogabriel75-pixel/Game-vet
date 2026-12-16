/* Língua Portuguesa
 * Formato: n = nível (1 fácil, 2 médio, 3 difícil)
 *   Certo/Errado: {n, q, c:true|false, e}
 *   Múltipla escolha: {n, q, o:[CORRETA, errada, errada, ...], e}  (a 1ª é a correta; o jogo embaralha)
 */
(window.MATERIAS = window.MATERIAS || []).push({
  id: 'port', nome: 'Língua Portuguesa', ico: '📝', cor: '#3b82f6',
  qs: [
    {n:1, q:'Na frase “Refiro-me à investigação iniciada ontem”, o acento grave é obrigatório, pois o verbo referir-se exige a preposição “a” e o substantivo “investigação” admite o artigo “a”.', c:true,
     e:'Crase = preposição “a” (exigida por “referir-se a”) + artigo “a” (de “a investigação”).'},
    {n:1, q:'Em “O delegado chegou a conclusão do inquérito”, a ausência do acento grave está de acordo com a norma-padrão.', c:false,
     e:'“Chegar” pede a preposição “a” e “conclusão do inquérito” está determinada pelo artigo: o correto é “chegou à conclusão”.'},
    {n:1, q:'Qual palavra está grafada corretamente segundo o Novo Acordo Ortográfico?', o:['pôde (pretérito de poder)','idéia','heróico','vôo','assembléia'],
     e:'O acento diferencial de “pôde” (passado) foi mantido. Perderam o acento os ditongos abertos “ei/oi” das paroxítonas (ideia, heroico, assembleia) e o “oo” (voo).'},
    {n:1, q:'A frase “Haviam muitos suspeitos no local do crime” está de acordo com a norma-padrão.', c:false,
     e:'“Haver” no sentido de “existir” é impessoal e fica no singular: “Havia muitos suspeitos”.'},
    {n:1, q:'Assinale a frase que obedece à norma-padrão quanto à concordância verbal.', o:['Faz cinco anos que ocorreu o crime.','Fazem cinco anos que ocorreu o crime.','Houveram vários depoimentos contraditórios.','Devem haver testemunhas no local.','Existe muitas provas contra o réu.'],
     e:'“Fazer” indicando tempo decorrido é impessoal (Faz cinco anos). “Haver” = existir também (Houve; Deve haver). Já “existir” concorda normalmente: “Existem muitas provas”.'},
    {n:1, q:'Em “O investigador não é um mau profissional”, o emprego de “mau” está correto, pois a palavra se opõe a “bom”.', c:true,
     e:'Mau (adjetivo) é o oposto de bom; mal (advérbio ou substantivo) é o oposto de bem.'},
    {n:1, q:'Em “Ninguém sabe porque o suspeito fugiu”, a grafia junta e sem acento de “porque” está de acordo com a norma-padrão.', c:false,
     e:'Na interrogativa indireta, equivalente a “por qual motivo”, usa-se “por que” separado: “Ninguém sabe por que o suspeito fugiu”. “Porque” junto é conjunção causal ou explicativa.'},
    {n:2, q:'A frase “Não falaram-me sobre a operação” está correta quanto à colocação pronominal.', c:false,
     e:'Palavras negativas atraem o pronome (próclise): “Não me falaram sobre a operação”.'},
    {n:2, q:'Segundo a norma-padrão, a frase “Me entregaram o relatório ontem” deveria ser reescrita como “Entregaram-me o relatório ontem”.', c:true,
     e:'A norma-padrão não admite iniciar oração com pronome oblíquo átono; usa-se a ênclise.'},
    {n:2, q:'Assinale a opção correta quanto à regência verbal.', o:['O agente assistiu ao depoimento da testemunha.','Prefiro investigar do que ficar no plantão.','O servidor obedeceu o regulamento.','Os candidatos aspiravam o cargo de delegado.','Esqueci do prazo do inquérito.'],
     e:'Assistir (presenciar) pede “a”. Preferir algo A algo (sem “do que”); obedecer A; aspirar A (desejar); esquecer algo ou esquecer-SE de algo.'},
    {n:2, q:'Em “Os investigadores, encontraram as provas no veículo”, a vírgula foi empregada corretamente.', c:false,
     e:'Não se separa por vírgula o sujeito (“Os investigadores”) do seu verbo (“encontraram”).'},
    {n:2, q:'Em “Os policiais que estavam de plantão atenderam a ocorrência”, isolar a oração “que estavam de plantão” por vírgulas alteraria o sentido do período, passando a indicar que todos os policiais estavam de plantão.', c:true,
     e:'Sem vírgulas, a oração adjetiva é restritiva (só os de plantão atenderam). Com vírgulas, é explicativa (todos estavam de plantão).'},
    {n:2, q:'Assinale a frase que está de acordo com a norma-padrão.', o:['Seguem anexas as cópias do boletim de ocorrência.','Seguem anexo as fotografias do local.','É proibido a entrada de pessoas estranhas.','Ela mesmo redigiu o relatório.','Havia menas pessoas no local.'],
     e:'“Anexo” é adjetivo e concorda com o substantivo (anexas as cópias). “É proibida a entrada” (há artigo). “Ela mesma”. “Menos” é invariável.'},
    {n:2, q:'Em “Não sei aonde fica a delegacia”, o uso de “aonde” está de acordo com a norma-padrão.', c:false,
     e:'“Aonde” se usa com verbos de movimento (ir a). Com “ficar”, que indica permanência, usa-se “onde”.'},
    {n:2, q:'A frase “Investigou-se os casos de furto na região” está correta quanto à concordância.', c:false,
     e:'O “se” é partícula apassivadora e “os casos” é o sujeito: “Investigaram-se os casos” (= os casos foram investigados).'},
    {n:3, q:'Em “Precisa-se de novos investigadores”, o verbo deveria ir para o plural para concordar com “investigadores”.', c:false,
     e:'Com verbo transitivo indireto (precisar DE), o “se” é índice de indeterminação do sujeito e o verbo fica no singular.'},
    {n:3, q:'Em “É necessário que o delegado assine o termo”, a palavra “que” classifica-se como:', o:['conjunção integrante','pronome relativo','conjunção consecutiva','pronome interrogativo','partícula expletiva'],
     e:'Introduz uma oração subordinada substantiva (subjetiva): “É necessário ISSO”. Logo, é conjunção integrante.'},
    {n:3, q:'A frase “O expediente da delegacia funciona de 8h às 18h” está de acordo com a norma-padrão.', c:false,
     e:'Há paralelismo: “das 8h às 18h” (com artigos) ou “de 8h a 18h” (sem artigos). Misturar “de” com “às” é erro.'},
    {n:3, q:'Em “Embora houvesse provas, o suspeito foi solto”, a substituição de “Embora” por “Conquanto” manteria o sentido e a correção gramatical.', c:true,
     e:'Ambas são conjunções concessivas e exigem o verbo no subjuntivo (“houvesse”).'},
    {n:3, q:'Em “O inquérito foi arquivado, porquanto não havia indícios de autoria”, o conectivo “porquanto” expressa ideia de:', o:['causa/explicação','concessão','condição','finalidade','proporção'],
     e:'“Porquanto” equivale a “porque”, “visto que”, “uma vez que”.'},
    {n:3, q:'No trecho “Os documentos foram entregues ao delegado pelo escrivão”, a transposição para a voz ativa resulta em “O escrivão entregava os documentos ao delegado”.', c:false,
     e:'O tempo verbal deve ser mantido: “foram entregues” (pretérito perfeito) vira “entregou”. “Entregava” é pretérito imperfeito e muda o sentido.'}
  ]
});
