const express = require("express");
const cors = require("cors");
require("dotenv").config();

const aiRoutes = require("./routes/aiRoutes");
const fileRoutes = require("./routes/fileRoutes");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api", aiRoutes);
app.use("/api", fileRoutes);

// Route utama
app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "🚀 AI Academic Assistant Backend Berjalan!"
  });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server berjalan di http://localhost:${PORT}`);
});