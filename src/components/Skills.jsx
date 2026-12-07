import React, { useState } from 'react';
import { motion } from 'framer-motion';
import SectionHeading from './SectionHeading';
import { skillCategories, skills } from '../data/portfolioData';

const CATEGORY_STYLE = {
  Frontend: {
    label: 'text-violet-700',
    pill: 'border-violet-200 bg-violet-50 text-violet-700',
    bar: 'from-violet-600 to-fuchsia-500',
  },
  Backend: {
    label: 'text-teal-700',
    pill: 'border-teal-200 bg-teal-50 text-teal-700',
    bar: 'from-teal-500 to-sky-500',
  },
  Database: {
    label: 'text-orange-700',
    pill: 'border-orange-200 bg-orange-50 text-orange-700',
    bar: 'from-amber-500 to-orange-500',
  },
  'Tools & Other': {
    label: 'text-rose-700',
    pill: 'border-rose-200 bg-rose-50 text-rose-700',
    bar: 'from-rose-500 to-pink-500',
  },
};

export default function Skills() {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredSkills =
    selectedCategory === 'All'
      ? skills
      : skills.filter((skill) => skill.category === selectedCategory);

  return (
    <section id="skills" className="bg-[#fcfbf9] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Tech Stack"
          title="Technical"
          highlight="Skills & Tools"
          subtitle="Core technologies I use to architect responsive frontends, secure APIs, and reliable databases."
        />

        <div className="mb-10 flex flex-wrap justify-center gap-2">
          {skillCategories.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition-all sm:text-sm ${
                  active
                    ? 'accent-gradient text-white shadow-md shadow-violet-500/20'
                    : 'border border-slate-200 bg-white text-slate-600 hover:border-violet-300 hover:text-violet-700'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filteredSkills.map((skill, index) => {
            const style = CATEGORY_STYLE[skill.category] || CATEGORY_STYLE.Frontend;
            return (
              <motion.div
                key={skill.name}
                layout
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.35, delay: index * 0.03 }}
                className="pro-card pro-card-hover rounded-2xl p-5"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <span
                      className={`font-mono text-[10px] font-semibold uppercase tracking-wider ${style.label}`}
                    >
                      {skill.category}
                    </span>
                    <h3 className="mt-0.5 font-display text-base font-bold text-slate-900">
                      {skill.name}
                    </h3>
                    <p className="mt-0.5 text-xs text-slate-500">{skill.tag}</p>
                  </div>
                  <span
                    className={`rounded-lg border px-2.5 py-1 font-mono text-xs font-semibold ${style.pill}`}
                  >
                    {skill.level}%
                  </span>
                </div>

                <div className="mt-4 h-2 w-full overflow-hidden rounded-full bg-slate-100">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.85, ease: 'easeOut', delay: 0.1 }}
                    className={`h-full rounded-full bg-gradient-to-r ${style.bar}`}
                  />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
