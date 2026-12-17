# Projeto Maikon — V1.1.6 RC1 | Auditoria de regressão de vídeos

Data: 17/12/2026. Status: versão candidata; problema no Android ainda não validado.

## 1. Bases comparadas
- `index(8).html` e `index(7).html`: arquivos idênticos ao `index.html` original (SHA-256 `f32957eb50807329448f8b0f927e73539b6e18aa8f635f883a9984777a89456f`). Sem bibliotecas externas, sem servidor. O usuário relata funcionamento anterior; não foi possível reproduzi-lo em seu aparelho.
- V1.1.4 RC1: introduziu player iframe e botão alternativo.
- V1.1.5 RC1: base da atualização. HTML conferido byte a byte com o ZIP completo da versão. O catálogo brasileiro tem 19 referências e cobre 24 entradas. A arquitetura de vídeo incorporado já existia na V1.1.4; a V1.1.5 não criou sozinha essa dependência.

## 2. Causa e evidências
No original, `PLAN[e][5]` (isto é, o elemento de índice 5 da ficha do exercício) contém a URL externa e `renderWorkout()` cria um link `<a href="..." target="_blank" rel="noopener">`. As URLs eram páginas de ACE Fitness, WeightTraining Guide e Muscle & Strength, e não um player do YouTube incorporado. Em V1.1.4 e V1.1.5, `renderWorkout()` passou a abrir `openGuide()`, que cria um iframe de `youtube-nocookie.com/embed/ID`, mais link alternativo externo. Isso adicionou dependência de origem, rede, permissões de incorporação e visualizador hospedeiro.

A captura do Android mostra falha de carregamento da página incorporada e aviso “Não é possível abrir links nesta página”. A primeira evidência comprova que o iframe não carregou naquele ambiente; a segunda evidencia restrição de navegação no visualizador. Não há log de rede completo, identificação do aplicativo hospedeiro nem teste controlado lado a lado no mesmo aparelho. Não é possível determinar se a causa exclusiva foi o domínio, a política do visualizador, o referenciador, disponibilidade do vídeo ou combinação. Não se atribui um código de erro específico do YouTube a essa imagem.

Referências oficiais: [Android WebView](https://developer.android.com/develop/ui/views/layout/webapps/webview?hl=pt-br), [Requisitos do player YouTube](https://developers.google.com/youtube/terms/required-minimum-functionality?hl=pt-BR). A documentação confirma que o hospedeiro controla navegação e que o player necessita identificação da origem. HTTPS é a forma recomendada para o navegador, não garantia de reprodução ou permissão de terceiros.

## 3. Correção aplicada
- `index.html`: `directVideoLinks()` volta a gerar links HTML nativos com href direto do vídeo em português, target=_blank e rel=noopener, como no original. Não usa busca, desenho, cópia ou redirecionador. As três fichas com duas variantes exibem os dois links nomeados no próprio cartão.
- `videoActions()` oferece player interno opcional (“Ver no sistema”) somente em HTTPS; `openGuide()` também verifica o protocolo. Em arquivo local, não monta iframe bloqueado. O link externo continua dependente de permissão do visualizador. Um aviso único explica a limitação.
- `LEIA-ME.md`: instruções de utilização e publicação. `RELATORIO.md`: auditoria atual. Nenhuma mudança em dependências externas de execução ou estrutura de dados.

## 4. Preservação e comparação
Chave de armazenamento `treinoABC_funcional_v1`, esquema de registros, ordem das 24 entradas, séries, repetições, descansos, repetições em reserva, orientações e catálogo PT-BR preservados. A agenda, cronômetro, pausa, som, vibração, histórico, rascunhos, medidas, cópia de segurança e importação permanecem com a implementação da V1.1.5. Comparação textual confirmou que as funções de cronômetro e dados não foram alteradas. Nenhum exercício ou carga foi prescrito novamente. O catálogo permanece documentalmente selecionado, sem confirmação de áudio ou disponibilidade atual de todos os vídeos.

## 5. Testes efetivamente realizados
- Node.js: `node --check` do script extraído, aprovado.
- Comparação automatizada com o original: 24 exercícios na mesma ordem e parâmetros de treino preservados; catálogo e mapa de vídeos iguais aos da base.
- Chromium/Playwright, 390×844 e 1280×800: renderização das 24 fichas e 19 IDs únicos, validação dos atributos href/target/rel, ausência do botão de player no modo local, presença no modo HTTPS simulado, abertura e fechamento das 24 janelas no modo hospedado simulado, seleção de variantes e remoção do iframe ao fechar. Nenhum erro JavaScript observado.
- Nas duas resoluções: registro de carga e repetições, conclusão de série, contagem regressiva, pausa, retomada, encerramento, troca de treino, preservação do rascunho, salvamento no histórico e importação de cópia legada aprovados com armazenamento simulado.
- Tentativa de abrir arquivo real e origem HTTPS de teste no Chromium: `ERR_BLOCKED_BY_ADMINISTRATOR`. Portanto foi utilizada injeção HTML, com `localStorage` simulado; o ramo HTTPS foi exercitado substituindo apenas a condição de protocolo no HTML de teste, não no distribuído. Não se validou carregamento externo, abertura efetiva do YouTube, áudio real, armazenamento persistente real ou Android físico. Não foram repetidos todos os testes prévios de exportação, som ou vibração nesta entrega.

## 6. Critérios de aceitação pendentes
1. No aparelho, abrir a versão antiga e a candidata no mesmo navegador/contexto e testar o link da remada. Registrar resultado.
2. Publicar em HTTPS, abrir pelo Chrome e testar primeiro a remada sentada, por link direto e player opcional. Confirmar reprodução real, retorno ao treino e preservação da série/cronômetro.
3. Validar as 19 referências com áudio em PT-BR e correspondência do movimento no celular e computador. Substituir apenas eventual referência reprovada. Confirmar salvamento após fechar e reabrir, exportação/importação e aviso sonoro.
4. Só depois classificar como estável. Não se afirma que a restrição do visualizador foi removida. A versão não foi publicada; se o visualizador bloquear também os links nativos, hospedar o projeto é necessário para o caminho recomendado. Nenhum arquivo HTML pode garantir que um aplicativo hospedeiro abra links externos.

## 7. Entrega
ZIP completo e incremental (todos os três arquivos foram modificados, portanto ambos possuem o mesmo conteúdo), relatório Markdown e HTML independente. Arquivos anteriores preservados. Exportar cópia de segurança antes de trocar de arquivo ou origem, pois o armazenamento do navegador pode variar por endereço.
