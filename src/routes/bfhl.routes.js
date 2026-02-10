const express = require("express");
const bfhlController = require("../controllers/bfhl.controller");
const { validateBFHLRequest } = require("../utils/validators");

const router = express.Router();

router.post("/", validateBFHLRequest, bfhlController.handleBFHL);

module.exports = router;
