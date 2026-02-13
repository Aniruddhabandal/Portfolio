'use client';

import React from 'react';
import { motion } from 'framer-motion';

const Footer = () => {
  return (
    <motion.footer
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      className="w-full bg-black border-t border-gray-800 text-gray-400 py-12 px-4 md:px-8"
    >
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="text-white font-bold mb-4">Aniruddha Bandal</h3>
            <p className="text-sm">
              Data Analyst | ETL Developer | Python Enthusiast | SQL Specialist
            </p>
          </div>

          <div>
            <h3 className="text-white font-bold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-indigo-400 transition">About</a></li>
              <li><a href="#" className="hover:text-indigo-400 transition">Projects</a></li>
              <li><a href="#" className="hover:text-indigo-400 transition">Contact</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-bold mb-4">Connect</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="https://github.com/Aniruddhabandal" className="hover:text-indigo-400 transition">GitHub</a></li>
              <li><a href="https://www.linkedin.com/in/aniruddha-bandal-01a25a282" className="hover:text-indigo-400 transition">LinkedIn</a></li>
              <li><a href="https://x.com/AniruddhaBanda2" className="hover:text-indigo-400 transition">Twitter</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center text-sm">
          <p>&copy; 2026 Aniruddha Bandal. All rights reserved.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-indigo-400 transition">Privacy Policy</a>
            <a href="#" className="hover:text-indigo-400 transition">Terms of Service</a>
          </div>
        </div>
      </div>
    </motion.footer>
  );
};

export default Footer;
