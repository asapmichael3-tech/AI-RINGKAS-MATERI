const { summarize } = require("../services/groqService");

async function summarizeText(req, res) {
  try {
    const { text } = req.body;

    // Validasi input
    if (!text || text.trim() === "") {
      return res.status(400).json({
        success: false,
        message: "Teks tidak boleh kosong.",
      });
    }

    // Meminta ringkasan ke Groq
    const result = await summarize(text);

    return res.json({
      success: true,
      result,
    });

  } catch (error) {
    console.error("Error AI:", error);

    return res.status(500).json({
      success: false,
      message: "Terjadi kesalahan pada server.",
    });
  }
}

module.exports = {
  summarizeText,
};