const fs = require("fs");
const path = require("path");

function checkJiti() {
  const p = "client/node_modules/jiti/dist/jiti.js";
  if (fs.existsSync(p)) {
    const raw = fs.readFileSync(p);
    console.log("jiti length:", raw.length);
  }
}
checkJiti();
