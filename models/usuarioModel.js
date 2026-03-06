const bcrypt = require('bcrypt');
const { poolPromise, sql } = require('../db');

//FUNCIONES:
    //Registrar cliente y usuario (REGISTRO(TRANSACCIONAL))
    //Login de usuario (LOGIN(VALIDACIÓN DE CONTRASEÑA CON HASH))



// FUNCIÓN PARA REGISTRAR UN CLIENTE CON SU USUARIO (TRANSACCIONAL)
async function registrarClienteYUsuario(cliente, usuario) {
  const pool = await poolPromise;
  const transaction = new sql.Transaction(pool);

  try {
    await transaction.begin();

    const request = new sql.Request(transaction);

    const hash = await bcrypt.hash(usuario.contrasena.trim(), 10);

    // Insertar cliente
    const clienteResult = await request
      .input('nombres', sql.VarChar(100), cliente.nombres)
      .input('apellidos', sql.VarChar(100), cliente.apellidos)
      .input('dni', sql.VarChar(20), cliente.dni)
      .input('telefono', sql.VarChar(20), cliente.telefono)
      .input('email', sql.VarChar(150), cliente.email)
      .query(`
        INSERT INTO Clientes (NOMBRES, APELLIDOS, DNI, TELEFONO, EMAIL)
        OUTPUT INSERTED.ID_CLIENTE
        VALUES (@nombres, @apellidos, @dni, @telefono, @email)
      `);

    const idCliente = clienteResult.recordset[0].ID_CLIENTE;

    // Insertar usuario
    await request
      .input('usuario', sql.VarChar(50), usuario.usuario.trim())
      .input('contrasena', sql.VarChar(255), hash)
      .input('id_cliente', sql.Int, idCliente)
      .query(`
        INSERT INTO Usuarios (USUARIO, CONTRASENA, ID_CLIENTE)
        VALUES (@usuario, @contrasena, @id_cliente)
      `);

    await transaction.commit();

    return { idCliente };

  } catch (error) {
    await transaction.rollback();
    throw error;
  }
}

/*VALIDAR LOGIN DE USUARIO (LOGIN(VALIDACIÓN DE CONTRASEÑA CON HASH))
async function loginUsuario(usuario, contrasena) {
  const pool = await db;
  //ELIMINAR
  console.log('Intentando iniciar sesión con:', { usuario});

  //Busca el usuario por su nombre (USUARIO)  
  const result = await pool.request()
    .input('usuario', usuario.trim())
    .query(`
      SELECT * FROM Usuarios WHERE USUARIO = @usuario
    `);

  if (result.recordset.length === 0) {
    return null; //Usuario no existe
  }

  const user = result.recordset[0];

  //Comparar la contraseña ingresada con la almacenada (que está hasheada)
  const passwordValida = await bcrypt.compare(
    contrasena.trim(),
    user.CONTRASENA
  );

  if (!passwordValida) {
    return null; //Contraseña incorrecta
  }

  //Si todo está bien, devolver usuario
  return user;
}*/

// VALIDAR LOGIN DE USUARIO
async function loginUsuario(usuario, contrasena) {

  const pool = await poolPromise;

  const result = await pool.request()
    .input('usuario', sql.VarChar(50), usuario.trim())
    .query(`
      SELECT ID_USUARIO, USUARIO, CONTRASENA, TIPO_USUARIO, ID_CLIENTE, ID_TRABAJADOR
      FROM Usuarios
      WHERE USUARIO = @usuario
    `);

  if (result.recordset.length === 0) {
    return null; // Usuario no existe
  }

  const user = result.recordset[0];

  const passwordValida = await bcrypt.compare(
    contrasena.trim(),
    user.CONTRASENA
  );

  if (!passwordValida) {
    return null; // Contraseña incorrecta
  }

  // ⚠️ Nunca devolver la contraseña
  delete user.CONTRASENA;

  return user;
}

module.exports = {
  registrarClienteYUsuario,
  loginUsuario
};