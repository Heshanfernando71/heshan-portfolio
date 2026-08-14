import React from 'react';
import { Briefcase, Award, Palette, Users, Trophy, CheckCircle2 } from 'lucide-react';
import { experienceData } from '../data/experience';

export default function Experience() {
  return (
    <section id="experience" className="py-20 md:py-28 relative overflow-hidden bg-[#0b0f17]">
      
      {/* Background Glow */}
      <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-emerald-500/10 blur-[130px] rounded-full pointer-events-none -z-10"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="flex flex-col items-center text-center space-y-3 mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-mono">
            <Briefcase className="w-3.5 h-3.5" />
            <span>Creative & Leadership Roles</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-100 tracking-tight">
            Experience & <span className="gradient-text-cyan">Leadership</span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base max-w-2xl">
            Practical creative media production and university activity coordination experience.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Creative Graphic Design Role */}
          <div className="lg:col-span-6 space-y-6">
            <h3 className="text-xl font-bold text-slate-100 flex items-center gap-2">
              <Palette className="w-5 h-5 text-cyan-400" />
              <span>Creative Graphic Design</span>
            </h3>

            {experienceData.roles.map((role) => (
              <div
                key={role.id}
                className="glass-card rounded-2xl p-6 sm:p-8 border border-slate-800 space-y-4 hover:border-cyan-500/40 transition-all"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <h4 className="text-lg font-bold text-slate-100">{role.title}</h4>
                    <p className="text-sm font-semibold text-cyan-400">{role.organization}</p>
                    <p className="text-xs font-mono text-slate-400 mt-0.5">{role.type}</p>
                  </div>
                  <span className="px-2.5 py-1 rounded bg-slate-900 border border-slate-800 text-[11px] font-mono text-slate-400">
                    {role.period}
                  </span>
                </div>

                <p className="text-slate-300 text-xs sm:text-sm leading-relaxed font-sans">
                  {role.description}
                </p>

                {/* Creative Tools */}
                <div className="pt-3 border-t border-slate-800/80 space-y-2">
                  <span className="text-[11px] font-mono uppercase text-slate-400 block">
                    Design Tools Used
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {role.tools.map((tool) => (
                      <span
                        key={tool}
                        className="px-3 py-1 rounded-lg bg-cyan-950/60 border border-cyan-500/30 text-xs font-mono text-cyan-300"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>

              </div>
            ))}
          </div>

          {/* Right Column: Leadership & Extracurricular */}
          <div className="lg:col-span-6 space-y-6">
            <h3 className="text-xl font-bold text-slate-100 flex items-center gap-2">
              <Trophy className="w-5 h-5 text-emerald-400" />
              <span>Leadership & Extracurricular Activities</span>
            </h3>

            <div className="space-y-4">
              {experienceData.extracurricular.map((item) => (
                <div
                  key={item.id}
                  className="glass-card rounded-xl p-5 border border-slate-800 hover:border-emerald-500/40 transition-all space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="text-base font-bold text-slate-100">{item.organization}</h4>
                      <p className="text-xs font-semibold text-emerald-400 font-mono">Role: {item.title}</p>
                    </div>
                    <span className="px-2.5 py-0.5 rounded bg-slate-900 text-[10px] font-mono text-slate-400 border border-slate-800">
                      {item.type}
                    </span>
                  </div>

                  <p className="text-xs text-slate-300 leading-relaxed font-sans">
                    {item.description}
                  </p>

                  <div className="flex flex-wrap items-center gap-1.5 pt-2">
                    {item.highlights.map((h) => (
                      <span
                        key={h}
                        className="px-2 py-0.5 rounded bg-slate-900 border border-slate-800 text-[10px] font-mono text-slate-400"
                      >
                        ✓ {h}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
