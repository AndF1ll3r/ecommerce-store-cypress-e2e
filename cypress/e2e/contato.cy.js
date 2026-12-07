/// <reference types="cypress" />
import { sel } from '../support/seletores'

describe('Funcionalidade Contato', () => {
  beforeEach(() => {
    cy.visit('/index.html')
  })

  it('Deve preencher formulário de contato com sucesso', () => {
    cy.get(sel('contato.nome')).type('Seu Nome')
    cy.get(sel('contato.email')).type('seunome@teste.com')
    cy.get(sel('contato.assunto')).select('Parcerias')
    cy.get(sel('contato.mensagem')).type('mensagem de teste')
    cy.get(sel('contato.botaoEnviar')).click()
    // resultado esperado
    cy.contains('Contato enviado com sucesso').should('exist')
  })

  it('Deve validar mensagem de erro ao enviar sem preencher o nome', () => {
    cy.get(sel('contato.nome')).clear()
    cy.get(sel('contato.email')).type('seunome@teste.com')
    cy.get(sel('contato.assunto')).select('Parcerias')
    cy.get(sel('contato.mensagem')).type('mensagem de teste')
    cy.get(sel('contato.botaoEnviar')).click()
    // resultado esperado
    cy.get(sel('contato.alerta')).should('contain', 'Por favor, preencha o campo nome')
  })

  it('Deve validar mensagem de erro ao enviar sem preencher o e-mail', () => {
    cy.get(sel('contato.nome')).type('Seu Nome')
    cy.get(sel('contato.email')).clear()
    cy.get(sel('contato.assunto')).select('Parcerias')
    cy.get(sel('contato.mensagem')).type('mensagem de teste')
    cy.get(sel('contato.botaoEnviar')).click()
    // resultado esperado
    cy.get(sel('contato.alerta')).should('contain', 'e-mail')
  })

  it('Deve validar mensagem de erro ao enviar sem selecionar o assunto', () => {
    cy.get(sel('contato.nome')).type('Seu Nome')
    cy.get(sel('contato.email')).type('seunome@teste.com')
    // o assunto não é selecionado de propósito
    cy.get(sel('contato.mensagem')).type('mensagem de teste')
    cy.get(sel('contato.botaoEnviar')).click()
    // resultado esperado
    cy.get(sel('contato.alerta')).should('contain', 'Por favor, selecione um assunto')
  })

  it('Deve validar mensagem de erro ao enviar sem preencher a mensagem', () => {
    cy.get(sel('contato.nome')).type('Seu Nome')
    cy.get(sel('contato.email')).type('seunome@teste.com')
    cy.get(sel('contato.assunto')).select('Parcerias')
    cy.get(sel('contato.mensagem')).clear()
    cy.get(sel('contato.botaoEnviar')).click()
    // resultado esperado
    cy.get(sel('contato.alerta')).should('contain', 'Por favor, escreva sua mensagem')
  })
})
