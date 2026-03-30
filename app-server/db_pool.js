const mysql = require('mysql2/promise');

const pool = mysql.createPool({
    host: 'localhost',
    user: 'root',
    password: '', 
    database: 'cafe', // แก้เป็นชื่อ database ของคุณ
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

module.exports = pool;