const aiService = require("../services/aiService");

// POST /api/ai/enhance-summary
const enhanceSummary = async (req, res) => {
  try {
    const { summary, role, apiKey } = req.body;
    const result = await aiService.enhanceSummary({ summary, role, apiKey });
    return res.json({ success: true, ...result });
  } catch (err) {
    return res.status(500).json({ success: false, error: err.message });
  }
};

// POST /api/ai/optimize-bullet
const optimizeBullet = async (req, res) => {
  try {
    const { bullet, role, company, apiKey } = req.body;
    if (!bullet) {
      return res.status(400).json({ success: false, error: "Bullet text is required" });
    }
    const result = await aiService.optimizeBullet({ bullet, role, company, apiKey });
    return res.json({ success: true, ...result });
  } catch (err) {
    return res.status(500).json({ success: false, error: err.message });
  }
};

// POST /api/ai/suggest-skills
const suggestSkills = async (req, res) => {
  try {
    const { role, currentSkills, apiKey } = req.body;
    const result = await aiService.suggestSkills({ role, currentSkills, apiKey });
    return res.json({ success: true, ...result });
  } catch (err) {
    return res.status(500).json({ success: false, error: err.message });
  }
};

// POST /api/ai/ats-check
const analyzeATS = async (req, res) => {
  try {
    const { resumeData, jobDescription, apiKey } = req.body;
    if (!jobDescription) {
      return res.status(400).json({ success: false, error: "Job description is required for ATS analysis" });
    }
    const result = await aiService.analyzeATS({ resumeData, jobDescription, apiKey });
    return res.json({ success: true, ...result });
  } catch (err) {
    return res.status(500).json({ success: false, error: err.message });
  }
};

module.exports = {
  enhanceSummary,
  optimizeBullet,
  suggestSkills,
  analyzeATS
};
