import React from 'react';
import { 
  ArrowRight, 
  Github, 
  FileText, 
  User, 
  Terminal, 
  ShieldCheck, 
  Server, 
  Code2, 
  Sparkles,
  ExternalLink,
  ChevronRight
} from 'lucide-react';
import { personalData } from '../data/personal';

export default function Hero() {
  const handleScroll = (href) => {
    const element = document.querySelector(href);
    if (element) {
      const offsetTop = element.getBoundingClientRect().top + window.pageYOffset - 80;
      window.scrollTo({ top: offsetTop, behavior: 'smooth' });
    }
  };

  return (
    <section 
      id="home" 
      className="relative pt-32 pb-20 md:pt-40 md:pb-32 overflow-hidden bg-grid-pattern"
    >
      {/* Background Ambient Glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-cyan-500/15 blur-[120px] rounded-full pointer-events-none -z-10"></div>
      <div className="absolute top-1/3 right-10 w-[400px] h-[400px] bg-indigo-600/15 blur-[140px] rounded-full pointer-events-none -z-10"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column - Hero Content */}
          <div className="lg:col-span-7 flex flex-col space-y-6">
            
            {/* Top Status Pill */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-950/60 border border-cyan-500/30 text-cyan-300 text-xs font-mono w-fit shadow-inner">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-400"></span>
              </span>
              <span>Level 2 Undergraduate • University of Kelaniya</span>
            </div>

            {/* Main Headline */}
            <div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-100 tracking-tight leading-none">
                {personalData.name}
              </h1>
              <p className="mt-3 text-lg sm:text-xl font-semibold text-slate-300 gradient-text-cyan tracking-wide">
                {personalData.primaryMotto}
              </p>
            </div>

            {/* Sub-tagline */}
            <div className="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800/80 backdrop-blur-sm text-sm font-mono text-cyan-400 leading-relaxed">
              <span className="text-slate-500">// Role & Focus</span>
              <br />
              {personalData.roleTitle}
            </div>

            {/* Main Bio Paragraph */}
            <p className="text-slate-300 text-base sm:text-lg leading-relaxed max-w-2xl font-sans">
              {personalData.bio}
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                onClick={() => handleScroll('#projects')}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-slate-950 font-bold text-sm shadow-lg shadow-cyan-500/25 transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
              >
                <span>View Projects</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={() => handleScroll('#about')}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-slate-800/90 hover:bg-slate-700/90 border border-slate-700 text-slate-200 hover:text-white font-medium text-sm transition-all duration-200 cursor-pointer"
              >
                <User className="w-4 h-4 text-cyan-400" />
                <span>About Me</span>
              </button>

              <a
                href={personalData.resume.downloadUrl}
                download={personalData.resume.filename}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-slate-800/90 hover:bg-slate-700/90 border border-slate-700 text-slate-200 hover:text-white font-medium text-sm transition-all duration-200"
              >
                <FileText className="w-4 h-4 text-emerald-400" />
                <span>Download CV</span>
              </a>

              <a
                href={personalData.socials.github.url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center p-3 rounded-xl bg-slate-900/90 hover:bg-slate-800 border border-slate-800 text-slate-300 hover:text-cyan-400 transition-colors"
                title="GitHub Profile"
              >
                <Github className="w-5 h-5" />
              </a>
            </div>

            {/* Technology Pills */}
            <div className="pt-4 flex flex-wrap items-center gap-2 text-xs font-mono text-slate-400">
              <span className="text-slate-500">Core Stack:</span>
              <span className="px-2.5 py-1 rounded-md bg-slate-800/60 border border-slate-700/50 text-slate-300">Java</span>
              <span className="px-2.5 py-1 rounded-md bg-slate-800/60 border border-slate-700/50 text-slate-300">React</span>
              <span className="px-2.5 py-1 rounded-md bg-slate-800/60 border border-slate-700/50 text-slate-300">Node.js</span>
              <span className="px-2.5 py-1 rounded-md bg-slate-800/60 border border-slate-700/50 text-slate-300">PostgreSQL</span>
              <span className="px-2.5 py-1 rounded-md bg-slate-800/60 border border-slate-700/50 text-slate-300">Docker</span>
            </div>

          </div>

          {/* Right Column - Developer Visual Code Graphic */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              
              {/* Decorative Frame Glow */}
              <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-cyan-500 via-indigo-500 to-emerald-500 opacity-30 blur-lg animate-pulse-slow"></div>

              {/* Terminal Window Card */}
              <div className="relative rounded-2xl bg-slate-950 border border-slate-800/90 shadow-2xl overflow-hidden font-mono text-xs text-slate-300">
                
                {/* Terminal Header */}
                <div className="flex items-center justify-between px-4 py-3 bg-slate-900/90 border-b border-slate-800">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-rose-500/80"></div>
                    <div className="w-3 h-3 rounded-full bg-amber-500/80"></div>
                    <div className="w-3 h-3 rounded-full bg-emerald-500/80"></div>
                  </div>
                  <div className="flex items-center gap-1 text-[11px] text-slate-400 font-mono">
                    <Terminal className="w-3.5 h-3.5 text-cyan-400" />
                    <span>heshan-developer-profile.ts</span>
                  </div>
                  <span className="text-[10px] text-emerald-400 bg-emerald-950/60 px-2 py-0.5 rounded border border-emerald-500/30">
                    LIVE
                  </span>
                </div>

                {/* Terminal Body */}
                <div className="p-5 space-y-3 bg-[#0d131f] text-slate-300 leading-relaxed overflow-x-auto">
                  <div>
                    <span className="text-purple-400">const</span>{' '}
                    <span className="text-cyan-300">developer</span>{' '}
                    <span className="text-purple-400">=</span> &#123;
                  </div>

                  <div className="pl-4 space-y-1">
                    <div>
                      <span className="text-indigo-300">name:</span>{' '}
                      <span className="text-emerald-300">"{personalData.name}"</span>,
                    </div>
                    <div>
                      <span className="text-indigo-300">studentID:</span>{' '}
                      <span className="text-emerald-300">"{personalData.academic.studentId}"</span>,
                    </div>
                    <div>
                      <span className="text-indigo-300">university:</span>{' '}
                      <span className="text-emerald-300">"{personalData.academic.university}"</span>,
                    </div>
                    <div>
                      <span className="text-indigo-300">degree:</span>{' '}
                      <span className="text-emerald-300">"BSc (Hons) MIT"</span>,
                    </div>
                    <div>
                      <span className="text-indigo-300">level:</span>{' '}
                      <span className="text-amber-300">2</span>,
                    </div>
                    <div>
                      <span className="text-indigo-300">coreStack:</span> [
                      <span className="text-emerald-300">"Java"</span>,{' '}
                      <span className="text-emerald-300">"React"</span>,{' '}
                      <span className="text-emerald-300">"Node.js"</span>,{' '}
                      <span className="text-emerald-300">"PostgreSQL"</span>],
                    </div>
                    <div>
                      <span className="text-indigo-300">aspiringIn:</span> [
                      <span className="text-cyan-300">"Full-Stack"</span>,{' '}
                      <span className="text-emerald-300">"Cybersecurity"</span>,{' '}
                      <span className="text-purple-300">"DevOps"</span>]
                    </div>
                  </div>

                  <div>&#125;;</div>

                  <div className="pt-2 border-t border-slate-800/80 flex items-center gap-2 text-cyan-400">
                    <span className="text-emerald-400">❯</span>
                    <span>heshan.buildSecureDeploy()</span>
                    <span className="w-2 h-4 bg-cyan-400 animate-pulse"></span>
                  </div>
                </div>

                {/* Floating Skill Badges overlay */}
                <div className="px-4 py-3 bg-slate-900/80 border-t border-slate-800 flex items-center justify-between text-[11px] text-slate-400">
                  <span className="flex items-center gap-1.5 text-cyan-300">
                    <Code2 className="w-3.5 h-3.5" /> Full-Stack
                  </span>
                  <span className="flex items-center gap-1.5 text-emerald-300">
                    <ShieldCheck className="w-3.5 h-3.5" /> Web Security
                  </span>
                  <span className="flex items-center gap-1.5 text-indigo-300">
                    <Server className="w-3.5 h-3.5" /> Docker / DevOps
                  </span>
                </div>

              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
