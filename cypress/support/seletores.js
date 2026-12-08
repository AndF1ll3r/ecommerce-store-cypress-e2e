// Seletores dos elementos do Hub de Leitura, todos em um único lugar.
//
// COMO PREENCHER: com o Hub de Leitura rodando, abra o Cypress (npx cypress open),
// rode um teste, use o botão de alvo (ícone de mira) no elemento e copie o seletor
// (o que fica dentro do cy.get('...')). Cole aqui entre as aspas.
//
// Dica: se o seletor mostrado for gigante, prefira um id, um data-test ou uma
// classe curta (inspecione o elemento com o botão direito, Inspect Element).

export const seletores = {
  contato: {
    nome: '',
    email: '',
    assunto: '',
    mensagem: '',
    botaoEnviar: '',
    alerta: '', // container que mostra as mensagens de sucesso e de erro
  },
  cadastro: {
    nome: '#name',
    email: '#email',
    telefone: '#phone',
    senha: '#password',
    confirmarSenha: '#confirm-password',
    termos: '#terms-agreement',
    botaoCriarConta: '#register-btn',
    usuarioDashboard: '#user-name',
  },
  login: {
    email: '#email',
    senha: '#password',
    botaoEntrar: '#login-btn',
  },
  catalogo: {
    botaoAdicionarCesta: '.btn-primary', // classe citada na aula; confira no seu sistema
    contadorCesta: '',
    alerta: '', // container global de mensagens (Global Alert Container)
    adicionarCestaDetalhes: '', // botão "Add to cart" na página do livro
  },
}

// Devolve o seletor pelo caminho (ex.: sel('contato.nome')).
// Se ainda estiver vazio, o teste falha com uma mensagem clara.
export function sel(caminho) {
  const valor = caminho.split('.').reduce((obj, chave) => (obj ? obj[chave] : undefined), seletores)
  if (!valor) {
    throw new Error(
      `Preencha o seletor "${caminho}" em cypress/support/seletores.js (use o botão de alvo do Cypress).`
    )
  }
  return valor
}
