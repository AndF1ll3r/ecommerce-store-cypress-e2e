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

    cy.cadastrarUsuario({ nome: 'Seu Nome', email, telefone: '11999999999', senha: 'Teste@123' })
    // resultado esperado
    cy.url().should('include', 'dashboard')
  })

  it('Deve fazer cadastro com sucesso usando Faker', () => {
    let nome = faker.person.fullName()
    let email = faker.internet.email()

    cy.cadastrarUsuario({ nome, email, telefone: '11999999999', senha: 'Teste@123' })
    // resultado esperado
    cy.url().should('include', 'dashboard')
    cy.get(sel('cadastro.usuarioDashboard')).should('contain', nome)
  })
})
