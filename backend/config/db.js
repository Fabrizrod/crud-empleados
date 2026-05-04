const mysql = require('mysql2');

// Creamos un "pool" de conexiones hacia tu XAMPP
const pool = mysql.createPool({
    host: 'localhost',
    user: 'root', // El usuario por defecto de XAMPP
    password: '', // XAMPP normalmente no tiene contraseña
    database: 'db_empresa' // La base de datos que creamos para la práctica
});

const promisePool = pool.promise();

promisePool.getConnection()
    .then(connection => {
        console.log('Conexión exitosa a la base de datos MySQL');
        connection.release();
    })
    .catch(err => {
        console.error('Error conectando a la base de datos:', err.message);
    });

module.exports = promisePool;