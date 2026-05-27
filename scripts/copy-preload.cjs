const fs = require("node:fs");
const path = require("node:path");

const source = path.join(__dirname, "..", "electron", "preload", "index.cjs");
const target = path.join(__dirname, "..", "dist-electron", "electron", "preload", "index.cjs");

fs.mkdirSync(path.dirname(target), { recursive: true });
fs.copyFileSync(source, target);
