# loja-cypress-e2e

Testes automatizados end-to-end (E2E) do **Hub de Leitura** com **Cypress**, feitos a partir das aulas do módulo de automação (EBAC).

## O que tem aqui

| Arquivo | O que testa |
|---|---|
| `cypress/e2e/contato.cy.js` | Formulário de contato: caminho feliz e 4 cenários negativos |
| `cypress/e2e/cadastro.cy.js` | Cadastro de usuário, com e-mail gerado por `Date.now()` e por Faker |
| `cypress/e2e/catalogo.cy.js` | Lista de livros: `multiple`, `first`, `last`, `eq`, `cy.contains` |
| `cypress/support/seletores.js` | Todos os seletores, em um único lugar |
| `cypress.config.js` | `baseUrl` do sistema (http://localhost:3000) |

## Como rodar

1. Deixe o **Hub de Leitura** no ar, em um terminal: entre na pasta `hub-de-leitura-integrado` e rode `npm start`.
2. Neste projeto, instale as dependências: `npm install`
3. **Preencha os seletores** em `cypress/support/seletores.js` (veja as instruções no próprio arquivo).
4. Abra o Cypress: `npm run cy:open` (ou `npx cypress open`), escolha **E2E Testing**, **Electron** e o arquivo de teste.
   Para rodar tudo sem abrir a tela: `npm run cy:run`.

## Para ir além

- Login: conta de admin e de usuário de teste, e senha errada como cenário negativo.
- Cadastro: senhas diferentes, termos sem marcar e e-mail repetido.
- Catálogo: filtros por categoria e editora (validar que a lista só mostra a categoria escolhida).
- Cesta de livros: validar o contador e o conteúdo da cesta.
