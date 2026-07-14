import { useState } from "react";

import api from "../services/api";

import PdfUploader from "../components/PdfUploader";
import UploadProgress from "../components/UploadProgress";
import ResultCard from "../components/ResultCard";

import {
  Sparkles,
  Trash2,
  Copy,
  LoaderCircle,
  FileText,
} from "lucide-react";

function Summarizer() {
  // ==========================
  // STATE
  // ==========================

  const [text, setText] = useState("");
  const [result, setResult] = useState("");

  const [loading, setLoading] = useState(false);

  const [pdfFile, setPdfFile] = useState(null);
  const [loadingPdf, setLoadingPdf] = useState(false);
  const [progress, setProgress] = useState(0);

  // ==========================
  // RINGKAS TEKS
  // ==========================

  const handleSummarize = async () => {
    if (!text.trim()) {
      alert("Silakan masukkan materi terlebih dahulu.");
      return;
    }

    try {
      setLoading(true);
      setResult("");

      const response = await api.post("/summarize", {
        text,
      });

      setResult(response.data.result);
    } catch (error) {
      console.error(error);
      setResult("Terjadi kesalahan saat menghubungi AI.");
    } finally {
      setLoading(false);
    }
  };

  // ==========================
  // UPLOAD PDF
  // ==========================

  const handlePdfUpload = async () => {
    if (!pdfFile) {
      alert("Silakan pilih PDF terlebih dahulu.");
      return;
    }

    const formData = new FormData();

    formData.append("pdf", pdfFile);

    try {
      setLoadingPdf(true);
      setResult("");

      const response = await api.post(
        "/upload-pdf",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },

          onUploadProgress: (event) => {
            const percent = Math.round(
              (event.loaded * 100) / event.total
            );

            setProgress(percent);
          },
        }
      );

      setResult(response.data.result);
    } catch (error) {
      console.error(error);
      setResult("Gagal mengupload PDF.");
    } finally {
      setLoadingPdf(false);
      setProgress(0);
    }
  };

  // ==========================
  // COPY
  // ==========================

  const handleCopy = async () => {
    if (!result) {
      alert("Belum ada hasil.");
      return;
    }

    try {
      await navigator.clipboard.writeText(result);
      alert("✅ Ringkasan berhasil disalin.");
    } catch (error) {
      console.error(error);
      alert("❌ Gagal menyalin.");
    }
  };

  // ==========================
  // BERSIHKAN
  // ==========================

  const handleClear = () => {
    setText("");
    setResult("");
    setPdfFile(null);
    setProgress(0);
  };

  // ==========================
  // UI
  // ==========================

  return (
    <div className="max-w-5xl mx-auto p-8">

      <h1 className="flex items-center gap-3 text-4xl font-bold mb-2">
        <FileText size={38} />
        Ringkas Materi
      </h1>

      <p className="text-gray-600 mb-8">
        Tempel materi atau upload PDF kemudian ringkas menggunakan AI.
      </p>

      {/* ===================== */}
      {/* Upload PDF */}
      {/* ===================== */}

      <div className="mb-10">

        <PdfUploader onFileSelect={setPdfFile} />

        {pdfFile && (
          <div className="mt-5">

            <p className="font-semibold">
              📄 {pdfFile.name}
            </p>

            <UploadProgress progress={progress} />

            <button
              onClick={handlePdfUpload}
              disabled={loadingPdf}
              className="mt-4 bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-xl"
            >
              {loadingPdf
                ? "Memproses PDF..."
                : "Ringkas PDF"}
            </button>

          </div>
        )}

      </div>

      {/* ===================== */}
      {/* TEXTAREA */}
      {/* ===================== */}

      <textarea
        className="w-full h-64 border rounded-xl p-4 outline-none focus:ring-2 focus:ring-blue-500"
        placeholder="Tempel materi di sini..."
        value={text}
        maxLength={5000}
        onChange={(e) => setText(e.target.value)}
      />

      <div className="flex justify-end mt-2 text-sm text-gray-500">
        {text.length} / 5000 karakter
      </div>

      {/* ===================== */}
      {/* BUTTON */}
      {/* ===================== */}

      <div className="flex gap-4 mt-6">

        <button
          onClick={handleSummarize}
          disabled={loading}
          className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white px-8 py-3 rounded-xl"
        >
          {loading ? (
            <>
              <LoaderCircle className="animate-spin" size={20} />
              Merangkum...
            </>
          ) : (
            <>
              <Sparkles size={20} />
              Ringkas
            </>
          )}
        </button>

        <button
          onClick={handleClear}
          className="flex items-center gap-2 bg-gray-300 hover:bg-gray-400 px-8 py-3 rounded-xl"
        >
          <Trash2 size={20} />
          Bersihkan
        </button>

      </div>

      {/* ===================== */}
      {/* HASIL */}
      {/* ===================== */}

      <div className="mt-10">

        <h2 className="text-2xl font-bold mb-4">
          Hasil Ringkasan
        </h2>

        <ResultCard
          result={result || "Belum ada hasil."}
        />

        <div className="mt-4">

          <button
            onClick={handleCopy}
            className="flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-lg"
          >
            <Copy size={18} />
            Copy Hasil
          </button>

        </div>

      </div>

    </div>
  );
}

export default Summarizer;