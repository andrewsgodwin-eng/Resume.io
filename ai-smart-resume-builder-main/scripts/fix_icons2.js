const fs = require("fs");
let content = fs.readFileSync("client/src/components/ResumePreview/ModernTemplate.jsx", "utf8");
content = content.replace(/<Linkedin className="w-3 h-3 text-slate-400" \/>/g, '<span className="text-[10px] font-bold text-slate-400">in</span>');
content = content.replace(/<Github className="w-3 h-3 text-slate-400" \/>/g, '<span className="text-[10px] font-bold text-slate-400">git</span>');
fs.writeFileSync("client/src/components/ResumePreview/ModernTemplate.jsx", content, "utf8");
console.log("Replaced icons in ModernTemplate.jsx");
