import './commands';

Cypress.on('uncaught:exception', (err) => {
  const errosConhecidosDoSite = [
    'JSON.parse',
    'textContent'
  ];

  const erroMapeado = errosConhecidosDoSite.some((erro) =>
    err.message.includes(erro)
  );

  if (erroMapeado) {
    return false;
  }
});