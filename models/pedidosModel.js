const db = require('../db');
const sql = require('mssql');

// Obtener mesas disponibles
async function obtenerMesasDisponibles() {
  const pool = await db;
  const result = await pool.request()
    .query(`SELECT * FROM Mesas WHERE ESTADO = 'Disponible'`);
  return result.recordset;
}

// Obtener todos los métodos de pago
async function obtenerMetodosPago() {
  const pool = await db;
  const result = await pool.request()
    .query(`SELECT * FROM Metodo_Pago`);
  return result.recordset;
}

async function crearPedidoConTodo(pedidoData) {
  console.log('📦 Datos recibidos para pedido:', pedidoData);
  const pool = await db;
  const transaction = new sql.Transaction(pool);

  await transaction.begin();

  try {
    const request = new sql.Request(transaction);

    // Insertar Pedido
    const pedidoResult = await request
      .input('fechaHora', pedidoData.fechaHora || new Date())
      .input('idCliente', pedidoData.idCliente)
      .input('idTrabajador', pedidoData.idTrabajador || null)
      .input('idMesa', pedidoData.idMesa || null)
      .input('estado', pedidoData.estado || 'pendiente')
      .input('tipoEntrega', pedidoData.tipoEntrega)
      .query(`
        INSERT INTO Pedidos (FECHA_HORA, ID_CLIENTE, ID_TRABAJADOR, ID_MESA, ESTADO, TIPO_ENTREGA)
        OUTPUT INSERTED.ID_PEDIDO
        VALUES (@fechaHora, @idCliente, @idTrabajador, @idMesa, @estado, @tipoEntrega)
      `);

    const idPedido = pedidoResult.recordset[0].ID_PEDIDO;

    //Insertar Detalle_Pedido con SUBTOTAL
    for (const producto of pedidoData.productos) {
      await new sql.Request(transaction)
        .input('idPedido', idPedido)
        .input('idPlatillo', producto.id_platillo)
        .input('cantidad', producto.cantidad)
        .input('precio', producto.precio)
        .query(`
      INSERT INTO Detalle_Pedidos (ID_PEDIDO, ID_PLATILLO, CANTIDAD, PRECIO_UNITARIO)
      VALUES (@idPedido, @idPlatillo, @cantidad, @precio)
    `);;
    }

    // Insertar Pago
    await new sql.Request(transaction)
      .input('idPedido', idPedido)
      .input('idMetodoPago', pedidoData.idMetodoPago)
      .input('montoTotal', pedidoData.montoTotal)
      .input('fechaPago', pedidoData.fechaPago || new Date())
      .input('numeroPago', pedidoData.numeroPago || null)
      .query(`
        INSERT INTO Pagos (ID_PEDIDO, ID_METODO_PAGO, MONTO_TOTAL, FECHA_PAGO, NUMERO_PAGO)
        VALUES (@idPedido, @idMetodoPago, @montoTotal, @fechaPago, @numeroPago)
      `);

    // Insertar Delivery si aplica
    if (pedidoData.tipoEntrega === "delivery" && pedidoData.direccionEntrega) {
      await new sql.Request(transaction)
        .input('idPedido', idPedido)
        .input('direccion', pedidoData.direccionEntrega)
        .input('idDistrito', pedidoData.idDistrito)
        .query(`
          INSERT INTO Delivery (ID_PEDIDO, DIRECCION, ID_DISTRITO)
          VALUES (@idPedido, @direccion, @idDistrito)
        `);
    }

    await transaction.commit();
    return { idPedido };
  } catch (error) {
    await transaction.rollback();
    throw error;
  }
}

module.exports = {
  obtenerMesasDisponibles,
  obtenerMetodosPago,
  crearPedidoConTodo
};
