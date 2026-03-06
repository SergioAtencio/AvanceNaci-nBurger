const express = require('express');
const router = express.Router();
const pedidosController = require('../controllers/pedidosController');


router.get('/mesas', pedidosController.listarMesas);

router.get('/metodos-pago', pedidosController.listarMetodosPago);

router.post('/pedidos/tienda', pedidosController.crearPedidoTienda);

router.post('/pedidos/delivery', pedidosController.crearPedidoDelivery);

module.exports = router;

