const { obtenerProductos, buscarProductosPorNombre } = require('../models/productoModel');

async function listarProductos(req, res) {
  try {
    const productos = await obtenerProductos();
    res.json(productos);
  } catch (error) {
    console.error('Error al obtener productos:', error);
    res.status(500).json({ error: 'Error al obtener productos' });
  }
}


//funcion para la busqueda de productos 
async function buscarProductos(req, res) {
    try {
        const nombre = req.query.nombre;
        if (!nombre) {
            return res.status(400).json({ mensaje: 'Se requiere el nombre para buscar.' });
        }

        const resultados = await buscarProductosPorNombre(nombre);
        res.json(resultados);
    } catch (error) {
        console.error('Error al buscar productos:', error);
        res.status(500).json({ mensaje: 'Error interno del servidor'});
      }
}
module.exports = {
  listarProductos,
  buscarProductos
};