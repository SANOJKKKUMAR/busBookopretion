const express = require("express");
const router = express.Router();
const busController = require("../controller/busController");

router.get("/", busController.getBuses);
router.post("/", busController.addBus);

module.exports = router;
