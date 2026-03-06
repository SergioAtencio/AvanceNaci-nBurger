const bcrypt = require('bcrypt');
const { poolPromise, sql } = require('../db');

async function initAdmin() {
    try {
        const pool = await poolPromise;

        const result = await pool.request().query(`
            SELECT * FROM Usuarios WHERE USUARIO = 'admin'
        `);

        if (result.recordset.length > 0) {
            console.log('Usuario administrador (Principal) ya existe');
            return;
        }

        console.log('Creando usuario administrador...');

        const hash = await bcrypt.hash('NacionAdmin', 10);

        const trabajador = await pool.request().query(`
            INSERT INTO Trabajadores 
            (NOMBRES, APELLIDOS, DNI, TELEFONO, EMAIL, ID_CARGO, ID_HORARIO)
            OUTPUT INSERTED.ID_TRABAJADOR
            VALUES ('Administrador', 'Administrador', '00000000', '999999999', 'sergiomarceloatencio@gmail.com', 1, 1)
        `);

        const idTrabajador = trabajador.recordset[0].ID_TRABAJADOR;

        await pool.request().query(`
            INSERT INTO Usuarios (USUARIO, CONTRASENA, ID_TRABAJADOR, TIPO_USUARIO)
            VALUES ('admin', '${hash}', ${idTrabajador}, 'admin')
        `);

        console.log('Usuario administrador creado con éxito');

    } catch (error) {
        console.error('Error creando admin:', error);
    }
}

module.exports = initAdmin;