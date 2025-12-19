import React from "react";
import { motion } from "framer-motion";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

const Hero = () => {
  return (
    <section className="flex flex-col items-center text-center py-24 px-4 bg-gradient-to-b from-indigo-600 to-indigo-900 text-white mb-6 mt-6">
      <motion.h1
        variants={fadeUp}
        initial="hidden"
        animate="visible"
        transition={{ duration: 0.6 }}
        className="text-5xl font-bold mb-4"
      >
        Welcome to ClubSphere
      </motion.h1>

      <motion.p
        variants={fadeUp}
        initial="hidden"
        animate="visible"
        transition={{ duration: 0.9 }}
        className="text-xl max-w-xl mb-8"
      >
        Discover clubs, meet people with shared passions, and explore endless
        opportunities.
      </motion.p>

      <motion.button
        whileHover={{ scale: 1.05 }}
        className="bg-white text-indigo-700 px-6 py-3 rounded-xl font-semibold shadow-lg"
      >
        Join a Club
      </motion.button>
    </section>
  );
};

export default Hero;
