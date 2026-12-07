const express = require("express");
const os = require("os");

const router = express.Router();

router.get("/", (req, res) => {

  const deviceInfo = {
        name: "H-Server",
        hostname: os.hostname(),
        platform: os.platform(),
        architecture: os.arch(),
        osRelease: os.release(),
        agent: "h-server-agent"
    };

  res.status(200).json({
    device: deviceInfo
  });
  
});

module.exports = router;