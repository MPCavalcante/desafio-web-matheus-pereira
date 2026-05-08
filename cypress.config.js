const { defineConfig } = require('cypress');

module.exports = defineConfig({
  e2e: {
    baseUrl: 'https://blog.agibank.com.br',
    specPattern: 'cypress/e2e/**/*.cy.js',
    supportFile: 'cypress/support/e2e.js',
  },

  video: true,
  screenshotOnRunFailure: true,

  reporter: 'mochawesome',
  reporterOptions: {
    reportDir: 'cypress/relatorios/mochawesome',
    overwrite: false,
    html: true,
    json: true,
    reportPageTitle: 'Relatório de Testes',
  },
});
