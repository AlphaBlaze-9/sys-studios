import React from 'react';
import { CodeIcon, SearchIcon, SmartphoneIcon } from './Icons';

const services = [
  {
    icon: <CodeIcon className="w-10 h-10 text-brand-400" />,
    title: "Accessible Nonprofit Websites",
    description: "New websites built to WCAG 2.2 AA from the first sketch: semantic structure, full keyboard support, screen reader labels, readable contrast, and donation and volunteer forms anyone can complete."
  },
  {
    icon: <SearchIcon className="w-10 h-10 text-accent-400" />,
    title: "Accessibility Audits & Fixes",
    description: "Already have a site? We test it with automated tools, keyboard-only navigation, and screen readers, give you a plain-language report of what's blocking people, and fix it."
  },
  {
    icon: <SmartphoneIcon className="w-10 h-10 text-sky-400" />,
    title: "Accessible Mobile Apps",
    description: "Cross-platform apps for iOS and Android that work with VoiceOver, TalkBack, and dynamic text sizes, so your programs reach people on the devices they already use."
  }
];

export const Services: React.FC = () => {
  return (
    <section className="min-h-screen pt-32 pb-20 bg-slate-950 relative overflow-hidden">
        {/* Subtle Grid Background */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_100%)]"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-24 animate-fade-in">
          <h2 className="text-5xl md:text-6xl font-bold text-white tracking-tight mb-8">What We Do</h2>
          <p className="mt-4 text-xl text-slate-400 max-w-3xl mx-auto font-light">
            More than 1 in 4 U.S. adults has a disability. If your website doesn't work for them, your mission doesn't reach them. Accessibility is the core of every project we take on, not an add-on.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-7xl mx-auto animate-slide-up">
          {services.map((service, index) => (
            <div key={index} className="group relative h-full">
               {/* Hover Glow Effect */}
               <div className="absolute -inset-0.5 bg-gradient-to-r from-brand-500 to-accent-600 rounded-3xl opacity-0 group-hover:opacity-30 blur-xl transition duration-500"></div>
               
               <div className="card-hover-effect relative h-full p-10 bg-slate-900 border border-white/5 rounded-3xl overflow-hidden flex flex-col justify-center backdrop-blur-xl">
                 
                 <div className="relative z-10">
                   <div className="mb-8 bg-slate-950/80 w-24 h-24 rounded-2xl flex items-center justify-center border border-white/5 shadow-2xl group-hover:scale-110 group-hover:rotate-3 transition-transform duration-500">
                     {service.icon}
                   </div>
                   <h3 className="text-3xl font-bold text-white mb-6 tracking-tight">{service.title}</h3>
                   <p className="text-slate-400 leading-relaxed text-lg font-light">
                     {service.description}
                   </p>
                 </div>
               </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};