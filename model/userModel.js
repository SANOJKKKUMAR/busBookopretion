const { getDB } = require("../config/db");

async function getAllUsers() {
  const DB = await getDB();
  const [rows] = await DB.execute("SELECT * FROM Users");
  return rows;
}

async function createUser(name, email) {
  const DB = await getDB();
  await DB.execute("INSERT INTO Users(name, email) VALUES(?, ?)", [name, email]);
}

module.exports = { getAllUsers, createUser };
