import mongoose from "mongoose";

const AnalysisLogSchema = new mongoose.Schema(
  {
    type: {
      type: String,
      enum: ["image", "video", "news"],
      required: true
    },
    inputType: {
      type: String,
      enum: ["file", "url", "text"],
      required: true
    },
    inputValue: {
      type: String
    },
    result: {
      type: String,
      required: true
    },
    meta: {
      type: mongoose.Schema.Types.Mixed
    }
  },
  { timestamps: true }
);

export const AnalysisLog = mongoose.model("AnalysisLog", AnalysisLogSchema);
