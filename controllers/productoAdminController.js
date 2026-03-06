const { obtenerProductosAdmin, obtenerCategoriasAdmin, insertarProducto } = require('../models/productoAdminModel');
const upload = require('../middlewares/multerCategoria');

async function listarProductosAdmin(req, res) {
    try {
        const productos = await obtenerProductosAdmin();
        res.json(productos);
    } catch (error) {
        console.error('Error al obtener productos (admin):', error);
        res.status(500).json({ error: 'Error al obtener productos para administrador' });
    }
}

async function listarCategoriasAdmin(req, res) {
    try {
        const categorias = await obtenerCategoriasAdmin();
        res.json(categorias);
    } catch (error) {
        console.error('Error al obtener categorías:', error);
        res.status(500).json({ error: 'Error al obtener categorías para administrador' });
    }
}

const registrarProducto = [
    upload.single('imagen'),
    async (req, res) => {
        try {
            const { nombre, precio, descripcion, idCategoria } = req.body;

            if (!req.file || !req.nombreImagen || !req.carpetaCategoria) {
                return res.status(400).json({ error: 'Faltan datos de imagen o categoría' });
            }

            await insertarProducto({
                nombre,
                precio,
                descripcion,
                imagen: req.nombreImagen, // solo el nombre de la imagen
                idCategoria
            });

            res.status(200).json({ mensaje: 'Producto registrado correctamente' });
        } catch (error) {
            console.error('Error al registrar producto:', error);
            res.status(500).json({ error: 'Error al registrar producto' });
        }
    }
];

module.exports = {
    listarProductosAdmin,
    listarCategoriasAdmin,
    registrarProducto,
};