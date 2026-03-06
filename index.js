const express = require('express');
const cors = require('cors');
const path = require('path');
const config = require('./config/config');
const initAdmin = require('./config/initAdmin');
const app = express();

//Middleware para leer JSON desde POST
app.use(express.json());
app.use(cors());

//Ruta base (redirecciona a index.html)
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, '../public/index.html'));
});

//Servir archivos dentro de Public (html + css + js)
app.use(express.static(path.join(__dirname, '../public')));

//Servir archivos dentro de Sistema (html + css + js)
app.use('/sistema', express.static(path.join(__dirname, '../sistema')));

//Ruta madre de registro y login
const authRoutes = require('./routes/authRoutes');
app.use('/auth', authRoutes); 

//Rutas madre de productos (cliente // pedido)
const productoRoutes = require('./routes/productoRoutes');
app.use('/api', productoRoutes);

//Rutas madre de administración de productos (administrador // gestion de productos)
const productoAdminRoutes = require('./routes/productoAdminRoutes');
app.use('/api/admin/productos', productoAdminRoutes);

//Ruta madre de empleados (administracion // gestion de empleados)
const empleadosRoutes = require('./routes/empleadosRoutes');
app.use('/api/empleados', empleadosRoutes);

//Pagos
const pedidosRoutes = require('./routes/pedidosRoutes');
app.use('/api', pedidosRoutes);

//Cocinero
const cocineroRoutes = require('./routes/cocineroRoutes');
app.use('/api/cocinero', cocineroRoutes);

//Configuración del puerto y arranque del servidor
app.listen(config.port, async () => {
  console.log(`Servidor corriendo en http://localhost:${config.port}`);
  await initAdmin();
});