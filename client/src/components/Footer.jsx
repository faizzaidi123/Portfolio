import React from 'react';
import { Github, Linkedin, Mail, MessageCircle, Terminal } from 'lucide-react';
import { personalInfo, socialLinks } from '../data/portfolioData';

export default function Footer() {
  return (
    <footer className="border-t border-slate-800 bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
          <div className="text-center md:text-left">
            <a href="#home" className="inline-flex items-center gap-2.5">
              <div className="accent-gradient flex h-9 w-9 items-center justify-center rounded-xl text-white">
                <Terminal className="h-4.5 w-4.5" />
              </div>
              <span className="font-display text-lg font-extrabold text-white">
                {personalInfo.name}
              </span>
            </a>
            <p className="mt-2 text-xs text-slate-400">
              {personalInfo.role} • {personalInfo.location}
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-6 text-xs font-medium text-slate-300">
            <a href="#about" className="hover:text-white transition-colors">
              About
            </a>
            <a href="#skills" className="hover:text-white transition-colors">
              Skills
            </a>
            <a href="#projects" className="hover:text-white transition-colors">
              Projects
            </a>
            <a href="#experience" className="hover:text-white transition-colors">
              Experience
            </a>
            <a href="#services" className="hover:text-white transition-colors">
              Services
            </a>
            <a href="#contact" className="hover:text-white transition-colors">
              Contact
            </a>
          </div>

          <div className="flex items-center gap-2.5">
            <a
              href={socialLinks.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-slate-300 transition hover:border-violet-400 hover:bg-violet-500/20 hover:text-white"
            >
              <Github className="h-4 w-4" />
            </a>
            <a
              href={socialLinks.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-slate-300 transition hover:border-blue-400 hover:bg-blue-500/20 hover:text-white"
            >
              <Linkedin className="h-4 w-4" />
            </a>
            <a
              href={`mailto:${socialLinks.email}`}
              aria-label="Email"
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-slate-300 transition hover:border-rose-400 hover:bg-rose-500/20 hover:text-white"
            >
              <Mail className="h-4 w-4" />
            </a>
            <a
              href={socialLinks.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-slate-300 transition hover:border-teal-400 hover:bg-teal-500/20 hover:text-white"
            >
              <MessageCircle className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div className="mt-8 border-t border-white/10 pt-6 text-center text-xs text-slate-400">
          &copy; {new Date().getFullYear()} {personalInfo.name}. Crafted with React, Tailwind CSS &amp; Framer Motion.
        </div>
      </div>
    </footer>
  );
}
