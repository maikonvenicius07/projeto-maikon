# Projeto Maikon — V1.3.0 | Musculação + corrida

## Base e escopo
- Base: V1.2.0 entregue anteriormente (arquivo local); não foi feita publicação no GitHub nem assumida sua validação física.
- Fonte da corrida: Manual personalizado de corrida V2.0, páginas 3–14 e 16–17. Transcrição de 36 sessões, com 156,3 km estimados, datas originais de 22/12/2026 a 13/03/2027. A semana pode ser selecionada manualmente e a data realizada pode diferir da planejada.
- Não foram modificados os 24 exercícios de musculação, suas séries, repetições, intervalos ou o catálogo de 19 referências. PLAN, VIDEOS, openGuide, renderWorkout e startTimer comparados por igualdade textual.

## Implementação
- Nova aba Corrida e acesso na tela Hoje. Terça, quinta e sábado com plano de corrida, domingo de recuperação.
- Treinos por semana, com distância, ritmo, velocidade, tempo, percepção de esforço e etapas de execução. Recuperação entre repetições. Totais são os previstos pelo manual, não uma exigência de cumprimento.
- Registro manual por sessão: concluída, adaptada, não realizada; data, distância, tempo, pace calculado, esforço, fadiga, frequência cardíaca opcional e observações. Editar/excluir registro com confirmação.
- Histórico e quadro de evolução semanal. Cada sessão planejada mantém um registro editável; não há múltiplas tentativas simultâneas por sessão.
- Testes de 3 km, 5 km intermediário e final: campo separado para tempo do trecho. Referências de ritmo das semanas 9–12 calculadas pelo teste intermediário válido registrado; não alteram automaticamente os tempos impressos. Sem teste, orientação para repetir a fase 2. Não há promessa de alcançar 20 minutos.
- Recomendações para conciliar a força e a corrida, evitar duplicação de exercícios de pernas, ajustar cargas por recuperação e evitar força pesada na semana 12. Não foi prescrito novo treino de musculação nem feita avaliação presencial.
- Mesma chave localStorage; novo campo runs no estado, exportação formato 2. Cópias antigas sem corridas mantêm registros de corrida existentes; cópias novas substituem os registros após confirmação. Limpar tudo inclui corridas. Cópia de segurança antes da atualização recomendada. Dados são locais ao navegador, não há sincronização entre aparelhos.

## Validação executada
- Node.js: sintaxe JavaScript aprovada.
- Conferência programática de 36 sessões: datas, distâncias por etapa e totais semanais conferidos com o manual; total 156,3 km. Volumes: 7.8, 9.1, 10.3, 9.9, 12.8, 14.1, 15.6, 12.4, 17.6, 17.6, 16.0, 13.1 km.
- Chromium + Playwright: 320×640, 390×844, 1280×800; todos os testes abaixo passaram nas três dimensões: abrir 36 sessões, registrar corrida, calcular pace, recuperar registro em recarga simulada, registrar ausência, calcular ritmo por teste de 5 km, modo guiado, registro de séries, iniciar/pausar/encerrar descanso, abrir reprodutor da remada e fechar, resumo e histórico de musculação, medidas, exportação, restauração antiga e nova, limpar dados e ausência de erros JavaScript ou rolagem horizontal na tela testada.
- Teste de navegação HTTPS no ambiente bloqueado com ERR_BLOCKED_BY_ADMINISTRATOR. Utilizado armazenamento simulado e condição HTTPS simulada; exportação inspecionada por Blob capturado. Não houve reprodução real de vídeo nem validação de som/vibração, armazenamento nativo, Safari ou Android físico. Esses testes permanecem pendentes no site publicado.

## Publicação
Substitua apenas index.html na raiz do repositório existente; nenhuma alteração na configuração Pages. Faça backup antes. Não publique cópias pessoais de dados. Não foi alterado o repositório automaticamente. Após publicação, valide corrida, vídeos, cronômetro e dados no aparelho. Para regressão, restaure o index.html anterior pelo histórico do GitHub e mantenha uma cópia de segurança dos dados novos; a versão anterior não interpreta o campo de corrida.
