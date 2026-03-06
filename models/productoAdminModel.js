const { poolPromise, sql } = require('../db');

// Función para obtener todos los productos (admin)
async function obtenerProductosAdmin() {

    const pool = await poolPromise;

    const result = await pool.request().query(`
        SELECT 
            C.ID_PLATILLO, 
            C.NOMBRE, 
            C.PRECIO, 
            C.DESCRIPCION, 
            C.IMAGEN, 
            CP.DESCRIPCION AS CATEGORIA,
            CP.CARPETA
        FROM Carta C
        JOIN Categoria_Productos CP 
            ON C.ID_CATEGORIA = CP.ID_CATEGORIA
    `);

    return result.recordset;
}


async function obtenerCategoriasAdmin() {
    try {

        const pool = await poolPromise;

        const resultado = await pool.request()
            .input('promoId', sql.Int, 8) //ID DE PROMO 
            .query(`
                SELECT ID_CATEGORIA, DESCRIPCION, CARPETA 
                FROM Categoria_Productos
                WHERE ID_CATEGORIA <> @promoId
            `);

        return resultado.recordset;

    } catch (error) {
        console.error('Error en obtenerCategoriasAdmin:', error);
        throw error;
    }
}

async function insertarProducto({ nombre, precio, descripcion, imagen, idCategoria }) {
    try {
        const pool = await db;
        const result = await pool.request()
            .input('nombre', sql.VarChar(100), nombre)
            .input('precio', sql.Decimal(10, 2), precio)
            .input('descripcion', sql.VarChar(255), descripcion)
            .input('imagen', sql.VarChar(255), imagen)
            .input('idCategoria', sql.Int, idCategoria)
            .query(`
                INSERT INTO Carta (NOMBRE, PRECIO, DESCRIPCION, IMAGEN, ID_CATEGORIA)
                VALUES (@nombre, @precio, @descripcion, @imagen, @idCategoria)
            `);
        return result;
    } catch (error) {
        console.error('Error al insertar producto:', error);
        throw error;
    }
}

module.exports = {
    obtenerProductosAdmin,
    obtenerCategoriasAdmin,
    insertarProducto
};