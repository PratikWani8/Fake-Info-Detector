import express from "express";
import multer from "multer";
import { AnalysisLog } from "../models/AnalysisLog.js";

const router = express.Router();
const upload = multer({ storage: multer.memoryStorage() });

// POST /api/image/analyze
router.post("/analyze", upload.single("file"), async (req, res) => {
  try {
    const { url } = req.body;
    const file = req.file;

    // ----- MOCK LOGIC (replace with real ML later) -----
    const confidence = Math.floor(Math.random() * 40) + 60; // 60–99
    const isAIGenerated = Math.random() > 0.5;

    const result = isAIGenerated
      ? "Likely AI-generated image"
      : "Likely real/unaltered image";

    const explanation = isAIGenerated
      ? "Detected patterns similar to AI-generated images. (Mock response)"
      : "No strong indicators of AI generation detected. (Mock response)";
    // ---------------------------------------------------

    await AnalysisLog.create({
      type: "image",
      inputType: file ? "file" : "url",
      inputValue: url || (file ? file.originalname : "N/A"),
      result,
      meta: {
        confidence,
        explanation
      }
    });

    res.json({
      success: true,
      type: "image",
      result,
      confidence,
      explanation
    });
  } catch (err) {
    console.error("Image analysis error:", err);
    res.status(500).json({ success: false, message: "Server error" });
  }
});

export default router;
