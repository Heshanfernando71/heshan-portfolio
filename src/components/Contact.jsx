import React from 'react';
import { Mail, Linkedin, Github, ArrowUpRight, Sparkles, Send } from 'lucide-react';
import { personalData } from '../data/personal';

export default function Contact() {
  return (
    <section id="contact" className="py-20 md:py-28 relative overflow-hidden bg-slate-950/60 border-t border-slate-800/60">
      
      {/* Ambient background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[300px] bg-cyan-500/10 blur-[140px] rounded-full pointer-events-none -z-10"></div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-10">
        
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-mono">
          <Send className="w-3.5 h-3.5" />
          <span>Get in Touch</span>
        </div>

        <div className="space-y-3">
          <h2 className="text-4xl sm:text-5xl font-black text-slate-100 tracking-tight">
            Let's build <span className="gradient-text-cyan">something together.</span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base max-w-xl mx-auto">
            I am always open to discussing academic software projects, full-stack development, security ideas, or technical collaborations.
          </p>
        </div>

        {/* Direct Link Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-3xl mx-auto">
          
          {/* Email Card */}
          <a
            href={`mailto:${personalData.socials.email}`}
            className="glass-card glass-card-hover rounded-2xl p-6 border border-slate-800 flex flex-col items-center justify-center space-y-3 group"
          >
            <div className="w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400 group-hover:scale-110 transition-transform">
              <Mail className="w-6 h-6" />
            </div>
            <div>
              <span className="text-xs font-mono text-slate-400 uppercase tracking-wider block">Email Me</span>
              <span className="text-sm font-semibold text-slate-200 group-hover:text-cyan-300 transition-colors">
                {personalData.socials.email}
              </span>
            </div>
            <span className="text-[11px] font-mono text-cyan-400 flex items-center gap-1">
              Send Email <ArrowUpRight className="w-3 h-3" />
            </span>
          </a>

          {/* LinkedIn Card */}
          <a
            href={personalData.socials.linkedin.url}
            target="_blank"
            rel="noreferrer"
            className="glass-card glass-card-hover rounded-2xl p-6 border border-slate-800 flex flex-col items-center justify-center space-y-3 group"
          >
            <div className="w-12 h-12 rounded-xl bg-indigo-500/10 border border-indigo-500/30 flex items-center justify-center text-indigo-400 group-hover:scale-110 transition-transform">
              <Linkedin className="w-6 h-6" />
            </div>
            <div>
              <span className="text-xs font-mono text-slate-400 uppercase tracking-wider block">LinkedIn</span>
              <span className="text-sm font-semibold text-slate-200 group-hover:text-indigo-300 transition-colors">
                Heshan Thejana Fernando
              </span>
            </div>
            <span className="text-[11px] font-mono text-indigo-400 flex items-center gap-1">
              Connect <ArrowUpRight className="w-3 h-3" />
            </span>
          </a>

          {/* GitHub Card */}
          <a
            href={personalData.socials.github.url}
            target="_blank"
            rel="noreferrer"
            className="glass-card glass-card-hover rounded-2xl p-6 border border-slate-800 flex flex-col items-center justify-center space-y-3 group"
          >
            <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 group-hover:scale-110 transition-transform">
              <Github className="w-6 h-6" />
            </div>
            <div>
              <span className="text-xs font-mono text-slate-400 uppercase tracking-wider block">GitHub</span>
              <span className="text-sm font-semibold text-slate-200 group-hover:text-emerald-300 transition-colors">
                @{personalData.socials.github.username}
              </span>
            </div>
            <span className="text-[11px] font-mono text-emerald-400 flex items-center gap-1">
              View Profile <ArrowUpRight className="w-3 h-3" />
            </span>
          </a>

        </div>

      </div>
    </section>
  );
}
