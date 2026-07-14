const express = require("express");
const router = express.Router();

const upload = require("../middleware/uploadMiddleware");
const { uploadPDF } = require("../controllers/fileController");

// Upload dan ringkas PDF
router.post("/upload-pdf", upload.single("pdf"), uploadPDF);

module.exports = router;