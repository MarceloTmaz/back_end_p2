const { Sequelize } = require('sequelize');

const sequelize = new Sequelize(
  'reservas_equipamentos',
  'fullstack',
  'senha_fullstack',
  {
    host: 'localhost',
    dialect: 'mysql'
  }
);

sequelize.authenticate()
  .then(() => {
    console.log('Conexão com banco de dados relacional estabelecida com sucesso.');
  })
  .catch((error) => {
    console.error('Erro ao se conectar ao banco de dados relacional: ', error);
  });

module.exports = sequelize;