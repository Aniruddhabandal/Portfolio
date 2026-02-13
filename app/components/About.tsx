'use client';

import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
  const skills = [
    'Python', 'SQL', 'Pandas', 'NumPy',
    'Tableau', 'Power BI', 'Excel', 'Statistics',
    'Data Visualization', 'ETL', 'R', 'PostgreSQL',
    'Google Analytics', 'Matplotlib', 'Seaborn', 'Machine Learning'
  ];

  return (
    <section className="w-full py-20 bg-black text-white px-4 md:px-8">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="max-w-4xl mx-auto"
      >
        <h2 className="text-5xl font-bold mb-12 bg-linear-to-r from-indigo-400 to-purple-600 bg-clip-text text-transparent">
          About Me
        </h2>

        <p className="text-lg text-gray-300 mb-8 leading-relaxed">
          I'm a data analyst passionate about transforming raw data into actionable insights.
          With expertise in data visualization, statistical analysis, and business intelligence,
          I help organizations make data-driven decisions through compelling dashboards and detailed reports.
        </p>

        <div className="mb-12">
          <h3 className="text-2xl font-semibold mb-6">Skills & Technologies</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {skills.map((skill, idx) => (
              <motion.div
                key={skill}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="bg-gradient-to-br from-indigo-500/20 to-purple-500/20 border border-indigo-500/50 rounded-lg p-4 text-center hover:border-indigo-400 transition"
              >
                {skill}
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default About;
