const { Participante, Espaco, Reserva } = require('../model/modelosRelacionais.js');
const Equipamento = require('../model/modelosNaoRelacionais.js');

exports.get_tela_principal = async function (req, res) {
  const equipamentos = await Equipamento.find(
    {},
    { nome: 1, categoria: 1, quantidade_disponivel: 1 },
    { sort: { nome: 1 }, limit: 6 }
  );

  res.render('index', {
    titulo_pagina: 'Centro de Atividades - Equipamentos',
    equipamentos: equipamentos,
    termo: '',
    tem_pesquisa: false
  });
};

exports.post_tela_principal = async function (req, res) {
  const termo = (req.body.termo || '').trim();

  if (termo === '') {
    return res.redirect('/');
  }

  const equipamentos = await Equipamento.find(
    { $text: { $search: termo } },
    { nome: 1, categoria: 1, quantidade_disponivel: 1 },
    { sort: { nome: 1 }, limit: 6 }
  );

  res.render('index', {
    titulo_pagina: 'Resultados para "' + termo + '"',
    equipamentos: equipamentos,
    termo: termo,
    tem_pesquisa: true
  });
};

exports.povoamento = async function (req, res) {
  const p1 = await Participante.create({
    nome: 'Ana Martins',
    email: 'ana.martins@email.com',
    telefone: '(32) 99999-1111'
  });
  const p2 = await Participante.create({
    nome: 'Bruno Silva',
    email: 'bruno.silva@email.com',
    telefone: '(32) 99999-2222'
  });
  const p3 = await Participante.create({
    nome: 'Carla Souza',
    email: 'carla.souza@email.com',
    telefone: '(32) 99999-3333'
  });

  // 2. Inserir 3 Espaços
  const e1 = await Espaco.create({
    nome: 'Auditório',
    localizacao: 'Térreo',
    capacidade_pessoas: 120
  });
  const e2 = await Espaco.create({
    nome: 'Laboratório',
    localizacao: '1º Andar',
    capacidade_pessoas: 40
  });
  const e3 = await Espaco.create({
    nome: 'Sala de Reuniões',
    localizacao: '2º Andar',
    capacidade_pessoas: 20
  });

  const eq1 = await Equipamento.create({
    nome: 'Caixa de Som Portátil',
    categoria: 'AUDIO',
    quantidade_disponivel: 0,
    detalhes: { potencia: '150W', conectividade: 'Bluetooth / P10' }
  });
  const eq2 = await Equipamento.create({
    nome: 'Computador Desktop',
    categoria: 'INFORMATICA',
    quantidade_disponivel: 3,
    detalhes: { processador: 'Intel Core i7', memoria_ram: '16GB', armazenamento: '512GB SSD' }
  });
  const eq3 = await Equipamento.create({
    nome: 'Câmera de Vídeo',
    categoria: 'VIDEO',
    quantidade_disponivel: 4,
    detalhes: { resolucao: '4K Ultra HD', zoom_optico: '20x' }
  });
  const eq4 = await Equipamento.create({
    nome: 'Mesa de Som',
    categoria: 'AUDIO',
    quantidade_disponivel: 3,
    detalhes: { canais: '12 canais', alimentacao: 'Bivolt' }
  });
  const eq5 = await Equipamento.create({
    nome: 'Microfone sem Fio',
    categoria: 'AUDIO',
    quantidade_disponivel: 2,
    detalhes: { frequencia: 'UHF', alcance: '50 metros' }
  });
  const eq6 = await Equipamento.create({
    nome: 'Monitor',
    categoria: 'INFORMATICA',
    quantidade_disponivel: 6,
    detalhes: { tela: '24 polegadas', conexao: 'HDMI' }
  });
  const eq7 = await Equipamento.create({
    nome: 'Notebook Corporativo',
    categoria: 'INFORMATICA',
    quantidade_disponivel: 1,
    detalhes: { processador: 'Ryzen 5', memoria_ram: '8GB' }
  });
  const eq8 = await Equipamento.create({
    nome: 'Projetor Multimídia',
    categoria: 'VIDEO',
    quantidade_disponivel: 2,
    detalhes: { lumens: '3600 lumens', resolucao: 'Full HD', entradas: 'HDMI / VGA' }
  });
  const eq9 = await Equipamento.create({
    nome: 'Roteador Wi-Fi 6',
    categoria: 'INFORMATICA',
    quantidade_disponivel: 0,
    detalhes: { velocidade: '3000 Mbps', bandas: 'Dual Band' }
  });
  const eq10 = await Equipamento.create({
    nome: 'Tela de Projeção Retrátil',
    categoria: 'VIDEO',
    quantidade_disponivel: 5,
    detalhes: { dimensoes: '2,00m x 1,50m', instalacao: 'Tripé' }
  });

  await Reserva.create({
    data_uso: new Date('2026-12-10T12:00:00'),
    periodo: 'MANHA',
    quantidade: 1,
    status: 'PENDENTE',
    equipamento_mongodb_id: eq5._id.toString(),
    participante_id: p1.id,
    espaco_id: e1.id
  });

  await Reserva.create({
    data_uso: new Date('2026-12-11T12:00:00'),
    periodo: 'TARDE',
    quantidade: 1,
    status: 'CONFIRMADA',
    equipamento_mongodb_id: eq4._id.toString(),
    participante_id: p2.id,
    espaco_id: e3.id
  });

  await Reserva.create({
    data_uso: new Date('2026-12-12T12:00:00'),
    periodo: 'NOITE',
    quantidade: 1,
    status: 'CANCELADA',
    equipamento_mongodb_id: eq8._id.toString(),
    participante_id: p3.id,
    espaco_id: e2.id
  });

  res.redirect('/');
};