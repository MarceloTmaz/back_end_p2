var express = require('express');
var router = express.Router();
var controllerEquipamento = require('../controller/controllerEquipamento.js');

router.get('/detalhes/:id', controllerEquipamento.detalhes);
router.get('/altera-quantidade/:id', controllerEquipamento.altera_quantidade_get);
router.post('/altera-quantidade', controllerEquipamento.altera_quantidade_post);
router.get('/dashboard', controllerEquipamento.dashboard);

module.exports = router;