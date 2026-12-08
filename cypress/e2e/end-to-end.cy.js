import { faker } from '@faker-js/faker'
import { sel } from '../support/seletores'

describe('Cadastro e login no Hub de Leitura', () => {
  it('cadastra um novo usuário e entra com a mesma conta', () => {
    const usuario = {
      nome: faker.person.fullName(),
      email: `e2e.${faker.string.uuid()}@example.com`,
      telefone: '11999999999',
      senha: 'Teste@123',
    }

    cy.visit('/register.html')
    cy.cadastrarUsuario(usuario)
    cy.location('pathname').should('eq', '/dashboard.html')
    cy.get(sel('cadastro.usuarioDashboard')).should('have.text', usuario.nome)

    cy.get('#logout-button').click()
    cy.location('pathname').should('eq', '/login.html')
    cy.login(usuario)
    cy.location('pathname').should('eq', '/dashboard.html')
    cy.get(sel('cadastro.usuarioDashboard')).should('have.text', usuario.nome)
  })
})
