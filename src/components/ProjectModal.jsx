import React, { useEffect } from 'react';
import { X, Github, ExternalLink, CheckCircle2, Clock, Cpu, UserCheck, Layers } from 'lucide-react';

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  if (!project) return null;

  const isCompleted = project.status === 'Completed';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 lg:p-8 bg-black/80 backdrop-blur-md animate-fadeIn">
      
      {/* Modal Container */}
      <div 
        className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto glass-card rounded-2xl border border-slate-700 shadow-2xl p-6 sm:p-8 space-y-6 text-slate-100 bg-[#0d131f]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-xl bg-slate-800 text-slate-400 hover:text-slate-100 hover:bg-slate-700 transition-colors"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="space-y-3 pr-8">
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-3 py-1 rounded-full text-xs font-mono font-semibold bg-cyan-950 text-cyan-300 border border-cyan-500/30">
              {project.category}
            </span>

            {isCompleted ? (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono bg-emerald-950 text-emerald-400 border border-emerald-500/30">
                <CheckCircle2 className="w-3.5 h-3.5" /> Completed
              </span>
            ) : (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono bg-amber-950 text-amber-300 border border-amber-500/30">
                <Clock className="w-3.5 h-3.5 animate-pulse" /> Currently in Development
              </span>
            )}
          </div>

          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-100">
            {project.title}
          </h2>
        </div>

        {/* Project Visual Display Banner */}
        <div className="relative rounded-xl overflow-hidden bg-slate-900 border border-slate-800 p-6 flex flex-col items-center justify-center min-h-[160px] text-center">
          <div className="w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400 mb-3">
            <Layers className="w-6 h-6" />
          </div>
          <span className="text-sm font-mono text-slate-300 font-semibold">{project.title}</span>
          <span className="text-xs text-slate-500 mt-1">[ Project Visual Placeholder — Image path: {project.image} ]</span>
        </div>

        {/* Overview Section */}
        <div className="space-y-2">
          <h3 className="text-sm font-mono uppercase text-cyan-400 tracking-wider flex items-center gap-1.5">
            <Cpu className="w-4 h-4" /> Project Description
          </h3>
          <p className="text-sm text-slate-300 leading-relaxed font-sans">
            {project.description}
          </p>
        </div>

        {/* My Contribution Section */}
        <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 space-y-2">
          <h3 className="text-sm font-mono uppercase text-emerald-400 tracking-wider flex items-center gap-1.5">
            <UserCheck className="w-4 h-4" /> My Specific Contribution
          </h3>
          <p className="text-sm text-slate-300 leading-relaxed font-sans">
            {project.myContribution}
          </p>
        </div>

        {/* Technologies Grid */}
        <div className="space-y-2">
          <h3 className="text-xs font-mono uppercase text-slate-400 tracking-wider">
            Technologies Used
          </h3>
          <div className="flex flex-wrap gap-1.5">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="px-2.5 py-1 rounded-lg bg-slate-800 border border-slate-700 text-xs font-mono text-slate-200"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Skills Demonstrated */}
        {project.skillsDemonstrated && (
          <div className="space-y-2">
            <h3 className="text-xs font-mono uppercase text-slate-400 tracking-wider">
              Skills Demonstrated
            </h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-300 font-sans">
              {project.skillsDemonstrated.map((skill) => (
                <li key={skill} className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-400"></span>
                  <span>{skill}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Buttons / Actions */}
        <div className="pt-4 border-t border-slate-800 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            {project.githubUrl ? (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-100 text-xs font-semibold border border-slate-700 transition-colors"
              >
                <Github className="w-4 h-4" />
                <span>GitHub Repository</span>
              </a>
            ) : (
              <button
                disabled
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-500 text-xs font-mono cursor-not-allowed"
              >
                <Github className="w-4 h-4" />
                <span>GitHub — Coming Soon</span>
              </button>
            )}

            {project.demoUrl ? (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-cyan-500 text-slate-950 hover:bg-cyan-400 text-xs font-bold transition-colors"
              >
                <ExternalLink className="w-4 h-4" />
                <span>Live Demo</span>
              </a>
            ) : (
              <button
                disabled
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-500 text-xs font-mono cursor-not-allowed"
              >
                <ExternalLink className="w-4 h-4" />
                <span>Live Demo — N/A</span>
              </button>
            )}
          </div>

          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-medium text-slate-300"
          >
            Close
          </button>
        </div>

      </div>
    </div>
  );
}
