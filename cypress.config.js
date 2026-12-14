const { defineConfig } = require('cypress')

module.exports = defineConfig({
  ...(process.env.CYPRESS_PROJECT_ID ? { projectId: process.env.CYPRESS_PROJECT_ID } : {}),
  e2e: {
    viewportWidth: 1440,
    viewportHeight: 900,
    defaultCommandTimeout: 15000,
    scrollBehavior: 'center',
    setupNodeEvents(on, config) {
      // implement node event listeners here
    },
    // URL base da Loja (o sistema precisa estar rodando com npm start)
    baseUrl: 'http://localhost:3000',
  },
})
