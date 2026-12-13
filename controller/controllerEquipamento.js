const Equipamento = require('../model/modelosNaoRelacionais.js');

exports.detalhes = async function (req, res) {
  const equipamento = await Equipamento.findById(req.params.id);

  const listaDetalhes = [];
  if (equipamento && equipamento.detalhes) {
    for (const chave in equipamento.detalhes) {
      listaDetalhes.push({
        chave: chave,
        valor: equipamento.detalhes[chave]
      });
    }
  }

  res.render('detalhesEquipamento', {
    titulo_pagina: 'Detalhes do Equipamento',
    equipamento: equipamento,
    listaDetalhes: listaDetalhes
  });
};

exports.altera_quantidade_get = async function (req, res) {
  const equipamento = await Equipamento.findById(
    req.params.id,
    { nome: 1, quantidade_disponivel: 1 }
  );

  res.render('alteraQuantidade', {
    titulo_pagina: 'Alteração de Quantidade Disponível',
    equipamento: equipamento
  });
};

exports.altera_quantidade_post = async function (req, res) {
  const id = req.body.id;
  const novaQuantidade = req.body.quantidade_disponivel;

  await Equipamento.updateOne(
    { _id: id },
    { quantidade_disponivel: novaQuantidade }
  );

  res.redirect('/equipamento/detalhes/' + id);
};

exports.dashboard = async function (req, res) {
  const totalEquipamentos = await Equipamento.countDocuments({});
  const indisponiveis = await Equipamento.countDocuments({ quantidade_disponivel: 0 });
  const baixaDisponibilidade = await Equipamento.countDocuments({
    quantidade_disponivel: { $gt: 0, $lt: 3 }
  });
  const tresOuMais = await Equipamento.countDocuments({
    quantidade_disponivel: { $gte: 3 }
  });

  const qtdAudio = await Equipamento.countDocuments({ categoria: 'AUDIO' });
  const qtdVideo = await Equipamento.countDocuments({ categoria: 'VIDEO' });
  const qtdInformatica = await Equipamento.countDocuments({ categoria: 'INFORMATICA' });

  res.render('dashboard', {
    titulo_pagina: 'Dashboard de Equipamentos',
    totalEquipamentos: totalEquipamentos,
    indisponiveis: indisponiveis,
    baixaDisponibilidade: baixaDisponibilidade,
    tresOuMais: tresOuMais,
    qtdAudio: qtdAudio,
    qtdVideo: qtdVideo,
    qtdInformatica: qtdInformatica
  });
};