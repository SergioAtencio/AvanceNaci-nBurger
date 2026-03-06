const {obtenerPedidosPorEstado, obtenerPedidoConDetalles, actualizarEstadoPedido} = require('../models/cocineroModel');

// Listar pedidos pendientes
exports.listarPendientes = async (req, res) => {
  try {
    const pedidos = await obtenerPedidosPorEstado("pendiente");
    res.json(pedidos);
  } catch (error) {
    console.error("Error al listar pendientes:", error);
    res.status(500).json({ mensaje: "Error al obtener pedidos pendientes" });
  }
};

// Listar pedidos en preparación
exports.listarEnPreparacion = async (req, res) => {
  try {
    const pedidos = await obtenerPedidosPorEstado("en preparación");
    res.json(pedidos);
  } catch (error) {
    console.error("Error al listar en preparación:", error);
    res.status(500).json({ mensaje: "Error al obtener pedidos en preparación" });
  }
};

// Marcar pedido como en preparación
exports.marcarEnPreparacion = async (req, res) => {
  try {
    const { id } = req.params;
    await actualizarEstadoPedido(id, "en preparación");
    res.json({ mensaje: `Pedido ${id} está en preparación.` });
  } catch (error) {
    console.error("Error al cambiar a en preparación:", error);
    res.status(500).json({ mensaje: "Error al actualizar estado" });
  }
};

// Marcar pedido como listo
exports.marcarListo = async (req, res) => {
  try {
    const { id } = req.params;
    await actualizarEstadoPedido(id, "listo");
    res.json({ mensaje: `Pedido ${id} está listo.` });
  } catch (error) {
    console.error("Error al marcar listo:", error);
    res.status(500).json({ mensaje: "Error al actualizar estado" });
  }
};

//Obtener detalles de un pedido
exports.obtenerDetallesPedido = async (req, res) => {
  try {
    const { id } = req.params;
    const detalles = await obtenerPedidoConDetalles(id);
    if (!detalles.length) {
      return res.status(404).json({ mensaje: "Pedido no encontrado" });
    }
    res.json(detalles);
  } catch (error) {
    console.error("Error al obtener detalles:", error);
    res.status(500).json({ mensaje: "Error al obtener detalles del pedido" });
  }
};
