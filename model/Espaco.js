const { DataTypes, Model } = require('sequelize');
const sequelize = require('./serverRelacional.js');

class Espaco extends Model {}

Espaco.init(
  {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true, allowNull: false },
    nome: { type: DataTypes.STRING, allowNull: false },
    localizacao: { type: DataTypes.STRING, allowNull: false },
    capacidade_pessoas: { type: DataTypes.INTEGER, allowNull: false }
  },
  {
    sequelize,
    freezeTableName: true,
    createdAt: 'criada_em',
    updatedAt: 'atualizada_em'
  }
);

module.exports = Espaco;