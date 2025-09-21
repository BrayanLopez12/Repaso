// models/db_conectar.js
// https://www.npmjs.com/package/mysql
import mysql from 'mysql' // o tambien const mysql = require('mysql');

var conectar = mysql.createConnection({
  host     : 'localhost',
  user     : 'root',
  password : 'Alejandro1209',
  database : 'db_empresa'
});

conectar.connect(function(err) {
  if (err) {
    console.error('Error en la conexion: ' + err.stack);
    return;
  }
  console.log('conexion exitosa ID: ' + conectar.threadId);
});

export { conectar }
