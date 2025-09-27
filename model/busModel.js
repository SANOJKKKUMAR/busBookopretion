const { getDB } = require("../config/db");

async function getAvailableBuses(minPayment) {
  const DB = await getDB();
  const [rows] = await DB.execute("SELECT * FROM busAvailable WHERE payment > ?", [minPayment]);
  return rows;
}

async function createBus(seatAvailable, payment) {
  const DB = await getDB();
  await DB.execute(
    "INSERT INTO busAvailable(seatAvailable, payment) VALUES(?, ?)",
    [seatAvailable, payment]
  );
}

module.exports = { getAvailableBuses, createBus };
