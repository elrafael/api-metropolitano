# API Metropolitano

Requer Node.js 20.12 ou superior. Configure `CONSUMER_KEY` e `CONSUMER_SECRET`
no arquivo `.env` na raiz do projeto ou nas variáveis de ambiente do processo.
Não compartilhe nem comite essas credenciais.

Execute `npm run build` e depois `npm start`. A rota `/tempoEspera` obtém um
access token usando as credenciais e consulta os tempos de espera. O serviço de
token é compartilhado pelos controladores e mantém o token em memória por até
3600 segundos, renovando-o um pouco antes de expirar. Cada processo mantém seu
próprio cache; reiniciar a aplicação descarta o token. A conexão HTTPS verifica
o certificado do servidor.
