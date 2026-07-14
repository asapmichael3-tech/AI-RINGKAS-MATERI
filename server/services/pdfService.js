const fs = require("fs");
const pdf = require("pdf-parse");

async function extractTextFromPDF(filePath) {
  try {
    // Membaca file PDF
    const dataBuffer = fs.readFileSync(filePath);

    // Mengekstrak isi PDF
    const data = await pdf(dataBuffer);

    // Mengembalikan teks
    return data.text;

  } catch (error) {
    console.error("PDF Error:", error);
    throw error;
  }
}

module.exports = {
  extractTextFromPDF,
};