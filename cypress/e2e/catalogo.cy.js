/// <reference types="cypress" />
import { sel } from '../support/seletores'

// Use a URL da página de catálogo como aparece no seu navegador
const PAGINA_CATALOGO = '/catalog.html'

describe('Funcionalidade Catálogo de Livros', () => {
  beforeEach(() => {
    cy.visit(PAGINA_CATALOGO)
  })

  it('Deve clicar em todos os botões adicionar à cesta', () => {
    cy.get(sel('catalogo.botaoAdicionarCesta')).click({ multiple: true })
    cy.get(sel("catalogo.botaoAdicionarCesta")).its("length").then(total => {
      cy.get(sel("catalogo.contadorCesta")).should("have.text", String(total))
    })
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

  it('Deve acessar o link pelo nome do livro e direcionar para a tela do livro', () => {
    cy.contains('.card-title a', 'Dom Casmurro')
      .should('be.visible')
      .invoke('attr', 'href')
      .should('eq', '/book-details.html?id=1')
      .then(href => cy.visit(href))
    cy.url().should('include', 'book-details')
    cy.get(sel('catalogo.adicionarCestaDetalhes')).click()
    // resultado esperado
    cy.get(sel('catalogo.alertaDetalhes')).should('contain', 'Livro adicionado à cesta com sucesso')
  })
})
