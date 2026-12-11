const Resume = require("../models/Resume");
const { getStatus } = require("../config/db");

// In-memory store fallback if MongoDB is not reachable
const memoryStore = new Map();

// Helper to check DB readiness
const useDatabase = () => getStatus();

// GET /api/resumes
const getResumes = async (req, res) => {
  try {
    if (useDatabase()) {
      const resumes = await Resume.find().sort({ updatedAt: -1 });
      return res.json({ success: true, data: resumes, storage: "mongodb" });
    } else {
      const resumes = Array.from(memoryStore.values()).sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt));
      return res.json({ success: true, data: resumes, storage: "memory" });
    }
  } catch (err) {
    return res.status(500).json({ success: false, error: err.message });
  }
};

// GET /api/resumes/:id
const getResumeById = async (req, res) => {
  try {
    const { id } = req.params;
    if (useDatabase()) {
      const resume = await Resume.findById(id);
      if (!resume) return res.status(404).json({ success: false, error: "Resume not found" });
      return res.json({ success: true, data: resume, storage: "mongodb" });
    } else {
      const resume = memoryStore.get(id);
      if (!resume) return res.status(404).json({ success: false, error: "Resume not found" });
      return res.json({ success: true, data: resume, storage: "memory" });
    }
  } catch (err) {
    return res.status(500).json({ success: false, error: err.message });
  }
};

// POST /api/resumes
const createResume = async (req, res) => {
  try {
    const resumeData = req.body;
    if (useDatabase()) {
      const newResume = await Resume.create(resumeData);
      return res.status(201).json({ success: true, data: newResume, storage: "mongodb" });
    } else {
      const mockId = "mem_" + Date.now();
      const newResume = {
        _id: mockId,
        ...resumeData,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };
      memoryStore.set(mockId, newResume);
      return res.status(201).json({ success: true, data: newResume, storage: "memory" });
    }
  } catch (err) {
    return res.status(400).json({ success: false, error: err.message });
  }
};

// PUT /api/resumes/:id
const updateResume = async (req, res) => {
  try {
    const { id } = req.params;
    const updateData = req.body;
    if (useDatabase()) {
      const updated = await Resume.findByIdAndUpdate(id, updateData, { new: true, runValidators: true });
      if (!updated) return res.status(404).json({ success: false, error: "Resume not found" });
      return res.json({ success: true, data: updated, storage: "mongodb" });
    } else {
      if (!memoryStore.has(id)) {
        return res.status(404).json({ success: false, error: "Resume not found" });
      }
      const existing = memoryStore.get(id);
      const updated = {
        ...existing,
        ...updateData,
        updatedAt: new Date().toISOString()
      };
      memoryStore.set(id, updated);
      return res.json({ success: true, data: updated, storage: "memory" });
    }
  } catch (err) {
    return res.status(400).json({ success: false, error: err.message });
  }
};

// DELETE /api/resumes/:id
const deleteResume = async (req, res) => {
  try {
    const { id } = req.params;
    if (useDatabase()) {
      const deleted = await Resume.findByIdAndDelete(id);
      if (!deleted) return res.status(404).json({ success: false, error: "Resume not found" });
      return res.json({ success: true, message: "Resume deleted successfully" });
    } else {
      if (!memoryStore.has(id)) {
        return res.status(404).json({ success: false, error: "Resume not found" });
      }
      memoryStore.delete(id);
      return res.json({ success: true, message: "Resume deleted successfully" });
    }
  } catch (err) {
    return res.status(500).json({ success: false, error: err.message });
  }
};

module.exports = {
  getResumes,
  getResumeById,
  createResume,
  updateResume,
  deleteResume
};
