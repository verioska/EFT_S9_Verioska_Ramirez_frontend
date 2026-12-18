const { defineConfig } = require('cypress');
module.exports = defineConfig({ e2e: { baseUrl: 'http://127.0.0.1:5173', specPattern: 'cypress/e2e/**/*.cy.js', setupNodeEvents(on, config) { require('@cypress/code-coverage/task')(on, config); return config; } }, video: false });
