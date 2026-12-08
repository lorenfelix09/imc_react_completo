# Status da implementação — atividade de testes e CI/CD

## Implementado no código

- `src/imc.js`: cálculo e classificação isolados e testáveis.
- `src/handle-imc.js`: processamento compartilhado da regra de negócio.
- `api/imc.js`: endpoint HTTP POST `/api/imc`, com validação e respostas JSON.
- `vite.config.js`: adaptador local do Vite para executar a mesma API durante os testes.
- `src/main.jsx`: cálculo React passa a chamar a API; a autenticação, o histórico, a sincronização de assinatura e o checkout existentes foram preservados.
- `tests/unit`, `tests/integration`, `tests/functional` e `tests/e2e`: 21 testes unitários, 5 de integração, 2 funcionais e 6 E2E.
- `playwright.config.js`: Chromium e servidor de teste isolado.
- `.github/workflows/ci.yml`: testes em PR para `main` e em push para `main`.
- `.github/workflows/deploy.yml`: qualidade obrigatória antes do job de publicação Vercel.
- `vercel.json`: mantém a regra SPA e desabilita deploy Git automático.
- `.gitignore`: ignora arquivos de ambiente, artefatos de teste e arquivos locais da Vercel.

## Verificações executadas neste ambiente

- `node --test tests/unit/imc.test.js`: 21 aprovados.
- `node --test tests/integration/api.test.js`: 5 aprovados.
- Verificação sintática dos módulos Node: aprovada.

## Etapas que ainda precisam ser executadas no computador/contas do projeto

A rede deste ambiente não conseguiu acessar `registry.npmjs.org` (erro DNS `EAI_AGAIN`). Por isso, não foi possível instalar Playwright nem atualizar o `package-lock.json` aqui. **Antes de enviar o projeto ao GitHub, abra a pasta `imc-react-completo` no terminal e execute:**

```bash
npm install
npx playwright install chromium
npm run test:unit
npm run test:integration
npm run test:functional
npm run test:e2e
npm run build
```

O `npm install` atualizará `package-lock.json` para incluir `@playwright/test`. Versione esse arquivo atualizado junto com o `package.json`. Não execute `npm ci` antes de sincronizar o lockfile.

Também dependem de acesso autorizado às contas externas:
- Criar/ativar no GitHub o Ruleset `Proteger main`, com PR obrigatório e check `qualidade`.
- Configurar `VERCEL_TOKEN`, `VERCEL_ORG_ID` e `VERCEL_PROJECT_ID` como secrets do repositório.
- Confirmar as nove variáveis de ambiente de produção já existentes na Vercel.
- Vincular o diretório local ao projeto Vercel existente com `npx vercel login` e `npx vercel link`.
- Abrir PRs, verificar os checks e executar o exercício de incidente vermelho/verde.
- Confirmar no domínio de produção o login Google, histórico Supabase e plano Stripe com contas de teste autorizadas.

Essas operações externas não foram simuladas nem declaradas como concluídas. Nenhum segredo foi incluído no ZIP.
