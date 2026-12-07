import React from 'react';

const PREVIEW_BG = {
  translator: 'from-violet-100/80 via-white to-fuchsia-100/70',
  'job-portal': 'from-sky-100/80 via-white to-indigo-100/70',
  crm: 'from-teal-100/80 via-white to-violet-100/70',
  karbala: 'from-amber-100/80 via-white to-orange-100/70',
  newsapp: 'from-rose-100/80 via-white to-sky-100/70',
  resume: 'from-emerald-100/80 via-white to-teal-100/70',
};

export default function ProjectPreview({ type, title }) {
  const bg = PREVIEW_BG[type] || PREVIEW_BG.translator;

  return (
    <div className={`relative h-48 w-full overflow-hidden border-b border-slate-200/80 bg-gradient-to-br ${bg}`}>
      <div className="flex items-center justify-between border-b border-slate-200/70 bg-white/80 backdrop-blur-sm px-4 py-2">
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
        </div>
        <span className="rounded-md bg-slate-100 px-2 py-0.5 font-mono text-[10px] font-medium text-slate-600">
          {title}
        </span>
      </div>

      <div className="p-4 transition-transform duration-500 group-hover:scale-[1.03]">
        {type === 'translator' && (
          <div className="space-y-2.5">
            <div className="flex items-center justify-between text-[10px] font-mono">
              <span className="rounded-md border border-violet-200 bg-white px-2 py-0.5 font-semibold text-violet-700">
                English
              </span>
              <span className="font-semibold text-fuchsia-700">⇄ AI Translate</span>
              <span className="rounded-md border border-orange-200 bg-white px-2 py-0.5 font-semibold text-orange-700">
                Hindi / Arabic
              </span>
            </div>
            <div className="grid grid-cols-2 gap-2.5">
              <div className="rounded-xl border border-slate-200/90 bg-white p-2.5 shadow-sm">
                <div className="h-2 w-3/4 rounded bg-slate-200" />
                <div className="mt-1.5 h-2 w-1/2 rounded bg-slate-100" />
                <div className="mt-5 flex gap-1.5">
                  <span className="h-4 w-10 rounded bg-slate-100" />
                  <span className="h-4 w-10 rounded bg-slate-100" />
                </div>
              </div>
              <div className="rounded-xl border border-violet-200 bg-white p-2.5 shadow-sm">
                <div className="h-2 w-4/5 rounded bg-violet-200" />
                <div className="mt-1.5 h-2 w-2/3 rounded bg-fuchsia-100" />
                <div className="mt-5 flex justify-end">
                  <span className="accent-gradient h-4 w-14 rounded" />
                </div>
              </div>
            </div>
          </div>
        )}

        {type === 'job-portal' && (
          <div className="space-y-2.5">
            <div className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 shadow-sm">
              <span className="h-2.5 w-2.5 rounded-full bg-violet-600" />
              <span className="h-2 w-28 rounded bg-slate-200" />
              <span className="accent-gradient ml-auto rounded px-2 py-0.5 text-[9px] font-semibold text-white">
                Search
              </span>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {['Frontend Dev', 'FullStack MERN'].map((role) => (
                <div
                  key={role}
                  className="rounded-xl border border-slate-200 bg-white p-2.5 shadow-sm"
                >
                  <div className="flex items-center justify-between">
                    <span className="h-4 w-4 rounded bg-violet-100" />
                    <span className="rounded bg-teal-50 px-1.5 py-0.5 text-[8px] font-semibold text-teal-700 border border-teal-200">
                      24 LPA
                    </span>
                  </div>
                  <p className="mt-2 text-[10px] font-bold text-slate-800">{role}</p>
                  <div className="mt-1.5 h-1.5 w-3/4 rounded bg-slate-200" />
                </div>
              ))}
            </div>
          </div>
        )}

        {type === 'crm' && (
          <div className="space-y-2.5">
            <div className="grid grid-cols-3 gap-2">
              {[
                { label: 'Pipeline', val: '$142k', cls: 'text-violet-700' },
                { label: 'Leads', val: '48', cls: 'text-teal-700' },
                { label: 'Win Rate', val: '68%', cls: 'text-orange-600' },
              ].map((m) => (
                <div
                  key={m.label}
                  className="rounded-lg border border-slate-200 bg-white p-2 shadow-sm"
                >
                  <p className="text-[8px] text-slate-500">{m.label}</p>
                  <p className={`font-mono text-xs font-bold ${m.cls}`}>{m.val}</p>
                </div>
              ))}
            </div>
            <div className="grid grid-cols-3 gap-2">
              {['Qualified', 'Proposal', 'Won'].map((stage) => (
                <div
                  key={stage}
                  className="rounded-lg border border-slate-200 bg-white p-2 space-y-1.5 shadow-sm"
                >
                  <p className="text-[8px] font-semibold text-slate-500">{stage}</p>
                  <div className="h-4 rounded border border-violet-200 bg-violet-50" />
                  <div className="h-3 rounded bg-teal-50 border border-teal-100" />
                </div>
              ))}
            </div>
          </div>
        )}

        {type === 'karbala' && (
          <div className="space-y-2.5">
            <div className="rounded-xl border border-amber-200 bg-white/95 p-3 text-center shadow-sm">
              <p className="font-display text-xs font-bold text-amber-800">
                Digital Karbala Companion
              </p>
              <p className="mt-0.5 text-[9px] text-orange-600">
                Ziyarat Guides • Maps • Daily Duas
              </p>
            </div>
            <div className="grid grid-cols-3 gap-2">
              {['Ziyarat', 'Timings', 'Locations'].map((tab) => (
                <div
                  key={tab}
                  className="rounded-lg border border-amber-200/70 bg-white p-2 text-center shadow-sm"
                >
                  <div className="mx-auto h-3 w-3 rounded-full bg-amber-400" />
                  <p className="mt-1 text-[9px] font-medium text-slate-700">{tab}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {type === 'newsapp' && (
          <div className="space-y-2.5">
            <div className="flex gap-1.5">
              {['All', 'Tech', 'India', 'City'].map((t, i) => (
                <span
                  key={t}
                  className={`rounded-md px-2 py-0.5 text-[9px] font-semibold ${
                    i === 1
                      ? 'accent-gradient text-white'
                      : 'bg-white border border-slate-200 text-slate-600'
                  }`}
                >
                  {t}
                </span>
              ))}
            </div>
            <div className="grid grid-cols-2 gap-2">
              {[1, 2].map((n) => (
                <div
                  key={n}
                  className="rounded-xl border border-slate-200 bg-white p-2.5 space-y-1.5 shadow-sm"
                >
                  <div className="h-7 rounded-md bg-gradient-to-r from-rose-100 to-sky-100" />
                  <div className="h-2 w-5/6 rounded bg-slate-200" />
                  <div className="h-1.5 w-1/2 rounded bg-slate-100" />
                </div>
              ))}
            </div>
          </div>
        )}

        {type === 'resume' && (
          <div className="grid grid-cols-5 gap-2.5">
            <div className="col-span-2 rounded-xl border border-slate-200 bg-white p-2.5 space-y-2 shadow-sm">
              <div className="h-2 w-12 rounded bg-slate-300" />
              <div className="h-5 rounded border border-slate-200 bg-slate-50" />
              <div className="h-5 rounded border border-slate-200 bg-slate-50" />
              <span className="teal-gradient block h-4 rounded text-center text-[8px] font-semibold leading-4 text-white">
                Export PDF
              </span>
            </div>
            <div className="col-span-3 rounded-xl border border-teal-200 bg-white p-2.5 space-y-1.5 shadow-sm">
              <div className="h-2.5 w-20 rounded bg-slate-800" />
              <div className="h-1.5 w-28 rounded bg-teal-500" />
              <div className="mt-2 h-1.5 w-full rounded bg-slate-200" />
              <div className="h-1.5 w-5/6 rounded bg-slate-200" />
              <div className="h-1.5 w-2/3 rounded bg-slate-200" />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
