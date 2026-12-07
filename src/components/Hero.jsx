import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Code2,
  Database,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Server,
  Sparkles,
} from 'lucide-react';
import { personalInfo, socialLinks } from '../data/portfolioData';
import { handleResumeDownload } from '../utils/downloadResume';

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % personalInfo.headlineRoles.length);
    }, 2800);
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="home"
      className="light-hero-bg relative flex min-h-screen items-center overflow-hidden pt-24 pb-16 sm:pt-28 sm:pb-24"
    >
      <div className="dot-grid-light pointer-events-none absolute inset-0 opacity-70" />
      <div className="pointer-events-none absolute -top-24 -left-16 h-80 w-80 rounded-full bg-violet-300/30 blur-[110px]" />
      <div className="pointer-events-none absolute top-20 -right-16 h-80 w-80 rounded-full bg-orange-200/40 blur-[110px]" />
      <div className="pointer-events-none absolute bottom-0 left-1/3 h-72 w-72 rounded-full bg-teal-200/35 blur-[110px]" />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-7"
        >
          <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-teal-200 bg-teal-50/90 px-3.5 py-1.5 text-xs font-semibold text-teal-800 shadow-sm">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-teal-500 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-teal-500" />
            </span>
            <span>{personalInfo.availability}</span>
          </div>

          <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl lg:leading-[1.08]">
            Hi, I&apos;m <span className="accent-text-gradient">{personalInfo.name}</span>
          </h1>

          <div className="mt-4 flex flex-wrap items-center gap-2.5 text-lg font-semibold text-slate-700 sm:text-2xl">
            <Sparkles className="h-5 w-5 text-violet-600" />
            <span className="text-slate-500">Building as a</span>
            <motion.span
              key={roleIndex}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              className="accent-text-gradient font-display"
            >
              {personalInfo.headlineRoles[roleIndex]}
            </motion.span>
          </div>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
            {personalInfo.heroTagline}
          </p>

          <div className="mt-5 flex flex-wrap items-center gap-3 text-xs font-medium sm:text-sm">
            <span className="inline-flex items-center gap-1.5 rounded-xl border border-violet-200/80 bg-violet-50/80 px-3.5 py-1.5 text-violet-800 shadow-sm">
              <MapPin className="h-3.5 w-3.5 text-violet-600" />
              {personalInfo.location}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-xl border border-orange-200/80 bg-orange-50/80 px-3.5 py-1.5 text-orange-800 shadow-sm">
              <Code2 className="h-3.5 w-3.5 text-orange-600" />
              {personalInfo.education} • {personalInfo.experience} Exp
            </span>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 via-fuchsia-600 to-orange-500 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-violet-600/25 transition-all hover:scale-[1.02] hover:shadow-fuchsia-500/30"
            >
              View Projects
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white/90 px-6 py-3.5 text-sm font-semibold text-slate-800 shadow-sm transition-all hover:border-violet-300 hover:bg-violet-50/60 hover:text-violet-700"
            >
              Contact Me
            </a>

            <a
              href={personalInfo.resumeUrl}
              download={personalInfo.resumeFileName}
              onClick={(e) =>
                handleResumeDownload(e, personalInfo.resumeUrl, personalInfo.resumeFileName)
              }
              className="inline-flex items-center gap-2 rounded-xl border border-teal-200 bg-teal-50 px-5 py-3.5 text-sm font-semibold text-teal-800 transition-all hover:bg-teal-100"
            >
              <Download className="h-4 w-4" />
              Resume
            </a>
          </div>

          <div className="mt-8 flex items-center gap-3">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Connect
            </span>
            <div className="h-px w-8 bg-slate-200" />
            <a
              href={socialLinks.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Profile"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 shadow-sm transition hover:border-violet-400 hover:bg-violet-50 hover:text-violet-700"
            >
              <Github className="h-4.5 w-4.5" />
            </a>
            <a
              href={socialLinks.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Profile"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 shadow-sm transition hover:border-blue-400 hover:bg-blue-50 hover:text-blue-700"
            >
              <Linkedin className="h-4.5 w-4.5" />
            </a>
            <a
              href={`mailto:${socialLinks.email}`}
              aria-label="Email Mohd Faiz"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 shadow-sm transition hover:border-rose-400 hover:bg-rose-50 hover:text-rose-700"
            >
              <Mail className="h-4.5 w-4.5" />
            </a>
          </div>
        </motion.div>

        {/* Right Column — Colorful Frosted White Showcase Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.12 }}
          className="relative lg:col-span-5"
        >
          <div className="relative mx-auto max-w-md">
            <div className="accent-gradient absolute -inset-1.5 rounded-[2rem] opacity-20 blur-xl" />

            <div className="pro-card relative rounded-[1.75rem] p-6 sm:p-7">
              <div className="relative overflow-hidden rounded-2xl border border-violet-100 bg-gradient-to-br from-violet-50/90 via-white to-orange-50/90 p-6">
                <div className="dot-grid-light absolute inset-0 opacity-70" />

                <div className="relative z-10 flex flex-col items-center text-center">
                  {personalInfo.profileImage ? (
                    <img
                      src={personalInfo.profileImage}
                      alt={personalInfo.name}
                      className="h-36 w-36 rounded-2xl border-2 border-violet-200 object-cover shadow-lg"
                    />
                  ) : (
                    <div className="relative flex h-36 w-36 items-center justify-center rounded-2xl border border-violet-200/80 bg-white shadow-xl shadow-violet-500/10">
                      <div className="flex flex-col items-center">
                        <span className="accent-text-gradient font-display text-5xl font-extrabold tracking-tight">
                          MF
                        </span>
                        <span className="mt-1.5 rounded-full border border-violet-200 bg-gradient-to-r from-violet-50 to-orange-50 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-violet-700">
                          MERN.STACK
                        </span>
                      </div>
                    </div>
                  )}

                  <h3 className="mt-4 font-display text-xl font-bold text-slate-900">
                    {personalInfo.name}
                  </h3>
                  <p className="mt-0.5 text-xs font-semibold text-violet-700">
                    {personalInfo.role}
                  </p>
                </div>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-2.5">
                <div className="flex items-center gap-2.5 rounded-xl border border-teal-100 bg-teal-50/60 p-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-teal-600 text-white shadow-sm">
                    <Database className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-slate-900">MongoDB &amp; SQL</p>
                    <p className="text-[11px] text-slate-600">Schema &amp; Queries</p>
                  </div>
                </div>
                <div className="flex items-center gap-2.5 rounded-xl border border-violet-100 bg-violet-50/60 p-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-violet-600 text-white shadow-sm">
                    <Server className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-slate-900">Node &amp; Express</p>
                    <p className="text-[11px] text-slate-600">REST APIs &amp; JWT</p>
                  </div>
                </div>
              </div>

              <div className="mt-4 rounded-xl bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 p-4 font-mono text-xs text-slate-300 shadow-lg">
                <div className="mb-2 flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                  <span className="ml-2 text-[10px] text-slate-400">developer.config.json</span>
                </div>
                <p>
                  <span className="text-amber-300">stack</span>:{' '}
                  <span className="text-sky-300">
                    [&quot;MongoDB&quot;, &quot;Express&quot;, &quot;React&quot;, &quot;Node&quot;]
                  </span>
                </p>
                <p className="mt-1">
                  <span className="text-amber-300">location</span>:{' '}
                  <span className="text-emerald-300">&quot;{personalInfo.location}&quot;</span>
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
