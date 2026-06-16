const express = require("express");

const {
  analyzeProfile,
  getProfiles,
  getSingleProfile,
} = require("../controllers/githubController");

const router = express.Router();

router.post("/:username", analyzeProfile);

router.put("/:username/refresh", analyzeProfile);

router.get("/", getProfiles);

router.get("/:username", getSingleProfile);

module.exports = router;