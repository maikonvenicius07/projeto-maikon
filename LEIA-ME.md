# Instalação e atualização — V1.7.0

1. No site atual, abra Progresso → Exportar para guardar uma cópia de segurança pessoal. Não envie esse JSON ao GitHub.
2. Extraia o ZIP e envie todos os arquivos e a pasta `icons` para a raiz da branch `main`. Não envie o ZIP fechado. O index.html sozinho NÃO é suficiente nesta versão. O arquivo `.nojekyll` é opcional para este projeto estático.
3. Faça Commit changes. Em Actions, confirme a publicação do Pages. Não é necessário reconfigurar a hospedagem.
4. Abra https://maikonvenicius07.github.io/projeto-maikon/ pelo Chrome no Android ou Safari no iPhone. Confira V1.7.0 e a mensagem "Acesso offline preparado".
5. Android: toque em Instalar aplicativo; se o diálogo nativo não estiver disponível, use o menu do Chrome → Instalar aplicativo ou Adicionar à tela inicial. iPhone: Safari → Compartilhar → Adicionar à Tela de Início.
6. Abra pelo novo ícone. Confira os registros; caso não apareçam, importe sua cópia de segurança. O armazenamento é local e não há sincronização entre dispositivos, perfis ou contêineres de navegador.
7. Com a preparação offline concluída, teste o modo avião, fechando e reabrindo o aplicativo, e verifique treinos, cronômetro e registros. Desative o modo avião para testar os vídeos.

## Atualizações futuras
O service worker guarda um conjunto consistente de arquivos da versão. A atualização é detectada em novas visitas, ao voltar à tela ou ao tocar em Buscar atualização. Quando houver uma versão pronta, salve o treino e toque em Aplicar atualização. O aplicativo não recarrega automaticamente durante a sessão. Fechar todas as abas/janelas também permite a ativação normal do novo worker. Em cada nova release, atualize a versão e o marcador do HTML em sw.js, e inclua novos recursos no precache. Não retire sw.js simplesmente ao voltar para uma versão anterior: uma reversão exige publicar um worker de migração com novo identificador de cache, ou remover o worker/cache do site no navegador. Exporte os registros antes de limpar dados do site.

## Limites
Vídeos exigem conexão e disponibilidade do YouTube. Som e vibração podem ser limitados com a tela bloqueada. A instalação depende do navegador. O cache pode ser removido pelo sistema operacional. Não é um APK nem aplicativo da App Store. A validação física de instalação/offline está pendente.

## Editor de treinos (V1.7.0)
Abra Plano → Meus treinos. Crie do zero ou copie A/B/C, escolha o nome e o dia, ajuste exercícios, séries, repetições e descanso e salve. O original não é substituído. Ao editar, a revisão anterior é arquivada para preservar seus registros. Use a lista de treinos personalizados em Hoje ou Treinos para abrir a sessão. Não envie cópias de segurança pessoais ao GitHub. A cópia v3 inclui as revisões; versões antigas não conseguem importar treinos personalizados. Para esta atualização incremental basta substituir os cinco arquivos do ZIP incremental, incluindo sw.js; o ZIP completo pode ser enviado integralmente se houver dúvida sobre os arquivos instalados.
