import React from 'react';
import { motion } from 'framer-motion';
import { Globe, Layers, Layout, Server, Webhook } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { services } from '../data/portfolioData';

const ICON_MAP = {
  Layers,
  Layout,
  Server,
  Webhook,
  Globe,
};

const CARD_THEMES = [
  { iconBg: 'bg-gradient-to-br from-violet-600 to-fuchsia-600 text-white shadow-violet-500/25', pill: 'border-violet-200 bg-violet-50 text-violet-700' },
  { iconBg: 'bg-gradient-to-br from-teal-500 to-sky-600 text-white shadow-teal-500/25', pill: 'border-teal-200 bg-teal-50 text-teal-700' },
  { iconBg: 'bg-gradient-to-br from-orange-500 to-amber-500 text-white shadow-orange-500/25', pill: 'border-orange-200 bg-orange-50 text-orange-700' },
  { iconBg: 'bg-gradient-to-br from-rose-500 to-pink-600 text-white shadow-rose-500/25', pill: 'border-rose-200 bg-rose-50 text-rose-700' },
  { iconBg: 'bg-gradient-to-br from-indigo-600 to-blue-600 text-white shadow-indigo-500/25', pill: 'border-indigo-200 bg-indigo-50 text-indigo-700' },
];

export default function Services() {
  return (
    <section
      id="services"
      className="band-sky-violet border-y border-slate-200/70 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Capabilities"
          title="Services I"
          highlight="Offer"
          subtitle="Helping startups, agencies, and teams ship reliable full-stack products with clean code."
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, idx) => {
            const Icon = ICON_MAP[service.icon] || Layers;
            const theme = CARD_THEMES[idx % CARD_THEMES.length];
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="pro-card pro-card-hover group flex flex-col justify-between rounded-3xl p-7"
              >
                <div>
                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-2xl shadow-lg transition-transform group-hover:scale-110 ${theme.iconBg}`}
                  >
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-5 font-display text-xl font-bold text-slate-900">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                    {service.description}
                  </p>
                </div>

                <div className="mt-5 flex flex-wrap gap-1.5 border-t border-slate-100 pt-4">
                  {service.tags.map((tag) => (
                    <span
                      key={tag}
                      className={`rounded-lg border px-2.5 py-1 font-mono text-[11px] font-semibold ${theme.pill}`}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
