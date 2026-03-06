const { poolPromise, sql } = require('../db');

//Obtener pedidos por estado
async function obtenerPedidosPorEstado(estado) {
  try {
    const pool = await poolPromise;

    const result = await pool.request()
      .input("estado", sql.VarChar, estado)
      .query(`
        SELECT 
            P.ID_PEDIDO, 
            P.FECHA_HORA, 
            P.ESTADO, 
            M.NUMERO AS NUMERO_MESA,
            DP.ID_PLATILLO, 
            DP.CANTIDAD, 
            DP.PRECIO_UNITARIO
        FROM Pedidos P
        LEFT JOIN Mesas M ON P.ID_MESA = M.ID_MESA
        INNER JOIN Detalle_Pedidos DP ON P.ID_PEDIDO = DP.ID_PEDIDO
        WHERE P.ESTADO = @estado
        ORDER BY P.FECHA_HORA ASC
      `);

    return result.recordset;

  } catch (error) {
    console.error("Error en obtenerPedidosPorEstado:", error);
    throw error;
  }
}



//Cambiar estado del pedido
async function actualizarEstadoPedido(idPedido, nuevoEstado) {
  try {

    const pool = await poolPromise;

    await pool.request()
      .input("estado", sql.VarChar, nuevoEstado)
      .input("idPedido", sql.Int, idPedido)
      .query(`
        UPDATE Pedidos
        SET ESTADO = @estado
        WHERE ID_PEDIDO = @idPedido
      `);

    return result.rowsAffected[0] > 0;

  } catch (error) {
    console.error("Error en actualizarEstadoPedido:", error);
    throw error;
  }
}

//Obtener detalles de un pedido específico
async function obtenerPedidoConDetalles(idPedido) {
  try {

    const pool = await poolPromise;

    const result = await pool.request()
      .input("idPedido", sql.Int, idPedido)
      .query(`
        SELECT 
            P.ID_PEDIDO, 
            P.FECHA_HORA, 
            P.ESTADO, 
            M.NUMERO AS NUMERO_MESA,
            DP.ID_PLATILLO, 
            DP.CANTIDAD, 
            DP.PRECIO_UNITARIO
        FROM Pedidos P
        LEFT JOIN Mesas M ON P.ID_MESA = M.ID_MESA
        INNER JOIN Detalle_Pedidos DP ON P.ID_PEDIDO = DP.ID_PEDIDO
        WHERE P.ID_PEDIDO = @idPedido
      `);

    return result.recordset;

  } catch (error) {
    console.error("Error en obtenerPedidoConDetalles:", error);
    throw error;
  }
}

module.exports = {
    obtenerPedidosPorEstado,
    actualizarEstadoPedido,
    obtenerPedidoConDetalles
};
