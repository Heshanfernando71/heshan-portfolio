import React from 'react';
import { FileText, Download, CheckCircle, Sparkles } from 'lucide-react';
import { personalData } from '../data/personal';

export default function Resume() {
  return (
    <section id="resume" className="py-20 md:py-28 relative overflow-hidden bg-[#0b0f17]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        
        <div className="glass-card rounded-3xl p-8 sm:p-12 border border-slate-800 relative overflow-hidden space-y-6">
          
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-cyan-500 via-indigo-500 to-emerald-500 p-0.5 mx-auto shadow-xl">
            <div className="w-full h-full bg-slate-900 rounded-[14px] flex items-center justify-center text-cyan-400">
              <FileText className="w-8 h-8" />
            </div>
          </div>

          <div className="space-y-2">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-100">
              Curriculum <span className="gradient-text-cyan">Vitae</span>
            </h2>
            <p className="text-slate-400 text-sm sm:text-base max-w-xl mx-auto">
              Download my complete professional profile summarizing my undergraduate coursework, programming skills, and project experience.
            </p>
          </div>

          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href={personalData.resume.downloadUrl}
              download={personalData.resume.filename}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 px-8 py-4 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-slate-950 font-bold text-sm shadow-xl shadow-cyan-500/20 transition-all transform hover:scale-105"
            >
              <Download className="w-5 h-5" />
              <span>Download CV (PDF)</span>
            </a>
          </div>

          <div className="pt-4 border-t border-slate-800/80 flex flex-wrap items-center justify-center gap-4 text-xs font-mono text-slate-400">
            <span className="flex items-center gap-1.5 text-emerald-400">
              <CheckCircle className="w-4 h-4" /> Ready for review
            </span>
            <span>•</span>
            <span>Updated for Level 2 Academic Tenure</span>
            <span>•</span>
            <span className="text-slate-500">File target: public{personalData.resume.downloadUrl}</span>
          </div>

        </div>

      </div>
    </section>
  );
}
