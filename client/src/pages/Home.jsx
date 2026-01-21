import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i = 1) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.1,
      duration: 0.5,
      ease: "easeOut"
    }
  })
};

const Home = () => {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Hero */}
      <section className="mt-10 sm:mt-16 lg:mt-20 grid lg:grid-cols-2 gap-10 items-center">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={fadeInUp}
          custom={1}
          className="space-y-5"
        >
          <motion.h1
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 leading-tight"
            variants={fadeInUp}
            custom={1}
          >
            Detect fake{" "}
            <span className="text-primary">images, videos & news</span> with
            one platform.
          </motion.h1>
          <motion.p
            className="text-base sm:text-lg text-slate-600 max-w-xl"
            variants={fadeInUp}
            custom={2}
          >
            Upload media or paste links to quickly check if content looks
            AI-generated, manipulated, or misleading. Simple UI, powerful
            backend (you’ll plug in the real models!).
          </motion.p>

          <motion.div
            className="flex flex-wrap items-center gap-3"
            variants={fadeInUp}
            custom={3}
          >
            <Link
              to="/image"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-primary text-white text-sm font-medium shadow-soft hover:shadow-md transition-shadow"
            >
              Start Image Detection
              <span>→</span>
            </Link>
            <span className="text-xs sm:text-sm text-slate-500">
              No signup required. Fast mock results.
            </span>
          </motion.div>
        </motion.div>

        {/* Right side illustration */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
          className="relative"
        >
          <div className="rounded-3xl bg-white shadow-soft p-6 sm:p-8">
            <div className="grid grid-cols-2 gap-4 text-xs sm:text-sm">
              <div className="p-3 rounded-2xl bg-lightBg">
                <p className="font-semibold text-slate-800 mb-1">
                  Image check
                </p>
                <p className="text-slate-500">Spot AI-generated pictures.</p>
              </div>
              <div className="p-3 rounded-2xl bg-lightBg">
                <p className="font-semibold text-slate-800 mb-1">Video scan</p>
                <p className="text-slate-500">Flag deepfakes & edits.</p>
              </div>
              <div className="p-3 rounded-2xl bg-lightBg col-span-2">
                <p className="font-semibold text-slate-800 mb-1">
                  News verification
                </p>
                <p className="text-slate-500">
                  Analyze articles for misleading signals.
                </p>
              </div>
            </div>
          </div>
          <div className="absolute -top-4 -right-4 h-16 w-16 rounded-full bg-primary/10 blur-2xl" />
        </motion.div>
      </section>

      {/* Feature cards */}
      <section className="mt-12 sm:mt-16 grid md:grid-cols-3 gap-6">
        {[
          {
            title: "Image Detection",
            desc: "Upload photos or paste URLs to check if they look AI-generated.",
            link: "/image"
          },
          {
            title: "Video Detection",
            desc: "Scan videos for manipulation patterns and potential deepfakes.",
            link: "/video"
          },
          {
            title: "News Detection",
            desc: "Verify articles and text for misleading or fake information.",
            link: "/news"
          }
        ].map((card, idx) => (
          <motion.div
            key={card.title}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 * idx, duration: 0.45 }}
            className="bg-white rounded-2xl shadow-soft p-5 flex flex-col justify-between"
          >
            <div>
              <h3 className="text-lg font-semibold text-slate-900 mb-1">
                {card.title}
              </h3>
              <p className="text-sm text-slate-600">{card.desc}</p>
            </div>
            <Link
              to={card.link}
              className="mt-4 inline-flex items-center text-sm text-primary hover:underline"
            >
              Open tool <span className="ml-1">→</span>
            </Link>
          </motion.div>
        ))}
      </section>
    </div>
  );
};

export default Home;
