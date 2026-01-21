import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import apiClient from "../apiClient";

const NewsDetect = () => {
  const [file, setFile] = useState(null);
  const [url, setUrl] = useState("");
  const [text, setText] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleFileChange = (e) => {
    const selected = e.target.files?.[0];
    if (!selected) return;
    setFile(selected);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setResult(null);
    setError("");

    if (!file && !url && !text.trim()) {
      setError("Please upload a file, paste a URL, or enter article text.");
      return;
    }

    setLoading(true);
    try {
      const formData = new FormData();
      if (file) formData.append("file", file);
      if (url) formData.append("url", url);
      if (text.trim()) formData.append("text", text.trim());

      const { data } = await apiClient.post("/news/analyze", formData, {
        headers: { "Content-Type": "multipart/form-data" }
      });

      setResult(data);
    } catch (err) {
      console.error(err);
      setError("Failed to analyze news. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
        className="mb-6"
      >
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">
          News Detection
        </h1>
        <p className="text-sm sm:text-base text-slate-600 mt-1">
          Check if an article looks misleading or fake. Upload a document,
          paste a link, or enter the text directly. (Mock analysis for now.)
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: 0.1 }}
        className="grid lg:grid-cols-[2fr,1.4fr] gap-6 items-start"
      >
        {/* Inputs */}
        <div className="bg-white rounded-2xl shadow-soft p-5 space-y-4">
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* File upload */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Upload article file (PDF or text)
              </label>
              <input
                type="file"
                accept=".pdf,.txt,.doc,.docx"
                onChange={handleFileChange}
                className="block w-full text-sm text-slate-600
                           file:mr-3 file:py-2 file:px-3
                           file:rounded-full file:border-0
                           file:text-sm file:font-medium
                           file:bg-primary/10 file:text-primary
                           hover:file:bg-primary/20"
              />
            </div>

            {/* URL */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Article URL
              </label>
              <input
                type="url"
                placeholder="https://example.com/news-article"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/60 focus:border-primary/60 bg-slate-50"
              />
            </div>

            {/* Text area */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Article text
              </label>
              <textarea
                rows={7}
                placeholder="Paste the full article text here..."
                value={text}
                onChange={(e) => setText(e.target.value)}
                className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/60 focus:border-primary/60 bg-slate-50 resize-none"
              />
              <p className="mt-1 text-[11px] text-slate-400 text-right">
                {text.length} characters
              </p>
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
              {loading ? "Analyzing news..." : "Analyze news"}
            </button>
          </form>
        </div>

        {/* Animated result */}
        <div className="bg-white rounded-2xl shadow-soft p-5 space-y-4">
          <h2 className="text-sm font-semibold text-slate-800 mb-1">
            Result
          </h2>
          <AnimatePresence>
            {result ? (
              <motion.div
                key="news-result"
                initial={{ opacity: 0, y: 14, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 14, scale: 0.98 }}
                transition={{ duration: 0.35 }}
                className="rounded-xl border border-slate-100 bg-lightBg p-4 text-sm"
              >
                <div className="flex items-center justify-between mb-2">
                  <p className="font-semibold text-slate-800">
                    {result.result}
                  </p>
                  <span
                    className={`text-xs px-2 py-1 rounded-full ${
                      result.fakeProbability > 0.55
                        ? "bg-red-100 text-red-600"
                        : "bg-emerald-100 text-emerald-600"
                    }`}
                  >
                    Fake probability:{" "}
                    {(result.fakeProbability * 100).toFixed(1)}%
                  </span>
                </div>
                <p className="text-xs text-slate-500">
                  {result.explanation}
                </p>
              </motion.div>
            ) : (
              <motion.p
                initial={{ opacity: 0.6 }}
                animate={{ opacity: 1 }}
                className="text-xs sm:text-sm text-slate-400"
              >
                The analysis summary will appear here once you submit an
                article.
              </motion.p>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
};

export default NewsDetect;
