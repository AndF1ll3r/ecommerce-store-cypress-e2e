# Cypress · loja

O [workflow](.github/workflows/cypress-ci.yml) instala as dependências com Node.js 22, inicia a aplicação da EBAC e executa os testes a cada push ou pull request. A aba [Actions](https://github.com/AndF1ll3r/ecommerce-store-cypress-e2e/actions) guarda o XML e as evidências por 14 dias.

## Relatório de testes

Em Settings → Pages → Build and deployment, escolha GitHub Actions. Execute novamente o workflow em ci-pages ou main. Se houver restrição no ambiente github-pages, autorize a branch de publicação.

[Consultar o relatório após a publicação](https://andf1ll3r.github.io/ecommerce-store-cypress-e2e/)

Apenas ci-pages e main publicam o HTML. Falhas nos testes mantêm a execução vermelha mesmo quando o relatório é publicado. Para recriar o HTML localmente, coloque os XMLs JUnit em reports/ e execute 14 testes · 13 aprovados · 1 falhas · 0 ignorados. Abra public/index.html.

## Cypress Cloud • UI

1. No Cypress Cloud, crie ou selecione o projeto ecommerce-store-cypress-e2e. Em Settings, confirme a visibilidade pública. Revise se os dados exibidos são fictícios e desative o Test Replay caso o painel possa registrar informações sensíveis.
2. Em Settings → Secrets and variables → Actions do GitHub, salve o ID do projeto como variável CYPRESS_PROJECT_ID e a Record Key como segredo CYPRESS_RECORD_KEY. Nunca inclua a chave em commits, capturas ou argumentos.
3. Em Actions, escolha o workflow Cypress e Run workflow na branch relatorios-cypress-cloud. O disparo manual exige as duas configurações. Push e pull request continuam executando sem gravação. O workflow sobe a aplicação de aula e mantém o relatório JUnit.
4. No log, abra a URL gerada pelo Cypress Cloud. Confira em uma janela sem login se o relatório pode ser lido. Registre a URL da execução, o commit, o navegador e o total de testes aprovados, com falha, pendentes e ignorados.
5. Para gravar localmente, inicialize a aplicação em localhost:3000, instale as dependências com npm ci, defina as duas variáveis de ambiente e execute `npm run cy:run -- --record --tag EBAC,UI`.

Escopo desta medição: cadastro, login, contato e catálogo.
