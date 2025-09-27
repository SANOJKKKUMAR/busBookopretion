const mysql = require("mysql2/promise");

async function initDB() {
  const DB = await mysql.createConnection({
    user: "root",
    host: "localhost",
    password: "Sanoj@500r7",
  });

  await DB.execute("CREATE DATABASE IF NOT EXISTS BusBookuser");
  await DB.changeUser({ database: "BusBookuser" });

  await DB.execute(`
    CREATE TABLE IF NOT EXISTS Users (
      id INT AUTO_INCREMENT PRIMARY KEY,
      name VARCHAR(40),
      email VARCHAR(50) UNIQUE
    )
  `);

  await DB.execute(`
    CREATE TABLE IF NOT EXISTS busAvailable (
      id INT AUTO_INCREMENT PRIMARY KEY,
      seatAvailable INT,
      payment DECIMAL(10,2)
    )
  `);

  console.log("✅ Database & Tables ready");
  return DB;
}

async function getDB() {
  return mysql.createConnection({
    user: "root",
    host: "localhost",
    password: "Sanoj@500r7",
    database: "BusBookuser",
  });
}

module.exports = { initDB, getDB };
