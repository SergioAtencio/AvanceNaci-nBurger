//Importamos las funciones de  usuarioModel
const jwt = require('jsonwebtoken');
const config = require('../config/config');
const { registrarClienteYUsuario, loginUsuario } = require('../models/usuarioModel');


async function registrar(req, res) {
  try {
    const { nombres, apellidos, dni, telefono, email, usuario, contrasena } = req.body;

    const cliente = { nombres, apellidos, dni, telefono, email };
    const user = { usuario, contrasena };

    const resultado = await registrarClienteYUsuario(cliente, user);
    res.status(201).json({ mensaje: 'Cliente y usuario registrado con éxito', idCliente: resultado.idCliente });
  } catch (error) {
    console.error('Error en el registro:', error);
    res.status(500).json({ error: 'Error al registrar' });
  }
}

/*async function login(req, res) {
  try {
    const { usuario, contrasena } = req.body;
    const user = await loginUsuario(usuario, contrasena);

    if (!user) {
      return res.status(401).json({ error: 'Credenciales inválidas' });
    }

    res.status(200).json({ mensaje: 'Inicio de sesión exitoso', user });
  } catch (error) {
    console.error('Error al iniciar sesión:', error);
    res.status(500).json({ error: 'Error en el servidor' });
  }
}*/

async function login(req, res) {
  try {
    const { usuario, contrasena } = req.body;

    const user = await loginUsuario(usuario, contrasena);

    if (!user) {
      return res.status(401).json({ error: 'Credenciales inválidas' });
    }

    // 🔥 Crear token
    const token = jwt.sign(
      {
        id: user.ID_USUARIO,
        rol: user.TIPO_USUARIO
      },
      config.jwtSecret,
      { expiresIn: config.jwtExpires }
    );

    // 🔥 Responder con token + datos básicos
    res.status(200).json({
      mensaje: 'Inicio de sesión exitoso',
      token,
      usuario: {
        id: user.ID_USUARIO,
        usuario: user.USUARIO,
        rol: user.TIPO_USUARIO
      }
    });

  } catch (error) {
    console.error('Error al iniciar sesión:', error);
    res.status(500).json({ error: 'Error en el servidor' });
  }
}

module.exports = {
  registrar,
  login
};
