import { sel } from './seletores'

Cypress.Commands.add('cadastrarUsuario', ({ nome, email, telefone, senha }) => {
  cy.get(sel('cadastro.nome')).type(nome)
  cy.get(sel('cadastro.email')).type(email)
  cy.get(sel('cadastro.telefone')).type(telefone)
  cy.get(sel('cadastro.senha')).type(senha, { log: false })
  cy.get(sel('cadastro.confirmarSenha')).type(senha, { log: false })
  cy.get(sel('cadastro.termos')).check()
  cy.get(sel('cadastro.botaoCriarConta')).click()
})

Cypress.Commands.add('login', ({ email, senha }) => {
  cy.get(sel('login.email')).type(email)
  cy.get(sel('login.senha')).type(senha, { log: false })
  cy.get(sel('login.botaoEntrar')).click()
})
