// controllers/pedidosController.js
const pedidosModel = require('../models/pedidosModel');

// Listar mesas disponibles
async function listarMesas(req, res) {
  try {
    const mesas = await pedidosModel.obtenerMesasDisponibles();
    console.log("📌 Mesas enviadas al frontend:", mesas);
    res.json(mesas);
  } catch (error) {
    console.error("❌ Error en listarMesas:", error);
    res.status(500).json({ error: 'Error al obtener mesas disponibles' });
  }
}

// Listar métodos de pago
async function listarMetodosPago(req, res) {
  try {
    const metodos = await pedidosModel.obtenerMetodosPago();
    console.log("📌 Métodos de pago enviados al frontend:", metodos);
    res.json(metodos);
  } catch (error) {
    console.error("❌ Error en listarMetodosPago:", error);
    res.status(500).json({ error: 'Error al obtener métodos de pago' });
  }
}

// Crear pedido en tienda
async function crearPedidoTienda(req, res) {
  try {
    const { id_cliente, id_mesa, metodo_pago, total, productos, numero_pago } = req.body;

    if (!id_cliente || !id_mesa || !metodo_pago || !total) {
      return res.status(400).json({ error: "Faltan datos obligatorios" });
    }

    const pedidoData = {
      fechaHora: new Date(),
      idCliente: id_cliente,
      idTrabajador: null,
      idMesa: id_mesa,
      estado: 'pendiente',
      idMetodoPago: metodo_pago,
      montoTotal: total,
      fechaPago: new Date(),
      productos: productos || [],
      tipoEntrega: "restaurante",
      numeroPago: numero_pago || null
    };

    console.log("📦 Pedido TIENDA:", pedidoData);

    const resultado = await pedidosModel.crearPedidoConTodo(pedidoData);
    res.json({ idPedido: resultado.idPedido, message: "Pedido en tienda registrado correctamente" });
  } catch (error) {
    console.error("❌ Error en crearPedidoTienda:", error);
    res.status(500).json({ error: "Error al registrar pedido en tienda" });
  }
}

// Crear pedido con delivery
async function crearPedidoDelivery(req, res) {
  try {
    const { id_cliente, metodo_pago, total, productos, direccion, id_distrito, numero_pago } = req.body;

    if (!id_cliente || !metodo_pago || !total || !direccion || !id_distrito) {
      return res.status(400).json({ error: "Faltan datos obligatorios" });
    }

    const pedidoData = {
      fechaHora: new Date(),
      idCliente: id_cliente,
      idTrabajador: null,
      idMesa: null,
      estado: 'pendiente',
      idMetodoPago: metodo_pago,
      montoTotal: total,
      fechaPago: new Date(),
      productos: productos || [],
      tipoEntrega: "delivery",
      numeroPago: numero_pago || null,
      direccionEntrega: direccion,
      idDistrito: id_distrito
    };

    console.log("📦 Pedido DELIVERY:", pedidoData);

    const resultado = await pedidosModel.crearPedidoConTodo(pedidoData);
    res.json({ idPedido: resultado.idPedido, message: "Pedido con delivery registrado correctamente" });
  } catch (error) {
    console.error("❌ Error en crearPedidoDelivery:", error);
    res.status(500).json({ error: "Error al registrar pedido con delivery" });
  }
}

module.exports = {
  listarMesas,
  listarMetodosPago,
  crearPedidoTienda,
  crearPedidoDelivery
};
