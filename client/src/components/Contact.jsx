import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  CheckCircle2,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  MapPin,
  MessageCircle,
  Send,
} from 'lucide-react';
import SectionHeading from './SectionHeading';
import { contactConfig, personalInfo, socialLinks } from '../data/portfolioData';

export default function Contact() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [status, setStatus] = useState({ type: 'idle', text: '' });

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.subject.trim() || !form.message.trim()) {
      setStatus({ type: 'error', text: 'Please fill in all fields before sending.' });
      return;
    }

    setStatus({ type: 'submitting', text: 'Sending message...' });

    if (contactConfig.formspreeEndpoint) {
      try {
        const res = await fetch(contactConfig.formspreeEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(form),
        });
        if (!res.ok) throw new Error('Submission failed');
        setStatus({
          type: 'success',
          text: 'Thank you! Your message has been sent successfully.',
        });
        setForm({ name: '', email: '', subject: '', message: '' });
      } catch {
        setStatus({
          type: 'error',
          text: 'Could not reach email service. Please use the direct email button on the left.',
        });
      }
      return;
    }

    const mailtoUrl = `mailto:${socialLinks.email}?subject=${encodeURIComponent(
      form.subject
    )}&body=${encodeURIComponent(`Hi Faiz,\n\nFrom: ${form.name} (${form.email})\n\n${form.message}`)}`;
    window.open(mailtoUrl, '_blank', 'noopener,noreferrer');
    setStatus({
      type: 'success',
      text: 'Message prepared! Your email app has been opened, or reach me directly via WhatsApp / LinkedIn.',
    });
    setForm({ name: '', email: '', subject: '', message: '' });
  };

  const contactMethods = [
    {
      label: 'Email',
      value: socialLinks.email,
      href: `mailto:${socialLinks.email}`,
      icon: Mail,
      accent: 'border-rose-200 bg-rose-50 text-rose-600',
    },
    {
      label: 'LinkedIn',
      value: 'Connect on LinkedIn',
      href: socialLinks.linkedin,
      icon: Linkedin,
      accent: 'border-blue-200 bg-blue-50 text-blue-600',
    },
    {
      label: 'GitHub',
      value: '@faizzaidi123',
      href: socialLinks.github,
      icon: Github,
      accent: 'border-violet-200 bg-violet-50 text-violet-700',
    },
    {
      label: 'WhatsApp',
      value: socialLinks.whatsappDisplay,
      href: socialLinks.whatsapp,
      icon: MessageCircle,
      accent: 'border-teal-200 bg-teal-50 text-teal-600',
    },
  ];

  return (
    <section id="contact" className="relative overflow-hidden bg-[#fcfbf9] py-20 sm:py-28">
      <div className="pointer-events-none absolute -bottom-24 right-0 h-72 w-72 rounded-full bg-violet-200/35 blur-[110px]" />
      <div className="pointer-events-none absolute top-10 -left-16 h-72 w-72 rounded-full bg-orange-200/30 blur-[110px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Get In Touch"
          title="Let's Build"
          highlight="Something Great"
          subtitle="Open to Full Stack MERN Developer roles, internships, and freelance web development projects."
        />

        <div className="grid gap-8 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45 }}
            className="space-y-4 lg:col-span-5"
          >
            <div className="pro-card rounded-3xl p-6 sm:p-7">
              <h3 className="font-display text-xl font-bold text-slate-900">Direct Contact</h3>
              <p className="mt-2 text-sm text-slate-600">
                Reach out through any of the platforms below or send a message using the form.
              </p>

              <div className="mt-5 inline-flex items-center gap-2 rounded-xl border border-violet-200 bg-violet-50/80 px-3.5 py-2 text-xs font-semibold text-violet-800">
                <MapPin className="h-4 w-4 text-violet-600" />
                <span>{personalInfo.location}</span>
              </div>

              <div className="mt-6 space-y-3">
                {contactMethods.map((item) => {
                  const Icon = item.icon;
                  return (
                    <a
                      key={item.label}
                      href={item.href}
                      target={item.href.startsWith('mailto:') ? undefined : '_blank'}
                      rel={item.href.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
                      className="group flex items-center justify-between rounded-2xl border border-slate-200 bg-white/90 p-3.5 transition-all hover:border-violet-300 hover:shadow-md"
                    >
                      <div className="flex items-center gap-3.5">
                        <div
                          className={`flex h-10 w-10 items-center justify-center rounded-xl border ${item.accent}`}
                        >
                          <Icon className="h-4.5 w-4.5" />
                        </div>
                        <div>
                          <p className="text-xs font-medium text-slate-500">{item.label}</p>
                          <p className="text-sm font-semibold text-slate-900">{item.value}</p>
                        </div>
                      </div>
                      <ExternalLink className="h-4 w-4 text-slate-400 transition group-hover:text-violet-600" />
                    </a>
                  );
                })}
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-7"
          >
            <form
              onSubmit={handleSubmit}
              className="pro-card rounded-3xl p-6 sm:p-8 space-y-5"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-xs font-semibold uppercase tracking-wider text-slate-600"
                  >
                    Your Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Rahul Verma"
                    className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-violet-500 focus:outline-none focus:ring-4 focus:ring-violet-500/10"
                    required
                  />
                </div>
                <div>
                  <label
                    htmlFor="email"
                    className="block text-xs font-semibold uppercase tracking-wider text-slate-600"
                  >
                    Email Address
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="rahul@company.com"
                    className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-violet-500 focus:outline-none focus:ring-4 focus:ring-violet-500/10"
                    required
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="subject"
                  className="block text-xs font-semibold uppercase tracking-wider text-slate-600"
                >
                  Subject
                </label>
                <input
                  id="subject"
                  name="subject"
                  type="text"
                  value={form.subject}
                  onChange={handleChange}
                  placeholder="Full Stack Developer Opportunity / Project Inquiry"
                  className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-violet-500 focus:outline-none focus:ring-4 focus:ring-violet-500/10"
                  required
                />
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block text-xs font-semibold uppercase tracking-wider text-slate-600"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Tell me about the role, project scope, or timeline..."
                  className="mt-2 w-full resize-none rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-violet-500 focus:outline-none focus:ring-4 focus:ring-violet-500/10"
                  required
                />
              </div>

              {status.type !== 'idle' && (
                <div
                  className={`flex items-center gap-2.5 rounded-xl border px-4 py-3 text-xs font-medium ${
                    status.type === 'success'
                      ? 'border-teal-200 bg-teal-50 text-teal-800'
                      : status.type === 'error'
                      ? 'border-rose-200 bg-rose-50 text-rose-700'
                      : 'border-violet-200 bg-violet-50 text-violet-700'
                  }`}
                >
                  {status.type === 'success' && <CheckCircle2 className="h-4 w-4 shrink-0" />}
                  <span>{status.text}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={status.type === 'submitting'}
                className="accent-gradient inline-flex w-full items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-violet-600/20 transition-all hover:scale-[1.01] hover:shadow-fuchsia-500/30 disabled:opacity-60"
              >
                <Send className="h-4 w-4" />
                {status.type === 'submitting' ? 'Sending...' : 'Send Message'}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
