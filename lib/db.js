import mysql from "mysql2/promise";

const config = {
  host: process.env.DB_HOST || "localhost",
  user: process.env.DB_USER || "root",
  password: process.env.DB_PASS || "root",
  database: process.env.DB_NAME || "school_db",
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
};

let pool;
if (!global._mysqlPool) {
  global._mysqlPool = mysql.createPool(config);
}
pool = global._mysqlPool;

export default pool;
