/// <reference types="cypress" />
import { faker } from '@faker-js/faker'
import { sel } from '../support/seletores'

describe('Funcionalidade Cadastro no Hub de Leitura', () => {
  beforeEach(() => {
    cy.visit('/register.html')
  })

  it('Deve fazer cadastro com sucesso usando função JS', () => {
    // Date.now() muda a cada milissegundo, então o e-mail é único a cada execução
    let email = `teste${Date.now()}@teste.com`

    cy.get(sel('cadastro.nome')).type('Seu Nome')
    cy.get(sel('cadastro.email')).type(email)
    cy.get(sel('cadastro.telefone')).type('11999999999')
    cy.get(sel('cadastro.senha')).type('Teste@123')
    cy.get(sel('cadastro.confirmarSenha')).type('Teste@123')
    cy.get(sel('cadastro.termos')).check()
    cy.get(sel('cadastro.botaoCriarConta')).click()
    // resultado esperado
    cy.url().should('include', 'dashboard')
  })

  it('Deve fazer cadastro com sucesso usando Faker', () => {
    let nome = faker.person.fullName()
    let email = faker.internet.email()

    cy.get(sel('cadastro.nome')).type(nome)
    cy.get(sel('cadastro.email')).type(email)
    cy.get(sel('cadastro.telefone')).type('11999999999')
    cy.get(sel('cadastro.senha')).type('Teste@123')
    cy.get(sel('cadastro.confirmarSenha')).type('Teste@123')
    cy.get(sel('cadastro.termos')).check()
    cy.get(sel('cadastro.botaoCriarConta')).click()
    // resultado esperado
    cy.url().should('include', 'dashboard')
    cy.get(sel('cadastro.usuarioDashboard')).should('contain', nome)
  })
})
