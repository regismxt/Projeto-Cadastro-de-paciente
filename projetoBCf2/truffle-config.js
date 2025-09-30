module.exports = {
  networks: {
    development: {
      host: "127.0.0.1",     // Ganache host
      port: 7545,            // Porta padrão do Ganache GUI
      network_id: "*",       // Aceita qualquer network id
    },
  },

  mocha: {
    // timeout: 100000
  },

  compilers: {
    solc: {
      version: "0.7.6", // Compatível com seu contrato
      settings: {
        optimizer: {
          enabled: true,
          runs: 200
        }
      }
    }
  },

  db: {
    enabled: false
  }
};
