import React from 'react';
import { Target, Shield, Server, Code, Sparkles } from 'lucide-react';
import { personalData } from '../data/personal';

export default function CareerGoal() {
  return (
    <section className="py-20 md:py-28 relative overflow-hidden bg-slate-950/80 border-t border-slate-800/80">
      
      {/* Glow Center */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-gradient-to-r from-cyan-500/15 via-indigo-500/15 to-emerald-500/15 blur-[140px] rounded-full pointer-events-none -z-10"></div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
        
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-mono shadow-inner">
          <Target className="w-4 h-4 text-cyan-400" />
          <span>Professional Trajectory</span>
        </div>

        {/* Motto Banner */}
        <div className="space-y-4">
          <h2 className="text-3xl sm:text-5xl font-black text-slate-100 tracking-tight">
            {personalData.careerGoal.heading}
          </h2>

          <div className="py-3 px-6 rounded-2xl bg-slate-900/90 border border-slate-800 max-w-xl mx-auto backdrop-blur-md shadow-xl">
            <span className="text-2xl sm:text-3xl font-extrabold gradient-text-primary font-mono tracking-wider">
              {personalData.careerGoal.motto}
            </span>
          </div>
        </div>

        {/* Goal Paragraph */}
        <p className="text-slate-300 text-base sm:text-lg leading-relaxed max-w-3xl mx-auto font-sans">
          "{personalData.careerGoal.content}"
        </p>

        {/* 3 Step Process Pill */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 max-w-3xl mx-auto">
          <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 flex items-center justify-center gap-3">
            <Code className="w-5 h-5 text-cyan-400" />
            <div className="text-left">
              <span className="block text-xs font-mono text-cyan-400">Phase 1</span>
              <span className="text-sm font-bold text-slate-200">Build Software</span>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 flex items-center justify-center gap-3">
            <Shield className="w-5 h-5 text-emerald-400" />
            <div className="text-left">
              <span className="block text-xs font-mono text-emerald-400">Phase 2</span>
              <span className="text-sm font-bold text-slate-200">Secure Systems</span>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 flex items-center justify-center gap-3">
            <Server className="w-5 h-5 text-indigo-400" />
            <div className="text-left">
              <span className="block text-xs font-mono text-indigo-400">Phase 3</span>
              <span className="text-sm font-bold text-slate-200">Deploy & Scale</span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
