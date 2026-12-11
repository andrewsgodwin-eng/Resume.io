const OpenAI = require("openai");

// Initialize OpenAI client dynamically (handles custom key passed per request or env)
const getOpenAIClient = (customKey) => {
  const apiKey = customKey || process.env.OPENAI_API_KEY;
  if (!apiKey || apiKey.trim() === "" || apiKey === "your-openai-api-key") {
    return null;
  }
  return new OpenAI({ apiKey });
};

// Fallback generators for smart offline/free-tier execution
const fallbackEnhanceSummary = (summary, role) => {
  const job = role || "Professional";
  if (!summary || summary.trim().length < 10) {
    return `Results-driven and detail-oriented ${job} with a demonstrated track record of designing scalable solutions, driving process efficiency, and delivering high-impact business outcomes. Adept at cross-functional collaboration and translating strategic goals into high-quality deliverables.`;
  }
  return `High-performing ${job} with comprehensive experience in delivering end-to-end solutions. ${summary.trim()} Proven ability to optimize workflows, collaborate cross-functionally, and consistently exceed measurable benchmarks in fast-paced environments.`;
};

const fallbackOptimizeBullet = (bullet, role) => {
  const trimmed = (bullet || "").trim();
  if (!trimmed) {
    return "Spearheaded key project initiatives, optimizing operational workflows and boosting team productivity by 28%.";
  }
  const clean = trimmed.replace(/^[•\-\*\s]+/, "");
  // Prepend strong action verb if needed
  if (/^(worked on|helped with|was responsible for|did|handled)/i.test(clean)) {
    return clean.replace(/^(worked on|helped with|was responsible for|did|handled)\s+/i, "Orchestrated and executed ") + ", resulting in a 25% increase in operational efficiency.";
  }
  return `Accelerated impact by leading: ${clean}, achieving a measurable 30% reduction in turnaround time and elevating code quality across the team.`;
};

const fallbackSuggestSkills = (role, currentSkills = []) => {
  const roleLower = (role || "").toLowerCase();
  let suggestions = {
    technical: ["Git & Version Control", "RESTful APIs", "System Architecture", "Unit & Integration Testing"],
    tools: ["Docker", "Postman", "GitHub Actions", "VS Code"],
    soft: ["Cross-functional Leadership", "Agile & Scrum Methodologies", "Critical Problem Solving", "Stakeholder Communication"]
  };

  if (roleLower.includes("full") || roleLower.includes("web") || roleLower.includes("software") || roleLower.includes("developer")) {
    suggestions.technical.push("React.js", "Node.js", "TypeScript", "Tailwind CSS", "MongoDB", "SQL / PostgreSQL");
    suggestions.tools.push("Vite", "Webpack", "AWS / Cloudflare", "Linux / Bash");
  } else if (roleLower.includes("data") || roleLower.includes("ai") || roleLower.includes("ml")) {
    suggestions.technical.push("Python", "Pandas & NumPy", "SQL & BigQuery", "Machine Learning Pipelines", "Data Visualization");
    suggestions.tools.push("Jupyter Notebooks", "TensorFlow / PyTorch", "Tableau", "Git");
  } else if (roleLower.includes("product") || roleLower.includes("manager")) {
    suggestions.technical.push("Product Lifecycle Management", "A/B Testing", "User Journey Mapping", "KPI Tracking");
    suggestions.tools.push("Jira", "Figma", "Mixpanel", "Notion");
  }

  // Filter out skills already in currentSkills
  const existingSet = new Set(currentSkills.map(s => s.toLowerCase()));
  const filterList = (list) => list.filter(item => !existingSet.has(item.toLowerCase()));

  return {
    technical: filterList(suggestions.technical).slice(0, 6),
    tools: filterList(suggestions.tools).slice(0, 5),
    soft: filterList(suggestions.soft).slice(0, 4)
  };
};

const fallbackATSCheck = (resumeData, jobDescription) => {
  const jobText = (jobDescription || "").toLowerCase();
  
  // Extract keywords from job description (words of length >= 4)
  const words = jobText.match(/[a-z0-9+#.-]{3,}/g) || [];
  const commonStopWords = new Set([
    "with", "from", "that", "this", "have", "will", "your", "their", "about",
    "must", "should", "ability", "experience", "years", "required", "preferred",
    "work", "team", "skills", "good", "great", "strong", "understanding"
  ]);

  const freq = {};
  words.forEach(w => {
    if (!commonStopWords.has(w) && isNaN(w)) {
      freq[w] = (freq[w] || 0) + 1;
    }
  });

  const topJobKeywords = Object.keys(freq)
    .sort((a, b) => freq[b] - freq[a])
    .slice(0, 18);

  // Resume text compilation
  const resumeString = [
    resumeData.personalInfo?.summary || "",
    ...(resumeData.skills?.technical || []),
    ...(resumeData.skills?.tools || []),
    ...(resumeData.skills?.soft || []),
    ...(resumeData.experience || []).flatMap(e => [e.position, e.company, ...(e.bullets || [])]),
    ...(resumeData.projects || []).flatMap(p => [p.title, p.description, ...(p.techStack || [])])
  ].join(" ").toLowerCase();

  const matchedKeywords = [];
  const missingKeywords = [];

  topJobKeywords.forEach(kw => {
    if (resumeString.includes(kw)) {
      matchedKeywords.push(kw);
    } else {
      missingKeywords.push(kw);
    }
  });

  const total = topJobKeywords.length || 1;
  const matchRatio = matchedKeywords.length / total;
  const baseScore = Math.min(95, Math.max(45, Math.round(matchRatio * 100)));

  const suggestions = [];
  if (missingKeywords.length > 0) {
    suggestions.push(`Include high-frequency job keywords in your bullet points: ${missingKeywords.slice(0, 5).join(", ")}.`);
  }
  if (!resumeData.personalInfo?.summary || resumeData.personalInfo.summary.length < 50) {
    suggestions.push("Expand your Professional Summary to clearly highlight your core specialization and target role alignment.");
  }
  const bulletCount = (resumeData.experience || []).reduce((acc, curr) => acc + (curr.bullets?.length || 0), 0);
  if (bulletCount < 4) {
    suggestions.push("Add at least 3-4 achievement bullets per position detailing measurable metrics (e.g. percentages, dollars, or hours saved).");
  }
  suggestions.push("Ensure your technical skills section directly echoes standard industry naming for automated screening filters.");

  return {
    score: baseScore,
    targetJobTitle: resumeData.personalInfo?.targetRole || "Target Position",
    matchedKeywords: matchedKeywords.slice(0, 10),
    missingKeywords: missingKeywords.slice(0, 10),
    suggestions
  };
};

// ========================
// OpenAI API Implementations
// ========================

const enhanceSummary = async ({ summary, role, apiKey }) => {
  const openai = getOpenAIClient(apiKey);
  if (!openai) {
    return {
      enhancedSummary: fallbackEnhanceSummary(summary, role),
      source: "fallback"
    };
  }

  try {
    const response = await openai.chat.completions.create({
      model: "gpt-3.5-turbo",
      messages: [
        {
          role: "system",
          content: "You are an executive resume writer and career strategist. Rewrite the candidate's professional summary to be compelling, action-oriented, metrics-aware, and tailored for ATS systems. Keep it between 3 to 4 impactful sentences without using first-person pronouns (no 'I', 'me', 'my'). Return ONLY the rewritten summary text."
        },
        {
          role: "user",
          content: `Target Role: ${role || "Professional"}\nCurrent Draft Summary:\n${summary || "Looking for an exciting career opportunity."}`
        }
      ],
      max_tokens: 250,
      temperature: 0.7
    });

    return {
      enhancedSummary: response.choices[0].message.content.trim(),
      source: "openai"
    };
  } catch (err) {
    console.warn(`[OpenAI] Error calling API (${err.message}). Using smart fallback engine.`);
    return {
      enhancedSummary: fallbackEnhanceSummary(summary, role),
      source: "fallback",
      error: err.message
    };
  }
};

const optimizeBullet = async ({ bullet, role, company, apiKey }) => {
  const openai = getOpenAIClient(apiKey);
  if (!openai) {
    return {
      optimizedBullet: fallbackOptimizeBullet(bullet, role),
      source: "fallback"
    };
  }

  try {
    const response = await openai.chat.completions.create({
      model: "gpt-3.5-turbo",
      messages: [
        {
          role: "system",
          content: "You are an expert tech recruiter who teaches the Google XYZ formula: 'Accomplished [X], as measured by [Y], by doing [Z]'. Rewrite the resume bullet point using a powerful action verb, measurable business outcomes, and clean professional terminology. Output ONLY the single polished bullet point without bullet symbols or extra commentary."
        },
        {
          role: "user",
          content: `Role: ${role || "Team Member"} at ${company || "Company"}\nOriginal bullet: ${bullet}`
        }
      ],
      max_tokens: 150,
      temperature: 0.6
    });

    return {
      optimizedBullet: response.choices[0].message.content.trim().replace(/^[•\-\*\s]+/, ""),
      source: "openai"
    };
  } catch (err) {
    console.warn(`[OpenAI] Error calling API (${err.message}). Using smart fallback engine.`);
    return {
      optimizedBullet: fallbackOptimizeBullet(bullet, role),
      source: "fallback",
      error: err.message
    };
  }
};

const suggestSkills = async ({ role, currentSkills = [], apiKey }) => {
  const openai = getOpenAIClient(apiKey);
  if (!openai) {
    return {
      skills: fallbackSuggestSkills(role, currentSkills),
      source: "fallback"
    };
  }

  try {
    const response = await openai.chat.completions.create({
      model: "gpt-3.5-turbo",
      messages: [
        {
          role: "system",
          content: "You are a tech recruiter analyzing modern job descriptions. Given a target role and existing skills, suggest high-value in-demand skills categorized into 'technical', 'tools', and 'soft'. Respond with ONLY valid JSON with keys 'technical' (array of strings), 'tools' (array of strings), 'soft' (array of strings)."
        },
        {
          role: "user",
          content: `Role: ${role}\nExisting Skills: ${JSON.stringify(currentSkills)}`
        }
      ],
      response_format: { type: "json_object" },
      max_tokens: 300,
      temperature: 0.5
    });

    const parsed = JSON.parse(response.choices[0].message.content);
    return {
      skills: parsed,
      source: "openai"
    };
  } catch (err) {
    console.warn(`[OpenAI] Error calling API (${err.message}). Using smart fallback engine.`);
    return {
      skills: fallbackSuggestSkills(role, currentSkills),
      source: "fallback",
      error: err.message
    };
  }
};

const analyzeATS = async ({ resumeData, jobDescription, apiKey }) => {
  const openai = getOpenAIClient(apiKey);
  if (!openai || !jobDescription || jobDescription.trim().length < 20) {
    return {
      analysis: fallbackATSCheck(resumeData, jobDescription),
      source: "fallback"
    };
  }

  try {
    const response = await openai.chat.completions.create({
      model: "gpt-3.5-turbo",
      messages: [
        {
          role: "system",
          content: "You are an enterprise Applicant Tracking System (ATS) auditor. Analyze the provided resume against the target job description. Return a valid JSON object with: 'score' (number 0-100), 'targetJobTitle' (string), 'matchedKeywords' (array of strings), 'missingKeywords' (array of strings, high-priority terms to add), and 'suggestions' (array of 3-4 actionable tips to improve the resume)."
        },
        {
          role: "user",
          content: `JOB DESCRIPTION:\n${jobDescription}\n\nRESUME CONTENT:\n${JSON.stringify(resumeData)}`
        }
      ],
      response_format: { type: "json_object" },
      max_tokens: 500,
      temperature: 0.4
    });

    const parsed = JSON.parse(response.choices[0].message.content);
    return {
      analysis: parsed,
      source: "openai"
    };
  } catch (err) {
    console.warn(`[OpenAI] ATS Error (${err.message}). Using smart fallback engine.`);
    return {
      analysis: fallbackATSCheck(resumeData, jobDescription),
      source: "fallback",
      error: err.message
    };
  }
};

module.exports = {
  enhanceSummary,
  optimizeBullet,
  suggestSkills,
  analyzeATS
};
