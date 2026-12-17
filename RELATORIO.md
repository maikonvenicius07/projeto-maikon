# Projeto Maikon — V1.2.0 | Treino guiado

## Base e escopo
- Base V1.1.6 RC1 validada pelo usuário. SHA Git do HTML local igual ao do `main/index.html` consultado no GitHub: `7d43c14b40327491f1172224ae1b11ce274a978c`.
- PLAN, WEEK, catálogo e funções de vídeo e cronômetro foram comparados textualmente: permanecem idênticos.
- Não houve alteração no repositório publicado. A versão estável permanece disponível até a atualização pelo usuário.

## Alterações
- `index.html`: modo guiado opcional, um exercício visível por vez, seleção direta, anterior/próximo; lista completa preservada.
- Botões grandes para marcar/desmarcar séries, reutilizando o evento original que salva e inicia o descanso; cargas anteriores e registro manual preservados.
- Progresso global e do exercício; confirmação de sessão incompleta preservada. Permite salvar treino parcial com uma série marcada mesmo sem carga/repetição preenchida.
- Resumo após salvamento: exercícios completos, séries concluídas, repetições informadas nas séries marcadas e tempo desde iniciar modo guiado, incluindo pausas. Sem início registrado, tempo indisponível.
- Mantida chave `treinoABC_funcional_v1` e estrutura de dados; campo opcional `durationSeconds` no histórico novo e chave separada `treinoABC_funcional_v1_guided_v1` para posição/início do dia. Retomada ao recarregar; importação/limpeza descarta metadados do modo guiado. Posição não incluída no backup. Finalização encerra descanso.
- `LEIA-ME.md` e `RELATORIO.md` atualizados; README original preservado no ZIP completo.

## Testes efetivamente executados
- Node.js: sintaxe JavaScript aprovada. Comparação textual dos blocos de treino, calendário, vídeos e cronômetro: idênticos.
- Chromium/Playwright em 320×640, 390×844 e 1280×800: lista A/B/C (8/7/9), iniciar modo guiado, um exercício visível, registro de carga/repetição, concluir série e iniciar descanso, contagem regressiva, pausa/retomada, navegação, janela de vídeo da remada com ID esperado e fechamento, retomada após reconstrução da página com dados armazenados, voltar à lista, trocar A/B/C, salvar parcial, resumo (1/21 séries e 10 repetições), histórico, medidas, exportação JSON, importação e cópia de cargas anteriores. Nenhuma exceção JavaScript nesse fluxo; largura conferida nas três resoluções.
- Navegação HTTPS foi bloqueada pelo ambiente (`ERR_BLOCKED_BY_ADMINISTRATOR`). Testes executados com set_content, armazenamento em memória, simulação do ramo HTTPS e interceptação da exportação para inspecionar JSON. Não equivalem a testar armazenamento nativo ou download real. Vídeo testado apenas quanto ao elemento e URL, não reprodução.

## Pendências
- Validar na URL real do GitHub Pages: reprodução e áudio de vídeos, áudio/vibração do descanso, armazenamento nativo e download de backup em celular/computador. Catálogo não foi trocado nem revalidado externamente.
- Integração com corrida, gráficos avançados, personalização e PWA não implementados nesta etapa.

## Publicação e reversão
1. Exporte uma cópia de segurança no site atual.
2. Substitua apenas `index.html` na raiz da branch `main` de `maikonvenicius07/projeto-maikon`. Faça commit. Não envie o ZIP fechado nem backup pessoal ao repositório público.
3. Após publicação, abra https://maikonvenicius07.github.io/projeto-maikon/ e confira o cabeçalho V1.2.0.
4. Teste lista, modo guiado, vídeos, cronômetro e salvamento. Se houver regressão, restaure o index.html do commit anterior; mantenha a mesma origem para acessar registros locais.
