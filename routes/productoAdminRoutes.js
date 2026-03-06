//routes/productoAdminRoutes.js
const express = require('express');
const router = express.Router();
const admin = require('../controllers/productoAdminController');
const authenticateJWT = require('../middlewares/authMiddleware');
const authorizeRoles = require('../middlewares/authorizeRoles');

//Ruta para listar productos (solo admin)
router.get(
  '/listar-productos',
  authenticateJWT,
  authorizeRoles('admin'),
  admin.listarProductosAdmin
);

//Ruta para listar categorías (solo admin)
router.get(
  '/categorias',
  authenticateJWT,
  authorizeRoles('admin'),
  admin.listarCategoriasAdmin
);

//Registrar producto (solo admin)
router.post(
  '/registrar-producto',
  authenticateJWT,
  authorizeRoles('admin'),
  admin.registrarProducto
);

module.exports = router;