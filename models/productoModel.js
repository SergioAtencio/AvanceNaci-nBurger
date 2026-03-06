const { poolPromise, sql } = require('../db');

//Función para obtener todos los productos de la tabla Carta
async function obtenerProductos() {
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


//Función para buscar productos desde la búsqueda del menú
async function buscarProductosPorNombre(nombre) {
    const pool = await poolPromise;

    const result = await pool.request()
        .input('nombre', sql.VarChar(100), nombre)
        .query(`
            SELECT TOP 5 
                c.ID_PLATILLO,
                c.NOMBRE,
                c.PRECIO,
                c.DESCRIPCION,
                c.IMAGEN,
                cp.DESCRIPCION AS CATEGORIA,
                cp.CARPETA
            FROM Carta c
            INNER JOIN Categoria_Productos cp 
                ON c.ID_CATEGORIA = cp.ID_CATEGORIA
            WHERE c.NOMBRE LIKE '%' + @nombre + '%'
        `);

    return result.recordset;
}

module.exports = {
    obtenerProductos,
    buscarProductosPorNombre
};