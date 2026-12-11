const express = require("express");
const router = express.Router();
const {
  enhanceSummary,
  optimizeBullet,
  suggestSkills,
  analyzeATS
} = require("../controllers/aiController");

router.post("/enhance-summary", enhanceSummary);
router.post("/optimize-bullet", optimizeBullet);
router.post("/suggest-skills", suggestSkills);
router.post("/ats-check", analyzeATS);

module.exports = router;
