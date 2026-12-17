# Relatório técnico — Projeto Maikon V1.6.0

## Base e escopo
Base local: V1.5.0 entregue na conversa. Não foi consultada nem alterada a versão atualmente publicada no repositório. A atualização é aditiva e inclui PWA, sem alterar a prescrição ou a lógica de treino. O tema escuro e a interface em PT-BR foram mantidos.

## Arquivos
- index.html: metadados do manifesto e ícones, painel de instalação/estado/atualização, carregamento de pwa.js, número da versão. O bloco JavaScript anterior permanece idêntico byte a byte.
- manifest.webmanifest: nome, idioma, display standalone, start_url/scope relativos à pasta do GitHub Pages, ícones 192 e 512 e opção maskable.
- icons/: quatro PNGs originais (180, 192, 512, maskable 512). Ícone de halter.
- pwa.js: registro do service worker, instruções Android/iOS, diálogo nativo quando disponível, informação de conexão e atualização com confirmação explícita.
- sw.js: pré-cache de sete recursos, verificação do marcador da versão do HTML, limpeza seletiva do cache por escopo, leitura offline de rotas da aplicação, sem interceptar YouTube ou outras origens. Falha de instalação não ativa novo worker. Nenhuma alteração em localStorage.
- .nojekyll, README.md, LEIA-ME.md, RELATORIO.md: publicação estática e documentação.

## Regras de preservação
Mantidos PLAN, VIDEOS, DEMO_MAP, RUN_PLAN, WEEK e todas as funções anteriores: 24 exercícios, 19 referências, 36 sessões de corrida, cronômetro, modo guiado, variantes, recuperação, painel, importação/exportação. Mesmas chaves de armazenamento. A migração de PWA não copia dados entre contextos isolados; faça backup antes da instalação.

## Testes efetivamente executados
- Node.js --check: JS original, pwa.js e sw.js, aprovados.
- Comparação literal do bloco JS original V1.5.0 × V1.6.0, idêntico; verificação de manifesto JSON e dimensões PNG, aprovadas.
- Node.js VM com CacheStorage, fetch, eventos e APIs do worker simulados: precache dos 7 recursos, falha de instalação se arquivo ausente ou índice de versão antiga, navegação offline na raiz e index.html com query, recursos estáticos, não interceptação de YouTube/rota não relacionada/POST, limpeza apenas do prefixo deste app, mensagem de ativação explícita e resposta 503 sem cache: aprovados.
- Node.js VM com APIs do navegador simuladas: instruções Android, beforeinstallprompt, appinstalled, status de conexão, check de atualização, cancelamento/aceitação e reload após troca de controlador: aprovados.
- Chromium/Playwright (about:blank + HTML injetado; armazenamento simulado; pwa.js injetado como script): 320×640, 390×844, 1280×800. Navegação, ajuda de instalação fora de HTTPS, objetivos, recuperação, variante, rascunho, marcação de série, cronômetro/pausa, modo guiado, corrida 12 semanas, painel, ausência de overflow e erros JS: aprovados. Dados fictícios em testes apenas.
- Testes de regressão adicionais: sugestões condicionais, bloqueio por dor, separação por variante, importação de backup legado e exportação com dados de personalização: aprovados no ambiente simulado.
- Tentativa de teste real por HTTP localhost com Chromium: falhou com net::ERR_BLOCKED_BY_ADMINISTRATOR. Não foi possível registrar um service worker real nesse ambiente. Não houve instalação real, modo avião físico ou reprodução real do YouTube.

## Pendências e critérios de aceitação
1. Publicar o conjunto completo via GitHub Pages HTTPS. Confirmar que todos os arquivos são servidos no escopo /projeto-maikon/.
2. Android Chrome e iPhone Safari: instalação, ícone, reabertura em standalone, acesso offline após cache, atualização quando nova release disponível.
3. Validar dados anteriores, vídeo online, relógio de descanso e backup no aparelho físico. O funcionamento dos recursos offline está implementado e simulado, mas não certificado em dispositivo real. O navegador/OS pode descartar cache ou separar armazenamento em app instalado.
4. Não avançar para funcionalidades novas antes de validar esses critérios.

## Referências
- MDN, Making PWAs installable: https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps/Guides/Making_PWAs_installable
- MDN, Browser web app installation concepts: https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps/Guides/Installing
- web.dev, Service workers: https://web.dev/learn/pwa/service-workers
- web.dev, Update: https://web.dev/learn/pwa/update

## Próxima etapa prevista
V1.7.0 — Editor inteligente de treinamentos, após validação da V1.6.0.
