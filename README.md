# loja-cypress-e2e

Testes automatizados end-to-end (E2E) do **Hub de Leitura** com **Cypress**, feitos a partir das aulas do módulo de automação (EBAC).

## O que tem aqui

| Arquivo | O que testa |
|---|---|
| `cypress/e2e/end-to-end.cy.js` | Cadastro, saída da sessão e login com o mesmo usuário em um único teste |
| `cypress/e2e/contato.cy.js` | Formulário de contato: caminho feliz e 4 cenários negativos |
| `cypress/e2e/cadastro.cy.js` | Cadastro de usuário, com e-mail gerado por `Date.now()` e por Faker |
| `cypress/e2e/catalogo.cy.js` | Lista de livros: `multiple`, `first`, `last`, `eq`, `cy.contains` |
| `cypress/support/seletores.js` | Todos os seletores, em um único lugar |
| `cypress.config.js` | `baseUrl` do sistema (http://localhost:3000) |

## Como rodar

1. Deixe o **Hub de Leitura** no ar, em um terminal: clone a [aplicação Hub de Leitura](https://github.com/fabioaraujoqa/hub-de-leitura), execute `npm install` na pasta da aplicação e inicie com `npm start`. A URL padrão é `http://localhost:3000`.
2. Em outro terminal, na pasta deste projeto, instale as dependências com `npm ci`.
3. Execute o desafio em modo headless:

   ```bash
   npm run cy:run -- --spec cypress/e2e/end-to-end.cy.js
   ```

   Para acompanhar na interface, execute `npm run cy:open`, escolha **E2E Testing** e selecione `end-to-end.cy.js`.

O desafio usa Faker para gerar um e-mail único e reutiliza as credenciais nos comandos customizados de cadastro e login. Após verificar o cadastro no dashboard, o teste encerra a sessão pelo botão da aplicação e valida novamente o nome da conta após o login.

Para executar também os exemplos de contato e catálogo, complete os respectivos seletores em `cypress/support/seletores.js` e rode `npm run cy:run`.

## Para ir além

- Login: conta de admin e de usuário de teste, e senha errada como cenário negativo.
- Cadastro: senhas diferentes, termos sem marcar e e-mail repetido.
- Catálogo: filtros por categoria e editora (validar que a lista só mostra a categoria escolhida).
- Cesta de livros: validar o contador e o conteúdo da cesta.
