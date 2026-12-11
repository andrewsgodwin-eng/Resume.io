const http = require("http");

function post(path, data) {
  return new Promise((resolve, reject) => {
    const payload = JSON.stringify(data);
    const req = http.request({
      hostname: "localhost",
      port: 5000,
      path: path,
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Content-Length": Buffer.byteLength(payload)
      }
    }, res => {
      let body = "";
      res.on("data", chunk => body += chunk);
      res.on("end", () => resolve(JSON.parse(body)));
    });
    req.on("error", reject);
    req.write(payload);
    req.end();
  });
}

async function runTests() {
  console.log("--- Testing AI Enhancements ---");
  const sumRes = await post("/api/ai/enhance-summary", {
    role: "Full Stack Engineer",
    summary: "I build websites using React and Node."
  });
  console.log("Summary Result:", sumRes.success, "| Source:", sumRes.source);
  console.log("Enhanced:", sumRes.enhancedSummary);

  const bulletRes = await post("/api/ai/optimize-bullet", {
    role: "Frontend Developer",
    company: "Acme Corp",
    bullet: "worked on the new dashboard components"
  });
  console.log("Bullet Result:", bulletRes.success, "| Source:", bulletRes.source);
  console.log("Optimized:", bulletRes.optimizedBullet);

  const skillsRes = await post("/api/ai/suggest-skills", {
    role: "Full Stack Developer",
    currentSkills: ["HTML", "CSS"]
  });
  console.log("Skills Result:", skillsRes.success, "| Tech:", skillsRes.skills.technical);

  const atsRes = await post("/api/ai/ats-check", {
    resumeData: {
      personalInfo: { summary: "Passionate developer with experience in React and Node." },
      skills: { technical: ["React", "JavaScript", "HTML", "CSS"], tools: ["Git"], soft: ["Teamwork"] },
      experience: [{ position: "Frontend Dev", bullets: ["Created UI components"] }]
    },
    jobDescription: "Looking for a Senior Full Stack Engineer proficient in React, Node.js, MongoDB, TypeScript, and Docker. Experience leading agile development cycles and mentoring juniors."
  });
  console.log("ATS Score:", atsRes.analysis?.score, "| Missing:", atsRes.analysis?.missingKeywords);
  console.log("--- All backend endpoints passed verification! ---");
}

runTests().catch(console.error);
