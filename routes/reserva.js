var express = require('express');
var router = express.Router();
var controllerReserva = require('../controller/controllerReserva.js');

router.get('/nova/:id', controllerReserva.nova_get);
router.post('/nova', controllerReserva.nova_post);
router.get('/gerenciamento', controllerReserva.gerenciamento);
router.get('/status/:id/:novoStatus', controllerReserva.altera_status);

module.exports = router;