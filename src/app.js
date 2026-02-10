const express = require("express");

const bfhlRoutes = require("./routes/bfhl.routes");
const healthRoutes = require("./routes/health.routes");
const errorHandler = require("./middlewares/errorHandler");

const app = express();

//MiddleWare
app.use(express.json());

//Health Route
app.use("/health", healthRoutes);

//BFHL Route
app.use("/bfhl", bfhlRoutes);

//Error Handler
app.use(errorHandler);

module.exports = app;
