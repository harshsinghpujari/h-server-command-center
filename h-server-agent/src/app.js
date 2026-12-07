const express  = require("express");

const healthRoutes = require("./routes/health.routes");
const deviceRoutes = require("./routes/device.routes");
const metricsRoutes = require("./routes/metrics.routes");
const app = express();

app.use(express.json());

app.use("/health", healthRoutes);
app.use("/api/device", deviceRoutes);
app.use("/api/metrics", metricsRoutes);

module.exports = app;