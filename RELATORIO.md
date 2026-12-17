# Projeto Maikon — V1.7.0 | Editor de treinamentos

## Base e escopo
Base: ZIP completo V1.6.0. Tema escuro e idioma PT-BR. Nenhuma alteração no GitHub foi executada. O editor oferece planejamento manual e não é uma prescrição automática de exercícios.

## Implementação
- Aba Plano → Meus treinos, também acessível na tela Hoje e em Treinos. Criar do zero ou copiar A/B/C; nome e dia da semana (ou dia livre); 1–24 exercícios escolhidos da biblioteca original de 24 posições, com as demonstrações e variações existentes.
- Ajustar de 1 a 8 séries, faixa de 1 a 50 repetições e descanso de 30 a 300 segundos; alterar a ordem, adicionar e excluir exercícios. Ao copiar um treino, o intervalo em faixa é convertido ao limite superior (mesmo valor que o cronômetro original usa); o original continua intacto.
- Na agenda, um treino personalizado atribuído ao dia tem prioridade de abertura; outros treinos personalizados e A/B/C permanecem acessíveis manualmente. O plano de corrida não muda. Avisos sobre dias de corrida e descanso.
- Execução usa as telas já existentes, tradicional e guiada, vídeos, variantes, registro de séries, descanso automático e resumo. Histórico e gráficos incluem os treinos personalizados.
- Identificadores imutáveis por revisão. Editar cria novo identificador e arquiva a revisão anterior; excluir um exercício não desloca registros antigos para outro exercício. Arquivamento é reversível por cópia da revisão, não destruição dos dados. Cargas e sugestões não migram entre revisões automaticamente. É possível abrir revisões antigas e concluir rascunhos. Não há exclusão definitiva individual de revisões nesta versão.
- Dados editoriais no mesmo localStorage (chave treinoABC_funcional_v1), incluindo na cópia de segurança v3. Importação antiga aceita sem descartar definições do editor; a restauração substitui o histórico de musculação como antes, e corrida somente quando presente. Exporte antes de importar. O botão Limpar tudo inclui os treinos personalizados mediante confirmação.
- Novo identificador de cache 1.7.0 e marcador correspondente no service worker. PWA mantém a lógica anterior.

## Arquivos
Alterados: index.html, sw.js, LEIA-ME.md, README.md, RELATORIO.md. Demais arquivos mantidos byte a byte. ZIP incremental contém somente esses cinco arquivos, a serem substituídos na raiz do repositório; ZIP completo inclui ícones e manifesto.

## Testes efetivamente executados
Node.js: verificação sintática dos scripts principal, pwa.js e sw.js. Comparação textual confirmou identidade de PLAN, VIDEOS, DEMO_MAP, RUN_PLAN, bloco do cronômetro e funções do player; pwa.js e manifesto idênticos; sw.js difere apenas pela versão.
Chromium/Playwright: carregamento do HTML via set_content, armazenamento local simulado (HTTP local bloqueado pelo ambiente); criação por cópia, edição de séries e descanso, mudança de ordem, adição/remoção de exercícios, criação do zero, rejeição de faixa de repetições invertida, arquivamento, criação de nova revisão, preservação do registro anterior, execução guiada, seleção de variação, registro de carga e repetição, conclusão de série e início/pausa/encerramento do cronômetro, reinicialização simulada do HTML preservando sessão e carga, salvamento e resumo, histórico e opções do painel, exportação e importação de JSON, importação antiga, limpeza confirmada, contagem A/B/C (8/7/9) e acesso à corrida. Conferência de ausência de estouro horizontal na tela do editor em 360, 390 e 1280 px. Sem erros JavaScript de página nos testes finais. Prévia capturada no Chromium com dados de teste; não são incluídos no sistema.

## Pendências e limites
Reprodução real do YouTube, persistência em navegador/aparelho físico, instalação PWA, cache offline e atualização real no GitHub Pages não foram testados nesta execução. A biblioteca não foi ampliada; novos exercícios fora dela exigem cadastro em versão futura. Sem sincronização em nuvem. A ordem, séries e dias podem ser personalizados, mas a adequação esportiva das escolhas depende de avaliação individual. Cópias V1.7.0 contendo treinos personalizados não são compatíveis com a validação de importação das versões anteriores; exporte também uma cópia da versão anterior antes de atualizar. Não confundir revisão arquivada com treino apagado.
