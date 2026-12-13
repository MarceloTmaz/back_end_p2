const sequelize = require('./serverRelacional.js');
const Participante = require('./Participante.js');
const Espaco = require('./Espaco.js');
const Reserva = require('./Reserva.js');

Participante.hasMany(Reserva, {
  onDelete: 'CASCADE',
  onUpdate: 'RESTRICT',
  foreignKey: {
    name: 'participante_id',
    allowNull: false
  }
});
Reserva.belongsTo(Participante, {
  foreignKey: {
    name: 'participante_id',
    allowNull: false
  }
});

Espaco.hasMany(Reserva, {
  onDelete: 'CASCADE',
  onUpdate: 'RESTRICT',
  foreignKey: {
    name: 'espaco_id',
    allowNull: false
  }
});
Reserva.belongsTo(Espaco, {
  foreignKey: {
    name: 'espaco_id',
    allowNull: false
  }
});

sequelize.sync();

module.exports = { Participante, Espaco, Reserva };