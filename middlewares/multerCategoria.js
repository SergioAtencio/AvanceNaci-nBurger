// middlewares/multerCategoria.js
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const db = require('../db'); // conexión que ya usas
const sql = require('mssql');

const storage = multer.diskStorage({
  destination: async (req, file, cb) => {
    try {
      const { idCategoria } = req.body;

      // Buscar la carpeta de la categoría
      const pool = await db;
      const result = await pool.request()
        .input('idCategoria', sql.Int, idCategoria)
        .query('SELECT CARPETA FROM Categoria_Productos WHERE ID_CATEGORIA = @idCategoria');

      if (result.recordset.length === 0) {
        return cb(new Error('Categoría no encontrada'));
      }

      const carpeta = result.recordset[0].CARPETA;

      // Ruta final
      const uploadPath = path.join(__dirname, '..', 'public', 'images', carpeta);

      // Crear carpeta si no existe
      if (!fs.existsSync(uploadPath)) {
        fs.mkdirSync(uploadPath, { recursive: true });
      }

      req.carpetaCategoria = carpeta; // por si luego la necesitas
      cb(null, uploadPath);
    } catch (error) {
      cb(error);
    }
  },
  filename: (req, file, cb) => {
    const nombreArchivo = `${file.originalname.split('.')[0]}-${Date.now()}${path.extname(file.originalname)}`;
    req.nombreImagen = nombreArchivo; // aquí queda listo para el controlador
    cb(null, nombreArchivo);
  }
});
module.exports = multer({ storage });