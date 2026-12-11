const fs = require("fs");
let content = fs.readFileSync("client/src/components/ResumePreview/ModernTemplate.jsx", "utf8");
content = content.replace('Linkedin, Github, ', '');
fs.writeFileSync("client/src/components/ResumePreview/ModernTemplate.jsx", content, "utf8");
console.log("Updated ModernTemplate.jsx exports");
