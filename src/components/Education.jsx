import React from 'react';
import { 
  GraduationCap, 
  BookOpen, 
  Calendar, 
  Code, 
  Globe, 
  Database, 
  Cpu, 
  Smartphone, 
  Workflow, 
  HardDrive, 
  Terminal, 
  Network, 
  Zap,
  Award
} from 'lucide-react';
import { educationData } from '../data/education';

const courseworkIcons = {
  Code: Code,
  Globe: Globe,
  Database: Database,
  Cpu: Cpu,
  Smartphone: Smartphone,
  Workflow: Workflow,
  HardDrive: HardDrive,
  Terminal: Terminal,
  Network: Network,
  Zap: Zap
};

export default function Education() {
  return (
    <section id="education" className="py-20 md:py-28 relative overflow-hidden bg-slate-950/40 border-t border-slate-800/60">
      
      {/* Background Glow */}
      <div className="absolute top-1/2 right-1/4 w-80 h-80 bg-indigo-500/10 blur-[120px] rounded-full pointer-events-none -z-10"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col items-center text-center space-y-3 mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-mono">
            <GraduationCap className="w-3.5 h-3.5" />
            <span>Academic Background</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-100 tracking-tight">
            Education & <span className="gradient-text-cyan">Coursework</span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base max-w-2xl">
            My formal university studies at the University of Kelaniya, combining computer science theory with information technology management.
          </p>
        </div>

        {/* Timeline & Degree Card */}
        <div className="max-w-4xl mx-auto space-y-8">
          
          <div className="glass-card rounded-2xl p-6 sm:p-10 border border-slate-800 relative overflow-hidden">
            
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 border-b border-slate-800/80 pb-8">
              
              <div className="flex items-start gap-4">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-cyan-500 to-indigo-600 p-0.5 shrink-0 shadow-lg">
                  <div className="w-full h-full bg-slate-900 rounded-[14px] flex items-center justify-center text-cyan-400">
                    <GraduationCap className="w-7 h-7" />
                  </div>
                </div>

                <div>
                  <h3 className="text-xl sm:text-2xl font-bold text-slate-100">
                    {educationData.institution}
                  </h3>
                  <p className="text-base text-cyan-300 font-semibold mt-1">
                    {educationData.degree}
                  </p>
                  <div className="flex flex-wrap items-center gap-3 mt-2 text-xs font-mono text-slate-400">
                    <span className="bg-slate-900 px-2.5 py-1 rounded border border-slate-800 text-slate-300">
                      ID: {educationData.studentId}
                    </span>
                    <span className="bg-cyan-950 text-cyan-400 px-2.5 py-1 rounded border border-cyan-500/30">
                      {educationData.currentLevel}
                    </span>
                  </div>
                </div>
              </div>

              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-800 text-xs font-mono text-slate-400">
                <Calendar className="w-4 h-4 text-emerald-400" />
                <span>{educationData.period}</span>
              </div>

            </div>

            {/* Description Narrative */}
            <div className="pt-6">
              <p className="text-slate-300 text-sm leading-relaxed font-sans">
                {educationData.description}
              </p>
            </div>

            {/* Academic Modules / Coursework Grid */}
            <div className="mt-8 space-y-4">
              <h4 className="text-xs font-mono uppercase text-slate-400 tracking-wider flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-cyan-400" />
                <span>Core Academic Modules & Subjects</span>
              </h4>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {educationData.coursework.map((course) => {
                  const IconComp = courseworkIcons[course.icon] || Code;
                  return (
                    <div
                      key={course.title}
                      className="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800 hover:border-cyan-500/40 transition-all flex items-center gap-3"
                    >
                      <div className="w-8 h-8 rounded-lg bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400 shrink-0">
                        <IconComp className="w-4 h-4" />
                      </div>
                      <span className="text-xs font-medium text-slate-200">
                        {course.title}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
