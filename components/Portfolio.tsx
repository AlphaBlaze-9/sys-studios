import React, { useState } from 'react';
import { LayoutIcon, SmartphoneIcon, ArrowRightIcon } from './Icons';
import { Page } from '../types';


import HomePageSS from '../assets/HomePageSS.png';
import LightUpLivesHomePage from '../assets/LightUpLivesHomePage.png';
import HoustonHandsOfHopeHome from '../assets/HoustonHandsOfHopeHome.png';
import VandeHome from '../assets/VandeHome.png';
import Code4FeedersHome from '../assets/Code4Feeders.png';
import BridgingDestinyHome from '../assets/Bridging_Destiny.png';
import YouthInVestHome from '../assets/YouthInVestHome.png';
import Area8Home from '../assets/Area8Home.png';


type Tab = 'websites' | 'apps';


interface PortfolioProps {
  onNavigate?: (page: Page) => void;
}


export const Portfolio: React.FC<PortfolioProps> = ({ onNavigate }) => {
  const [activeTab, setActiveTab] = useState<Tab>('websites');


  return (
    <section className="min-h-screen pt-32 pb-20 bg-slate-950 relative overflow-hidden">
      {/* Background noise/grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:24px_24px]"></div>
      <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent"></div>


      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-end mb-10 gap-4 animate-fade-in">
          <div>
            <h2 className="text-5xl md:text-6xl font-bold text-white tracking-tight">Selected Work</h2>
            <p className="mt-6 text-slate-400 text-xl max-w-2xl font-light">
              Websites for nonprofits and mission-driven organizations fighting hunger, supporting communities, and educating young people. With 25+ sites built and 1,000+ users reached, here are a few highlights.
            </p>
          </div>
        </div>


        {/* Tab Toggle */}
        <div className="flex items-center mb-12">
          <div className="inline-flex items-center gap-1 p-1.5 rounded-full bg-slate-900/70 border border-white/10 backdrop-blur-md shadow-lg">
            <button
              onClick={() => setActiveTab('websites')}
              className={`relative px-7 py-2.5 rounded-full text-sm font-semibold tracking-wide transition-all duration-300 ${activeTab === 'websites'
                ? 'bg-brand-500/20 text-brand-300 border border-brand-500/30 shadow-[0_0_16px_rgba(14,165,233,0.15)]'
                : 'text-slate-400 hover:text-slate-200'
                }`}
            >
              <span className="flex items-center gap-2">
                <LayoutIcon className="w-4 h-4" />
                Websites
              </span>
            </button>
            <button
              onClick={() => setActiveTab('apps')}
              className={`relative px-7 py-2.5 rounded-full text-sm font-semibold tracking-wide transition-all duration-300 ${activeTab === 'apps'
                ? 'bg-brand-500/20 text-brand-300 border border-brand-500/30 shadow-[0_0_16px_rgba(14,165,233,0.15)]'
                : 'text-slate-400 hover:text-slate-200'
                }`}
            >
              <span className="flex items-center gap-2">
                <SmartphoneIcon className="w-4 h-4" />
                Apps
              </span>
            </button>
          </div>
        </div>


        {/* Work Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8">


          {/* ── WEBSITES ─────────────────────────────────────────── */}
          {activeTab === 'websites' && (
            <>
              {/* Youth In Vest */}
              <div className="relative w-full h-[580px] rounded-[2rem] border border-white/5 bg-slate-900/40 backdrop-blur-xl overflow-hidden group animate-slide-up shadow-2xl">
                <div className="absolute inset-0 p-6 sm:p-8 z-20 flex flex-col">
                  <div className="flex items-start justify-between gap-6">
                    <div>
                      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-slate-300 text-xs font-semibold tracking-wide">
                        Live Website
                      </div>
                      <h3 className="mt-3 text-2xl xl:text-3xl font-bold text-white tracking-tight">Youth In Vest</h3>
                      <p className="mt-2 text-slate-400 max-w-xl text-base font-light leading-relaxed">
                        A modern digital experience empowering youth through financial literacy and investment education.
                      </p>
                    </div>
                    <div className="w-16 h-16 rounded-2xl bg-slate-800/50 border border-white/10 flex items-center justify-center shadow-2xl backdrop-blur-md">
                      <LayoutIcon className="w-8 h-8 text-brand-400" />
                    </div>
                  </div>
                  <div className="mt-4 flex-1 rounded-2xl border border-white/10 bg-slate-950/40 overflow-hidden relative">
                    <img src={YouthInVestHome} alt="Youth In Vest homepage screenshot" className="w-full h-full object-cover" loading="lazy" />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent" />
                  </div>
                  <div className="mt-4 flex items-center gap-4">
                    <a href="https://youth-in-vest-website.vercel.app" target="_blank" rel="noreferrer" className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-brand-500/10 border border-brand-500/20 text-brand-300 text-sm font-bold tracking-widest uppercase shadow-[0_0_20px_rgba(14,165,233,0.1)] hover:bg-brand-500/15 transition">
                      Visit Site
                      <svg aria-hidden="true" viewBox="0 0 24 24" className="w-4 h-4" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M7 17L17 7M17 7H9M17 7V15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </a>
                  </div>
                </div>
                <div className="absolute -top-[20%] -left-[10%] w-[600px] h-[600px] bg-brand-500/10 rounded-full blur-[100px] pointer-events-none mix-blend-screen animate-pulse-slow"></div>
                <div className="absolute -bottom-[20%] -right-[10%] w-[600px] h-[600px] bg-accent-500/10 rounded-full blur-[100px] pointer-events-none mix-blend-screen animate-pulse-slow" style={{ animationDelay: '1.5s' }}></div>
              </div>


              {/* Area 8 */}
              <div className="relative w-full h-[580px] rounded-[2rem] border border-white/5 bg-slate-900/40 backdrop-blur-xl overflow-hidden group animate-slide-up shadow-2xl">
                <div className="absolute inset-0 p-6 sm:p-8 z-20 flex flex-col">
                  <div className="flex items-start justify-between gap-6">
                    <div>
                      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-slate-300 text-xs font-semibold tracking-wide">
                        Live Website
                      </div>
                      <h3 className="mt-3 text-2xl xl:text-3xl font-bold text-white tracking-tight">Area 8</h3>
                      <p className="mt-2 text-slate-400 max-w-xl text-base font-light leading-relaxed">
                        The official digital hub for FBLA Area 8, designed to connect chapters, highlight regional events, and empower the next generation of business leaders.
                      </p>
                    </div>
                    <div className="w-16 h-16 rounded-2xl bg-slate-800/50 border border-white/10 flex items-center justify-center shadow-2xl backdrop-blur-md">
                      <LayoutIcon className="w-8 h-8 text-brand-400" />
                    </div>
                  </div>
                  <div className="mt-4 flex-1 rounded-2xl border border-white/10 bg-slate-950/40 overflow-hidden relative">
                    <img src={Area8Home} alt="Area 8 homepage screenshot" className="w-full h-full object-cover" loading="lazy" />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent" />
                  </div>
                  <div className="mt-4 flex items-center gap-4">
                    <a href="https://area-8-website.vercel.app" target="_blank" rel="noreferrer" className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-brand-500/10 border border-brand-500/20 text-brand-300 text-sm font-bold tracking-widest uppercase shadow-[0_0_20px_rgba(14,165,233,0.1)] hover:bg-brand-500/15 transition">
                      Visit Site
                      <svg aria-hidden="true" viewBox="0 0 24 24" className="w-4 h-4" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M7 17L17 7M17 7H9M17 7V15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </a>
                  </div>
                </div>
                <div className="absolute -top-[20%] -left-[10%] w-[600px] h-[600px] bg-brand-500/10 rounded-full blur-[100px] pointer-events-none mix-blend-screen animate-pulse-slow"></div>
                <div className="absolute -bottom-[20%] -right-[10%] w-[600px] h-[600px] bg-accent-500/10 rounded-full blur-[100px] pointer-events-none mix-blend-screen animate-pulse-slow" style={{ animationDelay: '1.5s' }}></div>
              </div>
              {/* Code4Feeders */}
              <div className="relative w-full h-[580px] rounded-[2rem] border border-white/5 bg-slate-900/40 backdrop-blur-xl overflow-hidden group animate-slide-up shadow-2xl">
                <div className="absolute inset-0 p-6 sm:p-8 z-20 flex flex-col">
                  <div className="flex items-start justify-between gap-6">
                    <div>
                      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-slate-300 text-xs font-semibold tracking-wide">
                        Live Website
                      </div>
                      <h3 className="mt-3 text-2xl xl:text-3xl font-bold text-white tracking-tight">Code4Feeders</h3>
                      <p className="mt-2 text-slate-400 max-w-xl text-base font-light leading-relaxed">
                        An impactful platform dedicated to addressing food insecurity, connecting resources and empowering communities to feed those in need.
                      </p>
                    </div>
                    <div className="w-16 h-16 rounded-2xl bg-slate-800/50 border border-white/10 flex items-center justify-center shadow-2xl backdrop-blur-md">
                      <LayoutIcon className="w-8 h-8 text-brand-400" />
                    </div>
                  </div>
                  <div className="mt-4 flex-1 rounded-2xl border border-white/10 bg-slate-950/40 overflow-hidden relative">
                    <img src={Code4FeedersHome} alt="Code4Feeders homepage screenshot" className="w-full h-full object-cover" loading="lazy" />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent" />
                  </div>
                  <div className="mt-4 flex items-center gap-4">
                    <a href="https://code4feeders.org/" target="_blank" rel="noreferrer" className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-brand-500/10 border border-brand-500/20 text-brand-300 text-sm font-bold tracking-widest uppercase shadow-[0_0_20px_rgba(14,165,233,0.1)] hover:bg-brand-500/15 transition">
                      Visit Site
                      <svg aria-hidden="true" viewBox="0 0 24 24" className="w-4 h-4" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M7 17L17 7M17 7H9M17 7V15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </a>
                  </div>
                </div>
                <div className="absolute -top-[20%] -left-[10%] w-[600px] h-[600px] bg-brand-500/10 rounded-full blur-[100px] pointer-events-none mix-blend-screen animate-pulse-slow"></div>
                <div className="absolute -bottom-[20%] -right-[10%] w-[600px] h-[600px] bg-accent-500/10 rounded-full blur-[100px] pointer-events-none mix-blend-screen animate-pulse-slow" style={{ animationDelay: '1.5s' }}></div>
              </div>


              {/* Light Up Lives */}
              <div className="relative w-full h-[580px] rounded-[2rem] border border-white/5 bg-slate-900/40 backdrop-blur-xl overflow-hidden group animate-slide-up shadow-2xl">
                <div className="absolute inset-0 p-6 sm:p-8 z-20 flex flex-col">
                  <div className="flex items-start justify-between gap-6">
                    <div>
                      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-slate-300 text-xs font-semibold tracking-wide">
                        Live Website
                      </div>
                      <h3 className="mt-3 text-2xl xl:text-3xl font-bold text-white tracking-tight">Light Up Lives</h3>
                      <p className="mt-2 text-slate-400 max-w-xl text-base font-light leading-relaxed">
                        A mission-driven website created for Light Up Lives to share impact, mobilize supporters, and communicate initiatives clearly through a simple, accessible experience.
                      </p>
                    </div>
                    <div className="w-16 h-16 rounded-2xl bg-slate-800/50 border border-white/10 flex items-center justify-center shadow-2xl backdrop-blur-md">
                      <LayoutIcon className="w-8 h-8 text-brand-400" />
                    </div>
                  </div>
                  <div className="mt-4 flex-1 rounded-2xl border border-white/10 bg-slate-950/40 overflow-hidden relative">
                    <img src={LightUpLivesHomePage} alt="Light Up Lives homepage screenshot" className="w-full h-full object-cover" loading="lazy" />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent" />
                  </div>
                  <div className="mt-4 flex items-center gap-4">
                    <a href="https://lightuplives24.wixsite.com/lightuplives" target="_blank" rel="noreferrer" className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-brand-500/10 border border-brand-500/20 text-brand-300 text-sm font-bold tracking-widest uppercase shadow-[0_0_20px_rgba(14,165,233,0.1)] hover:bg-brand-500/15 transition">
                      Visit Site
                      <svg aria-hidden="true" viewBox="0 0 24 24" className="w-4 h-4" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M7 17L17 7M17 7H9M17 7V15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </a>
                  </div>
                </div>
                <div className="absolute -top-[20%] -left-[10%] w-[600px] h-[600px] bg-brand-500/10 rounded-full blur-[100px] pointer-events-none mix-blend-screen animate-pulse-slow"></div>
                <div className="absolute -bottom-[20%] -right-[10%] w-[600px] h-[600px] bg-accent-500/10 rounded-full blur-[100px] pointer-events-none mix-blend-screen animate-pulse-slow" style={{ animationDelay: '1.5s' }}></div>
              </div>


              {/* Bridging Destiny */}
              <div className="relative w-full h-[580px] rounded-[2rem] border border-white/5 bg-slate-900/40 backdrop-blur-xl overflow-hidden group animate-slide-up shadow-2xl">
                <div className="absolute inset-0 p-6 sm:p-8 z-20 flex flex-col">
                  <div className="flex items-start justify-between gap-6">
                    <div>
                      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-slate-300 text-xs font-semibold tracking-wide">
                        Live Website
                      </div>
                      <h3 className="mt-3 text-2xl xl:text-3xl font-bold text-white tracking-tight">Bridging Destiny</h3>
                      <p className="mt-2 text-slate-400 max-w-xl text-base font-light leading-relaxed">
                        A comprehensive digital platform currently in development, aiming to bridge gaps in community support and enable individuals to build a better future.
                      </p>
                    </div>
                    <div className="w-16 h-16 rounded-2xl bg-slate-800/50 border border-white/10 flex items-center justify-center shadow-2xl backdrop-blur-md">
                      <LayoutIcon className="w-8 h-8 text-brand-400" />
                    </div>
                  </div>
                  <div className="mt-4 flex-1 rounded-2xl border border-white/10 bg-slate-950/40 overflow-hidden relative">
                    <img src={BridgingDestinyHome} alt="Bridging Destiny homepage screenshot" className="w-full h-full object-cover" loading="lazy" />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent" />
                  </div>
                  <div className="mt-4 flex items-center gap-4">
                    <a href="https://bridgingdestiny.org/" target="_blank" rel="noreferrer" className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-brand-500/10 border border-brand-500/20 text-brand-300 text-sm font-bold tracking-widest uppercase shadow-[0_0_20px_rgba(14,165,233,0.1)] hover:bg-brand-500/15 transition">
                      View Site
                      <svg aria-hidden="true" viewBox="0 0 24 24" className="w-4 h-4" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M7 17L17 7M17 7H9M17 7V15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </a>
                  </div>
                </div>
                <div className="absolute -top-[20%] -left-[10%] w-[600px] h-[600px] bg-brand-500/10 rounded-full blur-[100px] pointer-events-none mix-blend-screen animate-pulse-slow"></div>
                <div className="absolute -bottom-[20%] -right-[10%] w-[600px] h-[600px] bg-accent-500/10 rounded-full blur-[100px] pointer-events-none mix-blend-screen animate-pulse-slow" style={{ animationDelay: '1.5s' }}></div>
              </div>


              {/* Access Aid */}
              <div className="relative w-full h-[580px] rounded-[2rem] border border-white/5 bg-slate-900/40 backdrop-blur-xl overflow-hidden group animate-slide-up shadow-2xl">
                <div className="absolute inset-0 p-6 sm:p-8 z-20 flex flex-col">
                  <div className="flex items-start justify-between gap-6">
                    <div>
                      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-slate-300 text-xs font-semibold tracking-wide">
                        Live Website
                      </div>
                      <h3 className="mt-3 text-2xl xl:text-3xl font-bold text-white tracking-tight">Access Aid</h3>
                      <p className="mt-2 text-slate-400 max-w-xl text-base font-light leading-relaxed">
                        A clean, modern site built to support a real-world mission: collecting and redistributing first aid supplies for communities that need them most. Built for clarity, speed, and trust.
                      </p>
                    </div>
                    <div className="w-16 h-16 rounded-2xl bg-slate-800/50 border border-white/10 flex items-center justify-center shadow-2xl backdrop-blur-md">
                      <LayoutIcon className="w-8 h-8 text-brand-400" />
                    </div>
                  </div>
                  <div className="mt-4 flex-1 rounded-2xl border border-white/10 bg-slate-950/40 overflow-hidden relative">
                    <img src={HomePageSS} alt="Access Aid homepage screenshot" className="w-full h-full object-cover" loading="lazy" />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent" />
                  </div>
                  <div className="mt-4 flex items-center gap-4">
                    <a href="https://access-aid.org" target="_blank" rel="noreferrer" className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-brand-500/10 border border-brand-500/20 text-brand-300 text-sm font-bold tracking-widest uppercase shadow-[0_0_20px_rgba(14,165,233,0.1)] hover:bg-brand-500/15 transition">
                      Visit Site
                      <svg aria-hidden="true" viewBox="0 0 24 24" className="w-4 h-4" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M7 17L17 7M17 7H9M17 7V15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </a>
                  </div>
                </div>
                <div className="absolute -top-[20%] -left-[10%] w-[600px] h-[600px] bg-brand-500/10 rounded-full blur-[100px] pointer-events-none mix-blend-screen animate-pulse-slow"></div>
                <div className="absolute -bottom-[20%] -right-[10%] w-[600px] h-[600px] bg-accent-500/10 rounded-full blur-[100px] pointer-events-none mix-blend-screen animate-pulse-slow" style={{ animationDelay: '1.5s' }}></div>
              </div>


              {/* Houston Hands of Hope */}
              <div className="relative w-full h-[580px] rounded-[2rem] border border-white/5 bg-slate-900/40 backdrop-blur-xl overflow-hidden group animate-slide-up shadow-2xl">
                <div className="absolute inset-0 p-6 sm:p-8 z-20 flex flex-col">
                  <div className="flex items-start justify-between gap-6">
                    <div>
                      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-slate-300 text-xs font-semibold tracking-wide">
                        Live Website
                      </div>
                      <h3 className="mt-3 text-2xl xl:text-3xl font-bold text-white tracking-tight">Houston Hands of Hope</h3>
                      <p className="mt-2 text-slate-400 max-w-xl text-base font-light leading-relaxed">
                        A student-led non-profit dedicated to fighting hunger in Houston. We collect donations and mobilize volunteers to distribute food to local banks, uniting hands to defeat hunger.
                      </p>
                    </div>
                    <div className="w-16 h-16 rounded-2xl bg-slate-800/50 border border-white/10 flex items-center justify-center shadow-2xl backdrop-blur-md">
                      <LayoutIcon className="w-8 h-8 text-brand-400" />
                    </div>
                  </div>
                  <div className="mt-4 flex-1 rounded-2xl border border-white/10 bg-slate-950/40 overflow-hidden relative">
                    <img src={HoustonHandsOfHopeHome} alt="Houston Hands of Hope homepage screenshot" className="w-full h-full object-cover" loading="lazy" />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent" />
                  </div>
                  <div className="mt-4 flex items-center gap-4">
                    <a href="https://houstonhandsofhope.wixsite.com/houstonhandsofhope" target="_blank" rel="noreferrer" className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-brand-500/10 border border-brand-500/20 text-brand-300 text-sm font-bold tracking-widest uppercase shadow-[0_0_20px_rgba(14,165,233,0.1)] hover:bg-brand-500/15 transition">
                      Visit Site
                      <svg aria-hidden="true" viewBox="0 0 24 24" className="w-4 h-4" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M7 17L17 7M17 7H9M17 7V15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </a>
                  </div>
                </div>
                <div className="absolute -top-[20%] -left-[10%] w-[600px] h-[600px] bg-brand-500/10 rounded-full blur-[100px] pointer-events-none mix-blend-screen animate-pulse-slow"></div>
                <div className="absolute -bottom-[20%] -right-[10%] w-[600px] h-[600px] bg-accent-500/10 rounded-full blur-[100px] pointer-events-none mix-blend-screen animate-pulse-slow" style={{ animationDelay: '1.5s' }}></div>
              </div>
            </>
          )}


          {/* ── APPS ─────────────────────────────────────────────── */}
          {activeTab === 'apps' && (
            <>
              {/* Vande Wellness */}
              <div className="relative w-full h-[580px] rounded-[2rem] border border-white/5 bg-slate-900/40 backdrop-blur-xl overflow-hidden group animate-slide-up shadow-2xl">
                <div className="absolute inset-0 p-6 sm:p-8 z-20 flex flex-col">
                  <div className="flex items-start justify-between gap-6">
                    <div>
                      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-slate-300 text-xs font-semibold tracking-wide">
                        Mobile Application
                      </div>
                      <h3 className="mt-3 text-2xl xl:text-3xl font-bold text-white tracking-tight">Vande Wellness</h3>
                      <p className="mt-2 text-slate-400 max-w-xl text-base font-light leading-relaxed">
                        A comprehensive React Native mobile application for Ayurvedic wellness featuring service bookings, a product shop for 35 Vande Herbals, and event management.
                      </p>
                    </div>
                    <div className="w-16 h-16 rounded-2xl bg-slate-800/50 border border-white/10 flex items-center justify-center shadow-2xl backdrop-blur-md">
                      <SmartphoneIcon className="w-8 h-8 text-brand-400" />
                    </div>
                  </div>


                  {/* iPhone Mockup */}
                  <div className="mt-4 flex-1 flex items-center justify-center relative">
                    <div className="relative w-[180px] sm:w-[200px] aspect-[1/2] rounded-[2rem] border-[6px] border-slate-900 shadow-2xl overflow-hidden bg-slate-950 ring-1 ring-white/10">
                      <div className="absolute top-0 inset-x-0 h-7 bg-slate-900 z-20 flex justify-center">
                        <div className="w-24 h-5 bg-black rounded-b-xl" />
                      </div>
                      <img src={VandeHome} alt="Vande Wellness app screenshot" className="w-full h-full object-cover" loading="lazy" />
                      <div className="absolute inset-0 bg-gradient-to-tr from-white/5 to-transparent pointer-events-none z-10" />
                    </div>
                  </div>


                  <div className="-mt-1 flex items-center gap-4">
                    <a href="#" className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-brand-500/10 border border-brand-500/20 text-brand-300 text-sm font-bold tracking-widest uppercase shadow-[0_0_20px_rgba(14,165,233,0.1)] hover:bg-brand-500/15 transition">
                      Coming Soon
                    </a>
                  </div>
                </div>
                <div className="absolute -top-[20%] -left-[10%] w-[600px] h-[600px] bg-[#2E5C55]/20 rounded-full blur-[100px] pointer-events-none mix-blend-screen animate-pulse-slow"></div>
                <div className="absolute -bottom-[20%] -right-[10%] w-[600px] h-[600px] bg-[#D4AF37]/20 rounded-full blur-[100px] pointer-events-none mix-blend-screen animate-pulse-slow" style={{ animationDelay: '1.5s' }}></div>
              </div>
            </>
          )}


        </div>


        {/* More Work CTA */}
        <div className="mt-20 rounded-[2rem] border border-white/10 bg-slate-900/50 backdrop-blur-xl p-10 md:p-14 text-center relative overflow-hidden animate-slide-up">
          <div className="absolute -top-1/2 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-brand-500/10 rounded-full blur-[100px] pointer-events-none"></div>
          <div className="relative z-10">
            <h3 className="text-3xl md:text-4xl font-bold text-white tracking-tight">Want to see more?</h3>
            <p className="mt-4 text-slate-400 text-lg max-w-2xl mx-auto font-light leading-relaxed">
              We've built 25+ websites for nonprofits and community organizations. Get in touch and we'll share more examples, or tell you how your current site holds up on accessibility.
            </p>
            <button onClick={() => onNavigate?.('contact')} className="btn-uiverse mt-8 px-10 py-4 rounded-full inline-flex items-center gap-3 text-lg group">
              <span className="relative z-10">Contact Us</span>
              <ArrowRightIcon className="w-5 h-5 group-hover:translate-x-1 transition-transform relative z-10" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};



