const { defineConfig } = require('cypress')

module.exports = defineConfig({
  e2e: {
    setupNodeEvents(on, config) {
      // implement node event listeners here
    },
    // URL base do Hub de Leitura (o sistema precisa estar rodando com npm start)
    baseUrl: 'http://localhost:3000',
  },
})
