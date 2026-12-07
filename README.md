# ecommerce-store-cypress-e2e
Automação de testes End-to-End (E2E) com Cypress para fluxos de uma loja virtual (e-commerce), validando navegação, busca de produtos, carrinho e checkout.

# E-commerce Store — Cypress E2E Automation

Projeto de automação de testes End-to-End (E2E) desenvolvido com **Cypress** para validar os principais fluxos de usuário em uma aplicação de e-commerce.

## Tecnologias Utilizadas
- [Node.js](https://nodejs.org/)
- [Cypress](https://www.cypress.io/)
- JavaScript

## Cenários Cobertos
- Navegação e listagem de produtos
- Busca e filtros na loja
- Adição e remoção de itens no carrinho
- Fluxo de checkout e validação de dados

## Estrutura do Projeto
```text
├── cypress/
│   ├── e2e/        # Arquivos de especificação de testes (.cy.js)
│   └── support/    # Comandos customizados e configurações globais
├── cypress.config.js
└── package.json
