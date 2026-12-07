const { execFileSync } = require("child_process");

function getStorageMetrics() {
    const output = execFileSync(
        "df",
        ["-k", "/data"],
        { encoding: "utf8" }
    );

    const lines = output.trim().split("\n");

    const values = lines[1].trim().split(/\s+/);

    const total = Number(values[1]) * 1024;
    const used = Number(values[2]) * 1024;
    const available = Number(values[3]) * 1024;

    const usagePercentage = Number(
        ((used / total) * 100).toFixed(2)
    );

    return {
        total,
        used,
        available,
        usagePercentage
    };
}

module.exports = {
    getStorageMetrics
};