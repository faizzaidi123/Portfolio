import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Github, Star } from 'lucide-react';
import SectionHeading from './SectionHeading';
import ProjectPreview from './ProjectPreview';
import { projectCategories, projects } from '../data/portfolioData';

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState('All');

  const visibleProjects =
    activeCategory === 'All'
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  return (
    <section
      id="projects"
      className="band-lavender-peach border-y border-slate-200/70 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Portfolio"
          title="Featured"
          highlight="Projects"
          subtitle="Production full-stack applications built with the MERN stack, complete with live Vercel deployments and clean GitHub source code."
        />

        <div className="mb-10 flex flex-wrap justify-center gap-2">
          {projectCategories.map((cat) => {
            const active = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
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

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visibleProjects.map((project, idx) => (
            <motion.article
              key={project.id}
              layout
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              className="pro-card pro-card-hover group flex flex-col overflow-hidden rounded-3xl"
            >
              <ProjectPreview type={project.previewType} title={project.title} />

              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full border border-violet-200 bg-violet-50 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-violet-700">
                      {project.category}
                    </span>
                    {project.featured && (
                      <span className="inline-flex items-center gap-1 font-mono text-[10px] font-semibold text-orange-600">
                        <Star className="h-3 w-3 fill-amber-400 text-orange-500" /> Featured
                      </span>
                    )}
                  </div>

                  <h3 className="mt-3 font-display text-xl font-bold text-slate-900 group-hover:text-violet-700 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-xs font-semibold text-fuchsia-600">{project.subtitle}</p>

                  <p className="mt-3 text-sm leading-relaxed text-slate-600">
                    {project.description}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 font-mono text-[11px] font-medium text-slate-700"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-6 flex items-center gap-3 border-t border-slate-100 pt-5">
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-600 px-3.5 py-2.5 text-xs font-semibold text-white shadow-sm shadow-violet-600/20 transition hover:from-fuchsia-600 hover:to-orange-500"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    Live Demo
                  </a>
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs font-semibold text-slate-700 transition hover:border-violet-400 hover:bg-violet-50 hover:text-violet-700"
                  >
                    <Github className="h-3.5 w-3.5" />
                    GitHub
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
