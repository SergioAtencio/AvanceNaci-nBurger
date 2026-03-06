/*const express = require('express');
const router = express.Router();
const cocineroController = require('../controllers/cocineroController');*/

//routes/cocineroRoutes.js
const express = require('express');
const router = express.Router();
const cocinero = require('../controllers/cocineroController');
const authenticateJWT = require('../middlewares/authMiddleware');
const authorizeRoles = require('../middlewares/authorizeRoles');

//Listar pedidos pendientes
router.get(
    '/pendientes',
    authenticateJWT,
    authorizeRoles('cocinero'),
    cocinero.listarPendientes
);

//Listar pedidos en preparación
router.get(
    '/en-preparacion',
    authenticateJWT,
    authorizeRoles('cocinero'),
    cocinero.listarEnPreparacion
);

//Actualizar estado
router.put(
    '/:id/en-preparacion',
    authenticateJWT,
    authorizeRoles('cocinero'),
    cocinero.marcarEnPreparacion
);

//Marcar como listo
router.put(
    '/:id/listo',
    authenticateJWT,
    authorizeRoles('cocinero'),
    cocinero.marcarListo
);

// Detalles de un pedido
router.get(
    '/:id/detalles',
    authenticateJWT,
    authorizeRoles('cocinero'),
    cocinero.obtenerDetallesPedido
);

module.exports = router;
