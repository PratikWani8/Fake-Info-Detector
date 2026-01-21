import express from "express";
import multer from "multer";
import { AnalysisLog } from "../models/AnalysisLog.js";

const router = express.Router();
const upload = multer({ storage: multer.memoryStorage() });

// POST /api/video/analyze
router.post("/analyze", upload.single("file"), async (req, res) => {
  try {
    const { url } = req.body;
    const file = req.file;

    // ----- MOCK LOGIC -----
    const manipulationScore = Math.floor(Math.random() * 50) + 30;
    const isDeepfake = manipulationScore > 60;

    const result = isDeepfake
      ? "Video might be AI-manipulated / deepfake"
      : "Video appears mostly authentic (mock)";
    const explanation = `Mock analysis score: ${manipulationScore}/100.`;
    // ----------------------

    await AnalysisLog.create({
      type: "video",
      inputType: file ? "file" : "url",
      inputValue: url || (file ? file.originalname : "N/A"),
      result,
      meta: {
        manipulationScore,
        explanation
      }
    });

    res.json({
      success: true,
      type: "video",
      result,
      manipulationScore,
      explanation
    });
  } catch (err) {
    console.error("Video analysis error:", err);
    res.status(500).json({ success: false, message: "Server error" });
  }
});

export default router;
