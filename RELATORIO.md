# Projeto Maikon — V1.3.1 | Tema escuro

## Escopo
Base: V1.3.0. Atualização exclusivamente visual, solicitada pelo usuário. Tema escuro permanente, com fundo azul-marinho quase preto, cartões escuros, textos claros, campos escuros, navegação e botões contrastantes. Cores específicas de sucesso, avisos, erros, cronômetro, formulários, diálogos e corrida adaptadas. Não foi acrescentado seletor de temas.

## Preservação
O conteúdo de todos os blocos JavaScript é literalmente idêntico ao da V1.3.0 (comparação automatizada). Fora do CSS, as únicas diferenças no HTML são os rótulos da versão. Assim, permanecem inalterados os 24 exercícios, 19 referências de vídeo, 36 sessões de corrida, cronômetro, modo guiado, cálculos e chaves de armazenamento. Não há migração de dados.

## Testes efetivamente realizados
- Comparação automatizada dos scripts e do HTML fora do CSS: aprovada.
- Chromium/Playwright em 390 × 844 e 1280 × 800: abertura das telas, navegação A/B/C (8/7/9 exercícios), presença de links de vídeo, modo guiado, início e contagem regressiva do cronômetro, seleção da semana 12 de corrida, abertura de formulário e estilos calculados de fundo e campos: aprovados, sem exceções JavaScript detectadas.
- Verificação de ausência de rolagem horizontal nas telas Hoje, Progresso e Plano nas duas resoluções: aprovada.
- Captura real da tela inicial mobile e inspeção visual: aprovada.

## Limitações
O acesso direto a arquivo local foi bloqueado pelo navegador do ambiente de teste. Os testes acima utilizaram inserção do HTML e armazenamento simulado em memória. Não foram testados a reprodução externa de vídeos, persistência real, áudio ou vibração em aparelho físico. Não foi publicada nenhuma alteração no GitHub; é necessário validar o sistema no endereço HTTPS após a substituição do arquivo.

## Arquivos e publicação
- `index.html`: único arquivo necessário para substituir no GitHub.
- `README.md`, `LEIA-ME.md` e `RELATORIO.md`: documentação atualizada.
- Faça uma cópia de segurança antes da atualização. Envie o index.html na raiz do repositório existente, preservando as configurações do GitHub Pages. Não envie registros pessoais ao repositório público.
