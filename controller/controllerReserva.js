const { Op } = require('sequelize');
const { Participante, Espaco, Reserva } = require('../model/modelosRelacionais.js');
const Equipamento = require('../model/modelosNaoRelacionais.js');

exports.nova_get = async function (req, res) {
  const equipamento = await Equipamento.findById(
    req.params.id,
    { nome: 1, categoria: 1, quantidade_disponivel: 1 }
  );

  const espacos = await Espaco.findAll();

  res.render('realizaReserva', {
    titulo_pagina: 'Realização de Reserva',
    equipamento: equipamento,
    disponivel: equipamento.quantidade_disponivel > 0,
    espacos: espacos
  });
};

exports.nova_post = async function (req, res) {
  const equipamento = await Equipamento.findById(
    req.body.equipamento_id,
    { nome: 1 }
  );

  const participante = await Participante.findOne({
    where: { email: 'ana.martins@email.com' }
  });

  const espaco = await Espaco.findByPk(req.body.espaco_id);

  const dataUsoObj = new Date(req.body.data_uso + 'T12:00:00');

  const reserva = await Reserva.create({
    data_uso: dataUsoObj,
    periodo: req.body.periodo,
    quantidade: req.body.quantidade,
    status: 'PENDENTE',
    equipamento_mongodb_id: equipamento._id.toString(),
    participante_id: participante.id,
    espaco_id: espaco.id
  });

  res.render('confirmacaoReserva', {
    titulo_pagina: 'Reserva Realizada',
    participanteNome: participante.nome,
    equipamentoNome: equipamento.nome,
    espacoNome: espaco.nome,
    dataUso: new Date(reserva.data_uso).toLocaleDateString('pt-BR'),
    periodo: reserva.periodo,
    quantidade: reserva.quantidade,
    status: reserva.status
  });
};

exports.gerenciamento = async function (req, res) {
  const reservas = await Reserva.findAll({
    where: {
      status: { [Op.in]: ['PENDENTE', 'CONFIRMADA', 'CANCELADA'] }
    },
    order: [['criada_em', 'DESC']]
  });

  const listaReservas = [];
  for (const r of reservas) {
    const participante = await r.getParticipante();
    const espaco = await r.getEspaco();

    const equipamento = await Equipamento.findById(r.equipamento_mongodb_id, { nome: 1 });

    listaReservas.push({
      id: r.id,
      dataCriacao: new Date(r.criada_em).toLocaleDateString('pt-BR'),
      participanteNome: participante ? participante.nome : 'Não encontrado',
      espacoNome: espaco ? espaco.nome : 'Não encontrado',
      equipamentoNome: equipamento ? equipamento.nome : 'Equipamento removido',
      dataUso: new Date(r.data_uso).toLocaleDateString('pt-BR'),
      periodo: r.periodo,
      quantidade: r.quantidade,
      status: r.status,
      ultimaAtualizacao: new Date(r.atualizada_em).toLocaleDateString('pt-BR')
    });
  }

  const espacos = await Espaco.findAll();
  const reservasPorEspaco = [];
  for (const esp of espacos) {
    const qtd = await esp.countReservas();
    reservasPorEspaco.push({
      nome: esp.nome,
      quantidade: qtd
    });
  }

  res.render('gerenciamentoReservas', {
    titulo_pagina: 'Gerenciamento de Reservas',
    reservas: listaReservas,
    reservasPorEspaco: reservasPorEspaco
  });
};

exports.altera_status = async function (req, res) {
  const id = req.params.id;
  const novoStatus = req.params.novoStatus;

  await Reserva.update(
    { status: novoStatus },
    { where: { id: id } }
  );

  res.redirect('/reserva/gerenciamento');
};