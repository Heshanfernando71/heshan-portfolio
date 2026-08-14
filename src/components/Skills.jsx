import React, { useState } from 'react';
import { 
  Code2, 
  Coffee, 
  Terminal, 
  FileCode, 
  Layout, 
  Palette, 
  Atom, 
  Wind, 
  Server, 
  Cpu, 
  Globe, 
  Database, 
  Zap, 
  Layers, 
  GitBranch, 
  Github, 
  Box, 
  CloudUpload, 
  Send, 
  BookOpen, 
  Smartphone, 
  List, 
  Image, 
  Sliders, 
  Boxes, 
  Table, 
  ShieldCheck, 
  Workflow,
  Sparkles,
  CheckCircle2
} from 'lucide-react';
import { skillsData } from '../data/skills';

const iconMap = {
  Code2, Coffee, Terminal, FileCode, Layout, Palette, Atom, Wind, 
  Server, Cpu, Globe, Database, Zap, Layers, GitBranch, Github, 
  Box, CloudUpload, Send, BookOpen, Smartphone, List, Image, 
  Sliders, Boxes, Table, ShieldCheck, Workflow
};

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState(skillsData.categories[0].id);

  const selectedCategoryObj = skillsData.categories.find(cat => cat.id === activeCategory) || skillsData.categories[0];

  return (
    <section id="skills" className="py-20 md:py-28 relative overflow-hidden bg-[#0b0f17]">
      
      {/* Background Accent */}
      <div className="absolute top-1/3 right-0 w-96 h-96 bg-cyan-500/10 blur-[130px] rounded-full pointer-events-none -z-10"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="flex flex-col items-center text-center space-y-3 mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-mono">
            <Cpu className="w-3.5 h-3.5" />
            <span>Technical Capabilities</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-100 tracking-tight">
            Skills & <span className="gradient-text-cyan">Technologies</span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base max-w-2xl">
            Structured showcase of programming languages, frameworks, developer tools, and academic technical areas.
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          {skillsData.categories.map((cat) => {
            const isActive = cat.id === activeCategory;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer ${
                  isActive
                    ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 shadow-lg shadow-cyan-500/10'
                    : 'bg-slate-900/80 text-slate-400 hover:text-slate-200 border border-slate-800 hover:bg-slate-800/80'
                }`}
              >
                {cat.title}
              </button>
            );
          })}
        </div>

        {/* Skill Cards Grid for Selected Category */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {selectedCategoryObj.skills.map((skill) => {
            const IconComp = iconMap[skill.icon] || Code2;
            return (
              <div
                key={skill.name}
                className={`glass-card glass-card-hover rounded-2xl p-5 border flex flex-col justify-between ${
                  skill.highlighted
                    ? 'border-slate-800 hover:border-cyan-500/40'
                    : 'border-slate-800/80 hover:border-slate-700'
                }`}
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="w-10 h-10 rounded-xl bg-slate-900 border border-slate-700/80 flex items-center justify-center text-cyan-400 shadow-inner">
                    <IconComp className="w-5 h-5" />
                  </div>
                  {skill.highlighted && (
                    <span className="inline-flex items-center gap-1 text-[10px] font-mono text-cyan-400 bg-cyan-950/60 px-2 py-0.5 rounded border border-cyan-500/30">
                      <Sparkles className="w-3 h-3" /> Core
                    </span>
                  )}
                </div>

                <div>
                  <h3 className="text-base font-bold text-slate-100 flex items-center gap-1.5">
                    <span>{skill.name}</span>
                  </h3>
                  <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                    {skill.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Category Overview Footer Pill */}
        <div className="mt-12 p-4 rounded-2xl bg-slate-900/60 border border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-slate-400">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            <span>Showing <strong className="text-cyan-300">{selectedCategoryObj.skills.length}</strong> technologies in <strong className="text-slate-200">{selectedCategoryObj.title}</strong></span>
          </div>
          <span className="text-slate-500">// Categorized data driven structure</span>
        </div>

      </div>
    </section>
  );
}
