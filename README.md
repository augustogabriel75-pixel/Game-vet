# VetCasos 🐾

Jogo educativo de **casos clínicos veterinários** para Android. Em cada etapa do atendimento você escolhe uma conduta e o veterinário **executa a ação animada** na mesa de exame: palpação, ausculta, injeção, coleta de sangue, raio-X, ultrassom, soro, cirurgia, sondagem, medicação e outras.

## Casos incluídos

| # | Paciente | Tema |
|---|----------|------|
| 1 | Thor, Dogue Alemão | Dilatação-vólvulo gástrica |
| 2 | Paçoca, gato macho | Obstrução uretral e hipercalemia |
| 3 | Pipoca, filhote | Parvovirose |
| 4 | Mel, Beagle | Intoxicação por chocolate |
| 5 | Dona Miúda, gata idosa | Hipertireoidismo |

Cada caso tem 4 etapas (anamnese/exame, diagnóstico, estabilização, tratamento). As respostas valem 100 pts (correta), 40 pts (parcial) ou 0 pts (inadequada), e as escolhas erradas pioram o estado do paciente. No fim de cada caso aparecem o desfecho e uma "pérola clínica".

## Narração

O jogo narra a queixa do tutor, as perguntas, as alternativas, as ações do veterinário e as explicações. No botão **Voz** (ou em "Escolher a voz do narrador" na tela inicial) você escolhe:

- **Voz:** todas as vozes em português instaladas no aparelho, cada uma com botão "Ouvir"
- **Estilo:** Natural, Calmo, Animado, Voz grave, Professor ou Rápido
- **Velocidade e tom:** ajuste fino
- Ligar ou desligar a narração e a leitura das alternativas

No APK a narração usa o sintetizador de voz do Android (funciona offline). Para ter mais vozes, instale-as em *Configurações › Idioma › Saída de texto para fala*; o próprio jogo tem um atalho para essa tela. No navegador são usadas as vozes do navegador.

## Estrutura

```
www/index.html      → o jogo completo (HTML + SVG + JavaScript, funciona offline)
android/            → projeto Android Studio (WebView que carrega www/ + narração nativa)
.github/workflows/  → compila o APK automaticamente no GitHub Actions
```

## Como gerar o APK

**Pelo GitHub (sem instalar nada):** a cada push, a aba **Actions** do repositório roda "Gerar APK Android". Abra a execução mais recente e baixe o artefato **VetCasos-apk**. Descompacte e instale o `app-debug.apk` no celular (é preciso permitir "instalar apps de fontes desconhecidas").

**Pelo Android Studio:** abra a pasta `android/`, espere o Gradle sincronizar e clique em ▶ Run.

## Jogar no navegador

Abra `www/index.html` em qualquer navegador (no celular ou no computador).

## Adicionar novos casos

Os casos ficam no array `CASES` dentro de `www/index.html`. Cada opção tem:

- `x`: texto da opção
- `a`: ação animada (`palpar`, `auscultar`, `injetar`, `sangue`, `raiox`, `ultrassom`, `fluido`, `cirurgia`, `medicar`, `teste`, `sonda`, `limpar`, `esperar`, `casa`, `prancheta`, `pressao`, `dieta`, `conversar`)
- `p`: pontos (100, 40 ou 0)
- `f`: explicação mostrada depois da escolha

> Jogo educativo: os casos são fictícios e simplificados. Doses e condutas reais dependem de avaliação veterinária.
