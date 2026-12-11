const fs = require("fs");
const path = require("path");

function fixEncoding(dir) {
  const files = fs.readdirSync(dir, { withFileTypes: true });
  for (const f of files) {
    const p = path.join(dir, f.name);
    if (f.isDirectory()) {
      if (f.name !== "node_modules" && f.name !== "dist") {
        fixEncoding(p);
      }
    } else if (/\.(jsx?|tsx?|html|css|json)$/i.test(f.name)) {
      const raw = fs.readFileSync(p);
      let text;
      if (raw.length >= 2 && raw[0] === 0xff && raw[1] === 0xfe) {
        text = raw.slice(2).toString("utf16le");
      } else {
        text = raw.toString("utf8");
      }
      fs.writeFileSync(p, text, { encoding: "utf8" });
    }
  }
}

fixEncoding("client/src");
console.log("All client/src files normalized to strict UTF-8!");
