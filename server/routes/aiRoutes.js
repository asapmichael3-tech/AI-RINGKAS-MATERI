const express = require("express");
const router = express.Router();

const { summarizeText } = require("../controllers/aiController");

// Endpoint untuk meringkas materi
router.post("/summarize", summarizeText);

module.exports = router;