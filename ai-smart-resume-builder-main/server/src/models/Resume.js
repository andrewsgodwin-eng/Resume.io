const mongoose = require("mongoose");

const ExperienceSchema = new mongoose.Schema({
  company: { type: String, default: "" },
  position: { type: String, default: "" },
  location: { type: String, default: "" },
  startDate: { type: String, default: "" },
  endDate: { type: String, default: "" },
  current: { type: Boolean, default: false },
  bullets: [{ type: String }]
}, { _id: false });

const EducationSchema = new mongoose.Schema({
  institution: { type: String, default: "" },
  degree: { type: String, default: "" },
  field: { type: String, default: "" },
  location: { type: String, default: "" },
  startDate: { type: String, default: "" },
  endDate: { type: String, default: "" },
  gpa: { type: String, default: "" },
  honors: { type: String, default: "" }
}, { _id: false });

const ProjectSchema = new mongoose.Schema({
  title: { type: String, default: "" },
  description: { type: String, default: "" },
  techStack: [{ type: String }],
  githubUrl: { type: String, default: "" },
  liveUrl: { type: String, default: "" },
  highlights: [{ type: String }]
}, { _id: false });

const CertificationSchema = new mongoose.Schema({
  name: { type: String, default: "" },
  issuer: { type: String, default: "" },
  date: { type: String, default: "" },
  url: { type: String, default: "" }
}, { _id: false });

const ResumeSchema = new mongoose.Schema({
  title: {
    type: String,
    default: "Untitled Resume",
    required: true
  },
  personalInfo: {
    fullName: { type: String, default: "" },
    targetRole: { type: String, default: "" },
    email: { type: String, default: "" },
    phone: { type: String, default: "" },
    location: { type: String, default: "" },
    website: { type: String, default: "" },
    linkedin: { type: String, default: "" },
    github: { type: String, default: "" },
    summary: { type: String, default: "" }
  },
  experience: [ExperienceSchema],
  education: [EducationSchema],
  skills: {
    technical: [{ type: String }],
    tools: [{ type: String }],
    soft: [{ type: String }]
  },
  projects: [ProjectSchema],
  certifications: [CertificationSchema],
  customSections: [{
    title: { type: String },
    items: [{ type: String }]
  }],
  design: {
    templateId: { type: String, default: "modern" }, // modern, executive, tech, creative
    primaryColor: { type: String, default: "#2563eb" },
    fontFamily: { type: String, default: "Inter" },
    spacing: { type: String, default: "normal" }
  },
  atsAnalysis: {
    score: { type: Number, default: 0 },
    matchedKeywords: [{ type: String }],
    missingKeywords: [{ type: String }],
    suggestions: [{ type: String }],
    targetJobTitle: { type: String, default: "" }
  }
}, {
  timestamps: true
});

module.exports = mongoose.model("Resume", ResumeSchema);
