# VetCasos 🐾

> Neste repositório também está o **Operação PC-TO** 🚓, quiz de estudo para o concurso da Polícia Civil do Tocantins. Veja [`policia-to/README.md`](policia-to/README.md).

Jogo educativo de **casos clínicos veterinários** para Android. Em cada etapa do atendimento você escolhe uma conduta e o veterinário **executa a ação animada** na mesa de exame: palpação, ausculta, injeção, coleta de sangue, raio-X, ultrassom, soro, cirurgia, sondagem, medicação e outras.

## Níveis e casos (15)

| Nível | Pacientes e temas |
|-------|-------------------|
| **Fácil** (3 alternativas, pontos ×1) | Bolinha: consulta do filhote e vacinas · Bidu: otite externa · Nina: dermatite alérgica à picada de pulga · Mel: intoxicação por chocolate · Pipoca: parvovirose |
| **Médio** (respostas parciais, pontos ×1,5) | Thor: dilatação-vólvulo gástrica · Paçoca: obstrução uretral felina · Luna: piometra · Fifi: diabetes melito · Bob: erliquiose |
| **Avançado** (4 alternativas, pontos ×2, o paciente piora mais rápido) | Dona Miúda: hipertireoidismo · Rex: politrauma e pneumotórax · Duquesa: doença de Addison · Sushi: tromboembolismo arterial felino · Pudim: lipidose hepática |

## Progresso

- **Estrelas por caso:** 3 sem erros, 2 com pelo menos 60% dos pontos e 1 ao concluir. Juntar **8 estrelas** num nível desbloqueia o próximo, e dentro de cada nível os casos abrem em sequência.
- **Moedas:** os pontos viram moedas, com bônus de 50 moedas por estrela nova.
- **XP e cargo:** os pontos também viram XP, que sobe o cargo: Estudante → Estagiário(a) → Residente → Clínico(a) geral → Especialista → Diretor(a) da clínica.
- **Loja:** dicas do mentor (eliminam uma alternativa errada), soro extra (+20% de saúde do paciente), jalecos coloridos, óculos, estetoscópio dourado e decoração da clínica (planta, tapete, diploma, aquário, gato mascote e cor da parede). Tudo aparece na cena.
- **Personagem:** nome, tom de pele, cabelo e jaleco.
- **Conquistas:** 9 desafios com recompensa em moedas.

O progresso fica salvo no aparelho.

## Narração

O jogo narra a queixa do tutor, as perguntas, as alternativas, as ações do veterinário e as explicações. No botão **Voz** (ou em "Escolher a voz do narrador" na tela inicial) você escolhe:

- **Voz:** todas as vozes em português instaladas no aparelho, cada uma com botão "Ouvir"
- **Estilo:** Natural, Calmo, Animado, Voz grave, Professor ou Rápido
- **Velocidade e tom:** ajuste fino
- Ligar ou desligar a narração e a leitura das alternativas

No APK a narração usa o sintetizador de voz do Android (funciona offline). Para ter mais vozes, instale-as em *Configurações › Idioma › Saída de texto para fala*; o próprio jogo tem um atalho para essa tela. No navegador são usadas as vozes do navegador.

## Estrutura

```
www/index.html      → o jogo (cenário, animações, progresso, loja, narração)
www/casos.js        → os casos clínicos, organizados por nível
android/            → projeto Android Studio (WebView que carrega www/ + narração nativa)
.github/workflows/  → compila o APK automaticamente no GitHub Actions
```

## Como gerar o APK

**Pelo GitHub (sem instalar nada):** a cada push, a aba **Actions** do repositório roda "Gerar APK Android". Abra a execução mais recente e baixe o artefato **VetCasos-apk**. Descompacte e instale o `app-debug.apk` no celular (é preciso permitir "instalar apps de fontes desconhecidas").

**Pelo Android Studio:** abra a pasta `android/`, espere o Gradle sincronizar e clique em ▶ Run.

## Jogar no navegador

Abra `www/index.html` em qualquer navegador (no celular ou no computador).

## Adicionar novos casos

Os casos ficam em `www/casos.js`, dentro de `window.NIVEIS` (um bloco por nível). Cada caso tem um `id` único, um `tit` (título curto mostrado na lista), os dados do paciente e as `etapas`; cada etapa deve ter exatamente uma opção com `p:100`. Cada opção tem:

- `x`: texto da opção
- `a`: ação animada (`palpar`, `auscultar`, `injetar`, `sangue`, `raiox`, `ultrassom`, `fluido`, `cirurgia`, `medicar`, `teste`, `sonda`, `limpar`, `esperar`, `casa`, `prancheta`, `pressao`, `dieta`, `conversar`, `otoscopio`, `microscopio`, `gotas`, `pente`)
- `p`: pontos (100, 40 ou 0)
- `f`: explicação mostrada depois da escolha

> Jogo educativo: os casos são fictícios e simplificados. Doses e condutas reais dependem de avaliação veterinária.
