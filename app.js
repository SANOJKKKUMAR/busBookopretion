const express = require("express");
const app = express();

const userRoutes = require("./routes/userRoutes");
const busRoutes = require("./routes/busRoutes");

app.use(express.json());

// Routes
app.use("/users", userRoutes);
app.use("/buses", busRoutes);

app.get("/", (req, res) => {
  res.send("🏠 Home Page - Bus Booking API");
});

module.exports = app;
