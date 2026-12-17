# Projeto Maikon — V1.4.0 | Painel inteligente de desempenho

## Base e escopo
Base: arquivo local V1.3.1 entregue anteriormente (tema escuro). Não houve alteração do repositório remoto nem confirmação da versão atualmente publicada. A atualização é incremental, sem dependências externas para gráficos.

## Implementação
- Painel na aba Progresso, com filtros de todo o histórico, 30 ou 90 dias (datas até o dia atual).
- Musculação: sessões com séries concluídas, sessões completas, volume registrado em kg × repetições, duração média das sessões cronometradas, gráfico por exercício e treino (A/B/C), carga máxima, repetições totais e volume por sessão, recorde no período e diferença em relação à medição anterior.
- Corrida: distância e pace por sessão, pace agregado = soma do tempo / soma das distâncias; testes de 3 km e 5 km com tempo específico, somente avaliações marcadas como concluídas, distância suficiente e tempo de teste válido. A meta de 20 minutos não é presumida. Corridas adaptadas entram no volume, não nos melhores testes; não realizadas não entram.
- Distância mensal por data de execução e comparação das 12 semanas do plano: previsto integral e realizado filtrado, agrupado pela sessão planejada.
- Peso, cintura e abdome: gráficos e diferença entre primeira e última medida do período.
- Frequência por semana civil (segunda a domingo), adesão às corridas previstas até hoje, esforço e fadiga médios dos registros disponíveis. Não há diagnóstico de recuperação ou aumento automático de cargas.
- Gráficos SVG locais, até 12 medições mais recentes, com valores textuais acessíveis. Sem registros, exibe estado vazio; nenhum dado demonstrativo é incluído na aplicação.

## Regras de integridade
Séries entram no cálculo apenas quando concluídas. Registros antigos sem campo de conclusão da série usam a marcação do exercício. Volume exclui séries sem carga ou repetições informadas. Carga máxima exige repetições positivas. Tempo médio usa somente durações positivas registradas. Os valores são registros, não estimativas de força máxima. A identidade do exercício usa treino e posição originais; variações de equipamento não são distinguíveis pelos dados atuais. Não compare ritmos de treinos com objetivos distintos como se fossem testes equivalentes. O percentual de adesão é referente ao plano de corrida e ao período escolhido; não se calcula percentual de musculação sem agenda histórica individualizada.

## Preservação e arquivos
O JavaScript original da V1.3.1 foi comparado textualmente após retirar o novo módulo e sua chamada em renderProgress: igualdade confirmada. PLAN, VIDEOS, RUN_PLAN, lógica do cronômetro, modo guiado, regras de armazenamento e importação/exportação foram preservados. A chave localStorage e a estrutura de backup não mudaram. CSS e HTML receberam somente o painel e a identificação da versão. Arquivo operacional modificado: index.html. README.md, LEIA-ME.md e RELATORIO.md atualizados.

## Testes realizados
- Node.js --check: aprovado.
- Chromium/Playwright, 320×640, 390×844 e 1280×800: aprovados sem erros JavaScript ou rolagem horizontal na aba Progresso.
- Estado vazio; importação de dados de teste; compatibilidade de séries antigas; exclusão de série não concluída do volume; volume de 1.500 kg·rep e filtro de 30 dias com 1.100 kg·rep; recorde de carga de 60 kg; comparação +10 kg; repetições e volume por exercício; pace agregado 6:19/km; melhor teste 20:50; exclusão de avaliação adaptada; evolução de peso −1 kg; filtros; atualização após registrar musculação, corrida e medida; exportação, limpeza e restauração: aprovados com dados sintéticos e armazenamento simulado.
- Regressão: contagem de 8/7/9 exercícios, presença de links diretos, modo guiado, conclusão de série, cronômetro (contagem, pausa e encerramento), resumo de treino, abertura da corrida e cálculo de pace: aprovados.

## Limitações e validação pendente
Testes em Chromium de desktop com resoluções simuladas, localStorage simulado e contexto HTTPS simulado. Reprodução real do YouTube, áudio/vibração, persistência real após fechar o navegador e execução física Android/iPhone ainda precisam de validação no GitHub Pages. A prévia usa dados sintéticos apenas para demonstrar o painel. Nenhum registro real foi inserido. Não foi realizada publicação automática.

## Atualização
Exporte uma cópia de segurança antes de substituir index.html na raiz da branch main. Mantenha o mesmo domínio para preservar o armazenamento local. Não publique o JSON de backup no repositório público. Depois do deploy, confira a aba Progresso, os vídeos, cronômetro e salvamento. Para reverter, restaure o index.html da V1.3.1 pelo histórico do GitHub ou ZIP anterior.
