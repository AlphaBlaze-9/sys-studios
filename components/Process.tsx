import React from 'react';
import { SearchIcon, PenIcon, CodeIcon, RocketIcon } from './Icons';

const steps = [
  {
    icon: <SearchIcon className="w-6 h-6 text-brand-400" />,
    title: "Discover & Audit",
    description: "We learn your mission and who you serve, then audit any existing site to find the barriers keeping people out."
  },
  {
    icon: <PenIcon className="w-6 h-6 text-accent-400" />,
    title: "Inclusive Design",
    description: "Clear layouts, readable type, strong color contrast, and plain language, all checked against WCAG 2.2 AA before any code is written."
  },
  {
    icon: <CodeIcon className="w-6 h-6 text-sky-400" />,
    title: "Accessible Build",
    description: "Semantic HTML, full keyboard navigation, descriptive alt text, and labeled forms, so donating or signing up works for everyone."
  },
  {
    icon: <RocketIcon className="w-6 h-6 text-indigo-400" />,
    title: "Test & Launch",
    description: "Automated checks plus hands-on testing with screen readers and keyboard-only navigation. We launch only when it passes."
  }
];

export const Process: React.FC = () => {
  return (
    <section className="min-h-screen pt-32 pb-20 bg-slate-950 relative overflow-hidden flex flex-col justify-center">
      {/* Decorative Background Mesh */}
      <div className="absolute inset-0 opacity-20">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-r from-brand-900 via-slate-900 to-accent-900 rounded-full blur-[100px] rotate-12"></div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-24 animate-fade-in">
          <h2 className="text-5xl md:text-6xl font-bold text-white tracking-tight">How We Work</h2>
          <p className="mt-6 text-xl text-slate-400 max-w-2xl mx-auto font-light">Accessibility is built into every step, not bolted on at the end.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 animate-slide-up">
          {steps.map((step, index) => (
            <div key={index} className="relative group">
              {/* Connector Line (Desktop) */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-10 left-1/2 w-full h-px bg-gradient-to-r from-slate-800 via-slate-700 to-slate-800 -z-10"></div>
              )}
              
              <div className="flex flex-col items-center text-center p-6 rounded-2xl transition-colors duration-300 hover:bg-white/5">
                <div className="w-20 h-20 rounded-2xl bg-slate-900 border border-white/10 flex items-center justify-center mb-8 shadow-2xl group-hover:scale-110 group-hover:border-brand-500/30 transition-all duration-300 relative z-10">
                  <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent rounded-2xl"></div>
                  {step.icon}
                </div>
                <h3 className="text-2xl font-bold text-white mb-4">{step.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};