const User = require("../model/userModel");

async function getUsers(req, res) {
  try {
    const users = await User.getAllUsers();
    res.json(users);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

async function addUser(req, res) {
  try {
    const { name, email } = req.body;
    await User.createUser(name, email);
    res.send("✅ User inserted successfully");
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

module.exports = { getUsers, addUser };
