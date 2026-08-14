import React from 'react';
import { Code, Shield, Server, ArrowUpRight, Cpu } from 'lucide-react';
import { personalData } from '../data/personal';

const interestIcons = {
  Code: Code,
  Shield: Shield,
  Server: Server
};

const borderAccents = {
  cyan: 'hover:border-cyan-500/50 hover:shadow-cyan-500/10',
  emerald: 'hover:border-emerald-500/50 hover:shadow-emerald-500/10',
  indigo: 'hover:border-indigo-500/50 hover:shadow-indigo-500/10'
};

const iconColors = {
  cyan: 'text-cyan-400 bg-cyan-500/10 border-cyan-500/30',
  emerald: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/30',
  indigo: 'text-indigo-400 bg-indigo-500/10 border-indigo-500/30'
};

export default function Interests() {
  return (
    <section className="py-16 md:py-24 relative overflow-hidden bg-slate-950/60 border-y border-slate-800/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col items-center text-center space-y-3 mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-mono">
            <Cpu className="w-3.5 h-3.5" />
            <span>Primary Domains</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-100 tracking-tight">
            Career <span className="gradient-text-cyan">Interests</span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base max-w-2xl">
            My core technical trajectories combining application engineering, software security, and infrastructure automation.
          </p>
        </div>

        {/* 3 Interest Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {personalData.careerInterests.map((interest) => {
            const IconComp = interestIcons[interest.icon] || Code;
            const borderStyle = borderAccents[interest.accent] || borderAccents.cyan;
            const iconStyle = iconColors[interest.accent] || iconColors.cyan;

            return (
              <div
                key={interest.id}
                className={`glass-card rounded-2xl p-6 border border-slate-800 transition-all duration-300 hover:-translate-y-1.5 flex flex-col justify-between ${borderStyle}`}
              >
                <div>
                  <div className={`w-12 h-12 rounded-xl border flex items-center justify-center mb-5 ${iconStyle}`}>
                    <IconComp className="w-6 h-6" />
                  </div>

                  <h3 className="text-xl font-bold text-slate-100 mb-2">
                    {interest.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-400 leading-relaxed mb-6">
                    {interest.description}
                  </p>
                </div>

                {/* Tech Tag Badges */}
                <div className="flex flex-wrap items-center gap-1.5 pt-4 border-t border-slate-800/80">
                  {interest.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-800 text-[11px] font-mono text-slate-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
