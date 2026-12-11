import axios from "axios";

const API_BASE = "http://localhost:5000/api";

export const api = {
  // Resumes
  getResumes: async () => {
    const res = await axios.get(`${API_BASE}/resumes`);
    return res.data;
  },
  getResumeById: async (id) => {
    const res = await axios.get(`${API_BASE}/resumes/${id}`);
    return res.data;
  },
  createResume: async (data) => {
    const res = await axios.post(`${API_BASE}/resumes`, data);
    return res.data;
  },
  updateResume: async (id, data) => {
    const res = await axios.put(`${API_BASE}/resumes/${id}`, data);
    return res.data;
  },
  deleteResume: async (id) => {
    const res = await axios.delete(`${API_BASE}/resumes/${id}`);
    return res.data;
  },

  // AI Services
  enhanceSummary: async (summary, role, apiKey) => {
    const res = await axios.post(`${API_BASE}/ai/enhance-summary`, { summary, role, apiKey });
    return res.data;
  },
  optimizeBullet: async (bullet, role, company, apiKey) => {
    const res = await axios.post(`${API_BASE}/ai/optimize-bullet`, { bullet, role, company, apiKey });
    return res.data;
  },
  suggestSkills: async (role, currentSkills, apiKey) => {
    const res = await axios.post(`${API_BASE}/ai/suggest-skills`, { role, currentSkills, apiKey });
    return res.data;
  },
  checkATS: async (resumeData, jobDescription, apiKey) => {
    const res = await axios.post(`${API_BASE}/ai/ats-check`, { resumeData, jobDescription, apiKey });
    return res.data;
  },

  // Health
  checkHealth: async () => {
    const res = await axios.get(`${API_BASE}/health`);
    return res.data;
  }
};
