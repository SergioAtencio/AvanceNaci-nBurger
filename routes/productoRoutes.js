const express = require('express');
const router = express.Router();
const { listarProductos, buscarProductos } = require('../controllers/productoController');

router.get('/productos', listarProductos);
router.get('/productos/buscar', buscarProductos);


module.exports = router;