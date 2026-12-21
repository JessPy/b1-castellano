# Mi Español B1

[![Deploy](https://github.com/JessPy/b1-castellano/actions/workflows/deploy.yml/badge.svg)](https://github.com/JessPy/b1-castellano/actions/workflows/deploy.yml)

Plataforma pessoal de estudo de espanhol, do A2 ao **B1**: plano de aulas diário, vocabulário com repetição espaçada, gravação de fala, escrita com correção por IA e acompanhamento do progresso.

**[Abrir o app](https://jesspy.github.io/b1-castellano/)**

Roda 100% no navegador, sem backend e sem login. A correção de textos é feita por copiar e colar com a IA que você já usa, sem chave de API.

## Funcionalidades

- **Plano B1:** 17 semanas de gramática, vocabulário, leitura e escuta, com treino para a prova
- **Escrita:** correção por IA, arquivo de erros com treino e evolução por categoria
- **Speaking:** gravador, biblioteca de áudios e shadowing
- **Flashcards:** repetição espaçada (SM-2 simplificado) e importação/exportação CSV
- **Progresso:** metas semanais, pontuação, sequência de dias, conquistas e gráficos
- **Backup:** exportação e restauração de todos os dados em ZIP

**Stack:** React, TypeScript, Vite, Tailwind CSS, Dexie (IndexedDB), Zustand, Recharts e Vitest.

## Rodando

```bash
npm install
npm run dev        # desenvolvimento
npm test           # testes unitários das regras de negócio (Vitest)
npm run build      # gera o site estático em dist/
npm run preview    # serve o build localmente
```

O build é um site estático (hash router + `base: './'`), então pode ser publicado em GitHub Pages, Netlify, Vercel ou qualquer hospedagem estática. A gravação de áudio exige **HTTPS** (ou `localhost`).

## Arquitetura

```
src/
  app/            rotas (hash router, páginas com lazy loading) e App raiz
  components/ui   design system (padrão shadcn/ui sobre Radix + Tailwind)
  components/     layout, gráficos (Recharts) e componentes compartilhados
  features/       uma pasta por página (dashboard, study, vocabulary, challenges, speaking, writing, ...)
  hooks/          hooks de dados reativos, gravador (MediaRecorder), tema, timer, motor de jogo
  lib/            regras de negócio puras e testadas (pontuação, SRS, gamificação, CSV, datas)
  db/             schema Dexie, migrations versionadas e barramento de eventos
  repositories/   única camada que acessa o IndexedDB
  services/       motor de jogo, backup/restauração, onboarding
  data/           catálogo local de desafios (por idioma e nível)
  store/          Zustand: preferências simples (tema, perfil ativo) no localStorage
```

Fluxo: UI → hooks → repositories → Dexie (IndexedDB). Toda mutação emite um evento; o **motor de jogo** (`services/gameEngine.ts`) recalcula de forma idempotente a pontuação semanal e desbloqueia conquistas.

## Plano Español B1 (aba "Plano B1")

Plano pelo **Método CAIZ** em duas fases:

- **Fase 1 (02/12/2026 a 17/01/2027):** preparação para a prova escrita do Instituto de Idiomas da US (**18/01/2027**). De 07/12 a 16/01 há um **treino de prova diário** (leitura, escuta, 2ª tarefa escrita no formato do exame e revisão de erros), com tarefas em `src/data/b1/exam.ts`.
- **Fase 2 (19/01 a 28/03/2027, semanas 8 a 17):** os temas que completam o B1 (futuro e hipótese, pluscuamperfecto, prova oral, ser/estar e por/para, pronomes, subjuntivo, relativos, estilo indireto e condicionais), com 250 palavras novas por tema. Aos sábados há um bloco "Revisar meus erros".
- **Depois de 28/03:** revisão contínua (flashcards, escuta, tarefas de exame rotativas e treino de erros).

Abas:

- **Hoje:** os blocos do dia, cada um ligado a uma meta semanal (palavras, escuta, speaking, writing, gramática/leitura). Registrar um bloco cria uma atividade de origem `plan` (com ID determinístico, então nunca duplica) e recalcula a pontuação. Também traz as 5 palavras do dia no formato CAIZ, a recuperação ativa e a revisão espaçada (1, 3 e 7 dias).
- **Cronograma:** 17 semanas, 1 tema de gramática por semana e a semana-tipo montada para as metas padrão. São 25–30 palavras por semana; speaking e writing na terça, quinta e sábado; ≥ 100 min de escuta.
- **Gramática:** aulas 4P e flashcards exportáveis para o Anki (TSV). Cada aula pode ser marcada como "Estudei e domino" ou "Ainda difícil"; isso alimenta o **Progresso no B1** do Dashboard (40% gramática, 45% vocabulário guiado no nível ✓ e 15% textos do Leitor). Ficam fora do SRS do app, para gramática não contar como "palavras aprendidas".
- **Leitor:** textos estilo LingQ com níveis de reconhecimento por palavra (guardados em `meta`, chave `planB1:<participantId>`, que entra no backup) e perguntas tipo exame.
- **Vocabulário:** níveis das palavras guiadas e das palavras soltas marcadas no Leitor, com exportação em CSV.
- **Escuta:** podcasts de espanhol da Espanha por nível e registro de minutos.
- **Vocabulário no estilo CAIZ:** o app não cria cartões prontos. "Criar meu cartão" abre um formulário em que a pessoa escreve o significado com as próprias palavras; o cartão entra no SRS normal e conta na meta quando for aprendido.

Dados em `src/data/b1/` (`words.ts` + `words2.ts`, `grammar.ts` + `grammar2.ts`, `texts.ts`, `exam.ts`, `plan.ts`), testados em `plan.test.ts`.

## Escrita com correção por IA (página "Escrita")

- **Escrever:** tarefa da semana, extras de exame ou tema livre. O rascunho fica salvo no navegador. "Copiar prompt de correção" gera um prompt completo (regras, formato do JSON, tarefa, erros anteriores e texto) para colar em qualquer IA. A resposta é colada em "Cole aqui a correção" ou enviada como arquivo `.json`, e o site mostra o texto corrigido, cada erro com trecho, correção, explicação em português, categoria e gravidade, além de nota, nível estimado e pontos fortes. Os blocos de writing do plano têm o mesmo fluxo.
- **Formato da correção:** o prompt e a leitura do JSON (validada com Zod) ficam em `src/services/aiCorrection.ts`. O app não envia nada para fora; ao mudar um campo, mude os dois.
- **Meus erros:** cada erro vira um item do arquivo. O treino mostra o trecho errado e pede a versão certa; com 2 acertos seguidos o erro passa a "superado".
- **Evolução:** erros a cada 100 palavras e nota por texto, além do estado de cada categoria: *superado* (3 textos corrigidos seguidos sem ela), *melhorando* (taxa caiu em relação aos 3 textos anteriores), *persistente* (apareceu em ≥ 2 dos últimos 3) ou *atenção*.
- Tabelas `writings` e `writingErrors` (schema v2, backup formatVersion 2).

## Shadowing (Speaking Studio)

Aba para **comparar áudios**: escolha um modelo (voz do navegador via Web Speech API, um arquivo como um trecho de podcast, ou uma gravação da Biblioteca), grave a sua versão e compare. Dá para ouvir A/B (modelo → minha), ver as duas formas de onda na mesma escala de tempo e se dar uma nota de 1 a 5 por tentativa. "Concluir sessão" registra um Speaking com a duração da sessão (origem `shadowing`). As tentativas salvas na Biblioteca não pontuam de novo. Funciona para os dois idiomas (es-ES / en-GB).

## Regras de pontuação (até 100 pts/semana)

| Categoria   | Meta padrão                 | Pontos |
|-------------|-----------------------------|--------|
| Vocabulário | 25 palavras aprendidas      | 20     |
| Speaking    | 3 sessões de ≥ 10 min       | 25     |
| Listening   | 100 minutos                 | 20     |
| Writing     | 3 textos de ≥ 100 palavras  | 15     |
| Retenção    | 80% de acertos nas revisões | 20     |

- Pontos proporcionais: `pontos × min(1, alcançado / meta)`. A comparação é pelo cumprimento das **metas pessoais**.
- Retenção exige pelo menos 10 revisões na semana para valer a pontuação cheia (proporcional abaixo disso).
- Semanas vão de segunda a domingo no fuso local. Metas são versionadas: mudar metas vale a partir da semana atual.
- Uma gravação ou desafio gera no máximo uma atividade (sem pontos duplicados). Editar/excluir recalcula tudo.
- Palavras aprendidas = flashcards com 3 acertos seguidos (contados uma única vez) + palavras registradas em atividades de vocabulário.

## Flashcards

SM-2 simplificado (estilo Anki), documentado em `src/lib/srs.ts`. Importação/exportação CSV com colunas `term, translation, example, category` (aceita cabeçalho em português e `;`).

## Gamificação

- **XP** derivado dos registros (`lib/gamification.ts`), níveis de jogo (Semente → Lenda), independentes do CEFR.
- **Streak** e **conquistas** (página Conquistas), incluindo "Pluma ativa" (10 textos corrigidos) e "Erro superado" (25 erros superados).

## Dados, gravações e backup

- Áudios são guardados como `Blob` no formato nativo do navegador (sem Base64), em tabela separada.
- **IndexedDB é local ao navegador/dispositivo**: nada sincroniza entre aparelhos e tudo pode ser perdido se os dados do navegador forem limpos. Faça backups em *Configurações → Dados*.
- Backup = ZIP versionado: `manifest.json` (app, tipo, formatVersion, schemaVersion, contagens, lista de áudios), `data.json` e `audio/<id>.<ext>`.
- Importação valida estrutura, versão e arquivos antes de alterar qualquer coisa. Modos: **substituir** ou **mesclar sem duplicar** (perfis são associados por participante 1/2, útil para juntar dados de dois aparelhos).
