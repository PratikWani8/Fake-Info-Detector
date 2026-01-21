import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import apiClient from "../apiClient";

const VideoDetect = () => {
  const [file, setFile] = useState(null);
  const [url, setUrl] = useState("");
  const [previewUrl, setPreviewUrl] = useState(null);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleFileChange = (e) => {
    const selected = e.target.files?.[0];
    if (!selected) return;
    setFile(selected);
    setUrl("");
    setPreviewUrl(URL.createObjectURL(selected));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setResult(null);
    setError("");

    if (!file && !url) {
      setError("Please upload a video or paste a video URL.");
      return;
    }

    setLoading(true);
    try {
      const formData = new FormData();
      if (file) formData.append("file", file);
      if (url) formData.append("url", url);

      const { data } = await apiClient.post("/video/analyze", formData, {
        headers: { "Content-Type": "multipart/form-data" }
      });

      setResult(data);

      if (url && !file) {
        setPreviewUrl(url);
      }
    } catch (err) {
      console.error(err);
      setError("Failed to analyze video. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
        className="mb-6"
      >
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">
          Video Detection
        </h1>
        <p className="text-sm sm:text-base text-slate-600 mt-1">
          Upload a video or paste a video URL to estimate if it looks
          AI-manipulated or deepfake. (Mock analysis for now.)
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: 0.1 }}
        className="grid md:grid-cols-2 gap-6 items-start"
      >
        {/* Form */}
        <div className="bg-white rounded-2xl shadow-soft p-5 space-y-4">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Upload video file
              </label>
              <input
                type="file"
                accept="video/*"
                onChange={handleFileChange}
                className="block w-full text-sm text-slate-600
                           file:mr-3 file:py-2 file:px-3
                           file:rounded-full file:border-0
                           file:text-sm file:font-medium
                           file:bg-primary/10 file:text-primary
                           hover:file:bg-primary/20"
              />
              <p className="mt-1 text-xs text-slate-400">
                Supported: MP4, WebM, MOV, etc.
              </p>
            </div>

            <div className="relative">
              <div className="flex items-center gap-3 my-1">
                <div className="h-px flex-1 bg-slate-200" />
                <span className="text-[10px] uppercase tracking-wide text-slate-400">
                  Or
                </span>
                <div className="h-px flex-1 bg-slate-200" />
              </div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Video URL
              </label>
              <input
                type="url"
                placeholder="https://example.com/video.mp4"
                value={url}
                onChange={(e) => {
                  setUrl(e.target.value);
                  if (e.target.value) {
                    setFile(null);
                  }
                }}
                className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/60 focus:border-primary/60 bg-slate-50"
              />
            </div>

            {error && (
              <p className="text-xs text-red-500 bg-red-50 border border-red-100 rounded-lg p-2">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full inline-flex items-center justify-center rounded-full bg-primary text-white text-sm font-medium py-2.5 disabled:opacity-60 disabled:cursor-not-allowed shadow-soft hover:shadow-md transition-shadow"
            >
              {loading ? "Analyzing video..." : "Analyze video"}
            </button>
          </form>
        </div>

        {/* Preview + result */}
        <div className="bg-white rounded-2xl shadow-soft p-5 space-y-4">
          <h2 className="text-sm font-semibold text-slate-800 mb-1">
            Video preview & result
          </h2>

          <div className="rounded-xl border border-dashed border-slate-200 bg-slate-50 flex items-center justify-center h-52 overflow-hidden">
            {previewUrl ? (
              <video
                src={previewUrl}
                controls
                className="h-full w-full object-contain"
              />
            ) : (
              <p className="text-xs sm:text-sm text-slate-400 text-center px-4">
                Video preview will appear here once you upload a file or paste a
                URL.
              </p>
            )}
          </div>

          <AnimatePresence>
            {result && (
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 12 }}
                className="mt-2 rounded-xl border border-slate-100 bg-lightBg p-3 text-sm"
              >
                <p className="font-semibold text-slate-800 mb-1">
                  {result.result}
                </p>
                <p className="text-slate-600 text-xs mb-1">
                  Manipulation score: {result.manipulationScore}/100
                </p>
                <p className="text-slate-500 text-xs">
                  {result.explanation}
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
};

export default VideoDetect;
