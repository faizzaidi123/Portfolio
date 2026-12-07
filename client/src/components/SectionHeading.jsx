import React from 'react';
import { motion } from 'framer-motion';

export default function SectionHeading({ eyebrow, title, highlight, subtitle }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45 }}
      className="mx-auto mb-14 max-w-2xl text-center"
    >
      <span className="inline-flex items-center gap-2 rounded-full border border-violet-200 bg-gradient-to-r from-violet-50 via-fuchsia-50 to-orange-50 px-4 py-1.5 font-mono text-xs font-semibold uppercase tracking-widest text-violet-700 shadow-sm">
        <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-violet-600 to-orange-500" />
        {eyebrow}
      </span>
      <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
        {title} {highlight && <span className="accent-text-gradient">{highlight}</span>}
      </h2>
      {subtitle && (
        <p className="mt-3.5 text-sm leading-relaxed text-slate-600 sm:text-base">{subtitle}</p>
      )}
    </motion.div>
  );
}
