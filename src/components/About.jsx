import React from 'react';
import { 
  User, 
  GraduationCap, 
  BookOpen, 
  Calendar, 
  CheckCircle2, 
  Code2, 
  Layout, 
  Layers, 
  Cpu, 
  Smartphone, 
  ShieldCheck, 
  Sparkles,
  Award
} from 'lucide-react';
import { personalData } from '../data/personal';

const journeyIcons = {
  Code2: Code2,
  Layout: Layout,
  Layers: Layers,
  Cpu: Cpu,
  Smartphone: Smartphone,
  ShieldCheck: ShieldCheck
};

export default function About() {
  return (
    <section id="about" className="py-20 md:py-28 relative overflow-hidden bg-slate-950/40 border-t border-slate-800/60">
      
      {/* Background Subtle Accent */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-72 h-72 bg-emerald-500/10 blur-[100px] rounded-full pointer-events-none -z-10"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center space-y-3 mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-mono">
            <User className="w-3.5 h-3.5" />
            <span>Profile & Background</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-100 tracking-tight">
            About <span className="gradient-text-cyan">Me</span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base max-w-2xl">
            Undergraduate student combining management theory with practical software development, web security, and system engineering.
          </p>
        </div>

        {/* Top Grid: Profile Image & Details */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start mb-16">
          
          {/* Left - Animated Profile Image */}
          <div className="lg:col-span-4 relative group lg:sticky lg:top-32">
             {/* Glowing animated background */}
             <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500 via-indigo-500 to-emerald-500 rounded-3xl opacity-30 group-hover:opacity-50 blur-lg transition duration-700 animate-pulse-slow"></div>
             
             {/* Image Container with Float Animation */}
             <div className="relative rounded-3xl overflow-hidden border border-slate-700/60 bg-slate-900 aspect-[3/4] shadow-2xl animate-float">
                {personalData.profileImage ? (
                  <img 
                    src={personalData.profileImage} 
                    alt={personalData.name} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-cyan-500/30">
                    <User className="w-32 h-32" />
                  </div>
                )}
                
                {/* Overlay Gradient for depth */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-900/10 to-transparent pointer-events-none"></div>
             </div>
          </div>

          {/* Right - Info Cards & Narrative */}
          <div className="lg:col-span-8 space-y-6">
            
            {/* Personal Info Card */}
            <div className="glass-card rounded-2xl p-6 sm:p-8 relative overflow-hidden border border-slate-800">
              <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/10 blur-2xl rounded-full pointer-events-none"></div>

              <div className="border-b border-slate-800 pb-6 mb-6">
                  <h3 className="text-2xl font-bold text-slate-100">{personalData.name}</h3>
                  <p className="text-sm font-mono text-cyan-400 mt-1">{personalData.academic.currentLevel}</p>
                  <p className="text-sm text-slate-400 font-mono mt-1">Student ID: {personalData.academic.studentId}</p>
              </div>

              {/* Academic Spec Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-sm font-sans mb-6">
                <div className="flex items-start gap-3">
                  <GraduationCap className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="text-slate-400 block text-xs uppercase tracking-wider font-mono">University</span>
                    <span className="text-slate-200 font-medium">{personalData.academic.university}</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <BookOpen className="w-5 h-5 text-indigo-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="text-slate-400 block text-xs uppercase tracking-wider font-mono">Degree Program</span>
                    <span className="text-slate-200 font-medium">{personalData.academic.degree}</span>
                  </div>
                </div>
              </div>

              {/* Quick Stat Pill Grid */}
              <div className="pt-4 border-t border-slate-800 grid grid-cols-3 gap-3 text-center">
                <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800">
                  <span className="text-xl font-bold text-cyan-400 font-mono">L2</span>
                  <span className="block text-[11px] text-slate-400 mt-0.5">Year Level</span>
                </div>
                <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800">
                  <span className="text-xl font-bold text-emerald-400 font-mono">4+</span>
                  <span className="block text-[11px] text-slate-400 mt-0.5">Projects</span>
                </div>
                <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800">
                  <span className="text-xl font-bold text-indigo-400 font-mono">3</span>
                  <span className="block text-[11px] text-slate-400 mt-0.5">Core Focus</span>
                </div>
              </div>

            </div>

            {/* Narrative Bio */}
            <div className="glass-card rounded-2xl p-6 sm:p-8 space-y-4 border border-slate-800">
              <h3 className="text-xl font-bold text-slate-100 flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-cyan-400" />
                <span>My Academic & Developer Story</span>
              </h3>
              
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                As a Level 2 undergraduate studying <strong className="text-cyan-300">Management and Information Technology</strong> at the University of Kelaniya, I bridge analytical business thinking with hands-on software development.
              </p>

              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                My journey began with object-oriented programming concepts in Java, translating logic into practical code structures. I quickly expanded into modern web application development using modern frameworks like React, Node.js, and relational databases.
              </p>

              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                Today, I am actively broadening my technical spectrum towards <strong className="text-emerald-300">cybersecurity</strong> (application security, authentication, and secure coding) and <strong className="text-indigo-300">DevOps practices</strong> (Docker containerization, automated deployments, and continuous integration).
              </p>
            </div>

            {/* Core Values / Commitments */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-semibold text-slate-200">Practical Problem Solving</h4>
                  <p className="text-xs text-slate-400 mt-1">Building software solutions that address real business requirements.</p>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-semibold text-slate-200">Continuous Learning</h4>
                  <p className="text-xs text-slate-400 mt-1">Actively learning new tools, security standards, and DevOps patterns.</p>
                </div>
              </div>
            </div>

          </div>

        </div>

        {/* Development Journey Flowchart Section */}
        <div className="glass-card rounded-2xl p-6 sm:p-10 border border-slate-800 space-y-8">
          <div className="flex flex-col items-center text-center space-y-2">
            <h3 className="text-xl sm:text-2xl font-bold text-slate-100 flex items-center gap-2">
              <Award className="w-5 h-5 text-cyan-400" />
              <span>Development Journey</span>
            </h3>
            <p className="text-slate-400 text-xs sm:text-sm max-w-xl">
              Visual evolution of my technical progression from basic programming to full-stack, mobile, and security domain explorations.
            </p>
          </div>

          {/* Journey Path Flow Diagram */}
          <div className="relative">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {personalData.journeySteps.map((step, idx) => {
                const IconComponent = journeyIcons[step.icon] || Code2;
                return (
                  <div
                    key={step.title}
                    className="relative group p-5 rounded-xl bg-slate-900/90 border border-slate-800 hover:border-cyan-500/40 transition-all duration-300 hover:-translate-y-1"
                  >
                    <div className="flex items-center justify-between mb-3">
                      <div className="w-10 h-10 rounded-lg bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400 group-hover:scale-110 transition-transform">
                        <IconComponent className="w-5 h-5" />
                      </div>
                      <span className="font-mono text-xs font-bold text-slate-500 bg-slate-800/80 px-2 py-0.5 rounded">
                        Step 0{idx + 1}
                      </span>
                    </div>

                    <h4 className="text-base font-bold text-slate-100 group-hover:text-cyan-300 transition-colors">
                      {step.title}
                    </h4>
                    <p className="text-xs text-slate-400 mt-1.5 leading-relaxed">
                      {step.desc}
                    </p>

                    {/* Sequential Arrow Indicator */}
                    {idx < personalData.journeySteps.length - 1 && (
                      <div className="hidden lg:block absolute -right-3 top-1/2 -translate-y-1/2 z-10 text-cyan-500/60">
                        →
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
