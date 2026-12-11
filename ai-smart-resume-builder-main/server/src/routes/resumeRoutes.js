const express = require("express");
const router = express.Router();
const {
  getResumes,
  getResumeById,
  createResume,
  updateResume,
  deleteResume
} = require("../controllers/resumeController");

router.route("/")
  .get(getResumes)
  .post(createResume);

router.route("/:id")
  .get(getResumeById)
  .put(updateResume)
  .delete(deleteResume);

module.exports = router;
