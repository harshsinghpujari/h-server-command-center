const express = require("express");

const { getMemoryMetrics } = require("../services/memory.service");
const { getStorageMetrics } = require("../services/storage.service");

const router = express.Router();

router.get("/", (req, res) => {
  try {
    
    const memory = getMemoryMetrics();
    const storage = getStorageMetrics();

    res.status(200).json({
      timestamp: new Date().toISOString(),
      memory,
      storage
    });

  } catch (error) {
    console.error("Metrics collection failed:", error.message);

    res.status(500).json({
        error: "Failed to collect system metrics"
    });
  }
});

module.exports = router;