'use client';

import React from 'react';
import { motion } from 'framer-motion';
import Canvas3D from './Canvas3D';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.3,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8 },
  },
};

export default function Hero() {
  return (
    <section className="relative w-full h-screen bg-black text-white overflow-hidden">
      <div className="absolute inset-0 z-0">
        <Canvas3D />
      </div>

      <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-transparent to-black/50 z-10" />

      <motion.div
        className="relative z-20 h-full flex flex-col items-center justify-center px-4"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.div
          variants={itemVariants}
          className="text-center max-w-3xl"
        >
          <h1 className="text-6xl md:text-7xl font-bold mb-6 bg-linear-to-r from-indigo-400 to-purple-600 bg-clip-text text-transparent">
            Aniruddha Bandal
          </h1>
        </motion.div>

        <motion.p
          variants={itemVariants}
          className="text-xl md:text-2xl text-gray-300 text-center max-w-2xl mb-8"
        >
          Data Analyst | ETL Developer | Excel Enthusiast | PowerBI Specialist | SQL Expert
        </motion.p>

        <motion.div
          variants={itemVariants}
          className="flex gap-4"
        >
          <button className="px-8 py-3 bg-indigo-600 hover:bg-indigo-700 rounded-lg font-semibold transition">
            <a href='#projects'>
            View My Work
            </a>
          </button>
          <button className="px-8 py-3 border border-indigo-600 hover:bg-indigo-600/10 rounded-lg font-semibold transition">
            <a href='#contact'>
            Contact Me
            </a>
          </button>
        </motion.div>

        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-10 z-20"
        >
          <svg
            className="w-6 h-6 text-indigo-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 14l-7 7m0 0l-7-7m7 7V3"
            />
          </svg>
        </motion.div>
      </motion.div>
    </section>
  );
}
