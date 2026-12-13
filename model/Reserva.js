const { DataTypes, Model } = require('sequelize');
const sequelize = require('./serverRelacional.js');

class Reserva extends Model {}

Reserva.init(
  {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true, allowNull: false },
    data_uso: { type: DataTypes.DATE, allowNull: false },
    periodo: { type: DataTypes.STRING, allowNull: false, enum: ['MANHA', 'TARDE' , 'NOITE'] },
    quantidade: { type: DataTypes.INTEGER, allowNull: false },
    status: { type: DataTypes.STRING, allowNull: false, defaultValue: 'PENDENTE' },
    equipamento_mongodb_id: { type: DataTypes.STRING, allowNull: false }
  },
  {
    sequelize,
    freezeTableName: true,
    createdAt: 'criada_em',
    updatedAt: 'atualizada_em'
  }
);

module.exports = Reserva;