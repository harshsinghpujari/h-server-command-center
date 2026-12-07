const fs = require("fs");

function getMemoryMetrics() {

  const data = fs.readFileSync("/proc/meminfo", "utf8");

  const memory = {};

  data.split("\n").forEach((line) => {
     const match = line.match(/^(\w+):\s+(\d+)/);

     if (match) {
      memory[match[1]] = Number(match[2]);
     }
  });

  const total = memory.MemTotal;
  const available = memory.MemAvailable;

  const used = total- available;

  const usagePercentage = Number(
    ((used / total) * 100).toFixed(2)
  );

  return {
    total: total * 1024,
    used: used * 1024,
    available: available * 1024,
    usagePercentage 
  };
  
}

module.exports = {
    getMemoryMetrics
};







