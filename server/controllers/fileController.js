const fs = require("fs");

const { extractTextFromPDF } = require("../services/pdfService");
const { summarize } = require("../services/groqService");

const uploadPDF = async (req, res) => {
  try {

    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "File PDF belum dipilih.",
      });
    }

    // Ambil path file
    const filePath = req.file.path;

    // Ekstrak isi PDF
    const pdfText = await extractTextFromPDF(filePath);

    // Kirim ke AI
    const summary = await summarize(pdfText);

    // Hapus file setelah diproses
    fs.unlinkSync(filePath);

    return res.json({
      success: true,
      result: summary,
    });

  } catch (error) {

    console.error(error);

    return res.status(500).json({
      success: false,
      message: "Gagal memproses PDF.",
    });

  }
};

module.exports = {
  uploadPDF,
};