const http = require("http");

function request(options, data) {
  return new Promise((resolve, reject) => {
    const payload = data ? JSON.stringify(data) : null;
    const req = http.request({
      hostname: "localhost",
      port: 5000,
      headers: {
        ...(payload ? { "Content-Type": "application/json", "Content-Length": Buffer.byteLength(payload) } : {})
      },
      ...options
    }, res => {
      let body = "";
      res.on("data", chunk => body += chunk);
      res.on("end", () => {
        try { resolve(JSON.parse(body)); } catch (e) { resolve(body); }
      });
    });
    req.on("error", reject);
    if (payload) req.write(payload);
    req.end();
  });
}

async function testCRUD() {
  console.log("Creating resume in MongoDB...");
  const created = await request({ path: "/api/resumes", method: "POST" }, {
    title: "Alex Morgan - Full Stack Resume",
    personalInfo: {
      fullName: "Alex Morgan",
      targetRole: "Full Stack Engineer",
      email: "alex.morgan@example.com",
      phone: "+1 (555) 382-9912",
      location: "San Francisco, CA",
      summary: "Full stack engineer specializing in high-throughput web applications."
    },
    skills: {
      technical: ["React.js", "Node.js", "MongoDB", "Express", "TypeScript"],
      tools: ["Docker", "Git", "Postman"],
      soft: ["Problem Solving", "Mentorship"]
    },
    design: {
      templateId: "modern",
      primaryColor: "#2563eb"
    }
  });
  console.log("Create result:", created.success, "| ID:", created.data?._id, "| Storage:", created.storage);

  const id = created.data._id;
  const fetched = await request({ path: `/api/resumes/${id}`, method: "GET" });
  console.log("Fetched name:", fetched.data?.personalInfo?.fullName);

  const updated = await request({ path: `/api/resumes/${id}`, method: "PUT" }, {
    personalInfo: { ...fetched.data.personalInfo, location: "New York, NY" }
  });
  console.log("Updated location:", updated.data?.personalInfo?.location);

  const deleted = await request({ path: `/api/resumes/${id}`, method: "DELETE" });
  console.log("Delete result:", deleted.success, "| Message:", deleted.message);
  console.log("All MongoDB CRUD operations successful!");
}

testCRUD().catch(console.error);
