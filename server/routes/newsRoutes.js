import express from "express";
import multer from "multer";
import axios from "axios";
import { AnalysisLog } from "../models/AnalysisLog.js";

const router = express.Router();
const upload = multer({ storage: multer.memoryStorage() });

router.post("/analyze", upload.single("file"), async (req, res) => {
  try {
    const { url, text } = req.body;
    const file = req.file;

    if (!text && !url && !file) {
      return res.status(400).json({
        success: false,
        message: "Please provide text, URL, or file"
      });
    }

    const apiKey = process.env.NEWSDATA_API_KEY;
    if (!apiKey) {
      throw new Error("NewsData API key not configured");
    }

    let query = text || url || file?.originalname || "news";
    query = query.slice(0, 200); 

    let articles = [];
    try {
      const response = await axios.get("https://newsdata.io/api/1/news", {
        params: {
          apikey: apiKey,
          q: query,
          language: "en"
        },
        timeout: 8000
      });

      if (
        response.data &&
        response.data.status === "success" &&
        Array.isArray(response.data.results)
      ) {
        articles = response.data.results;
      }
    } catch (apiErr) {
      console.error(
        "NewsData API failed:",
        apiErr.response?.data || apiErr.message
      );
    }

    let fakeProbability = 0.75;
    let result = "News is likely misleading / fake";
    let explanation = "No strong confirmation from trusted sources.";

    if (articles.length > 0) {
      fakeProbability = Math.max(0.25, 0.7 - articles.length * 0.05);
      result = "News appears likely credible";
      explanation = `Found ${articles.length} related articles from known news sources.`;
    }

    let inputType = "text";
    let inputValue = text?.slice(0, 200);

    if (file) {
      inputType = "file";
      inputValue = file.originalname;
    } else if (url) {
      inputType = "url";
      inputValue = url;
    }

    await AnalysisLog.create({
      type: "news",
      inputType,
      inputValue,
      result,
      meta: {
        fakeProbability,
        sourcesFound: articles.length,
        explanation
      }
    });

    res.json({
      success: true,
      type: "news",
      result,
      fakeProbability,
      sourcesFound: articles.length,
      explanation
    });

  } catch (err) {
    console.error("News analysis fatal error:", err.message);

    res.status(500).json({
      success: false,
      message: err.message || "News analysis failed"
    });
  }
});

export default router;
