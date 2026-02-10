import React from "react";

const Footer = () => {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs sm:text-sm text-slate-500">
        <p>© 2025 Fake Info Detection – All rights reserved.</p>
        <p className="text-slate-400">
          Built with MERN Stack, Tailwind CSS & Framer Motion.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
