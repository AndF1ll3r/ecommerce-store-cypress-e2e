export const seletores = {
  contato: {
    nome: '#name',
    email: '#email',
    assunto: '#subject',
    mensagem: '#message',
    botaoEnviar: '#btn-submit',
    alerta: '#alert-container', // container que mostra as mensagens de sucesso e de erro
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
    botaoAdicionarCesta: '.add-to-cart',
    contadorCesta: '#cart-count',
    alerta: '#global-alert-container',
    alertaDetalhes: '#alert-container',
    adicionarCestaDetalhes: '#add-to-cart-btn', // botão "Add to cart" na página do livro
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
