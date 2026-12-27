PORTAL CAPITÃO-DE-CAMPENSE — GRUPO H
Pacote de integração de publicação online e notificações automáticas.

O QUE ESTE PACOTE FAZ
- Preserva o framework Milligram 1.4.1.
- Mantém tema claro/escuro, menu, carrossel, filtros, comentários locais e abas.
- Carrega notícias do Cloudflare D1 pela rota /api/news.
- Cria painel administrativo em admin.html.
- Ao publicar, grava no D1 e solicita push ao OneSignal.
- Permite ao visitante se inscrever/desinscrever em notificações.
- Adiciona compartilhamento de notícia pelo WhatsApp.

ATENÇÃO
1. Este pacote não pode enviar notificações reais antes da configuração de Cloudflare D1, segredos e OneSignal.
2. As notícias iniciais são demonstrativas. Confirme os dados antes de apresentar como fatos.
3. Comentários continuam locais neste pacote: não são compartilhados entre dispositivos.
4. O token administrativo é um segredo. Não o publique nem o envie em conversas.
5. A chave REST do OneSignal deve existir somente como Secret no Cloudflare, nunca em HTML/JavaScript.

ARQUIVOS
- Substitua index.html, article.html e js/script.js pelos deste pacote.
- Acrescente admin.html, js/admin.js, js/notifications.js, OneSignalSDKWorker.js.
- Acrescente functions/ e schema.sql.
- Preserve about.html e sua pasta img/.
- Copie o conteúdo de custom-css-additions.css para o FINAL de css/custom.css.

CONFIGURAÇÃO CLOUDflare
A) Crie um projeto Pages conectado ao repositório ou faça deploy pela ferramenta oficial.
B) Crie um banco D1 chamado, por exemplo, portal-noticias-db.
C) Execute schema.sql no banco D1 para criar a tabela e cadastrar as quatro notícias de demonstração.
D) No projeto Pages, abra Settings > Bindings > Add > D1 database e crie o binding com nome DB apontando para esse banco.
E) Em Settings > Variables and Secrets, configure:
   - ADMIN_TOKEN (Secret): crie uma senha/token longo e exclusivo.
   - ONESIGNAL_APP_ID (texto): App ID da aplicação OneSignal.
   - ONESIGNAL_REST_API_KEY (Secret): chave REST API do OneSignal.
F) Faça novo deploy depois de configurar os bindings e secrets.

CONFIGURAÇÃO ONESIGNAL
1. Crie uma aplicação Web Push no OneSignal.
2. Cadastre exatamente o domínio HTTPS final do portal.
3. Copie o App ID e coloque no arquivo js/notifications.js no lugar de COLOQUE_AQUI_SEU_ONESIGNAL_APP_ID.
4. Publique OneSignalSDKWorker.js na raiz do site.
5. Confirme que o worker pode ser aberto em https://SEU-DOMINIO/OneSignalSDKWorker.js.
6. Teste a inscrição com navegador normal (não anônimo), aceitando o pedido de permissão.

PUBLICAÇÃO
1. Abra https://SEU-DOMINIO/admin.html.
2. Informe o token ADMIN_TOKEN configurado como Secret no Cloudflare.
3. Preencha os campos e publique.
4. A notícia será gravada no D1. O backend tentará enviar uma notificação ao segmento Subscribed Users.
5. Se o OneSignal não aceitar o envio, a notícia continua publicada e o painel informa que a notificação falhou.

TESTE LOCAL
- Para testar Functions localmente, use Wrangler/Cloudflare Pages local development com D1 binding e secrets em .dev.vars.
- OneSignal permite localhost como origem de teste, mas configure o endereço localhost exatamente no painel OneSignal.
- Não teste com Live Server em um hostname aleatório e espere notificações push reais.

SEGURANÇA E LIMITAÇÕES
- Não coloque ADMIN_TOKEN nem ONESIGNAL_REST_API_KEY em arquivos públicos.
- Para um portal público de produção, acrescente limitação de tentativas no painel administrativo, proteção anti-spam, revisão editorial, política de privacidade e backup do banco.
- A API de publicação exige o token no cabeçalho Authorization: Bearer.
- A autenticação por token é uma solução inicial de projeto; para uso público profissional, use autenticação com sessões e gestão de usuários.
