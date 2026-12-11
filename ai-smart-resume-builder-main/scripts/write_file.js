const fs = require("fs"); const target = process.argv[2]; const content = Buffer.from(process.argv[3], "base64").toString("utf8"); fs.writeFileSync(target, content); console.log("Wrote " + target);
