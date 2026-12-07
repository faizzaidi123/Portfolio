import React from 'react';
import { motion } from 'framer-motion';
import { Award, Cpu, GraduationCap, MapPin, ShieldCheck, Zap } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { personalInfo, stats } from '../data/portfolioData';

const HIGHLIGHTS = [
  {
    icon: Zap,
    title: 'End-to-End Product Delivery',
    desc: 'From responsive React + Tailwind interfaces to Express APIs, database modeling, and live cloud deployments.',
    badge: 'bg-violet-100 text-violet-700 border-violet-200',
  },
  {
    icon: ShieldCheck,
    title: 'Security & Clean Architecture',
    desc: 'Implementing JWT authentication, role-based access control, schema validation, and modular code.',
    badge: 'bg-teal-100 text-teal-700 border-teal-200',
  },
  {
    icon: Cpu,
    title: 'API Integration & CRM Systems',
    desc: 'Connecting third-party APIs, building multi-role dashboards, and optimizing client-server performance.',
    badge: 'bg-orange-100 text-orange-700 border-orange-200',
  },
];

const STAT_STYLES = [
  'border-violet-200/80 bg-violet-50/70 text-violet-700',
  'border-teal-200/80 bg-teal-50/70 text-teal-700',
  'border-rose-200/80 bg-rose-50/70 text-rose-700',
  'border-amber-200/80 bg-amber-50/70 text-amber-700',
];

export default function About() {
  return (
    <section id="about" className="band-mint-warm border-y border-slate-200/70 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="About Me"
          title="Crafting Scalable"
          highlight="Full-Stack Experiences"
          subtitle="Passionate about turning business problems into clean, fast, and maintainable web applications."
        />

        <div className="grid gap-6 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45 }}
            className="pro-card rounded-3xl p-7 sm:p-9 lg:col-span-7"
          >
            <div className="flex flex-wrap items-center gap-2.5 mb-5">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-violet-200 bg-violet-50 px-3 py-1 text-xs font-semibold text-violet-700">
                <GraduationCap className="h-3.5 w-3.5" />
                {personalInfo.education}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-orange-200 bg-orange-50 px-3 py-1 text-xs font-semibold text-orange-700">
                <MapPin className="h-3.5 w-3.5" />
                {personalInfo.location}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-teal-200 bg-teal-50 px-3 py-1 text-xs font-semibold text-teal-700">
                <Award className="h-3.5 w-3.5" />
                {personalInfo.experience} Experience
              </span>
            </div>

            <h3 className="font-display text-2xl font-bold text-slate-900">
              MERN Stack Developer focused on real-world impact
            </h3>

            <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
              {personalInfo.aboutSummary}
            </p>
            <p className="mt-4 text-sm leading-relaxed text-slate-500 sm:text-base">
              {personalInfo.aboutJourney}
            </p>

            <div className="mt-8 grid grid-cols-2 gap-3.5 sm:grid-cols-4">
              {stats.map((item, idx) => (
                <div
                  key={item.label}
                  className={`rounded-2xl border p-4 ${STAT_STYLES[idx % STAT_STYLES.length]}`}
                >
                  <p className="font-display text-2xl font-extrabold">{item.value}</p>
                  <p className="mt-1 text-xs font-semibold text-slate-900">{item.label}</p>
                  <p className="text-[11px] text-slate-600">{item.sub}</p>
                </div>
              ))}
            </div>
          </motion.div>

          <div className="flex flex-col gap-4 lg:col-span-5">
            {HIGHLIGHTS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                  className="pro-card pro-card-hover flex-1 rounded-2xl p-6"
                >
                  <div className="flex items-start gap-4">
                    <div
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border ${item.badge}`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h4 className="font-display text-base font-bold text-slate-900">
                        {item.title}
                      </h4>
                      <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{item.desc}</p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
