const Bus = require("../model/busModel");

async function getBuses(req, res) {
  try {
    const buses = await Bus.getAvailableBuses(4); // default payment > 4
    res.json(buses);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

async function addBus(req, res) {
  try {
    const { seatAvailable, payment } = req.body;
    await Bus.createBus(seatAvailable, payment);
    res.send("✅ Bus data inserted successfully");
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

module.exports = { getBuses, addBus };
