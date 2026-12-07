import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Calendar, CheckCircle2, GraduationCap, MapPin } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { educationList, experiences } from '../data/portfolioData';

export default function Experience() {
  return (
    <section id="experience" className="bg-[#fcfbf9] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Journey"
          title="Experience &"
          highlight="Education"
          subtitle="Hands-on MERN stack engineering, industrial internship experience, and academic foundation."
        />

        <div className="grid gap-8 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-7">
            <div className="flex items-center gap-2.5 text-sm font-bold uppercase tracking-wider text-violet-700">
              <Briefcase className="h-4 w-4" />
              Work &amp; Internship Experience
            </div>

            <div className="relative space-y-6 before:absolute before:left-5 before:top-4 before:bottom-4 before:w-0.5 before:bg-gradient-to-b before:from-violet-400 before:via-fuchsia-300 before:to-teal-400">
              {experiences.map((exp, idx) => (
                <motion.div
                  key={exp.id}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                  className="relative pl-14"
                >
                  <span className="absolute left-2.5 top-6 flex h-5 w-5 items-center justify-center rounded-full border-2 border-violet-600 bg-white shadow-sm">
                    <span className="h-2 w-2 rounded-full bg-gradient-to-r from-violet-600 to-fuchsia-500" />
                  </span>

                  <div className="pro-card pro-card-hover rounded-3xl p-6">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span
                        className={`rounded-full border px-3 py-1 font-mono text-[11px] font-semibold ${
                          idx === 0
                            ? 'border-violet-200 bg-violet-50 text-violet-700'
                            : 'border-teal-200 bg-teal-50 text-teal-700'
                        }`}
                      >
                        {exp.type}
                      </span>
                      <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-orange-700">
                        <Calendar className="h-3.5 w-3.5 text-orange-500" />
                        {exp.period}
                      </span>
                    </div>

                    <h3 className="mt-3 font-display text-xl font-bold text-slate-900">
                      {exp.role}
                    </h3>
                    <p className="mt-0.5 text-sm font-semibold text-slate-700">
                      {exp.organization}
                    </p>
                    <p className="mt-1 inline-flex items-center gap-1 text-xs text-slate-500">
                      <MapPin className="h-3 w-3" /> {exp.location}
                    </p>

                    <ul className="mt-4 space-y-2">
                      {exp.highlights.map((point, i) => (
                        <li
                          key={i}
                          className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-600"
                        >
                          <CheckCircle2 className="mt-1 h-3.5 w-3.5 shrink-0 text-teal-600" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="space-y-6 lg:col-span-5">
            <div className="flex items-center gap-2.5 text-sm font-bold uppercase tracking-wider text-teal-700">
              <GraduationCap className="h-4 w-4" />
              Education
            </div>

            {educationList.map((edu, idx) => (
              <motion.div
                key={edu.id}
                initial={{ opacity: 0, x: 16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="pro-card pro-card-hover rounded-3xl p-7"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="teal-gradient flex h-12 w-12 items-center justify-center rounded-2xl text-white shadow-md shadow-teal-500/20">
                    <GraduationCap className="h-6 w-6" />
                  </div>
                  <span className="rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 font-mono text-xs font-semibold text-emerald-700">
                    {edu.status}
                  </span>
                </div>

                <h3 className="mt-5 font-display text-2xl font-bold text-slate-900">
                  {edu.degree}
                </h3>
                {edu.institution && (
                  <p className="mt-1.5 text-sm font-semibold text-violet-700">
                    {edu.institution}
                  </p>
                )}
                <div className="mt-2 flex flex-wrap items-center gap-3 text-xs text-slate-500">
                  {edu.period && (
                    <span className="inline-flex items-center gap-1.5 font-mono">
                      <Calendar className="h-3.5 w-3.5 text-orange-500" />
                      {edu.period}
                    </span>
                  )}
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5 text-teal-600" />
                    {edu.location}
                  </span>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-slate-600">{edu.description}</p>

                <div className="mt-6 rounded-2xl border border-violet-100 bg-gradient-to-br from-violet-50/70 via-white to-teal-50/70 p-4 space-y-3">
                  <div>
                    <p className="font-mono text-xs font-semibold text-violet-700">
                      Core Academic Focus
                    </p>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {[
                        'Data Structures',
                        'DBMS & SQL',
                        'Web Technologies',
                        'Software Engineering',
                      ].map((tag) => (
                        <span
                          key={tag}
                          className="rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-700"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                  {(edu.availability || edu.languages) && (
                    <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-200/80 pt-3 text-xs text-slate-600">
                      <span>
                        Availability:{' '}
                        <strong className="text-teal-700">{edu.availability}</strong>
                      </span>
                      <span>
                        Languages: <strong className="text-slate-900">{edu.languages}</strong>
                      </span>
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
