# Projeto Maikon V1.5.0 — Personalização inteligente

## Base e escopo
Base: arquivo local V1.4.0 entregue na conversa. Não houve publicação ou alteração automática do GitHub. Mantidos os 24 exercícios, séries, repetições, 19 referências de vídeo, calendário de 36 corridas, tema escuro e funções do cronômetro. O mecanismo de vídeo foi estendido apenas para selecionar o endereço da variação explicitamente confirmada; sem seleção, usa a lista original.

## Novidades
- Aba Plano: objetivo prioritário (equilíbrio musculação/corrida, força, hipertrofia, corrida ou saúde), tempo disponível e orientações contextuais. Não reescreve a prescrição.
- Registro diário de sono, fadiga de 0 a 10 e presença de dor/instabilidade; últimos sete registros visíveis. Orientação disponível em Hoje, Treinos e Corrida. Não é diagnóstico clínico.
- Escolha de variação antes de preencher ou concluir séries: alternativas já presentes no catálogo e equivalências limitadas (remada sentada/máquina ou polia, hack/leg press, supino conforme o plano, afundo/leg press, abdominal máquina/polia). Nenhuma substituição automática; séries e descansos originais mantidos. A escolha é por sessão. O usuário deve respeitar limitações individuais e orientação presencial.
- Repetições em reserva na série mais difícil, opcional. Sugestão conservadora de carga apenas com recuperação favorável, variante confirmada, dois registros anteriores de dias distintos da mesma variante/treino, todas as séries concluídas no topo da faixa ou acima, mesma carga positiva e pelo menos duas repetições em reserva em ambos. A referência de 2–5% não é ordem nem prescrição validada; nunca preenche ou aumenta a carga automaticamente. Se faltar dado, recomenda manter carga confortável; sono ruim/fadiga alta bloqueia sugestão; dor orienta suspender o movimento doloroso.
- Histórico por variante, gráficos separados e cópia de cargas somente quando a variante coincide no registro anterior e o exercício atual está vazio. Registros antigos sem variante permanecem no grupo original/não confirmado; a identificação retroativa do equipamento não é possível. A confirmação não distingue máquinas diferentes do mesmo tipo: compare sempre o mesmo equipamento. O volume geral continua descritivo.
- Dados novos no mesmo armazenamento local e cópia JSON. Cópias anteriores sem personalização preservam a personalização local. Limpar tudo inclui os dados novos. Faça cópia de segurança antes da atualização; não envie JSON pessoal ao repositório público.

## Fundamentação
- ACSM, Progression Models in Resistance Training for Healthy Adults (2009): https://pubmed.ncbi.nlm.nih.gov/19204579/ — progressão dependente de desempenho, capacidade e objetivo.
- ACSM, Resistance Training Prescription for Muscle Function, Hypertrophy, and Physical Performance in Healthy Adults (2026): https://pubmed.ncbi.nlm.nih.gov/41843416/ — síntese sobre força, hipertrofia e individualização. Os limiares de fadiga, a regra de duas sessões e a faixa conservadora de 2–5% aqui implementados são heurísticas do aplicativo, não algoritmo clínico validado.

## Testes efetivamente realizados
- Node.js: verificação de sintaxe JavaScript.
- Comparação textual de PLAN, VIDEOS, DEMO_MAP, RUN_PLAN, WEEK e nove funções do cronômetro: idênticos à V1.4.0.
- Chromium/Playwright: 320×640, 390×844, 1280×800. Seleção de objetivo e tempo, registro de recuperação, alternativa de remada com URL correta, bloqueio de troca após carga preenchida, conclusão de série, início/pausa/parada do descanso, recuperação de rascunho, modo guiado e lista, 12 semanas de corrida e seletor de gráficos. Sem erros JavaScript observados nesses fluxos; sem transbordamento horizontal na aba Progresso.
- Dados de teste sintéticos: progressão 40 kg → referência 40,8–42 kg, bloqueio por falta de histórico compatível e por dor, não cópia de cargas de variante diferente, gráficos separados por variante.
- Exportação: conteúdo JSON capturado por simulação do download; importação de cópia sem personalização via arquivo de teste e confirmação da preservação da avaliação diária.
- Limitações: acesso ao arquivo local pelo Chromium foi bloqueado pelo ambiente. Executado com HTML carregado em about:blank e localStorage simulado, incluindo recarga com restauração do armazenamento simulado. Não foram testados armazenamento real em HTTPS, reprodução dos vídeos, avisos sonoros/vibração, Safari, Android físico nem publicação. Não houve validação clínica do algoritmo de sugestões. A prévia usa dados de teste e não representa registros do usuário.

## Arquivos
- index.html: aplicação única, sem novas dependências externas.
- README.md, LEIA-ME.md, RELATORIO.md: documentação atualizada.
- O ZIP completo contém os quatro arquivos; o incremental contém os arquivos alterados (os mesmos quatro neste projeto de arquivo único).

## Publicação e validação
Exporte cópia de segurança no site atual. Substitua apenas index.html na raiz da branch main do repositório. Não altere Pages. Depois confira a versão, vídeos em português, timer, histórico antigo, registro de recuperação, variações, gráficos e cópia de segurança. Se houver regressão, restaure o index.html anterior pelo histórico de commits. Próxima versão planejada: V1.6.0 (PWA), somente depois de validar esta atualização.
