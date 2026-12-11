const http = require("http");

async function runEndToEndChecks() {
  console.log("=== RUNNING FULL-STACK VERIFICATION ===");
  
  // 1. Verify Backend Health
  const health = await new Promise((resolve, reject) => {
    http.get("http://localhost:5000/api/health", res => {
      let data = "";
      res.on("data", c => data += c);
      res.on("end", () => resolve(JSON.parse(data)));
    }).on("error", reject);
  });
  console.log("1. Backend API Health Check:", health.status, "| MongoDB:", health.database);
  if (health.status !== "ok" || health.database !== "connected") {
    throw new Error("Backend health check failed");
  }

  // 2. Verify Frontend Assets
  const clientHtml = await new Promise((resolve, reject) => {
    http.get("http://localhost:5173/", res => {
      let data = "";
      res.on("data", c => data += c);
      res.on("end", () => resolve(data));
    }).on("error", reject);
  });
  console.log("2. Frontend Dev Server Loaded HTML length:", clientHtml.length, "| Contains root:", clientHtml.includes('id="root"'));
  if (!clientHtml.includes('id="root"')) {
    throw new Error("Frontend root div not found");
  }

  // 3. Test AI Bullet Optimizer Endpoint
  const bulletRes = await new Promise((resolve, reject) => {
    const postData = JSON.stringify({
      role: "Lead Full Stack Engineer",
      company: "Stripe",
      bullet: "built real-time payments pipeline"
    });
    const req = http.request({
      hostname: "localhost",
      port: 5000,
      path: "/api/ai/optimize-bullet",
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Content-Length": Buffer.byteLength(postData)
      }
    }, res => {
      let data = "";
      res.on("data", c => data += c);
      res.on("end", () => resolve(JSON.parse(data)));
    });
    req.on("error", reject);
    req.write(postData);
    req.end();
  });
  console.log("3. AI Bullet Optimizer Output:", bulletRes.optimizedBullet);

  // 4. Test ATS Scan Engine
  const atsRes = await new Promise((resolve, reject) => {
    const postData = JSON.stringify({
      resumeData: {
        personalInfo: { summary: "Senior Full Stack Engineer with expertise in Node.js, React, and MongoDB." },
        skills: { technical: ["React", "Node.js", "MongoDB", "Express", "TypeScript"] }
      },
      jobDescription: "We are seeking a Senior Full Stack Engineer experienced with React, Node.js, MongoDB, Kubernetes, and Microservices."
    });
    const req = http.request({
      hostname: "localhost",
      port: 5000,
      path: "/api/ai/ats-check",
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Content-Length": Buffer.byteLength(postData)
      }
    }, res => {
      let data = "";
      res.on("data", c => data += c);
      res.on("end", () => resolve(JSON.parse(data)));
    });
    req.on("error", reject);
    req.write(postData);
    req.end();
  });
  console.log("4. ATS Scorer: Score:", atsRes.analysis.score, "% | Matched:", atsRes.analysis.matchedKeywords);

  console.log("=== ALL SYSTEM CHECKS PASSED SUCCESSFULLY ===");
}

runEndToEndChecks().catch(err => {
  console.error("Test failed:", err);
  process.exit(1);
});
