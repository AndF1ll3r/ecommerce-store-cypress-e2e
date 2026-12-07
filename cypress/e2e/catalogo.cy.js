/// <reference types="cypress" />
import { sel } from '../support/seletores'

// Use a URL da página de catálogo como aparece no seu navegador
const PAGINA_CATALOGO = '/catalogo.html'

describe('Funcionalidade Catálogo de Livros', () => {
  beforeEach(() => {
    cy.visit(PAGINA_CATALOGO)
  })

  it('Deve clicar em todos os botões adicionar à cesta', () => {
    cy.get(sel('catalogo.botaoAdicionarCesta')).click({ multiple: true })
  })

  it('Deve clicar no primeiro botão adicionar à cesta', () => {
    cy.get(sel('catalogo.botaoAdicionarCesta')).first().click()
    // resultado esperado
    cy.get(sel('catalogo.contadorCesta')).should('contain', 1)
  })

  it('Deve clicar no último botão adicionar à cesta', () => {
    cy.get(sel('catalogo.botaoAdicionarCesta')).last().click()
    // resultado esperado (confira no HTML como o nome aparece escrito)
    cy.get(sel('catalogo.alerta')).should('contain', 'O Alquimista')
  })

  it('Deve clicar no terceiro botão adicionar à cesta', () => {
    cy.get(sel('catalogo.botaoAdicionarCesta')).eq(2).click()
    // resultado esperado
    cy.get(sel('catalogo.alerta')).should('contain', 'A Divina Comédia')
  })

  it('Deve clicar no quinto botão adicionar à cesta', () => {
    cy.get(sel('catalogo.botaoAdicionarCesta')).eq(4).click()
    // resultado esperado: o texto na tela pode estar em caixa alta; use o do HTML
    cy.get(sel('catalogo.alerta')).should('contain', 'A Metamorfose')
  })

  it('Deve clicar no nome do livro e direcionar para a tela do livro', () => {
    cy.contains('Dom Casmurro').click()
    cy.url().should('include', 'book-details')
    cy.get(sel('catalogo.adicionarCestaDetalhes')).click()
    // resultado esperado
    cy.get(sel('catalogo.alerta')).should('contain', 'Livro adicionado à cesta com sucesso')
  })
})
