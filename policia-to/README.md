# Operação PC-TO 🚓

Jogo de estudo para o concurso da **Polícia Civil do Tocantins** (Oficial Investigador, Delegado e Perito Oficial). A banca contratada é o **Cebraspe**. Cada acerto faz o investigador alcançar o suspeito; complete a fase e ele é **preso**. Se você errar demais, ele foge.

> App não oficial, sem vínculo com a Polícia Civil do Tocantins nem com o Cebraspe. As questões são inéditas, escritas no estilo da banca para estudo, com comentário e base legal. O edital ainda não tinha sido publicado quando o app foi feito: confira sempre o edital oficial.

## Modos de jogo

| Modo | Como funciona |
|------|---------------|
| **Operações por matéria** | 12 matérias, cada uma com as fases Fácil, Médio e Difícil. Até 8 questões por fase, 3 coletes (vidas) e cronômetro. Com pelo menos 50% de acertos você ganha 1 estrela e libera a próxima fase. 3 estrelas pedem 90% de acertos. |
| **Modo Cebraspe** | 20 itens de Certo ou Errado. Cada erro anula um acerto e deixar em branco vale 0, como na prova. |
| **Simulado** | Você escolhe as matérias e a quantidade (10, 20, 30 ou 50). São 1min30 por questão no total, e o gabarito comentado só aparece no final. |
| **Desafio do dia** | 10 questões do dia (iguais para todo mundo). Vale +100 moedas e mantém a sequência 🔥. |
| **Caderno de erros** | Toda questão errada entra aqui. Ao acertá-la na revisão, ela sai do caderno. |
| **Desempenho** | Porcentagem de acertos por matéria e sugestão de onde focar. |

## Matérias (231 questões)

Língua Portuguesa · Direito Constitucional · Direito Administrativo · Direito Penal · Processo Penal · Legislação Penal Especial (drogas, Maria da Penha, tortura, abuso de autoridade, organizações criminosas, desarmamento, ECA, Lei 9.099, racismo) · Direitos Humanos · Criminologia · Informática · Raciocínio Lógico · Medicina Legal (marcada para Delegado e Perito) · Tocantins (história e geografia)

## Progresso

- **Moedas e XP** por acerto, com bônus de sequência, de rapidez e por estrela nova.
- **Patentes:** Candidato(a) → Concurseiro(a) focado(a) → Aprovado(a) na objetiva → Aluno(a) da Academia → Oficial Investigador(a) → Investigador(a) Especial → Chefe de Operações → Lenda da PC-TO.
- **Loja:** dica do instrutor (elimina 2 alternativas), tempo extra, colete reserva, cores de colete, distintivo de prata e de ouro, óculos escuros, viaturas e o cão farejador K9, que corre ao seu lado.
- **12 conquistas** com recompensa em moedas.
- **Perfil:** nome, cargo-alvo, modo estudo (sem cronômetro) e som.
- **Narração** das questões e dos comentários, com escolha de voz, estilo, velocidade e tom (botão 🔊 Voz).

O progresso fica salvo no aparelho.

## Estrutura

```
policia-to/www/index.html     → o jogo (telas, cena animada, modos, loja, narração)
policia-to/www/questoes/*.js  → as questões, um arquivo por matéria
policia-to/android/           → projeto Android Studio (WebView + narração nativa)
.github/workflows/android-pcto.yml → gera o APK no GitHub Actions
```

## Como gerar o APK

**Pelo GitHub:** a cada push, a aba **Actions** roda "Gerar APK Operação PC-TO". Abra a execução mais recente e baixe o artefato **OperacaoPCTO-apk**. Descompacte e instale o `app-debug.apk` no celular (é preciso permitir "instalar apps de fontes desconhecidas").

**Pelo Android Studio:** abra a pasta `policia-to/android/` e clique em ▶ Run.

**No navegador:** abra `policia-to/www/index.html`.

## Adicionar questões

Cada arquivo em `www/questoes/` tem a lista `qs` da matéria. Dois formatos:

```js
// Certo ou Errado
{n:2, q:'Enunciado do item.', c:true, e:'Comentário com a base legal.'},
// Múltipla escolha: a PRIMEIRA alternativa é a correta (o jogo embaralha)
{n:1, q:'Pergunta?', o:['correta','errada','errada','errada','errada'], e:'Comentário.'},
```

`n` é o nível: 1 (Fácil), 2 (Médio) ou 3 (Difícil). Para criar uma matéria nova, copie um arquivo, troque `id`, `nome`, `ico` e `cor` e inclua o `<script>` dele no `index.html`. Quando o edital sair, vale conferir o conteúdo programático e acrescentar questões dos tópicos que faltarem.
