import React from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import ImageDetect from "./pages/ImageDetect";
import VideoDetect from "./pages/VideoDetect";
import NewsDetect from "./pages/NewsDetect";

const App = () => {
  return (
    <div className="min-h-screen flex flex-col bg-lightBg">
      <Navbar />
      <main className="flex-1 pt-20 pb-10">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/image" element={<ImageDetect />} />
          <Route path="/video" element={<VideoDetect />} />
          <Route path="/news" element={<NewsDetect />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
};

export default App;
