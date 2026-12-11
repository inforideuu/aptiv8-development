import React from 'react';
import { createPortal } from 'react-dom';
import { useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import { 
  Building2, ShoppingBag, Wrench, Zap, Compass, CheckCircle2, ShieldCheck, 
  Cpu, Database, Activity, Gauge, Server, Radio, BarChart3, 
  Layers, Mail, FileText, ArrowRight, ArrowLeft, Thermometer, Wind,
  TrendingUp, Award, Clock, Sparkles, Check, ChevronRight,
  Eye, BatteryCharging, Sun, Users, Flame
} from 'lucide-react';
import Reveal3D from '../components/Reveal3D';
import A8IotLeadForm from '../components/A8IotLeadForm';

/**
 * AnimatedCounter counts smoothly towards the target value when triggered (e.g. section in view).
 * Supports positive/negative countdown/countup, prefixes, suffixes, and decimals.
 */
function AnimatedCounter({ 
  start = 0, 
  end = 0, 
  decimals = 0, 
  duration = 2000, 
  prefix = '', 
  suffix = '', 
  trigger = false 
}) {
  const [displayValue, setDisplayValue] = React.useState(start);

  React.useEffect(() => {
    if (!trigger) {
      setDisplayValue(start);
      return;
    }

    let startTime = null;
    let animationFrameId;

    // Smooth cubic ease out
    const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);

    const step = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const elapsed = timestamp - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = easeOutCubic(progress);

      const current = start + (end - start) * eased;
      setDisplayValue(current);

      if (progress < 1) {
        animationFrameId = requestAnimationFrame(step);
      } else {
        setDisplayValue(end);
      }
    };

    animationFrameId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(animationFrameId);
  }, [trigger, start, end, duration]);

  let formattedNumber;
  if (decimals > 0) {
    formattedNumber = displayValue.toFixed(decimals);
    if (parseFloat(formattedNumber) === 0) formattedNumber = (0).toFixed(decimals);
  } else {
    const rounded = Math.round(displayValue);
    formattedNumber = Object.is(rounded, -0) || rounded === 0 ? 0 : rounded;
  }

  return (
    <span className="tabular-nums font-mono">
      {prefix}{formattedNumber}{suffix}
    </span>
  );
}

export default function A8IotPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialPage = parseInt(searchParams.get('page'), 10) || 1;
  const [activePage, setActivePageState] = React.useState(initialPage);
  const [isLeadModalOpen, setIsLeadModalOpen] = React.useState(false);
  const [bottomOffset, setBottomOffset] = React.useState(24);
  const benefitsRef = React.useRef(null);
  const isBenefitsInView = useInView(benefitsRef, { amount: 0.25 });

  // Dynamic bottom offset so sticky button never overlaps footer
  React.useEffect(() => {
    const updatePosition = () => {
      const footer = document.querySelector('footer');
      if (!footer) return;

      const footerRect = footer.getBoundingClientRect();
      const windowHeight = window.innerHeight;

      if (footerRect.top < windowHeight) {
        const overlap = windowHeight - footerRect.top;
        setBottomOffset(overlap + 24);
      } else {
        setBottomOffset(24);
      }
    };

    window.addEventListener('scroll', updatePosition, { passive: true });
    window.addEventListener('resize', updatePosition, { passive: true });
    updatePosition();

    return () => {
      window.removeEventListener('scroll', updatePosition);
      window.removeEventListener('resize', updatePosition);
    };
  }, []);

  React.useEffect(() => {
    const pageVal = parseInt(searchParams.get('page'), 10) || 1;
    setActivePageState(pageVal);
  }, [searchParams]);

  const setActivePage = (page) => {
    setActivePageState(page);
    setSearchParams({ page: page.toString() });
    const viewBar = document.getElementById('iot-domain-view-bar');
    if (viewBar) {
      viewBar.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      window.scrollTo({ top: 450, behavior: 'smooth' });
    }
  };

  const pagesConfig = [
    { id: 1, label: 'Smart Building', icon: Building2 },
    { id: 2, label: 'Smart Retail', icon: ShoppingBag },
    { id: 3, label: 'Facility Management', icon: Wrench },
    { id: 4, label: 'Energy Management', icon: Zap },
    { id: 5, label: 'Space Management', icon: Compass },
  ];

  return (
    <div className="relative pt-20 bg-bg-primary text-text-primary min-h-screen font-sans selection:bg-[#e30613]/20 selection:text-[#e30613]">
      
      {/* 1. HERO SECTION WITH IOT.PNG BACKGROUND & HARMONIZED PALETTE */}
      <section 
        className="relative py-28 md:py-36 px-4 bg-cover bg-center overflow-hidden flex items-center justify-center min-h-[92vh] w-full shadow-none"
        style={{ backgroundImage: "url('/IOT.png')" }}
      >
        {/* Light mode: subtle radial readability wash without dimming the artwork */}
        <div className="dark:hidden absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.68)_0%,rgba(255,255,255,0.25)_55%,transparent_85%)] pointer-events-none z-0" />
        {/* Dark mode: sleek atmospheric overlay so the hero blends seamlessly with dark navbar & view bar */}
        <div className="hidden dark:block absolute inset-0 bg-gradient-to-b from-slate-950/85 via-slate-950/70 to-slate-950/92 pointer-events-none z-0" />

        <div className="max-w-7xl mx-auto text-center relative z-10 space-y-8">
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/90 dark:bg-slate-900/85 border border-red-200/90 dark:border-red-500/30 backdrop-blur-md shadow-sm"
          >
            <span className="w-2 h-2 rounded-full bg-[#e30613] animate-ping" />
            <span className="text-[11px] font-mono font-bold uppercase tracking-widest text-[#10213D] dark:text-white">
              Enterprise Telemetry Network • Singapore Hub • Global Protocol Gateway
            </span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="space-y-4"
          >
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold text-[#10213D] dark:text-white tracking-tight leading-[1.08] font-display max-w-5xl mx-auto">
              Autonomous IoT Telemetry <br />
              <span className="text-[#e30613] dark:text-[#ff4d58]">
                For World-Class Facilities
              </span>
            </h1>

            <p className="text-base sm:text-lg lg:text-xl text-[#263B56] dark:text-slate-200 max-w-3xl mx-auto font-sans font-semibold leading-relaxed pt-2">
              Next-generation telemetry engineered for Smart Buildings, Retail Networks, Heavy Mechanical Facilities, Energy Grids, and Intelligent Workspaces.
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="flex flex-wrap gap-4 justify-center items-center pt-2"
          >
            <button
              onClick={() => setIsLeadModalOpen(true)}
              className="px-8 py-4 rounded-full bg-gradient-to-r from-[#e30613] to-[#b91c1c] hover:from-[#c20510] hover:to-[#991b1b] text-white font-bold text-xs uppercase tracking-widest transition-all shadow-xl shadow-red-600/25 flex items-center gap-2.5 cursor-pointer hover:scale-105 active:scale-95 duration-200"
            >
              <span>Schedule IoT Telemetry Audit</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              onClick={() => {
                const bar = document.getElementById('iot-domain-view-bar');
                if (bar) bar.scrollIntoView({ behavior: 'smooth' });
              }}
              className="px-8 py-4 rounded-full bg-white/90 dark:bg-slate-900/85 hover:bg-white dark:hover:bg-slate-800 border border-slate-300/90 dark:border-white/25 hover:border-[#e30613]/40 text-[#10213D] dark:text-white font-bold text-xs uppercase tracking-widest transition-all backdrop-blur-md shadow-sm flex items-center gap-2 cursor-pointer"
            >
              <span>Explore Enterprise Solutions</span>
              <ChevronRight className="w-4 h-4 text-[#e30613] dark:text-[#ff4d58]" />
            </button>
          </motion.div>

         
        </div>
      </section>

      {/* 2. IOT DOMAIN VIEW BAR (EXACTLY MATCHING A8 CMMS VIEW BAR) */}
      <section id="iot-domain-view-bar" className="bg-slate-100 dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 py-4 px-4 shadow-sm transition-colors sticky top-20 z-30">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest">IoT Domain View:</span>
            <span className="px-3 py-1 rounded-full bg-red-100 border border-red-200 text-[#e30613] dark:bg-red-500/10 dark:border-red-500/20 text-xs font-bold font-mono">
              {activePage === 1 && 'Page 1 — Smart Building'}
              {activePage === 2 && 'Page 2 — Smart Retail'}
              {activePage === 3 && 'Page 3 — Facility Management'}
              {activePage === 4 && 'Page 4 — Energy Management'}
              {activePage === 5 && 'Page 5 — Space Management'}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {pagesConfig.map((p) => {
              const TabIcon = p.icon;
              const isActive = activePage === p.id;
              return (
                <button
                  key={p.id}
                  onClick={() => setActivePage(p.id)}
                  className={`px-4 py-2 rounded-xl text-xs font-extrabold transition-all flex items-center gap-2 cursor-pointer ${
                    isActive
                      ? 'bg-[#e30613] text-white shadow-lg shadow-red-500/30'
                      : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50 hover:text-slate-900 dark:bg-slate-800 dark:text-slate-400 dark:border-transparent dark:hover:bg-slate-700 dark:hover:text-white'
                  }`}
                >
                  <TabIcon className="w-3.5 h-3.5" />
                  <span>Page {p.id}</span>
                  {isActive && <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />}
                </button>
              );
            })}
          </div>
        </div>
      </section>


      {/* ========================================================================= */}
      {/* PAGE 1: SMART BUILDING CONTENT */}
      {/* ========================================================================= */}
      {activePage === 1 && (
        <div className="space-y-0">
          
          {/* SECTION: SMART BUILDING OVERVIEW */}
          <section id="overview" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-[#f5f8ff] via-[#f9fbff] to-[#f4f7ff] dark:from-[#070d18] dark:via-[#0b1528] dark:to-[#070d18] dark:bg-[#070d18] text-slate-900 dark:text-white relative overflow-hidden border-b border-slate-200/80 dark:border-slate-800">
            {/* Soft decorative background glows */}
            <div className="absolute top-6 left-6 w-72 h-72 bg-red-400/10 dark:bg-red-500/10 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute bottom-6 right-6 w-80 h-80 bg-blue-400/10 dark:bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />

            {/* Decorative Dot Grid */}
            <div className="absolute top-12 right-12 opacity-30 pointer-events-none hidden md:block bg-[radial-gradient(#94a3b8_2px,transparent_2px)] [background-size:14px_14px] w-36 h-36" />
            <div className="absolute bottom-12 right-12 opacity-30 pointer-events-none hidden md:block bg-[radial-gradient(#94a3b8_2px,transparent_2px)] [background-size:14px_14px] w-36 h-36" />

            <div className="max-w-7xl mx-auto space-y-14 relative z-10">
              {/* Section Header Banner */}
              <Reveal3D direction="up">
                <div className="text-center max-w-4xl mx-auto space-y-4">
                  <div className="flex items-center justify-center gap-3">
                    <span className="w-10 sm:w-14 h-[2px] bg-[#e30613]" />
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-red-200 dark:border-red-900/50 bg-red-50/80 dark:bg-red-950/40 text-[#e30613] text-xs font-bold font-sans tracking-wide shadow-sm">
                      <Building2 className="w-3.5 h-3.5 text-[#e30613]" />
                      <span>Smart Building Ecosystem</span>
                    </div>
                    <span className="w-10 sm:w-14 h-[2px] bg-[#e30613]" />
                  </div>

                  <h2 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-[#0f172a] dark:text-white font-sans tracking-tight leading-tight">
                    Transforming Built Environments with <span className="text-[#e30613]">Smart Building IoT</span>
                  </h2>

                  <p className="text-xs sm:text-sm md:text-base text-slate-500 dark:text-slate-400 leading-relaxed font-sans max-w-3xl mx-auto font-normal">
                    A8 Smart Building IoT connects multi-vendor BMS protocols, HVAC chiller plants, indoor environmental air quality, and electrical switchgear into an open, high-frequency digital telemetry nervous system.
                  </p>
                </div>
              </Reveal3D>

              {/* Strategic Value Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                  {
                    title: "Multi-Protocol BMS Unification",
                    desc: "Normalizes Johnson Controls, Schneider, Siemens, and Honeywell field devices into an open, high-speed JSON telemetry stream without rip-and-replace.",
                    icon: Layers,
                    cardBorder: "border-blue-200 dark:border-blue-900/60 bg-gradient-to-b from-blue-50/40 to-white dark:from-blue-950/20 dark:to-[#0b1528]",
                    iconBg: "bg-blue-100 text-blue-600 dark:bg-blue-900/40 dark:text-blue-400",
                    arrowBg: "bg-blue-100/70 text-blue-600 dark:bg-blue-900/40 dark:text-blue-400"
                  },
                  {
                    title: "Central Chiller Delta-T Optimization",
                    desc: "Modulates condenser water flow and VFD pump speeds continuously to eliminate Low Delta-T Syndrome and cut central cooling energy up to 35%.",
                    icon: Gauge,
                    cardBorder: "border-emerald-200 dark:border-emerald-900/60 bg-gradient-to-b from-emerald-50/40 to-white dark:from-emerald-950/20 dark:to-[#0b1528]",
                    iconBg: "bg-emerald-100 text-emerald-600 dark:bg-emerald-900/40 dark:text-emerald-400",
                    arrowBg: "bg-emerald-100/70 text-emerald-600 dark:bg-emerald-900/40 dark:text-emerald-400"
                  },
                  {
                    title: "Demand-Controlled Ventilation (DCV)",
                    desc: "Real-time NDIR CO2, TVOC, and PM2.5 air probes automatically modulate VAV fresh air dampers to keep indoor air pristine and energy lean.",
                    icon: Wind,
                    cardBorder: "border-cyan-200 dark:border-cyan-900/60 bg-gradient-to-b from-cyan-50/40 to-white dark:from-cyan-950/20 dark:to-[#0b1528]",
                    iconBg: "bg-cyan-100 text-cyan-600 dark:bg-cyan-900/40 dark:text-cyan-400",
                    arrowBg: "bg-cyan-100/70 text-cyan-600 dark:bg-cyan-900/40 dark:text-cyan-400"
                  },
                  {
                    title: "Circadian & Daylight Harvesting",
                    desc: "Micro-lux sensors and DALI-2 drivers dim architectural fixtures according to ambient sunlight angles, reducing lighting electricity draw.",
                    icon: Zap,
                    cardBorder: "border-amber-200 dark:border-amber-900/60 bg-gradient-to-b from-amber-50/40 to-white dark:from-amber-950/20 dark:to-[#0b1528]",
                    iconBg: "bg-amber-100 text-amber-600 dark:bg-amber-900/40 dark:text-amber-400",
                    arrowBg: "bg-amber-100/70 text-amber-600 dark:bg-amber-900/40 dark:text-amber-400"
                  },
                  {
                    title: "Vertical Transportation Telemetry",
                    desc: "Continuous vibration spectrometry and thermal monitoring across elevator hoist motors and escalator drive chains for predictive maintenance.",
                    icon: Activity,
                    cardBorder: "border-purple-200 dark:border-purple-900/60 bg-gradient-to-b from-purple-50/40 to-white dark:from-purple-950/20 dark:to-[#0b1528]",
                    iconBg: "bg-purple-100 text-purple-600 dark:bg-purple-900/40 dark:text-purple-400",
                    arrowBg: "bg-purple-100/70 text-purple-600 dark:bg-purple-900/40 dark:text-purple-400"
                  },
                  {
                    title: "Automated Green Mark & LEED Audits",
                    desc: "Automated continuous carbon accounting and energy intensity logging ensuring seamless compliance with Singapore BCA Green Mark Platinum standards.",
                    icon: FileText,
                    cardBorder: "border-pink-200 dark:border-pink-900/60 bg-gradient-to-b from-pink-50/40 to-white dark:from-pink-950/20 dark:to-[#0b1528]",
                    iconBg: "bg-pink-100 text-pink-600 dark:bg-pink-900/40 dark:text-pink-400",
                    arrowBg: "bg-pink-100/70 text-pink-600 dark:bg-pink-900/40 dark:text-pink-400"
                  },
                  {
                    title: "Domestic Water & Hydraulic Security",
                    desc: "Non-invasive ultrasonic flowmeters and pipe pressure sensors detect backflow events, leakages, and tank overflow before catastrophic water damage.",
                    icon: ShieldCheck,
                    cardBorder: "border-cyan-200 dark:border-cyan-900/60 bg-gradient-to-b from-cyan-50/40 to-white dark:from-cyan-950/20 dark:to-[#0b1528]",
                    iconBg: "bg-cyan-100 text-cyan-600 dark:bg-cyan-900/40 dark:text-cyan-400",
                    arrowBg: "bg-cyan-100/70 text-cyan-600 dark:bg-cyan-900/40 dark:text-cyan-400"
                  },
                  {
                    title: "Closed-Loop CMMS Work Order Dispatch",
                    desc: "Telemetry anomalies immediately trigger automated, prioritized job tickets in A8 CMMS with assigned technician skillsets and SLA routing.",
                    icon: Wrench,
                    cardBorder: "border-emerald-200 dark:border-emerald-900/60 bg-gradient-to-b from-emerald-50/40 to-white dark:from-emerald-950/20 dark:to-[#0b1528]",
                    iconBg: "bg-emerald-100 text-emerald-600 dark:bg-emerald-900/40 dark:text-emerald-400",
                    arrowBg: "bg-emerald-100/70 text-emerald-600 dark:bg-emerald-900/40 dark:text-emerald-400"
                  }
                ].map((item, idx) => {
                  const IconComp = item.icon;
                  return (
                    <Reveal3D key={idx} direction="up" delay={0.04 * idx}>
                      <div className={`h-full p-7 rounded-3xl border ${item.cardBorder} shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between group`}>
                        <div className="space-y-4">
                          <div className="flex items-center justify-between gap-3">
                            <div className="flex items-center gap-3">
                              <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 ${item.iconBg}`}>
                                <IconComp className="w-5 h-5 stroke-[2.2]" />
                              </div>
                              <h3 className="text-sm sm:text-base font-bold text-[#0f172a] dark:text-white font-sans leading-snug">
                                {item.title}
                              </h3>
                            </div>
                            <div className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 ${item.arrowBg} transition-transform duration-300 group-hover:translate-x-1`}>
                              <ArrowRight className="w-3.5 h-3.5" />
                            </div>
                          </div>
                          <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed font-sans pt-1">
                            {item.desc}
                          </p>
                        </div>
                      </div>
                    </Reveal3D>
                  );
                })}
              </div>
            </div>
          </section>

          {/* SECTION: INTEGRATED BUILDING SOLUTIONS */}
          <section id="solutions" className="py-24 px-4 sm:px-6 lg:px-8 bg-white dark:bg-bg-primary border-b border-border-color relative">
            <div className="max-w-7xl mx-auto space-y-12">
              <Reveal3D direction="up">
                <div className="text-center max-w-3xl mx-auto space-y-4">
                  <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-red-100/80 dark:bg-red-950/40 text-[#e30613] text-xs font-bold font-sans">
                    <Layers className="w-3.5 h-3.5 text-[#e30613]" />
                    <span>Engineered Systems</span>
                  </div>
                  <h2 className="text-3xl sm:text-5xl font-black text-slate-900 dark:text-white font-display tracking-tight leading-tight">
                    Targeted Building Automation & Engineering Solutions
                  </h2>
                  <div className="w-12 h-1 bg-[#e30613] rounded-full mx-auto" />
                  <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed font-sans">
                    Targeted engineering frameworks automating mechanical, electrical, and plumbing infrastructure across commercial facilities.
                  </p>
                </div>
              </Reveal3D>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {[
                  { title: 'Central Chiller Delta-T Optimization', desc: 'Variable speed drive (VSD) orchestration continuously matching condenser water flow rates to thermal lift requirements, eliminating Low Delta-T Syndrome.', icon: Gauge },
                  { title: 'Demand-Controlled Ventilation (DCV)', desc: 'Modulates VAV dampers and AHU fresh air volume dynamically based on real-time CO2 ppm and headcount density in tenant spaces.', icon: Wind },
                  { title: 'DALI-2 Circadian Lighting & Lux Dimming', desc: 'Automates daylight harvesting and architectural lux levels according to ambient sun angles, minimizing artificial lighting load.', icon: Zap },
                  { title: 'Elevator & Escalator CBM Telemetry', desc: 'Continuous vibration spectrometry and motor heat telemetry detecting cable slippage, brake wear, and gear degradation.', icon: Activity },
                  { title: 'Water Security & Backflow Monitoring', desc: 'Ultrasonic tank depth gauges, pipe pressure sensors, and backflow valve telemetry preventing basement flood events.', icon: ShieldCheck },
                  { title: 'Automated Green Mark / LEED Audit', desc: 'Live telemetry ingestion into statutory ESG carbon frameworks, logging compliance data continuously for green building audits.', icon: FileText }
                ].map((item, idx) => {
                  const ItemIcon = item.icon;
                  return (
                    <Reveal3D key={idx} direction="up" delay={idx * 0.05}>
                      <div className="p-6 rounded-3xl bg-slate-50/70 dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-md hover:shadow-xl transition-all flex items-center justify-between gap-5 group cursor-default">
                        <div className="flex items-start gap-4">
                          <div className="w-12 h-12 rounded-2xl bg-red-100 text-[#e30613] flex items-center justify-center shrink-0 shadow-xs">
                            <ItemIcon className="w-6 h-6" />
                          </div>
                          <div className="space-y-1">
                            <h3 className="text-base font-extrabold text-slate-900 dark:text-white font-display">{item.title}</h3>
                            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed font-sans">{item.desc}</p>
                          </div>
                        </div>
                      </div>
                    </Reveal3D>
                  );
                })}
              </div>
            </div>
          </section>

          {/* SECTION: DEVICES & SENSORS */}
          <section id="devices-sensors" className="py-24 px-4 sm:px-6 lg:px-8 bg-slate-50/70 dark:bg-bg-secondary/50 border-b border-border-color relative overflow-hidden">
            <div className="max-w-7xl mx-auto space-y-12">
              <Reveal3D direction="up">
                <div className="text-center max-w-3xl mx-auto space-y-4">
                  <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-red-100/80 dark:bg-red-950/40 text-[#e30613] text-xs font-bold font-sans">
                    <Cpu className="w-3.5 h-3.5 text-[#e30613]" />
                    <span>Edge Telemetry & Sensing</span>
                  </div>
                  <h2 className="text-3xl sm:text-5xl font-black text-slate-900 dark:text-white font-display tracking-tight leading-tight">
                    Certified Industrial IoT Sensors & Edge Hardware
                  </h2>
                  <div className="w-12 h-1 bg-[#e30613] rounded-full mx-auto" />
                </div>
              </Reveal3D>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[
                  { 
                    title: 'Multi-Parameter IAQ Air Probes', 
                    spec: 'CO₂, TVOC, PM2.5, Humidity, Temp', 
                    desc: 'NIST-traceable NDIR optical CO2 sensor with 10-year factory calibration.', 
                    icon: Thermometer, 
                    image: 'https://images.unsplash.com/photo-1545259741-2ea3ebf61fa3?auto=format&fit=crop&w=800&q=80',
                    fitContain: false
                  },
                  { 
                    title: 'Ultrasonic Flow & Thermal BTU Meters', 
                    spec: 'Transit-time clamp-on', 
                    desc: 'Non-invasive acoustic sensors quantifying chilled water gpm and ΔT thermal energy transfer.', 
                    icon: Gauge, 
                    image: 'https://images.unsplash.com/photo-1674471361523-195aa08e69b5?auto=format&fit=crop&w=800&q=80',
                    fitContain: false
                  },
                  { 
                    title: 'Class 0.2S Bidirectional Power Meters', 
                    spec: '63rd Harmonic THD', 
                    desc: 'Monitors switchboard kW, kVAR, power factor, and voltage waveforms.', 
                    icon: Cpu, 
                    image: 'https://images.unsplash.com/photo-1544724569-5f546fd6f2b5?auto=format&fit=crop&w=800&q=80',
                    fitContain: false
                  },
                  { 
                    title: 'mmWave Micro-Radar Presence Nodes', 
                    spec: '24GHz Radar Presence Sensor', 
                    desc: 'Detects micro-motion and occupant presence with ceiling recessed 24GHz radar without optical cameras.', 
                    icon: Radio, 
                    image: '/whps.png',
                    fitContain: true
                  },
                  { 
                    title: 'Contactless Infrared Thermal Nodes', 
                    spec: 'Busbar & Breaker Scans', 
                    desc: 'Continuous non-contact temperature monitoring of electrical switchgear busbars and breaker terminals.', 
                    icon: ShieldCheck, 
                    image: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=800&q=80',
                    fitContain: false
                  },
                  { 
                    title: 'Industrial Multi-Protocol Gateways', 
                    spec: 'BACnet, Modbus, MQTT, OPC', 
                    desc: 'Dual Ethernet and 4G/5G failover edge gateway with onboard buffer and high-gain antennas.', 
                    icon: Server, 
                    image: '/gateway.png',
                    fitContain: true
                  }
                ].map((device, idx) => {
                  const DeviceIcon = device.icon;
                  return (
                    <Reveal3D key={idx} direction="up" delay={idx * 0.05}>
                      <div className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 overflow-hidden flex flex-col justify-between shadow-md hover:shadow-xl transition-all group">
                        <div className="h-48 w-full relative overflow-hidden bg-gradient-to-br from-slate-100 to-slate-200/70 dark:from-slate-950 dark:to-slate-900 flex items-center justify-center">
                          <img 
                            src={device.image} 
                            alt={device.title} 
                            onError={(e) => {
                              e.currentTarget.onerror = null;
                              e.currentTarget.src = 'https://images.unsplash.com/photo-1544724569-5f546fd6f2b5?auto=format&fit=crop&w=800&q=80';
                            }}
                            className={`w-full h-full ${device.fitContain ? 'object-contain p-4' : 'object-cover object-center'} group-hover:scale-105 transition-transform duration-500`} 
                          />
                          <span className="absolute bottom-3 left-3 px-3 py-1 rounded-lg bg-black/75 backdrop-blur-md text-white text-[11px] font-mono font-bold border border-white/20">
                            {device.spec}
                          </span>
                        </div>
                        <div className="p-5 space-y-2">
                          <div className="flex items-center gap-2 mb-1.5 text-[#e30613]">
                            <DeviceIcon className="w-4 h-4" />
                            <h4 className="text-base font-bold text-slate-900 dark:text-white font-display">{device.title}</h4>
                          </div>
                          <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed font-sans">{device.desc}</p>
                        </div>
                      </div>
                    </Reveal3D>
                  );
                })}
              </div>
            </div>
          </section>

          {/* SECTION: CENTRALIZED MANAGEMENT */}
          <section id="centralized-management" className="py-24 px-4 sm:px-6 lg:px-8 bg-white dark:bg-bg-primary border-b border-border-color relative">
            <div className="max-w-7xl mx-auto space-y-12">
              <Reveal3D direction="up">
                <div className="text-center max-w-3xl mx-auto space-y-4">
                  <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-red-100/80 dark:bg-red-950/40 text-[#e30613] text-xs font-bold font-sans">
                    <Server className="w-3.5 h-3.5 text-[#e30613]" />
                    <span>Unified Command Center</span>
                  </div>
                  <h2 className="text-3xl sm:text-5xl font-black text-slate-900 dark:text-white font-display tracking-tight leading-tight">
                    Centralized Multi-Protocol Building Management
                  </h2>
                  <div className="w-12 h-1 bg-[#e30613] rounded-full mx-auto" />
                </div>
              </Reveal3D>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                <div className="space-y-4">
                  <div className="p-5 rounded-3xl bg-slate-50/70 dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 space-y-2 shadow-xs">
                    <div className="flex items-center gap-2.5 text-[#e30613]">
                      <Layers className="w-5 h-5" />
                      <h4 className="text-base font-bold font-display text-slate-900 dark:text-white">Multi-Vendor Protocol Normalization</h4>
                    </div>
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed font-sans">
                      Normalizes data points across Johnson Controls, Schneider, Siemens, and Honeywell into a unified JSON stream.
                    </p>
                  </div>
                  <div className="p-5 rounded-3xl bg-slate-50/70 dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 space-y-2 shadow-xs">
                    <div className="flex items-center gap-2.5 text-emerald-500">
                      <Database className="w-5 h-5" />
                      <h4 className="text-base font-bold font-display text-slate-900 dark:text-white">Closed-Loop CMMS Synchronization</h4>
                    </div>
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed font-sans">
                      Threshold triggers automatically create prioritized work orders in A8 CMMS with assigned technician skillsets.
                    </p>
                  </div>
                  <div className="p-5 rounded-3xl bg-slate-50/70 dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 space-y-2 shadow-xs">
                    <div className="flex items-center gap-2.5 text-blue-500">
                      <BarChart3 className="w-5 h-5" />
                      <h4 className="text-base font-bold font-display text-slate-900 dark:text-white">Portfolio GIS & Multi-Tower Monitoring</h4>
                    </div>
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed font-sans">
                      Manage single properties or regional property portfolios from a central dashboard with spatial heatmaps.
                    </p>
                  </div>
                </div>

                {/* Premium Responsive Light-First Multi-Protocol IoT Architecture Diagram */}
                <div className="relative p-4 sm:p-6 lg:p-7 rounded-3xl bg-white dark:bg-slate-950 border border-slate-200/90 dark:border-slate-800 shadow-[0_20px_50px_rgba(15,23,42,0.08)] dark:shadow-2xl overflow-hidden">
                  {/* Subtle Architectural Dot Grid & Ambient Glows */}
                  <div className="absolute inset-0 bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] dark:bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:18px_18px] opacity-45 pointer-events-none" />
                  <div className="absolute -top-20 -right-20 w-56 h-56 bg-red-500/8 dark:bg-red-500/15 rounded-full blur-3xl pointer-events-none" />
                  <div className="absolute -bottom-20 -left-20 w-56 h-56 bg-blue-500/8 dark:bg-blue-500/15 rounded-full blur-3xl pointer-events-none" />

                  <div className="relative z-10 space-y-4">
                    {/* Top Telemetry Status Bar */}
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200/80 dark:border-slate-800 pb-3">
                      <div className="flex items-center gap-2">
                        <span className="relative flex h-2.5 w-2.5">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                          <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
                        </span>
                        <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-slate-800 dark:text-slate-100">
                          A8 Multi-Protocol IoT Topology
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="px-2.5 py-0.5 rounded-full bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 font-mono text-[10px] font-semibold">
                          1.24M pts/hr
                        </span>
                        <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-200 dark:border-emerald-500/20 text-emerald-700 dark:text-emerald-400 font-mono text-[10px] font-bold">
                          &lt;12ms
                        </span>
                      </div>
                    </div>

                    {/* Layer 1: Edge Field Protocols (Responsive 2x2 on mobile, 4-col on sm+) */}
                    <div className="space-y-2">
                      <div className="flex items-center justify-between px-1">
                        <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-slate-500 dark:text-slate-400">
                          01 • Edge Field Protocols
                        </span>
                        <span className="text-[10px] font-mono text-[#e30613] font-semibold">
                          4 Active Buses
                        </span>
                      </div>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                        {[
                          { name: 'BACnet/IP', sub: 'Chillers & AHUs', icon: Wind, color: 'text-[#e30613]', badgeBg: 'bg-red-50 dark:bg-red-500/10 border-red-200/80 dark:border-red-500/20', dot: 'bg-[#e30613]' },
                          { name: 'Modbus RTU', sub: 'Power Meters', icon: Zap, color: 'text-amber-600 dark:text-amber-400', badgeBg: 'bg-amber-50 dark:bg-amber-500/10 border-amber-200/80 dark:border-amber-500/20', dot: 'bg-amber-500' },
                          { name: 'LoRaWAN', sub: 'IAQ & Probes', icon: Radio, color: 'text-cyan-600 dark:text-cyan-400', badgeBg: 'bg-cyan-50 dark:bg-cyan-500/10 border-cyan-200/80 dark:border-cyan-500/20', dot: 'bg-cyan-500' },
                          { name: 'OPC-UA', sub: 'PLC Gateways', icon: Cpu, color: 'text-blue-600 dark:text-blue-400', badgeBg: 'bg-blue-50 dark:bg-blue-500/10 border-blue-200/80 dark:border-blue-500/20', dot: 'bg-blue-500' },
                        ].map((node) => {
                          const NodeIcon = node.icon;
                          return (
                            <div
                              key={node.name}
                              className="group relative p-3 rounded-2xl bg-slate-50/90 dark:bg-slate-900/90 border border-slate-200/90 dark:border-slate-800 hover:border-[#e30613]/40 hover:bg-white dark:hover:bg-slate-900 shadow-xs hover:shadow-md transition-all duration-300 flex flex-col items-center text-center gap-1.5"
                            >
                              <span className={`absolute top-2 right-2 w-1.5 h-1.5 rounded-full ${node.dot} opacity-75`} />
                              <div className={`w-8 h-8 rounded-xl border flex items-center justify-center ${node.badgeBg} group-hover:scale-110 transition-transform`}>
                                <NodeIcon className={`w-4 h-4 ${node.color}`} />
                              </div>
                              <span className="text-[11px] font-bold text-slate-900 dark:text-white font-display leading-tight">
                                {node.name}
                              </span>
                              <span className="text-[9px] font-mono text-slate-500 dark:text-slate-400 leading-none">
                                {node.sub}
                              </span>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    {/* Animated Converging Data Bus (Desktop/Tablet SVG + Mobile Pulse Bar) */}
                    <div className="relative h-8 hidden sm:flex items-center justify-center">
                      <svg className="w-full h-full overflow-visible" viewBox="0 0 400 32" preserveAspectRatio="none">
                        <path d="M50,0 C50,18 200,14 200,32" fill="none" stroke="currentColor" className="text-slate-300 dark:text-slate-700" strokeWidth="1.5" strokeDasharray="4 4" />
                        <path d="M150,0 C150,18 200,14 200,32" fill="none" stroke="currentColor" className="text-slate-300 dark:text-slate-700" strokeWidth="1.5" strokeDasharray="4 4" />
                        <path d="M250,0 C250,18 200,14 200,32" fill="none" stroke="currentColor" className="text-slate-300 dark:text-slate-700" strokeWidth="1.5" strokeDasharray="4 4" />
                        <path d="M350,0 C350,18 200,14 200,32" fill="none" stroke="currentColor" className="text-slate-300 dark:text-slate-700" strokeWidth="1.5" strokeDasharray="4 4" />
                        <motion.circle r="3.5" fill="#e30613" initial={{ cx: 50, cy: 0, opacity: 0 }} animate={{ cx: [50, 200], cy: [0, 32], opacity: [0, 1, 0] }} transition={{ duration: 1.7, repeat: Infinity, ease: 'easeInOut' }} />
                        <motion.circle r="3.5" fill="#d97706" initial={{ cx: 150, cy: 0, opacity: 0 }} animate={{ cx: [150, 200], cy: [0, 32], opacity: [0, 1, 0] }} transition={{ duration: 1.7, delay: 0.4, repeat: Infinity, ease: 'easeInOut' }} />
                        <motion.circle r="3.5" fill="#0891b2" initial={{ cx: 250, cy: 0, opacity: 0 }} animate={{ cx: [250, 200], cy: [0, 32], opacity: [0, 1, 0] }} transition={{ duration: 1.7, delay: 0.8, repeat: Infinity, ease: 'easeInOut' }} />
                        <motion.circle r="3.5" fill="#2563eb" initial={{ cx: 350, cy: 0, opacity: 0 }} animate={{ cx: [350, 200], cy: [0, 32], opacity: [0, 1, 0] }} transition={{ duration: 1.7, delay: 1.2, repeat: Infinity, ease: 'easeInOut' }} />
                      </svg>
                    </div>
                    <div className="flex sm:hidden justify-center py-1">
                      <div className="w-0.5 h-5 bg-gradient-to-b from-slate-300 via-[#e30613] to-slate-300 dark:from-slate-700 dark:via-[#e30613] dark:to-slate-700 rounded-full animate-pulse" />
                    </div>

                    {/* Layer 2: Central A8 Unified BOS & AI Normalizer Core (Light-Theme Native + Dark Mode) */}
                    <div className="relative p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-red-50/90 via-white to-blue-50/90 dark:from-slate-900 dark:via-[#10213D] dark:to-slate-900 border border-red-200/90 dark:border-slate-700/80 shadow-md overflow-hidden">
                      <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <div className="flex items-center gap-3.5">
                          {/* Concentric Pulsing Radar Hub Icon */}
                          <div className="relative w-11 h-11 rounded-2xl bg-[#e30613] text-white flex items-center justify-center shrink-0 shadow-md shadow-red-600/25">
                            <span className="absolute inset-0 rounded-2xl border-2 border-[#e30613]/40 animate-ping" />
                            <Server className="w-5 h-5 relative z-10" />
                          </div>
                          <div>
                            <div className="text-xs sm:text-sm font-extrabold font-display text-slate-900 dark:text-white flex flex-wrap items-center gap-2">
                              <span>A8 Unified BOS &amp; Protocol Normalizer</span>
                              <span className="px-2 py-0.5 rounded-full bg-[#e30613]/10 text-[#e30613] border border-[#e30613]/20 text-[9px] font-mono uppercase tracking-wider">
                                AI Core
                              </span>
                            </div>
                            <div className="text-[10px] font-mono text-slate-600 dark:text-slate-300 mt-0.5">
                              Unified JSON Stream • Rule-Based FDD • TLS 1.3 Gateway
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center gap-2 text-[10px] font-mono self-start sm:self-center">
                          <span className="px-2.5 py-1 rounded-xl bg-white dark:bg-white/10 border border-slate-200 dark:border-white/10 text-emerald-700 dark:text-emerald-300 font-bold shadow-xs">
                            5.8°C ΔT
                          </span>
                          <span className="px-2.5 py-1 rounded-xl bg-white dark:bg-white/10 border border-slate-200 dark:border-white/10 text-blue-700 dark:text-cyan-300 font-bold shadow-xs">
                            540 PPM
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Animated Diverging Data Bus (Desktop/Tablet SVG + Mobile Pulse Bar) */}
                    <div className="relative h-8 hidden sm:flex items-center justify-center">
                      <svg className="w-full h-full overflow-visible" viewBox="0 0 400 32" preserveAspectRatio="none">
                        <path d="M200,0 C200,18 66,14 66,32" fill="none" stroke="currentColor" className="text-slate-300 dark:text-slate-700" strokeWidth="1.5" strokeDasharray="4 4" />
                        <path d="M200,0 L200,32" fill="none" stroke="currentColor" className="text-slate-300 dark:text-slate-700" strokeWidth="1.5" strokeDasharray="4 4" />
                        <path d="M200,0 C200,18 334,14 334,32" fill="none" stroke="currentColor" className="text-slate-300 dark:text-slate-700" strokeWidth="1.5" strokeDasharray="4 4" />
                        <motion.circle r="3.5" fill="#059669" initial={{ cx: 200, cy: 0, opacity: 0 }} animate={{ cx: [200, 66], cy: [0, 32], opacity: [0, 1, 0] }} transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }} />
                        <motion.circle r="3.5" fill="#e30613" initial={{ cx: 200, cy: 0, opacity: 0 }} animate={{ cx: 200, cy: [0, 32], opacity: [0, 1, 0] }} transition={{ duration: 1.6, delay: 0.5, repeat: Infinity, ease: 'easeInOut' }} />
                        <motion.circle r="3.5" fill="#2563eb" initial={{ cx: 200, cy: 0, opacity: 0 }} animate={{ cx: [200, 334], cy: [0, 32], opacity: [0, 1, 0] }} transition={{ duration: 1.6, delay: 1.0, repeat: Infinity, ease: 'easeInOut' }} />
                      </svg>
                    </div>
                    <div className="flex sm:hidden justify-center py-1">
                      <div className="w-0.5 h-5 bg-gradient-to-b from-[#e30613] via-emerald-500 to-blue-500 rounded-full animate-pulse" />
                    </div>

                    {/* Layer 3: Closed-Loop Enterprise Sync */}
                    <div className="space-y-2">
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                        {[
                          { title: 'A8 CMMS Sync', desc: 'Auto Work Orders', icon: Database, color: 'text-emerald-600 dark:text-emerald-400', bg: 'bg-emerald-50 dark:bg-emerald-500/10 border-emerald-200/80 dark:border-emerald-500/20' },
                          { title: 'Live Telemetry', desc: '14,200 CFM Flow', icon: Activity, color: 'text-[#e30613]', bg: 'bg-red-50 dark:bg-red-500/10 border-red-200/80 dark:border-red-500/20' },
                          { title: 'Portfolio GIS', desc: 'Spatial Heatmaps', icon: BarChart3, color: 'text-blue-600 dark:text-blue-400', bg: 'bg-blue-50 dark:bg-blue-500/10 border-blue-200/80 dark:border-blue-500/20' },
                        ].map((out) => {
                          const OutIcon = out.icon;
                          return (
                            <div
                              key={out.title}
                              className="p-3 rounded-2xl bg-slate-50/90 dark:bg-slate-900/90 border border-slate-200/90 dark:border-slate-800 shadow-xs flex items-center gap-2.5 hover:border-[#e30613]/40 hover:bg-white dark:hover:bg-slate-900 transition-all"
                            >
                              <div className={`w-8 h-8 rounded-xl border flex items-center justify-center shrink-0 ${out.bg}`}>
                                <OutIcon className={`w-4 h-4 ${out.color}`} />
                              </div>
                              <div className="min-w-0">
                                <div className="text-[11px] font-bold text-slate-900 dark:text-white font-display truncate">
                                  {out.title}
                                </div>
                                <div className="text-[9px] font-mono text-slate-500 dark:text-slate-400 truncate">
                                  {out.desc}
                                </div>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                      <div className="flex items-center justify-between px-1 pt-0.5">
                        <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-slate-500 dark:text-slate-400">
                          03 • Closed-Loop Enterprise Operations
                        </span>
                        <span className="text-[10px] font-mono text-emerald-600 dark:text-emerald-400 font-semibold">
                          99.98% Sync SLA
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* SECTION: MEASURABLE BENEFITS */}
          <section id="benefits" ref={benefitsRef} className="py-24 px-4 sm:px-6 lg:px-8 bg-slate-50/70 dark:bg-bg-secondary/50 border-b border-border-color relative overflow-hidden">
            <div className="max-w-7xl mx-auto space-y-12">
              <Reveal3D direction="up">
                <div className="text-center max-w-3xl mx-auto space-y-4">
                  <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-red-100/80 dark:bg-red-950/40 text-[#e30613] text-xs font-bold font-sans">
                    <TrendingUp className="w-3.5 h-3.5 text-[#e30613]" />
                    <span>Measurable Value</span>
                  </div>
                  <h2 className="text-3xl sm:text-5xl font-black text-slate-900 dark:text-white font-display tracking-tight leading-tight">
                    Quantifiable ROI & Operational Advantages
                  </h2>
                  <div className="w-12 h-1 bg-[#e30613] rounded-full mx-auto" />
                  <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed font-sans max-w-2xl mx-auto">
                    Real-time operational benchmarks demonstrating immediate utility curtailment, asset lifecycle extension, and predictive failure prevention.
                  </p>
                </div>
              </Reveal3D>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                  { 
                    start: 0,
                    end: -35,
                    decimals: 0,
                    prefix: '',
                    suffix: '%',
                    label: 'HVAC Energy Cut', 
                    desc: 'Optimized chiller plant kW/RT and airflow scheduling shave power bills.', 
                    highlight: 'Direct Utility Savings' 
                  },
                  { 
                    start: 24,
                    end: 0,
                    decimals: 0,
                    prefix: '',
                    suffix: '',
                    label: 'Catastrophic Breakdowns', 
                    desc: 'Early predictive vibration & thermal anomaly detection resolves issues early.', 
                    highlight: 'Predictive CBM' 
                  },
                  { 
                    start: 0,
                    end: 4.2,
                    decimals: 1,
                    prefix: '+',
                    suffix: ' Yrs',
                    label: 'Extended Asset Lifespan', 
                    desc: 'Balanced operational run hours and elimination of thermal stress.', 
                    highlight: 'Asset Longevity' 
                  },
                  { 
                    start: 0,
                    end: 100,
                    decimals: 0,
                    prefix: '',
                    suffix: '%',
                    label: 'Green Mark Readiness', 
                    desc: 'Automated continuous logging of carbon footprint and energy intensity.', 
                    highlight: 'Statutory ESG' 
                  }
                ].map((b, idx) => (
                  <Reveal3D key={idx} direction="up" delay={idx * 0.05}>
                    <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 space-y-3 shadow-md hover:shadow-xl hover:border-red-500/40 transition-all duration-300">
                      <span className="text-[10px] font-mono px-2.5 py-1 rounded-md bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-bold inline-block">
                        {b.highlight}
                      </span>
                      <div className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white font-display tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-slate-900 to-slate-700 dark:from-white dark:to-slate-200">
                        <AnimatedCounter
                          start={b.start}
                          end={b.end}
                          decimals={b.decimals}
                          prefix={b.prefix}
                          suffix={b.suffix}
                          trigger={isBenefitsInView}
                          duration={2200}
                        />
                      </div>
                      <h4 className="text-sm font-bold text-slate-900 dark:text-white font-display">{b.label}</h4>
                      <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed font-sans">{b.desc}</p>
                    </div>
                  </Reveal3D>
                ))}
              </div>
            </div>
          </section>

          {/* SECTION: CTA & CONSULTATION */}
          <section id="cta" className="py-24 px-4 sm:px-6 lg:px-8 bg-white dark:bg-bg-primary relative overflow-hidden">
            <div className="max-w-5xl mx-auto">
              <Reveal3D direction="up">
                <div className="p-8 sm:p-12 rounded-3xl bg-gradient-to-br from-slate-50 via-white to-red-50/40 dark:from-slate-900 dark:via-bg-primary dark:to-red-950/20 border border-red-100 dark:border-red-900/40 shadow-2xl space-y-8 relative overflow-hidden text-center">
                  <div className="space-y-4">
                    <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-red-100/90 dark:bg-red-950/40 text-[#e30613] text-xs font-bold font-sans">
                      <Sparkles className="w-3.5 h-3.5 text-[#e30613]" />
                      <span>Enterprise Consultation</span>
                    </div>
                    <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-900 dark:text-white font-display tracking-tight leading-tight">
                      Take Action: Transform Your Facility with Smart Building Telemetry
                    </h2>
                    <div className="w-12 h-1 bg-[#e30613] rounded-full mx-auto" />
                    <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed font-sans max-w-2xl mx-auto">
                      Partner with our building telemetry specialists to audit existing BMS infrastructure and model project payback timelines.
                    </p>
                  </div>

                  <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
                    <button
                      type="button"
                      onClick={() => setIsLeadModalOpen(true)}
                      className="px-8 py-3.5 rounded-full bg-[#e30613] hover:bg-[#c00510] text-white font-bold text-xs uppercase tracking-widest transition-all shadow-xl shadow-red-600/30 flex items-center gap-2 cursor-pointer hover:scale-105 active:scale-95 duration-200"
                    >
                      <span>Request Smart Building Consultation</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                    <a
                      href="mailto:hashim@aptiveight.com?subject=Smart%20Building%20Consultation%20Inquiry"
                      className="px-6 py-3.5 rounded-full bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white font-bold text-xs uppercase tracking-wider transition-all flex items-center gap-2 cursor-pointer shadow-xs"
                    >
                      <Mail className="w-4 h-4 text-[#e30613]" />
                      <span>Email: hashim@aptiveight.com</span>
                    </a>
                  </div>
                </div>
              </Reveal3D>
            </div>
          </section>

        </div>
      )}


      {/* ========================================================================= */}
      {/* PAGE 2: SMART RETAIL CONTENT */}
      {/* ========================================================================= */}
      {activePage === 2 && (
        <div className="space-y-0">
          
          {/* SECTION: SMART RETAIL OVERVIEW */}
          <section id="retail-overview" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-[#f5f8ff] via-[#f9fbff] to-[#f4f7ff] dark:from-[#070d18] dark:via-[#0b1528] dark:to-[#070d18] dark:bg-[#070d18] text-slate-900 dark:text-white relative overflow-hidden border-b border-slate-200/80 dark:border-slate-800">
            {/* Soft decorative background glows */}
            <div className="absolute top-6 left-6 w-72 h-72 bg-red-400/10 dark:bg-red-500/10 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute bottom-6 right-6 w-80 h-80 bg-blue-400/10 dark:bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />

            {/* Decorative Dot Grid */}
            <div className="absolute top-12 right-12 opacity-30 pointer-events-none hidden md:block bg-[radial-gradient(#94a3b8_2px,transparent_2px)] [background-size:14px_14px] w-36 h-36" />
            <div className="absolute bottom-12 right-12 opacity-30 pointer-events-none hidden md:block bg-[radial-gradient(#94a3b8_2px,transparent_2px)] [background-size:14px_14px] w-36 h-36" />

            <div className="max-w-7xl mx-auto space-y-14 relative z-10">
              {/* Section Header Banner */}
              <Reveal3D direction="up">
                <div className="text-center max-w-4xl mx-auto space-y-4">
                  <div className="flex items-center justify-center gap-3">
                    <span className="w-10 sm:w-14 h-[2px] bg-[#e30613]" />
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-red-200 dark:border-red-900/50 bg-red-50/80 dark:bg-red-950/40 text-[#e30613] text-xs font-bold font-sans tracking-wide shadow-sm">
                      <ShoppingBag className="w-3.5 h-3.5 text-[#e30613]" />
                      <span>Smart Retail Intelligence</span>
                    </div>
                    <span className="w-10 sm:w-14 h-[2px] bg-[#e30613]" />
                  </div>

                  <h2 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-[#0f172a] dark:text-white font-sans tracking-tight leading-tight">
                    Elevating Storefront Profitability with <span className="text-[#e30613]">Smart Retail IoT</span>
                  </h2>

                  <p className="text-xs sm:text-sm md:text-base text-slate-500 dark:text-slate-400 leading-relaxed font-sans max-w-3xl mx-auto font-normal">
                    Smart Retail IoT unites privacy-safe mmWave customer footfall, continuous cold-chain verification, and real-time inventory monitoring into a high-impact omnichannel operations platform.
                  </p>
                </div>
              </Reveal3D>

              {/* Strategic Value Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                  {
                    title: "Privacy-Preserved Footfall Tracking",
                    desc: "Millimeter-wave radar nodes tracking customer dwell times, aisle journeys, and queue velocity with 99.2% accuracy—100% compliant with PDPA and GDPR.",
                    icon: Users,
                    cardBorder: "border-purple-200 dark:border-purple-900/60 bg-gradient-to-b from-purple-50/40 to-white dark:from-purple-950/20 dark:to-[#0b1528]",
                    iconBg: "bg-purple-100 text-purple-600 dark:bg-purple-900/40 dark:text-purple-400",
                    arrowBg: "bg-purple-100/70 text-purple-600 dark:bg-purple-900/40 dark:text-purple-400"
                  },
                  {
                    title: "Continuous NIST Cold-Chain Security",
                    desc: "Wireless temperature and humidity probes monitoring walk-in freezers and dairy displays, preventing costly food spoilage and health violations.",
                    icon: Thermometer,
                    cardBorder: "border-cyan-200 dark:border-cyan-900/60 bg-gradient-to-b from-cyan-50/40 to-white dark:from-cyan-950/20 dark:to-[#0b1528]",
                    iconBg: "bg-cyan-100 text-cyan-600 dark:bg-cyan-900/40 dark:text-cyan-400",
                    arrowBg: "bg-cyan-100/70 text-cyan-600 dark:bg-cyan-900/40 dark:text-cyan-400"
                  },
                  {
                    title: "Smart Shelf Load-Cell Monitoring",
                    desc: "Micro-weight sensors mounted under product gondolas that instantly alert stockroom teams when high-velocity SKUs hit minimum thresholds.",
                    icon: Gauge,
                    cardBorder: "border-emerald-200 dark:border-emerald-900/60 bg-gradient-to-b from-emerald-50/40 to-white dark:from-emerald-950/20 dark:to-[#0b1528]",
                    iconBg: "bg-emerald-100 text-emerald-600 dark:bg-emerald-900/40 dark:text-emerald-400",
                    arrowBg: "bg-emerald-100/70 text-emerald-600 dark:bg-emerald-900/40 dark:text-emerald-400"
                  },
                  {
                    title: "Dynamic ESL Price & Promo Sync",
                    desc: "Electronic shelf label gateways that sync promotional pricing and inventory counts across sales floors in real-time from central ERP.",
                    icon: Cpu,
                    cardBorder: "border-blue-200 dark:border-blue-900/60 bg-gradient-to-b from-blue-50/40 to-white dark:from-blue-950/20 dark:to-[#0b1528]",
                    iconBg: "bg-blue-100 text-blue-600 dark:bg-blue-900/40 dark:text-blue-400",
                    arrowBg: "bg-blue-100/70 text-blue-600 dark:bg-blue-900/40 dark:text-blue-400"
                  },
                  {
                    title: "Checkout Queue Flow Optimization",
                    desc: "Predictive queue counters that alert floor managers to open auxiliary checkout registers before shopper wait times breach 3 minutes.",
                    icon: Clock,
                    cardBorder: "border-amber-200 dark:border-amber-900/60 bg-gradient-to-b from-amber-50/40 to-white dark:from-amber-950/20 dark:to-[#0b1528]",
                    iconBg: "bg-amber-100 text-amber-600 dark:bg-amber-900/40 dark:text-amber-400",
                    arrowBg: "bg-amber-100/70 text-amber-600 dark:bg-amber-900/40 dark:text-amber-400"
                  },
                  {
                    title: "Footfall-Driven Store Microclimate",
                    desc: "Modulates retail floor cooling, scent diffusers, and fresh air CFM in real-time as shopper headcount peaks during rush hours.",
                    icon: Wind,
                    cardBorder: "border-pink-200 dark:border-pink-900/60 bg-gradient-to-b from-pink-50/40 to-white dark:from-pink-950/20 dark:to-[#0b1528]",
                    iconBg: "bg-pink-100 text-pink-600 dark:bg-pink-900/40 dark:text-pink-400",
                    arrowBg: "bg-pink-100/70 text-pink-600 dark:bg-pink-900/40 dark:text-pink-400"
                  },
                  {
                    title: "Electronic Article & Loss Prevention",
                    desc: "Wireless BLE and RFID security portals tracking high-value merchandise migration to eliminate stock shrinkage and retail theft.",
                    icon: ShieldCheck,
                    cardBorder: "border-emerald-200 dark:border-emerald-900/60 bg-gradient-to-b from-emerald-50/40 to-white dark:from-emerald-950/20 dark:to-[#0b1528]",
                    iconBg: "bg-emerald-100 text-emerald-600 dark:bg-emerald-900/40 dark:text-emerald-400",
                    arrowBg: "bg-emerald-100/70 text-emerald-600 dark:bg-emerald-900/40 dark:text-emerald-400"
                  },
                  {
                    title: "Customer Path-to-Purchase Heatmaps",
                    desc: "Spatial density analytics revealing product engagement dead zones, promotional endcap traction, and conversion rates.",
                    icon: BarChart3,
                    cardBorder: "border-purple-200 dark:border-purple-900/60 bg-gradient-to-b from-purple-50/40 to-white dark:from-purple-950/20 dark:to-[#0b1528]",
                    iconBg: "bg-purple-100 text-purple-600 dark:bg-purple-900/40 dark:text-purple-400",
                    arrowBg: "bg-purple-100/70 text-purple-600 dark:bg-purple-900/40 dark:text-purple-400"
                  }
                ].map((item, idx) => {
                  const IconComp = item.icon;
                  return (
                    <Reveal3D key={idx} direction="up" delay={0.04 * idx}>
                      <div className={`h-full p-7 rounded-3xl border ${item.cardBorder} shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between group`}>
                        <div className="space-y-4">
                          <div className="flex items-center justify-between gap-3">
                            <div className="flex items-center gap-3">
                              <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 ${item.iconBg}`}>
                                <IconComp className="w-5 h-5 stroke-[2.2]" />
                              </div>
                              <h3 className="text-sm sm:text-base font-bold text-[#0f172a] dark:text-white font-sans leading-snug">
                                {item.title}
                              </h3>
                            </div>
                            <div className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 ${item.arrowBg} transition-transform duration-300 group-hover:translate-x-1`}>
                              <ArrowRight className="w-3.5 h-3.5" />
                            </div>
                          </div>
                          <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed font-sans pt-1">
                            {item.desc}
                          </p>
                        </div>
                      </div>
                    </Reveal3D>
                  );
                })}
              </div>
            </div>
          </section>


          {/* SECTION: INTELLIGENT INVENTORY & SHELF MANAGEMENT */}
          <section id="retail-inventory" className="py-24 px-4 sm:px-6 lg:px-8 bg-white dark:bg-bg-primary border-b border-border-color relative">
            <div className="max-w-7xl mx-auto space-y-12">
              <Reveal3D direction="up">
                <div className="text-center max-w-3xl mx-auto space-y-4">
                  <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-red-100/80 dark:bg-red-950/40 text-[#e30613] text-xs font-bold font-sans">
                    <Gauge className="w-3.5 h-3.5 text-[#e30613]" />
                    <span>Merchandise & Cold-Chain</span>
                  </div>
                  <h2 className="text-3xl sm:text-5xl font-black text-slate-900 dark:text-white font-display tracking-tight leading-tight">
                    Intelligent Shelf Telemetry & Cold-Chain Integrity
                  </h2>
                  <div className="w-12 h-1 bg-[#e30613] rounded-full mx-auto" />
                  <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed font-sans">
                    Eliminate stockouts, shrinkage, and perishable waste with real-time sensorized gondolas, RFID portals, and automated shelf replenishment telemetry.
                  </p>
                </div>
              </Reveal3D>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[
                  { title: 'Weight-Sensitive Smart Shelf Telemetry', desc: 'Precision micro-load cells measuring shelf weight to identify stock depletion and notify floor staff before shelves go empty.', icon: Gauge },
                  { title: 'NIST-Traceable Wireless Cold-Chain Probes', desc: 'Continuous HACCP temperature monitoring (-40°C to +85°C) across walk-in freezers, milk cases, and deli display chillers.', icon: Thermometer },
                  { title: 'BLE & RFID Asset Protection Beacons', desc: 'Detects unauthorized merchandise migration from stockrooms to sales floors, cutting retail shrink and theft losses.', icon: ShieldCheck },
                  { title: 'Dynamic Electronic Shelf Label (ESL) Sync', desc: 'Real-time wireless price and promotional updates synced directly with inventory ERP and POS checkout systems.', icon: Cpu },
                  { title: 'Automated Predictive Reordering Models', desc: 'AI models forecasting run-out times by correlating live store footfall velocity with SKU-level scan rates.', icon: TrendingUp },
                  { title: 'Backroom High-Density Climate Telemetry', desc: 'Humidity and temperature monitoring preventing boxed goods warping, packaging damage, and mold growth.', icon: Wind }
                ].map((item, idx) => {
                  const ItemIcon = item.icon;
                  return (
                    <Reveal3D key={idx} direction="up" delay={idx * 0.05}>
                      <div className="p-6 rounded-3xl bg-slate-50/70 dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-md hover:shadow-xl transition-all flex items-start gap-4 group cursor-default">
                        <div className="w-12 h-12 rounded-2xl bg-red-100 text-[#e30613] flex items-center justify-center shrink-0 shadow-xs">
                          <ItemIcon className="w-6 h-6" />
                        </div>
                        <div className="space-y-1">
                          <h3 className="text-base font-extrabold text-slate-900 dark:text-white font-display">{item.title}</h3>
                          <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed font-sans">{item.desc}</p>
                        </div>
                      </div>
                    </Reveal3D>
                  );
                })}
              </div>
            </div>
          </section>


          {/* SECTION: CUSTOMER EXPERIENCE & BEHAVIOUR ANALYTICS */}
          <section 
            id="retail-customer-analytics" 
            className="py-24 px-4 sm:px-6 lg:px-8 border-b border-border-color relative overflow-hidden bg-cover bg-center"
            style={{ backgroundImage: "url('https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?auto=format&fit=crop&w=1920&q=80')" }}
          >
            {/* Crisp neutral dark scrim so background photo stays sharp without muddy blur or blue tint */}
            <div className="absolute inset-0 bg-black/55 dark:bg-black/70 pointer-events-none z-0" />
            <div className="absolute top-1/2 -left-24 w-96 h-96 bg-[#e30613]/10 dark:bg-red-500/15 rounded-full blur-3xl pointer-events-none z-0" />

            <div className="max-w-7xl mx-auto space-y-12 relative z-10">
              <Reveal3D direction="up">
                <div className="text-center max-w-3xl mx-auto space-y-4">
                  <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/95 dark:bg-red-500/20 border border-red-200 dark:border-red-400/30 text-[#e30613] dark:text-red-300 text-xs font-bold font-sans shadow-sm">
                    <Users className="w-3.5 h-3.5 text-[#e30613] dark:text-red-400" />
                    <span>Spatial Intelligence</span>
                  </div>
                  <h2 className="text-3xl sm:text-5xl font-black text-white font-display tracking-tight leading-tight drop-shadow-sm">
                    Customer Journey & Spatial Behaviour Analytics
                  </h2>
                  <div className="w-12 h-1 bg-[#e30613] rounded-full mx-auto" />
                  <p className="text-sm sm:text-base text-white/90 leading-relaxed font-sans">
                    Uncover in-store shopper journeys, zone dwell engagement, and conversion bottlenecks with privacy-first millimeter-wave spatial intelligence.
                  </p>
                </div>
              </Reveal3D>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[
                  { title: 'Privacy-Compliant mmWave Radar Footfall', desc: 'Counts customer entry, dwell times, and queue lengths with 99.2% accuracy without optical cameras or facial recognition.', icon: Radio },
                  { title: 'Store Heatmapping & Micro-Path Dwell', desc: 'Micro-path analysis identifying high-engagement product islands, endcap conversion rates, and aisle dead zones.', icon: BarChart3 },
                  { title: 'Real-Time POS Basket Conversion Correlation', desc: 'Compares live entrance footfall numbers with POS receipt volume to compute true conversion ratios across peak hours.', icon: TrendingUp },
                  { title: 'Checkout Queue Velocity & Cashier Dispatch', desc: 'Predictive queue monitoring alerting managers to open additional registers before queue wait times exceed 3 minutes.', icon: Users },
                  { title: 'Ambient Acoustic Comfort Monitoring', desc: 'Decibel telemetry ensuring background music and store acoustic levels enhance customer dwell times and brand luxury.', icon: Activity },
                  { title: 'Interactive Kiosk & Display Engagement', desc: 'Quantifies shopper touch interactions and digital catalog search patterns to identify emerging customer merchandise interests.', icon: Cpu }
                ].map((item, idx) => {
                  const ItemIcon = item.icon;
                  return (
                    <Reveal3D key={idx} direction="up" delay={idx * 0.05}>
                      <div className="p-6 rounded-3xl bg-white/95 dark:bg-slate-900/85 border border-red-100 dark:border-slate-700/80 hover:border-[#e30613]/50 shadow-lg hover:shadow-xl backdrop-blur-md transition-all flex items-start gap-4 group cursor-default">
                        <div className="w-12 h-12 rounded-2xl bg-red-50 dark:bg-red-500/20 border border-red-200/80 dark:border-red-500/30 text-[#e30613] dark:text-red-400 flex items-center justify-center shrink-0 shadow-xs">
                          <ItemIcon className="w-6 h-6" />
                        </div>
                        <div className="space-y-1">
                          <h3 className="text-base font-extrabold text-slate-900 dark:text-white font-display">{item.title}</h3>
                          <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed font-sans">{item.desc}</p>
                        </div>
                      </div>
                    </Reveal3D>
                  );
                })}
              </div>
            </div>
          </section>


          {/* SECTION: SMART STORE OPERATIONS & AUTOMATION */}
          <section id="retail-store-operations" className="py-24 px-4 sm:px-6 lg:px-8 bg-white dark:bg-bg-primary border-b border-border-color relative">
            <div className="max-w-7xl mx-auto space-y-12">
              <Reveal3D direction="up">
                <div className="text-center max-w-3xl mx-auto space-y-4">
                  <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-red-100/80 dark:bg-red-950/40 text-[#e30613] text-xs font-bold font-sans">
                    <Zap className="w-3.5 h-3.5 text-[#e30613]" />
                    <span>Store Automation</span>
                  </div>
                  <h2 className="text-3xl sm:text-5xl font-black text-slate-900 dark:text-white font-display tracking-tight leading-tight">
                    Autonomous Store Operations & Facilities Intelligence
                  </h2>
                  <div className="w-12 h-1 bg-[#e30613] rounded-full mx-auto" />
                  <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed font-sans">
                    Streamline energy consumption, food safety compliance, and store maintenance with automated facilities intelligence.
                  </p>
                </div>
              </Reveal3D>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[
                  { title: 'Circadian DALI-2 Display & Spotlight Lux', desc: 'DALI-2 smart lighting gateways adjusting accent spotlighting and color temperatures to enhance product visual presentation and cut kWh by 38%.', icon: Zap },
                  { title: 'Footfall-Driven Adaptive HVAC Setpoints', desc: 'Dynamically modulates sales floor cooling and fresh air CFM as shopper density rises during peak lunch and weekend hours.', icon: Wind },
                  { title: 'Optical NDIR Refrigerant Leak Detection', desc: 'Sub-PPM optical gas detectors alerting store managers to hazardous refrigerant leaks before costly inventory degradation.', icon: ShieldCheck },
                  { title: 'Footfall-Triggered Custodial Cleaning', desc: 'Automates restroom cleaning work order dispatch only after 50 shopper visits, eliminating wasteful manual rounds.', icon: CheckCircle2 },
                  { title: 'Electrical Sub-Metering for High-Load Kitchens', desc: 'Class 0.2S sub-meters isolating power draw across supermarket bakeries, rotisseries, and walk-in compressor racks.', icon: Cpu },
                  { title: 'Automated CMMS Store Equipment Maintenance', desc: 'Direct closed-loop sync triggering technician tickets with required spare parts whenever cold-chain or HVAC limits drift.', icon: Wrench }
                ].map((item, idx) => {
                  const ItemIcon = item.icon;
                  return (
                    <Reveal3D key={idx} direction="up" delay={idx * 0.05}>
                      <div className="p-6 rounded-3xl bg-slate-50/70 dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-md hover:shadow-xl transition-all flex items-start gap-4 group cursor-default">
                        <div className="w-12 h-12 rounded-2xl bg-red-100 text-[#e30613] flex items-center justify-center shrink-0 shadow-xs">
                          <ItemIcon className="w-6 h-6" />
                        </div>
                        <div className="space-y-1">
                          <h3 className="text-base font-extrabold text-slate-900 dark:text-white font-display">{item.title}</h3>
                          <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed font-sans">{item.desc}</p>
                        </div>
                      </div>
                    </Reveal3D>
                  );
                })}
              </div>
            </div>
          </section>


          {/* SECTION: CENTRALIZED RETAIL INTELLIGENCE & CONSULTATION */}
          <section 
            id="retail-centralized-consultation" 
            className="py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden bg-cover bg-center border-b border-border-color"
            style={{ backgroundImage: "url('https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1920&q=80')" }}
          >
            {/* Crisp neutral dark scrim so background photo stays sharp without muddy blur or blue tint */}
            <div className="absolute inset-0 bg-black/55 dark:bg-black/70 pointer-events-none z-0" />
            <div className="absolute top-1/2 -right-24 w-96 h-96 bg-[#e30613]/10 dark:bg-red-500/15 rounded-full blur-3xl pointer-events-none z-0" />

            <div className="max-w-5xl mx-auto space-y-12 relative z-10">
              <Reveal3D direction="up">
                <div className="text-center max-w-3xl mx-auto space-y-4">
                  <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/95 dark:bg-red-500/20 border border-red-200 dark:border-red-400/30 text-[#e30613] dark:text-red-300 text-xs font-bold font-sans shadow-sm">
                    <Server className="w-3.5 h-3.5 text-[#e30613] dark:text-red-400" />
                    <span>Enterprise Retail Orchestration</span>
                  </div>
                  <h2 className="text-3xl sm:text-5xl font-black text-white font-display tracking-tight leading-tight drop-shadow-sm">
                    Centralized Retail Intelligence & Strategic Consultation
                  </h2>
                  <div className="w-12 h-1 bg-[#e30613] rounded-full mx-auto" />
                  <p className="text-sm sm:text-base text-white/90 leading-relaxed font-sans">
                    Unify multi-store chain telemetry, automated HACCP compliance reporting, and schedule an on-site retail telemetry audit.
                  </p>
                </div>
              </Reveal3D>

              {/* Consultation Card */}
              <Reveal3D direction="up">
                <div className="p-8 sm:p-12 rounded-3xl bg-white/95 dark:bg-slate-900/90 border border-red-100 dark:border-slate-700/80 shadow-xl dark:shadow-2xl space-y-8 relative overflow-hidden text-center backdrop-blur-md">
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-left">
                    <div className="p-4 rounded-2xl bg-red-50/50 dark:bg-slate-800/80 border border-red-100 dark:border-slate-700/80 shadow-xs space-y-2">
                      <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                      <h4 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white font-display">On-Site Store Audit</h4>
                      <p className="text-[11px] text-slate-600 dark:text-slate-300 leading-relaxed font-sans">
                        Comprehensive survey of retail entrance gates, refrigeration racks, and lighting circuits.
                      </p>
                    </div>
                    <div className="p-4 rounded-2xl bg-red-50/50 dark:bg-slate-800/80 border border-red-100 dark:border-slate-700/80 shadow-xs space-y-2">
                      <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                      <h4 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white font-display">HACCP Cold-Chain Blueprint</h4>
                      <p className="text-[11px] text-slate-600 dark:text-slate-300 leading-relaxed font-sans">
                        NIST-traceable sensor layout guaranteeing 100% compliance with statutory food safety audits.
                      </p>
                    </div>
                    <div className="p-4 rounded-2xl bg-red-50/50 dark:bg-slate-800/80 border border-red-100 dark:border-slate-700/80 shadow-xs space-y-2">
                      <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                      <h4 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white font-display">Footfall & Basket ROI</h4>
                      <p className="text-[11px] text-slate-600 dark:text-slate-300 leading-relaxed font-sans">
                        Detailed revenue modeling projecting basket conversion gains and payback within 6 months.
                      </p>
                    </div>
                  </div>

                  <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
                    <button
                      type="button"
                      onClick={() => setIsLeadModalOpen(true)}
                      className="px-8 py-3.5 rounded-full bg-[#e30613] hover:bg-[#c00510] text-white font-bold text-xs uppercase tracking-widest transition-all shadow-xl shadow-red-600/30 flex items-center gap-2 cursor-pointer hover:scale-105 active:scale-95 duration-200"
                    >
                      <span>Request Smart Retail Consultation</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                    <a
                      href="mailto:hashim@aptiveight.com?subject=Smart%20Retail%20Consultation%20Inquiry"
                      className="px-6 py-3.5 rounded-full bg-white dark:bg-slate-800 hover:bg-red-50 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-white font-bold text-xs uppercase tracking-wider transition-all flex items-center gap-2 cursor-pointer shadow-xs"
                    >
                      <Mail className="w-4 h-4 text-[#e30613]" />
                      <span>Email: hashim@aptiveight.com</span>
                    </a>
                  </div>
                </div>
              </Reveal3D>
            </div>
          </section>

        </div>
      )}


      {/* ========================================================================= */}
      {/* PAGE 3: FACILITY MANAGEMENT CONTENT */}
      {/* ========================================================================= */}
      {activePage === 3 && (
        <div className="space-y-0">
          
          {/* SECTION: SMART FACILITY MANAGEMENT OVERVIEW */}
          <section id="facility-overview" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-[#f5f8ff] via-[#f9fbff] to-[#f4f7ff] dark:from-[#070d18] dark:via-[#0b1528] dark:to-[#070d18] dark:bg-[#070d18] text-slate-900 dark:text-white relative overflow-hidden border-b border-slate-200/80 dark:border-slate-800">
            {/* Soft decorative background glows */}
            <div className="absolute top-6 left-6 w-72 h-72 bg-red-400/10 dark:bg-red-500/10 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute bottom-6 right-6 w-80 h-80 bg-blue-400/10 dark:bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />

            {/* Decorative Dot Grid */}
            <div className="absolute top-12 right-12 opacity-30 pointer-events-none hidden md:block bg-[radial-gradient(#94a3b8_2px,transparent_2px)] [background-size:14px_14px] w-36 h-36" />
            <div className="absolute bottom-12 right-12 opacity-30 pointer-events-none hidden md:block bg-[radial-gradient(#94a3b8_2px,transparent_2px)] [background-size:14px_14px] w-36 h-36" />

            <div className="max-w-7xl mx-auto space-y-14 relative z-10">
              {/* Section Header Banner */}
              <Reveal3D direction="up">
                <div className="text-center max-w-4xl mx-auto space-y-4">
                  <div className="flex items-center justify-center gap-3">
                    <span className="w-10 sm:w-14 h-[2px] bg-[#e30613]" />
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-red-200 dark:border-red-900/50 bg-red-50/80 dark:bg-red-950/40 text-[#e30613] text-xs font-bold font-sans tracking-wide shadow-sm">
                      <Wrench className="w-3.5 h-3.5 text-[#e30613]" />
                      <span>Autonomous Facility CBM</span>
                    </div>
                    <span className="w-10 sm:w-14 h-[2px] bg-[#e30613]" />
                  </div>

                  <h2 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-[#0f172a] dark:text-white font-sans tracking-tight leading-tight">
                    Revolutionizing Maintenance with <span className="text-[#e30613]">Smart Facility IoT</span>
                  </h2>

                  <p className="text-xs sm:text-sm md:text-base text-slate-500 dark:text-slate-400 leading-relaxed font-sans max-w-3xl mx-auto font-normal">
                    Transition plant infrastructure from reactive firefighting to predictive autonomous maintenance through continuous vibration spectrometry, non-contact infrared thermography, and closed-loop CMMS synchronization.
                  </p>
                </div>
              </Reveal3D>

              {/* Strategic Value Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                  {
                    title: "Triaxial Vibration FFT Spectrometry",
                    desc: "High-frequency accelerometers detecting early bearing cage micro-cracks, shaft misalignment, and unbalance weeks before audible vibration occurs.",
                    icon: Activity,
                    cardBorder: "border-purple-200 dark:border-purple-900/60 bg-gradient-to-b from-purple-50/40 to-white dark:from-purple-950/20 dark:to-[#0b1528]",
                    iconBg: "bg-purple-100 text-purple-600 dark:bg-purple-900/40 dark:text-purple-400",
                    arrowBg: "bg-purple-100/70 text-purple-600 dark:bg-purple-900/40 dark:text-purple-400"
                  },
                  {
                    title: "Continuous Contactless IR Thermography",
                    desc: "Thermal imaging nodes continuously scanning electrical switchgear busbars and breaker lugs to extinguish electrical fire hazards.",
                    icon: ShieldCheck,
                    cardBorder: "border-amber-200 dark:border-amber-900/60 bg-gradient-to-b from-amber-50/40 to-white dark:from-amber-950/20 dark:to-[#0b1528]",
                    iconBg: "bg-amber-100 text-amber-600 dark:bg-amber-900/40 dark:text-amber-400",
                    arrowBg: "bg-amber-100/70 text-amber-600 dark:bg-amber-900/40 dark:text-amber-400"
                  },
                  {
                    title: "Closed-Loop CMMS Auto-Dispatch",
                    desc: "Sensor threshold alerts automatically trigger prioritized work orders in A8 CMMS with assigned technician skillsets and required spare parts.",
                    icon: Wrench,
                    cardBorder: "border-emerald-200 dark:border-emerald-900/60 bg-gradient-to-b from-emerald-50/40 to-white dark:from-emerald-950/20 dark:to-[#0b1528]",
                    iconBg: "bg-emerald-100 text-emerald-600 dark:bg-emerald-900/40 dark:text-emerald-400",
                    arrowBg: "bg-emerald-100/70 text-emerald-600 dark:bg-emerald-900/40 dark:text-emerald-400"
                  },
                  {
                    title: "Ultrasonic Compressed Air Leak Audit",
                    desc: "Acoustic array sensors locating compressed air leaks, steam trap blow-bys, and vacuum line pressure drops across manufacturing bays.",
                    icon: Radio,
                    cardBorder: "border-cyan-200 dark:border-cyan-900/60 bg-gradient-to-b from-cyan-50/40 to-white dark:from-cyan-950/20 dark:to-[#0b1528]",
                    iconBg: "bg-cyan-100 text-cyan-600 dark:bg-cyan-900/40 dark:text-cyan-400",
                    arrowBg: "bg-cyan-100/70 text-cyan-600 dark:bg-cyan-900/40 dark:text-cyan-400"
                  },
                  {
                    title: "Hydraulic Pump Cavitation Prevention",
                    desc: "Differential pressure transmitters and cavitation acoustic sensors safeguarding chiller pumps and water booster sets from impeller erosion.",
                    icon: Gauge,
                    cardBorder: "border-blue-200 dark:border-blue-900/60 bg-gradient-to-b from-blue-50/40 to-white dark:from-blue-950/20 dark:to-[#0b1528]",
                    iconBg: "bg-blue-100 text-blue-600 dark:bg-blue-900/40 dark:text-blue-400",
                    arrowBg: "bg-blue-100/70 text-blue-600 dark:bg-blue-900/40 dark:text-blue-400"
                  },
                  {
                    title: "Rotary Motor Magnetic Flux Telemetry",
                    desc: "Current signature analysis and winding temperature telemetry guarding induction motors from insulation breakdown and stator burnouts.",
                    icon: Cpu,
                    cardBorder: "border-pink-200 dark:border-pink-900/60 bg-gradient-to-b from-pink-50/40 to-white dark:from-pink-950/20 dark:to-[#0b1528]",
                    iconBg: "bg-pink-100 text-pink-600 dark:bg-pink-900/40 dark:text-pink-400",
                    arrowBg: "bg-pink-100/70 text-pink-600 dark:bg-pink-900/40 dark:text-pink-400"
                  },
                  {
                    title: "Cleanroom & Differential Air Barriers",
                    desc: "Precision acoustic pressure sensors maintaining sterile differential air pressure cascades in pharmaceutical and semiconductor plants.",
                    icon: Wind,
                    cardBorder: "border-emerald-200 dark:border-emerald-900/60 bg-gradient-to-b from-emerald-50/40 to-white dark:from-emerald-950/20 dark:to-[#0b1528]",
                    iconBg: "bg-emerald-100 text-emerald-600 dark:bg-emerald-900/40 dark:text-emerald-400",
                    arrowBg: "bg-emerald-100/70 text-emerald-600 dark:bg-emerald-900/40 dark:text-emerald-400"
                  },
                  {
                    title: "Statutory Environmental Safety Compliance",
                    desc: "Real-time telemetry monitoring toxic gas levels, boiler emissions, and wastewater effluent to meet NEA and statutory workplace safety standards.",
                    icon: FileText,
                    cardBorder: "border-blue-200 dark:border-blue-900/60 bg-gradient-to-b from-blue-50/40 to-white dark:from-blue-950/20 dark:to-[#0b1528]",
                    iconBg: "bg-blue-100 text-blue-600 dark:bg-blue-900/40 dark:text-blue-400",
                    arrowBg: "bg-blue-100/70 text-blue-600 dark:bg-blue-900/40 dark:text-blue-400"
                  }
                ].map((item, idx) => {
                  const IconComp = item.icon;
                  return (
                    <Reveal3D key={idx} direction="up" delay={0.04 * idx}>
                      <div className={`h-full p-7 rounded-3xl border ${item.cardBorder} shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between group`}>
                        <div className="space-y-4">
                          <div className="flex items-center justify-between gap-3">
                            <div className="flex items-center gap-3">
                              <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 ${item.iconBg}`}>
                                <IconComp className="w-5 h-5 stroke-[2.2]" />
                              </div>
                              <h3 className="text-sm sm:text-base font-bold text-[#0f172a] dark:text-white font-sans leading-snug">
                                {item.title}
                              </h3>
                            </div>
                            <div className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 ${item.arrowBg} transition-transform duration-300 group-hover:translate-x-1`}>
                              <ArrowRight className="w-3.5 h-3.5" />
                            </div>
                          </div>
                          <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed font-sans pt-1">
                            {item.desc}
                          </p>
                        </div>
                      </div>
                    </Reveal3D>
                  );
                })}
              </div>
            </div>
          </section>


          {/* SECTION: ASSET & EQUIPMENT MONITORING */}
          <section 
            id="facility-asset-monitoring" 
            className="py-24 px-4 sm:px-6 lg:px-8 border-b border-border-color relative overflow-hidden bg-cover bg-center"
            style={{ backgroundImage: "url('https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1920&q=80')" }}
          >
            {/* Crisp neutral dark scrim so background photo stays sharp without muddy blur or blue tint */}
            <div className="absolute inset-0 bg-black/55 dark:bg-black/70 pointer-events-none z-0" />
            <div className="absolute top-1/2 -left-24 w-96 h-96 bg-[#e30613]/10 dark:bg-red-500/15 rounded-full blur-3xl pointer-events-none z-0" />

            <div className="max-w-7xl mx-auto space-y-12 relative z-10">
              <Reveal3D direction="up">
                <div className="text-center max-w-3xl mx-auto space-y-4">
                  <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/95 dark:bg-red-500/20 border border-red-200 dark:border-red-400/30 text-[#e30613] dark:text-red-300 text-xs font-bold font-sans shadow-sm">
                    <Activity className="w-3.5 h-3.5 text-[#e30613] dark:text-red-400" />
                    <span>Continuous Asset Telemetry</span>
                  </div>
                  <h2 className="text-3xl sm:text-5xl font-black text-white font-display tracking-tight leading-tight drop-shadow-sm">
                    Mission-Critical Asset & Rotating Equipment Telemetry
                  </h2>
                  <div className="w-12 h-1 bg-[#e30613] rounded-full mx-auto" />
                  <p className="text-sm sm:text-base text-white/90 leading-relaxed font-sans">
                    Continuous 24/7 telemetry across critical rotating machinery, power distribution switchboards, and mechanical plant infrastructure.
                  </p>
                </div>
              </Reveal3D>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[
                  { title: 'Chiller Plant & Cooling Tower Telemetry', desc: 'Monitors compressor kW/RT, condenser water ΔT, cooling tower fan vibration, and variable speed pump RPM in real-time.', icon: Gauge },
                  { title: 'Heavy Rotary Machinery & Motor Telemetry', desc: 'Magnetic flux, motor winding temperature, and shaft alignment telemetry preventing catastrophic stator burnouts.', icon: Activity },
                  { title: 'Substation Transformers & Switchgear', desc: 'Continuous voltage harmonics, transformer oil dielectric health alerts, and SF6 gas pressure leakage tracking.', icon: Cpu },
                  { title: 'Elevators, Hoists & Escalator Health', desc: 'Monitors lift cable tension, brake pad thickness, traction motor thermal curves, and door cycling degradation.', icon: Layers },
                  { title: 'Domestic Water & Fire Sprinkler Pumps', desc: 'Pressure drops, backflow valve states, and reservoir depth sensors ensuring NFPA fire safety and potable water security.', icon: ShieldCheck },
                  { title: 'Backup Diesel Generators & UPS Strings', desc: 'Monitors battery internal resistance, automated weekly crank cycles, exhaust temperature, and diesel fuel reserves.', icon: Zap }
                ].map((item, idx) => {
                  const ItemIcon = item.icon;
                  return (
                    <Reveal3D key={idx} direction="up" delay={idx * 0.05}>
                      <div className="p-6 rounded-3xl bg-white/95 dark:bg-slate-900/85 border border-red-100 dark:border-slate-700/80 hover:border-[#e30613]/50 shadow-lg hover:shadow-xl backdrop-blur-md transition-all flex items-start gap-4 group cursor-default">
                        <div className="w-12 h-12 rounded-2xl bg-red-50 dark:bg-red-500/20 border border-red-200/80 dark:border-red-500/30 text-[#e30613] dark:text-red-400 flex items-center justify-center shrink-0 shadow-xs">
                          <ItemIcon className="w-6 h-6" />
                        </div>
                        <div className="space-y-1">
                          <h3 className="text-base font-extrabold text-slate-900 dark:text-white font-display">{item.title}</h3>
                          <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed font-sans">{item.desc}</p>
                        </div>
                      </div>
                    </Reveal3D>
                  );
                })}
              </div>
            </div>
          </section>


          {/* SECTION: PREDICTIVE MAINTENANCE & FAULT DETECTION */}
          <section id="facility-predictive-maintenance" className="py-24 px-4 sm:px-6 lg:px-8 bg-slate-50/70 dark:bg-bg-secondary/50 border-b border-border-color relative overflow-hidden">
            <div className="max-w-7xl mx-auto space-y-12">
              <Reveal3D direction="up">
                <div className="text-center max-w-3xl mx-auto space-y-4">
                  <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-red-100/80 dark:bg-red-950/40 text-[#e30613] text-xs font-bold font-sans">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#e30613]" />
                    <span>Predictive Diagnostics</span>
                  </div>
                  <h2 className="text-3xl sm:text-5xl font-black text-slate-900 dark:text-white font-display tracking-tight leading-tight">
                    Predictive Maintenance & Automated Fault Diagnostics
                  </h2>
                  <div className="w-12 h-1 bg-[#e30613] rounded-full mx-auto" />
                  <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed font-sans">
                    Detect mechanical anomalies, electrical hotspots, and fluid leaks weeks before equipment failure using advanced CBM analytics.
                  </p>
                </div>
              </Reveal3D>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[
                  { title: 'Triaxial Vibration FFT Spectrometry', desc: 'Captures velocity RMS, acceleration peak, and crest factor to identify bearing inner race fluting weeks before failure.', icon: Activity },
                  { title: 'Contactless Infrared Thermography', desc: 'Continuous thermal matrix monitoring electrical switchgear busbars and breaker lugs to prevent electrical arcing fires.', icon: ShieldCheck },
                  { title: 'Ultrasonic Acoustic Leak Detection', desc: 'High-frequency acoustic sensors pinpointing compressed air leaks, steam trap blow-bys, and vacuum line drops.', icon: Radio },
                  { title: 'Pump Cavitation & Hydraulic Gradients', desc: 'Monitors acoustic cavitation frequencies and suction/discharge pressure gradients to eliminate impeller erosion.', icon: Gauge },
                  { title: 'Oil Degradation & Particle Debris Probes', desc: 'Real-time lubricant dielectric constant, moisture ppm, and metallic particulate counts in heavy gearboxes.', icon: Wrench },
                  { title: 'Automated CMMS Preventative Work Orders', desc: 'Direct bi-directional tie-in to A8 CMMS modules triggering technician job tickets with required parts and escalation paths.', icon: Database }
                ].map((item, idx) => {
                  const ItemIcon = item.icon;
                  return (
                    <Reveal3D key={idx} direction="up" delay={idx * 0.05}>
                      <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-md hover:shadow-xl transition-all flex items-start gap-4 group cursor-default">
                        <div className="w-12 h-12 rounded-2xl bg-red-100 text-[#e30613] flex items-center justify-center shrink-0 shadow-xs">
                          <ItemIcon className="w-6 h-6" />
                        </div>
                        <div className="space-y-1">
                          <h3 className="text-base font-extrabold text-slate-900 dark:text-white font-display">{item.title}</h3>
                          <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed font-sans">{item.desc}</p>
                        </div>
                      </div>
                    </Reveal3D>
                  );
                })}
              </div>
            </div>
          </section>


          {/* SECTION: ENERGY & ENVIRONMENTAL MANAGEMENT */}
          <section id="facility-energy-environmental" className="py-24 px-4 sm:px-6 lg:px-8 bg-white dark:bg-bg-primary border-b border-border-color relative">
            <div className="max-w-7xl mx-auto space-y-12">
              <Reveal3D direction="up">
                <div className="text-center max-w-3xl mx-auto space-y-4">
                  <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-red-100/80 dark:bg-red-950/40 text-[#e30613] text-xs font-bold font-sans">
                    <Wind className="w-3.5 h-3.5 text-[#e30613]" />
                    <span>Environmental Safety & Energy</span>
                  </div>
                  <h2 className="text-3xl sm:text-5xl font-black text-slate-900 dark:text-white font-display tracking-tight leading-tight">
                    Environmental Health & Industrial Energy Management
                  </h2>
                  <div className="w-12 h-1 bg-[#e30613] rounded-full mx-auto" />
                  <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed font-sans">
                    Automate power factor correction, reduce utility billing tariffs, and maintain rigorous environmental safety compliance across plant facilities.
                  </p>
                </div>
              </Reveal3D>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[
                  { title: 'Class 0.2S Revenue Sub-Meter Profiling', desc: 'Isolates power draw across mechanical plant rooms, chiller compressors, and boiler rooms to identify energy loss.', icon: Cpu },
                  { title: 'Continuous Power Factor Optimization', desc: 'Maintains capacitor bank switching to hold power factor at 0.99 pf, eliminating costly utility low-pf penalties.', icon: Zap },
                  { title: 'Cleanroom Differential Air Pressure', desc: 'Acoustic pressure sensors maintaining positive/negative air pressure barriers in biomedical and semiconductor zones.', icon: Wind },
                  { title: 'Toxic Gas, Ammonia & VOC Sniffers', desc: 'Optical gas detectors alerting facility teams to hazardous refrigerant, CO, and solvent fumes in enclosed utility tunnels.', icon: ShieldCheck },
                  { title: 'Automated Scope 1, 2 & 3 ESG Compliance', desc: 'Continuous carbon accounting telemetry conforming to BCA Green Mark Platinum, ISO 14001, and ISO 50001.', icon: FileText },
                  { title: 'Industrial Wastewater Discharge Telemetry', desc: 'Conductivity, pH, and turbidity sensors ensuring chemical trade effluent complies with PUB sewer discharge limits.', icon: CheckCircle2 }
                ].map((item, idx) => {
                  const ItemIcon = item.icon;
                  return (
                    <Reveal3D key={idx} direction="up" delay={idx * 0.05}>
                      <div className="p-6 rounded-3xl bg-slate-50/70 dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-md hover:shadow-xl transition-all flex items-start gap-4 group cursor-default">
                        <div className="w-12 h-12 rounded-2xl bg-red-100 text-[#e30613] flex items-center justify-center shrink-0 shadow-xs">
                          <ItemIcon className="w-6 h-6" />
                        </div>
                        <div className="space-y-1">
                          <h3 className="text-base font-extrabold text-slate-900 dark:text-white font-display">{item.title}</h3>
                          <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed font-sans">{item.desc}</p>
                        </div>
                      </div>
                    </Reveal3D>
                  );
                })}
              </div>
            </div>
          </section>


          {/* SECTION: CENTRALIZED FACILITY INTELLIGENCE */}
          <section 
            id="facility-centralized-intelligence" 
            className="py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden bg-cover bg-center border-b border-border-color"
            style={{ backgroundImage: "url('https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1920&q=80')" }}
          >
            {/* Crisp neutral dark scrim so background photo stays sharp without muddy blur or blue tint */}
            <div className="absolute inset-0 bg-black/55 dark:bg-black/70 pointer-events-none z-0" />
            <div className="absolute top-1/2 -right-24 w-96 h-96 bg-[#e30613]/10 dark:bg-red-500/15 rounded-full blur-3xl pointer-events-none z-0" />

            <div className="max-w-5xl mx-auto space-y-12 relative z-10">
              <Reveal3D direction="up">
                <div className="text-center max-w-3xl mx-auto space-y-4">
                  <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/95 dark:bg-red-500/20 border border-red-200 dark:border-red-400/30 text-[#e30613] dark:text-red-300 text-xs font-bold font-sans shadow-sm">
                    <Server className="w-3.5 h-3.5 text-[#e30613] dark:text-red-400" />
                    <span>Command & Audit Blueprint</span>
                  </div>
                  <h2 className="text-3xl sm:text-5xl font-black text-white font-display tracking-tight leading-tight drop-shadow-sm">
                    Centralized Facility Intelligence & Operations Command
                  </h2>
                  <div className="w-12 h-1 bg-[#e30613] rounded-full mx-auto" />
                  <p className="text-sm sm:text-base text-white/90 leading-relaxed font-sans">
                    Unify multi-site plant telemetry, automated predictive maintenance algorithms, and schedule an on-site facility audit.
                  </p>
                </div>
              </Reveal3D>

              {/* Consultation Card */}
              <Reveal3D direction="up">
                <div className="p-8 sm:p-12 rounded-3xl bg-white/95 dark:bg-slate-900/90 border border-red-100 dark:border-slate-700/80 shadow-xl dark:shadow-2xl space-y-8 relative overflow-hidden text-center backdrop-blur-md">
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-left">
                    <div className="p-4 rounded-2xl bg-red-50/50 dark:bg-slate-800/80 border border-red-100 dark:border-slate-700/80 shadow-xs space-y-2">
                      <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                      <h4 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white font-display">On-Site Industrial Audit</h4>
                      <p className="text-[11px] text-slate-600 dark:text-slate-300 leading-relaxed font-sans">
                        Full plant survey of chillers, air compressors, pumps, and switchboards for CBM sensor readiness.
                      </p>
                    </div>
                    <div className="p-4 rounded-2xl bg-red-50/50 dark:bg-slate-800/80 border border-red-100 dark:border-slate-700/80 shadow-xs space-y-2">
                      <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                      <h4 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white font-display">Vibration & Thermal Blueprint</h4>
                      <p className="text-[11px] text-slate-600 dark:text-slate-300 leading-relaxed font-sans">
                        Custom sensor placement plan conforming to ISO 10816 vibration standards and NFPA safety.
                      </p>
                    </div>
                    <div className="p-4 rounded-2xl bg-red-50/50 dark:bg-slate-800/80 border border-red-100 dark:border-slate-700/80 shadow-xs space-y-2">
                      <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                      <h4 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white font-display">Downtime & ROI Projections</h4>
                      <p className="text-[11px] text-slate-600 dark:text-slate-300 leading-relaxed font-sans">
                        Comprehensive financial analysis detailing emergency repair reductions and asset life extension.
                      </p>
                    </div>
                  </div>

                  <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
                    <button
                      type="button"
                      onClick={() => setIsLeadModalOpen(true)}
                      className="px-8 py-3.5 rounded-full bg-[#e30613] hover:bg-[#c00510] text-white font-bold text-xs uppercase tracking-widest transition-all shadow-xl shadow-red-600/30 flex items-center gap-2 cursor-pointer hover:scale-105 active:scale-95 duration-200"
                    >
                      <span>Request Facility Management Consultation</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                    <a
                      href="mailto:hashim@aptiveight.com?subject=Facility%20Management%20Consultation%20Inquiry"
                      className="px-6 py-3.5 rounded-full bg-white dark:bg-slate-800 hover:bg-red-50 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-white font-bold text-xs uppercase tracking-wider transition-all flex items-center gap-2 cursor-pointer shadow-xs"
                    >
                      <Mail className="w-4 h-4 text-[#e30613]" />
                      <span>Email: hashim@aptiveight.com</span>
                    </a>
                  </div>
                </div>
              </Reveal3D>
            </div>
          </section>

        </div>
      )}


      {/* ========================================================================= */}
      {/* PAGE 4: ENERGY MANAGEMENT CONTENT */}
      {/* ========================================================================= */}
      {activePage === 4 && (
        <div className="space-y-0">
          
          {/* SECTION: SMART ENERGY MANAGEMENT OVERVIEW */}
          <section id="energy-overview" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-[#f5f8ff] via-[#f9fbff] to-[#f4f7ff] dark:from-[#070d18] dark:via-[#0b1528] dark:to-[#070d18] dark:bg-[#070d18] text-slate-900 dark:text-white relative overflow-hidden border-b border-slate-200/80 dark:border-slate-800">
            {/* Soft decorative background glows */}
            <div className="absolute top-6 left-6 w-72 h-72 bg-red-400/10 dark:bg-red-500/10 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute bottom-6 right-6 w-80 h-80 bg-blue-400/10 dark:bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />

            {/* Decorative Dot Grid */}
            <div className="absolute top-12 right-12 opacity-30 pointer-events-none hidden md:block bg-[radial-gradient(#94a3b8_2px,transparent_2px)] [background-size:14px_14px] w-36 h-36" />
            <div className="absolute bottom-12 right-12 opacity-30 pointer-events-none hidden md:block bg-[radial-gradient(#94a3b8_2px,transparent_2px)] [background-size:14px_14px] w-36 h-36" />

            <div className="max-w-7xl mx-auto space-y-14 relative z-10">
              {/* Section Header Banner */}
              <Reveal3D direction="up">
                <div className="text-center max-w-4xl mx-auto space-y-4">
                  <div className="flex items-center justify-center gap-3">
                    <span className="w-10 sm:w-14 h-[2px] bg-[#e30613]" />
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-red-200 dark:border-red-900/50 bg-red-50/80 dark:bg-red-950/40 text-[#e30613] text-xs font-bold font-sans tracking-wide shadow-sm">
                      <Zap className="w-3.5 h-3.5 text-[#e30613]" />
                      <span>Smart Energy Ecosystem</span>
                    </div>
                    <span className="w-10 sm:w-14 h-[2px] bg-[#e30613]" />
                  </div>

                  <h2 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-[#0f172a] dark:text-white font-sans tracking-tight leading-tight">
                    Empowering Sustainable Grids with <span className="text-[#e30613]">Smart Energy IoT</span>
                  </h2>

                  <p className="text-xs sm:text-sm md:text-base text-slate-500 dark:text-slate-400 leading-relaxed font-sans max-w-3xl mx-auto font-normal">
                    High-resolution Class 0.2S sub-metering, automated power factor correction, and predictive demand shaving transform electrical distribution networks into optimized, cost-efficient energy assets.
                  </p>
                </div>
              </Reveal3D>

              {/* Strategic Value Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                  {
                    title: "Class 0.2S Revenue Sub-Metering",
                    desc: "High-speed bidirectional digital sub-meters isolating power draw down to individual panelboards, chillers, and tenant distribution boards.",
                    icon: Cpu,
                    cardBorder: "border-blue-200 dark:border-blue-900/60 bg-gradient-to-b from-blue-50/40 to-white dark:from-blue-950/20 dark:to-[#0b1528]",
                    iconBg: "bg-blue-100 text-blue-600 dark:bg-blue-900/40 dark:text-blue-400",
                    arrowBg: "bg-blue-100/70 text-blue-600 dark:bg-blue-900/40 dark:text-blue-400"
                  },
                  {
                    title: "Harmonics & Power Quality Telemetry",
                    desc: "Continuous 63rd harmonic distortion (THD), voltage sag/swell, and transient monitoring conforming strictly to IEEE 519 standards.",
                    icon: Activity,
                    cardBorder: "border-purple-200 dark:border-purple-900/60 bg-gradient-to-b from-purple-50/40 to-white dark:from-purple-950/20 dark:to-[#0b1528]",
                    iconBg: "bg-purple-100 text-purple-600 dark:bg-purple-900/40 dark:text-purple-400",
                    arrowBg: "bg-purple-100/70 text-purple-600 dark:bg-purple-900/40 dark:text-purple-400"
                  },
                  {
                    title: "Automated Power Factor Correction (APFC)",
                    desc: "Automated capacitor bank switching holding power factor at 0.99 pf, eliminating costly low-pf penalty surcharges on utility bills.",
                    icon: Zap,
                    cardBorder: "border-emerald-200 dark:border-emerald-900/60 bg-gradient-to-b from-emerald-50/40 to-white dark:from-emerald-950/20 dark:to-[#0b1528]",
                    iconBg: "bg-emerald-100 text-emerald-600 dark:bg-emerald-900/40 dark:text-emerald-400",
                    arrowBg: "bg-emerald-100/70 text-emerald-600 dark:bg-emerald-900/40 dark:text-emerald-400"
                  },
                  {
                    title: "Predictive Peak Demand Shaving",
                    desc: "Machine learning algorithms forecasting half-hourly demand peaks and shifting non-critical thermal and plug loads to off-peak hours.",
                    icon: TrendingUp,
                    cardBorder: "border-amber-200 dark:border-amber-900/60 bg-gradient-to-b from-amber-50/40 to-white dark:from-amber-950/20 dark:to-[#0b1528]",
                    iconBg: "bg-amber-100 text-amber-600 dark:bg-amber-900/40 dark:text-amber-400",
                    arrowBg: "bg-amber-100/70 text-amber-600 dark:bg-amber-900/40 dark:text-amber-400"
                  },
                  {
                    title: "Chiller Specific Energy (kW/RT) Tracking",
                    desc: "Real-time coefficient of performance (COP) analytics quantifying chiller plant efficiency against Singapore BCA Green Mark criteria.",
                    icon: Gauge,
                    cardBorder: "border-cyan-200 dark:border-cyan-900/60 bg-gradient-to-b from-cyan-50/40 to-white dark:from-cyan-950/20 dark:to-[#0b1528]",
                    iconBg: "bg-cyan-100 text-cyan-600 dark:bg-cyan-900/40 dark:text-cyan-400",
                    arrowBg: "bg-cyan-100/70 text-cyan-600 dark:bg-cyan-900/40 dark:text-cyan-400"
                  },
                  {
                    title: "Automated Tenant Sub-Billing Engine",
                    desc: "Converts pulse and Modbus kWh readings into automated tenant invoices with time-of-use tariffs and common area allocations.",
                    icon: FileText,
                    cardBorder: "border-pink-200 dark:border-pink-900/60 bg-gradient-to-b from-pink-50/40 to-white dark:from-pink-950/20 dark:to-[#0b1528]",
                    iconBg: "bg-pink-100 text-pink-600 dark:bg-pink-900/40 dark:text-pink-400",
                    arrowBg: "bg-pink-100/70 text-pink-600 dark:bg-pink-900/40 dark:text-pink-400"
                  },
                  {
                    title: "Solar PV & Battery Energy Arbitrage",
                    desc: "Balances rooftop solar generation and battery storage charging cycles against volatile wholesale electricity market price spikes.",
                    icon: Sun,
                    cardBorder: "border-amber-200 dark:border-amber-900/60 bg-gradient-to-b from-amber-50/40 to-white dark:from-amber-950/20 dark:to-[#0b1528]",
                    iconBg: "bg-amber-100 text-amber-600 dark:bg-amber-900/40 dark:text-amber-400",
                    arrowBg: "bg-amber-100/70 text-amber-600 dark:bg-amber-900/40 dark:text-amber-400"
                  },
                  {
                    title: "Scope 1, 2 & 3 Carbon Reporting",
                    desc: "One-click audit-ready carbon accounting dashboards calculating greenhouse gas emissions for ESG filings and ISO 50001 certification.",
                    icon: ShieldCheck,
                    cardBorder: "border-emerald-200 dark:border-emerald-900/60 bg-gradient-to-b from-emerald-50/40 to-white dark:from-emerald-950/20 dark:to-[#0b1528]",
                    iconBg: "bg-emerald-100 text-emerald-600 dark:bg-emerald-900/40 dark:text-emerald-400",
                    arrowBg: "bg-emerald-100/70 text-emerald-600 dark:bg-emerald-900/40 dark:text-emerald-400"
                  }
                ].map((item, idx) => {
                  const IconComp = item.icon;
                  return (
                    <Reveal3D key={idx} direction="up" delay={0.04 * idx}>
                      <div className={`h-full p-7 rounded-3xl border ${item.cardBorder} shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between group`}>
                        <div className="space-y-4">
                          <div className="flex items-center justify-between gap-3">
                            <div className="flex items-center gap-3">
                              <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 ${item.iconBg}`}>
                                <IconComp className="w-5 h-5 stroke-[2.2]" />
                              </div>
                              <h3 className="text-sm sm:text-base font-bold text-[#0f172a] dark:text-white font-sans leading-snug">
                                {item.title}
                              </h3>
                            </div>
                            <div className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 ${item.arrowBg} transition-transform duration-300 group-hover:translate-x-1`}>
                              <ArrowRight className="w-3.5 h-3.5" />
                            </div>
                          </div>
                          <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed font-sans pt-1">
                            {item.desc}
                          </p>
                        </div>
                      </div>
                    </Reveal3D>
                  );
                })}
              </div>
            </div>
          </section>


          {/* SECTION: REAL-TIME ENERGY MONITORING */}
          <section id="energy-realtime-monitoring" className="py-24 px-4 sm:px-6 lg:px-8 bg-white dark:bg-bg-primary border-b border-border-color relative">
            <div className="max-w-7xl mx-auto space-y-12">
              <Reveal3D direction="up">
                <div className="text-center max-w-3xl mx-auto space-y-4">
                  <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-red-100/80 dark:bg-red-950/40 text-[#e30613] text-xs font-bold font-sans">
                    <Gauge className="w-3.5 h-3.5 text-[#e30613]" />
                    <span>High-Speed Power Telemetry</span>
                  </div>
                  <h2 className="text-3xl sm:text-5xl font-black text-slate-900 dark:text-white font-display tracking-tight leading-tight">
                    Real-Time Power Quality & Sub-Metering Architecture
                  </h2>
                  <div className="w-12 h-1 bg-[#e30613] rounded-full mx-auto" />
                  <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed font-sans">
                    High-speed multi-parameter metering capturing active, reactive, and apparent power alongside harmonics across every electrical feeder.
                  </p>
                </div>
              </Reveal3D>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[
                  { title: 'Class 0.2S Bidirectional Revenue Sub-Meters', desc: 'IEC 62053-22 certified metering capturing bidirectional active and reactive energy for precise tenant billing and sub-metering.', icon: Cpu },
                  { title: 'High-Speed Waveform Sampling & Transients', desc: 'Captures microsecond voltage sags, swells, and transient spikes to safeguard critical data center and hospital electronic equipment.', icon: Activity },
                  { title: '63rd Harmonic Distortion & THD Telemetry', desc: 'Continuous spectral FFT analysis of voltage and current harmonics conforming to IEEE 519 standards to prevent transformer heating.', icon: Gauge },
                  { title: 'Multi-Branch Circuit Monitoring (BCM)', desc: 'Monitors up to 84 individual branch circuit breakers in high-density panelboards simultaneously on a single IoT controller.', icon: Layers },
                  { title: 'Transformer Winding & Oil Temperature Probes', desc: 'Continuous thermal sensors monitoring substation transformer load profiles, alerting engineers before insulation breakdown.', icon: Thermometer },
                  { title: 'Non-Invasive Rogowski Coils & Split-Core CTs', desc: 'Flexible clip-on current sensors enabling fast retrofits on live switchgear busbars with zero electrical shutdown downtime.', icon: ShieldCheck }
                ].map((item, idx) => {
                  const ItemIcon = item.icon;
                  return (
                    <Reveal3D key={idx} direction="up" delay={idx * 0.05}>
                      <div className="p-6 rounded-3xl bg-slate-50/70 dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-md hover:shadow-xl transition-all flex items-start gap-4 group cursor-default">
                        <div className="w-12 h-12 rounded-2xl bg-red-100 text-[#e30613] flex items-center justify-center shrink-0 shadow-xs">
                          <ItemIcon className="w-6 h-6" />
                        </div>
                        <div className="space-y-1">
                          <h3 className="text-base font-extrabold text-slate-900 dark:text-white font-display">{item.title}</h3>
                          <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed font-sans">{item.desc}</p>
                        </div>
                      </div>
                    </Reveal3D>
                  );
                })}
              </div>
            </div>
          </section>


          {/* SECTION: ENERGY ANALYTICS & OPTIMIZATION */}
          <section 
            id="energy-analytics-optimization" 
            className="py-24 px-4 sm:px-6 lg:px-8 border-b border-border-color relative overflow-hidden bg-cover bg-center"
            style={{ backgroundImage: "url('https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=1920&q=80')" }}
          >
            {/* Crisp neutral dark scrim so background photo stays sharp without muddy blur or blue tint */}
            <div className="absolute inset-0 bg-black/55 dark:bg-black/70 pointer-events-none z-0" />
            <div className="absolute top-1/2 -left-24 w-96 h-96 bg-[#e30613]/10 dark:bg-red-500/15 rounded-full blur-3xl pointer-events-none z-0" />

            <div className="max-w-7xl mx-auto space-y-12 relative z-10">
              <Reveal3D direction="up">
                <div className="text-center max-w-3xl mx-auto space-y-4">
                  <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/95 dark:bg-red-500/20 border border-red-200 dark:border-red-400/30 text-[#e30613] dark:text-red-300 text-xs font-bold font-sans shadow-sm">
                    <TrendingUp className="w-3.5 h-3.5 text-[#e30613] dark:text-red-400" />
                    <span>Demand Shaving & Tariffs</span>
                  </div>
                  <h2 className="text-3xl sm:text-5xl font-black text-white font-display tracking-tight leading-tight drop-shadow-sm">
                    Advanced Energy Analytics & Peak Demand Optimization
                  </h2>
                  <div className="w-12 h-1 bg-[#e30613] rounded-full mx-auto" />
                  <p className="text-sm sm:text-base text-white/90 leading-relaxed font-sans">
                    Transform raw electrical power pulses into actionable intelligence, shaving maximum demand charges and optimizing operational tariffs.
                  </p>
                </div>
              </Reveal3D>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[
                  { title: 'Peak Demand Tariff Shaving & Load Profiling', desc: 'Predictive machine-learning algorithms forecasting daily half-hourly demand peaks and shifting thermal loads to off-peak periods.', icon: TrendingUp },
                  { title: 'Dynamic Power Factor Correction (APFC)', desc: 'Automated capacitor bank step-switching holding power factor at 0.99 pf, eliminating expensive utility low-pf penalties.', icon: Zap },
                  { title: 'Energy Utilization Intensity (EUI) Benchmarking', desc: 'Compares facility kWh per square meter continuously against BCA Green Mark Platinum, LEED, and Singapore industry benchmarks.', icon: BarChart3 },
                  { title: 'Automated Tenant Sub-Billing Engine', desc: 'Converts raw sub-meter pulses into automated monthly tenant utility invoicing with split-tariff and common-area reconciliation.', icon: FileText },
                  { title: 'Chiller Specific Energy (kW/RT) Diagnostics', desc: 'Calculates continuous plant coefficient of performance (COP) and chiller kW/RT to identify efficiency degradation instantly.', icon: Gauge },
                  { title: 'Solar PV & BESS Battery Storage Arbitrage', desc: 'Optimizes battery storage charging curves against solar generation yields and grid peak tariff compensation windows.', icon: Sun }
                ].map((item, idx) => {
                  const ItemIcon = item.icon;
                  return (
                    <Reveal3D key={idx} direction="up" delay={idx * 0.05}>
                      <div className="p-6 rounded-3xl bg-white/95 dark:bg-slate-900/85 border border-red-100 dark:border-slate-700/80 hover:border-[#e30613]/50 shadow-lg hover:shadow-xl backdrop-blur-md transition-all flex items-start gap-4 group cursor-default">
                        <div className="w-12 h-12 rounded-2xl bg-red-50 dark:bg-red-500/20 border border-red-200/80 dark:border-red-500/30 text-[#e30613] dark:text-red-400 flex items-center justify-center shrink-0 shadow-xs">
                          <ItemIcon className="w-6 h-6" />
                        </div>
                        <div className="space-y-1">
                          <h3 className="text-base font-extrabold text-slate-900 dark:text-white font-display">{item.title}</h3>
                          <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed font-sans">{item.desc}</p>
                        </div>
                      </div>
                    </Reveal3D>
                  );
                })}
              </div>
            </div>
          </section>


          {/* SECTION: INTELLIGENT ENERGY AUTOMATION */}
          <section id="energy-automation" className="py-24 px-4 sm:px-6 lg:px-8 bg-white dark:bg-bg-primary border-b border-border-color relative">
            <div className="max-w-7xl mx-auto space-y-12">
              <Reveal3D direction="up">
                <div className="text-center max-w-3xl mx-auto space-y-4">
                  <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-red-100/80 dark:bg-red-950/40 text-[#e30613] text-xs font-bold font-sans">
                    <Cpu className="w-3.5 h-3.5 text-[#e30613]" />
                    <span>Autonomous Energy Controls</span>
                  </div>
                  <h2 className="text-3xl sm:text-5xl font-black text-slate-900 dark:text-white font-display tracking-tight leading-tight">
                    Intelligent Energy Automation & Closed-Loop Controls
                  </h2>
                  <div className="w-12 h-1 bg-[#e30613] rounded-full mx-auto" />
                  <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed font-sans">
                    Automate central chilled water plant sequencing, demand-response load shedding, and smart EV charging infrastructure.
                  </p>
                </div>
              </Reveal3D>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[
                  { title: 'Chilled Water Plant Delta-T Sequencing', desc: 'Automatically modulates variable frequency drives (VFDs) on pumps and cooling towers to prevent Low Delta-T energy loss.', icon: Gauge },
                  { title: 'Occupancy-Driven Demand Response Shedding', desc: 'Interfaces with smart building PIR presence nodes to power down lighting, AHUs, and plug loads in unbooked corporate zones.', icon: Wind },
                  { title: 'EV Fast-Charger Switchboard Headroom Balancing', desc: 'Dynamically throttles multi-bay vehicle charging rates against real-time building electrical switchboard capacity.', icon: BatteryCharging },
                  { title: 'Solar Inverter Export Curtailment & Protection', desc: 'Protects on-site distribution panels by modulating solar generation when building demand drops on public holidays.', icon: Sun },
                  { title: 'Automated Fault Detection & Diagnostics (FDD)', desc: 'Continuous rule-based FDD alerting engineers to stuck air dampers, passing chilled water valves, and simultaneous heating/cooling.', icon: ShieldCheck },
                  { title: 'Closed-Loop CMMS Work Order Dispatch on Drift', desc: 'Automatically dispatches maintenance technicians whenever mechanical equipment consumes 15% more power than baseline.', icon: Wrench }
                ].map((item, idx) => {
                  const ItemIcon = item.icon;
                  return (
                    <Reveal3D key={idx} direction="up" delay={idx * 0.05}>
                      <div className="p-6 rounded-3xl bg-slate-50/70 dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-md hover:shadow-xl transition-all flex items-start gap-4 group cursor-default">
                        <div className="w-12 h-12 rounded-2xl bg-red-100 text-[#e30613] flex items-center justify-center shrink-0 shadow-xs">
                          <ItemIcon className="w-6 h-6" />
                        </div>
                        <div className="space-y-1">
                          <h3 className="text-base font-extrabold text-slate-900 dark:text-white font-display">{item.title}</h3>
                          <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed font-sans">{item.desc}</p>
                        </div>
                      </div>
                    </Reveal3D>
                  );
                })}
              </div>
            </div>
          </section>


          {/* SECTION: SUSTAINABILITY & ENERGY INTELLIGENCE */}
          <section 
            id="energy-sustainability-intelligence" 
            className="py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden bg-cover bg-center border-b border-border-color"
            style={{ backgroundImage: "url('https://images.unsplash.com/photo-1509391365360-2e959784a276?auto=format&fit=crop&w=1920&q=80')" }}
          >
            {/* Crisp neutral dark scrim so background photo stays sharp without muddy blur or blue tint */}
            <div className="absolute inset-0 bg-black/55 dark:bg-black/70 pointer-events-none z-0" />
            <div className="absolute top-1/2 -right-24 w-96 h-96 bg-[#e30613]/10 dark:bg-red-500/15 rounded-full blur-3xl pointer-events-none z-0" />

            <div className="max-w-5xl mx-auto space-y-12 relative z-10">
              <Reveal3D direction="up">
                <div className="text-center max-w-3xl mx-auto space-y-4">
                  <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/95 dark:bg-red-500/20 border border-red-200 dark:border-red-400/30 text-[#e30613] dark:text-red-300 text-xs font-bold font-sans shadow-sm">
                    <FileText className="w-3.5 h-3.5 text-[#e30613] dark:text-red-400" />
                    <span>Auditable ESG Compliance</span>
                  </div>
                  <h2 className="text-3xl sm:text-5xl font-black text-white font-display tracking-tight leading-tight drop-shadow-sm">
                    Unified Sustainability Intelligence & Carbon Accounting
                  </h2>
                  <div className="w-12 h-1 bg-[#e30613] rounded-full mx-auto" />
                  <p className="text-sm sm:text-base text-white/90 leading-relaxed font-sans">
                    One-click ESG Scope 1, 2, and 3 statutory carbon accounting conforming to BCA Green Mark, ISO 50001, and GRESB frameworks.
                  </p>
                </div>
              </Reveal3D>

              {/* Consultation Card */}
              <Reveal3D direction="up">
                <div className="p-8 sm:p-12 rounded-3xl bg-white/95 dark:bg-slate-900/90 border border-red-100 dark:border-slate-700/80 shadow-xl dark:shadow-2xl space-y-8 relative overflow-hidden text-center backdrop-blur-md">
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-left">
                    <div className="p-4 rounded-2xl bg-red-50/50 dark:bg-slate-800/80 border border-red-100 dark:border-slate-700/80 shadow-xs space-y-2">
                      <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                      <h4 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white font-display">On-Site Energy & Tariff Audit</h4>
                      <p className="text-[11px] text-slate-600 dark:text-slate-300 leading-relaxed font-sans">
                        Full switchboard load profiling, power factor review, and utility tariff structure assessment.
                      </p>
                    </div>
                    <div className="p-4 rounded-2xl bg-red-50/50 dark:bg-slate-800/80 border border-red-100 dark:border-slate-700/80 shadow-xs space-y-2">
                      <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                      <h4 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white font-display">Sub-Meter Infrastructure Blueprint</h4>
                      <p className="text-[11px] text-slate-600 dark:text-slate-300 leading-relaxed font-sans">
                        Class 0.2S meter architecture design ensuring 100% compliance with Green Mark statutory requirements.
                      </p>
                    </div>
                    <div className="p-4 rounded-2xl bg-red-50/50 dark:bg-slate-800/80 border border-red-100 dark:border-slate-700/80 shadow-xs space-y-2">
                      <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                      <h4 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white font-display">Decarbonization ROI Model</h4>
                      <p className="text-[11px] text-slate-600 dark:text-slate-300 leading-relaxed font-sans">
                        Detailed financial payback model projecting peak demand savings and grant qualification timelines.
                      </p>
                    </div>
                  </div>

                  <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
                    <button
                      type="button"
                      onClick={() => setIsLeadModalOpen(true)}
                      className="px-8 py-3.5 rounded-full bg-[#e30613] hover:bg-[#c00510] text-white font-bold text-xs uppercase tracking-widest transition-all shadow-xl shadow-red-600/30 flex items-center gap-2 cursor-pointer hover:scale-105 active:scale-95 duration-200"
                    >
                      <span>Request Energy Management Consultation</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                    <a
                      href="mailto:hashim@aptiveight.com?subject=Energy%20Management%20Consultation%20Inquiry"
                      className="px-6 py-3.5 rounded-full bg-white dark:bg-slate-800 hover:bg-red-50 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-white font-bold text-xs uppercase tracking-wider transition-all flex items-center gap-2 cursor-pointer shadow-xs"
                    >
                      <Mail className="w-4 h-4 text-[#e30613]" />
                      <span>Email: hashim@aptiveight.com</span>
                    </a>
                  </div>
                </div>
              </Reveal3D>
            </div>
          </section>

        </div>
      )}


      {/* ========================================================================= */}
      {/* PAGE 5: SPACE MANAGEMENT CONTENT */}
      {/* ========================================================================= */}
      {activePage === 5 && (
        <div className="space-y-0">
          
          {/* SECTION: SMART SPACE MANAGEMENT OVERVIEW */}
          <section id="space-overview" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-[#f5f8ff] via-[#f9fbff] to-[#f4f7ff] dark:from-[#070d18] dark:via-[#0b1528] dark:to-[#070d18] dark:bg-[#070d18] text-slate-900 dark:text-white relative overflow-hidden border-b border-slate-200/80 dark:border-slate-800">
            {/* Soft decorative background glows */}
            <div className="absolute top-6 left-6 w-72 h-72 bg-red-400/10 dark:bg-red-500/10 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute bottom-6 right-6 w-80 h-80 bg-blue-400/10 dark:bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />

            {/* Decorative Dot Grid */}
            <div className="absolute top-12 right-12 opacity-30 pointer-events-none hidden md:block bg-[radial-gradient(#94a3b8_2px,transparent_2px)] [background-size:14px_14px] w-36 h-36" />
            <div className="absolute bottom-12 right-12 opacity-30 pointer-events-none hidden md:block bg-[radial-gradient(#94a3b8_2px,transparent_2px)] [background-size:14px_14px] w-36 h-36" />

            <div className="max-w-7xl mx-auto space-y-14 relative z-10">
              {/* Section Header Banner */}
              <Reveal3D direction="up">
                <div className="text-center max-w-4xl mx-auto space-y-4">
                  <div className="flex items-center justify-center gap-3">
                    <span className="w-10 sm:w-14 h-[2px] bg-[#e30613]" />
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-red-200 dark:border-red-900/50 bg-red-50/80 dark:bg-red-950/40 text-[#e30613] text-xs font-bold font-sans tracking-wide shadow-sm">
                      <Compass className="w-3.5 h-3.5 text-[#e30613]" />
                      <span>Smart Workplace Ecosystem</span>
                    </div>
                    <span className="w-10 sm:w-14 h-[2px] bg-[#e30613]" />
                  </div>

                  <h2 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-[#0f172a] dark:text-white font-sans tracking-tight leading-tight">
                    Maximizing Real Estate Agility with <span className="text-[#e30613]">Smart Space IoT</span>
                  </h2>

                  <p className="text-xs sm:text-sm md:text-base text-slate-500 dark:text-slate-400 leading-relaxed font-sans max-w-3xl mx-auto font-normal">
                    Wireless occupancy sensing, automated ghost-meeting recovery, and dynamic ventilation alignment turn corporate real estate into agile, high-utilization, and healthy workplaces.
                  </p>
                </div>
              </Reveal3D>

              {/* Strategic Value Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                  {
                    title: "Anonymous Under-Desk PIR Sensors",
                    desc: "Ultra-low-power LoRaWAN sensors mounted underneath desks detecting seated human thermal mass with 99.8% precision—completely camera-free.",
                    icon: Users,
                    cardBorder: "border-purple-200 dark:border-purple-900/60 bg-gradient-to-b from-purple-50/40 to-white dark:from-purple-950/20 dark:to-[#0b1528]",
                    iconBg: "bg-purple-100 text-purple-600 dark:bg-purple-900/40 dark:text-purple-400",
                    arrowBg: "bg-purple-100/70 text-purple-600 dark:bg-purple-900/40 dark:text-purple-400"
                  },
                  {
                    title: "Ceiling mmWave Micro-Radar Arrays",
                    desc: "Captures micro-movements and respiration in meeting rooms, ensuring lights and booking states stay active even when occupants sit motionless.",
                    icon: Radio,
                    cardBorder: "border-cyan-200 dark:border-cyan-900/60 bg-gradient-to-b from-cyan-50/40 to-white dark:from-cyan-950/20 dark:to-[#0b1528]",
                    iconBg: "bg-cyan-100 text-cyan-600 dark:bg-cyan-900/40 dark:text-cyan-400",
                    arrowBg: "bg-cyan-100/70 text-cyan-600 dark:bg-cyan-900/40 dark:text-cyan-400"
                  },
                  {
                    title: "Automated Ghost Meeting Room Release",
                    desc: "Automatically cancels calendar reservations and returns conference rooms to the available pool when no-shows are detected within 10 minutes.",
                    icon: CheckCircle2,
                    cardBorder: "border-emerald-200 dark:border-emerald-900/60 bg-gradient-to-b from-emerald-50/40 to-white dark:from-emerald-950/20 dark:to-[#0b1528]",
                    iconBg: "bg-emerald-100 text-emerald-600 dark:bg-emerald-900/40 dark:text-emerald-400",
                    arrowBg: "bg-emerald-100/70 text-emerald-600 dark:bg-emerald-900/40 dark:text-emerald-400"
                  },
                  {
                    title: "Peak vs Average Attendance Profiling",
                    desc: "Quantifies mid-week peak office occupancy versus hybrid remote work days to right-size floorplate leases and desk allocations.",
                    icon: TrendingUp,
                    cardBorder: "border-amber-200 dark:border-amber-900/60 bg-gradient-to-b from-amber-50/40 to-white dark:from-amber-950/20 dark:to-[#0b1528]",
                    iconBg: "bg-amber-100 text-amber-600 dark:bg-amber-900/40 dark:text-amber-400",
                    arrowBg: "bg-amber-100/70 text-amber-600 dark:bg-amber-900/40 dark:text-amber-400"
                  },
                  {
                    title: "Headcount-Driven Dynamic Ventilation",
                    desc: "Ramps fresh air CFM through VAV dampers as meeting room headcount increases, keeping CO2 under 600 ppm for sustained cognitive focus.",
                    icon: Wind,
                    cardBorder: "border-blue-200 dark:border-blue-900/60 bg-gradient-to-b from-blue-50/40 to-white dark:from-blue-950/20 dark:to-[#0b1528]",
                    iconBg: "bg-blue-100 text-blue-600 dark:bg-blue-900/40 dark:text-blue-400",
                    arrowBg: "bg-blue-100/70 text-blue-600 dark:bg-blue-900/40 dark:text-blue-400"
                  },
                  {
                    title: "Interactive Digital Floorplan Wayfinding",
                    desc: "Live interactive touchscreen kiosks and mobile maps showing real-time green (available) versus red (occupied) desks and phone booths.",
                    icon: Compass,
                    cardBorder: "border-pink-200 dark:border-pink-900/60 bg-gradient-to-b from-pink-50/40 to-white dark:from-pink-950/20 dark:to-[#0b1528]",
                    iconBg: "bg-pink-100 text-pink-600 dark:bg-pink-900/40 dark:text-pink-400",
                    arrowBg: "bg-pink-100/70 text-pink-600 dark:bg-pink-900/40 dark:text-pink-400"
                  },
                  {
                    title: "Real Estate Cost-Per-Occupied-Seat",
                    desc: "Correlates total lease and utility costs against actual desk utilization rates to identify multimillion-dollar consolidation opportunities.",
                    icon: FileText,
                    cardBorder: "border-emerald-200 dark:border-emerald-900/60 bg-gradient-to-b from-emerald-50/40 to-white dark:from-emerald-950/20 dark:to-[#0b1528]",
                    iconBg: "bg-emerald-100 text-emerald-600 dark:bg-emerald-900/40 dark:text-emerald-400",
                    arrowBg: "bg-emerald-100/70 text-emerald-600 dark:bg-emerald-900/40 dark:text-emerald-400"
                  },
                  {
                    title: "On-Demand Usage-Based Cleaning",
                    desc: "Triggers custodial cleaning work orders only after restrooms or collaboration lounges reach 50 visits, replacing inefficient hourly rounds.",
                    icon: Wrench,
                    cardBorder: "border-blue-200 dark:border-blue-900/60 bg-gradient-to-b from-blue-50/40 to-white dark:from-blue-950/20 dark:to-[#0b1528]",
                    iconBg: "bg-blue-100 text-blue-600 dark:bg-blue-900/40 dark:text-blue-400",
                    arrowBg: "bg-blue-100/70 text-blue-600 dark:bg-blue-900/40 dark:text-blue-400"
                  }
                ].map((item, idx) => {
                  const IconComp = item.icon;
                  return (
                    <Reveal3D key={idx} direction="up" delay={0.04 * idx}>
                      <div className={`h-full p-7 rounded-3xl border ${item.cardBorder} shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between group`}>
                        <div className="space-y-4">
                          <div className="flex items-center justify-between gap-3">
                            <div className="flex items-center gap-3">
                              <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 ${item.iconBg}`}>
                                <IconComp className="w-5 h-5 stroke-[2.2]" />
                              </div>
                              <h3 className="text-sm sm:text-base font-bold text-[#0f172a] dark:text-white font-sans leading-snug">
                                {item.title}
                              </h3>
                            </div>
                            <div className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 ${item.arrowBg} transition-transform duration-300 group-hover:translate-x-1`}>
                              <ArrowRight className="w-3.5 h-3.5" />
                            </div>
                          </div>
                          <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed font-sans pt-1">
                            {item.desc}
                          </p>
                        </div>
                      </div>
                    </Reveal3D>
                  );
                })}
              </div>
            </div>
          </section>


          {/* SECTION: REAL-TIME OCCUPANCY MONITORING */}
          <section 
            id="space-occupancy-monitoring" 
            className="py-24 px-4 sm:px-6 lg:px-8 border-b border-border-color relative overflow-hidden bg-cover bg-center"
            style={{ backgroundImage: "url('https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1920&q=80')" }}
          >
            {/* Crisp neutral dark scrim so background photo stays sharp without muddy blur or blue tint */}
            <div className="absolute inset-0 bg-black/55 dark:bg-black/70 pointer-events-none z-0" />
            <div className="absolute top-1/2 -left-24 w-96 h-96 bg-[#e30613]/10 dark:bg-red-500/15 rounded-full blur-3xl pointer-events-none z-0" />

            <div className="max-w-7xl mx-auto space-y-12 relative z-10">
              <Reveal3D direction="up">
                <div className="text-center max-w-3xl mx-auto space-y-4">
                  <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/95 dark:bg-red-500/20 border border-red-200 dark:border-red-400/30 text-[#e30613] dark:text-red-300 text-xs font-bold font-sans shadow-sm">
                    <Users className="w-3.5 h-3.5 text-[#e30613] dark:text-red-400" />
                    <span>Presence & Density Sensing</span>
                  </div>
                  <h2 className="text-3xl sm:text-5xl font-black text-white font-display tracking-tight leading-tight drop-shadow-sm">
                    High-Precision Real-Time Occupancy Monitoring
                  </h2>
                  <div className="w-12 h-1 bg-[#e30613] rounded-full mx-auto" />
                  <p className="text-sm sm:text-base text-white/90 leading-relaxed font-sans">
                    Ultra-low-power wireless sensors detecting true human presence across workstations, collaboration pods, and amenities with zero privacy infringement.
                  </p>
                </div>
              </Reveal3D>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[
                  { title: 'Anonymous PIR Under-Desk Micro-Sensors', desc: 'Battery-powered LoRaWAN sensors mounted underneath desks detecting seated human thermal mass with 99.8% precision without cameras.', icon: Users },
                  { title: 'Ceiling mmWave Micro-Radar Arrays', desc: 'Captures chest micro-movements and respiration in meeting rooms to verify real-time occupancy even when attendees sit motionless.', icon: Radio },
                  { title: 'Privacy-Safe Thermal Matrix Doorway Counters', desc: 'Non-imaging infrared doorway sensors tracking bidirectional pedestrian entry and exit headcount across campus floors.', icon: Gauge },
                  { title: 'Dynamic Collaboration Booth & Pod Telemetry', desc: 'Instant green (available) vs red (occupied) indicator integration on individual acoustic phone booths and study nooks.', icon: CheckCircle2 },
                  { title: 'Restroom Cubicle & Amenity Occupancy Telemetry', desc: 'Sensors monitoring amenity availability in real-time, automatically triggering custodial cleaning dispatches.', icon: ShieldCheck },
                  { title: 'Cafeteria & Pantry Crowd Density Sensors', desc: 'Displays live crowd density and queue wait times on digital workplace apps so employees can avoid lunchtime rush peaks.', icon: BarChart3 }
                ].map((item, idx) => {
                  const ItemIcon = item.icon;
                  return (
                    <Reveal3D key={idx} direction="up" delay={idx * 0.05}>
                      <div className="p-6 rounded-3xl bg-white/95 dark:bg-slate-900/85 border border-red-100 dark:border-slate-700/80 hover:border-[#e30613]/50 shadow-lg hover:shadow-xl backdrop-blur-md transition-all flex items-start gap-4 group cursor-default">
                        <div className="w-12 h-12 rounded-2xl bg-red-50 dark:bg-red-500/20 border border-red-200/80 dark:border-red-500/30 text-[#e30613] dark:text-red-400 flex items-center justify-center shrink-0 shadow-xs">
                          <ItemIcon className="w-6 h-6" />
                        </div>
                        <div className="space-y-1">
                          <h3 className="text-base font-extrabold text-slate-900 dark:text-white font-display">{item.title}</h3>
                          <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed font-sans">{item.desc}</p>
                        </div>
                      </div>
                    </Reveal3D>
                  );
                })}
              </div>
            </div>
          </section>


          {/* SECTION: INTELLIGENT SPACE UTILIZATION ANALYTICS */}
          <section id="space-utilization-analytics" className="py-24 px-4 sm:px-6 lg:px-8 bg-slate-50/70 dark:bg-bg-secondary/50 border-b border-border-color relative overflow-hidden">
            <div className="max-w-7xl mx-auto space-y-12">
              <Reveal3D direction="up">
                <div className="text-center max-w-3xl mx-auto space-y-4">
                  <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-red-100/80 dark:bg-red-950/40 text-[#e30613] text-xs font-bold font-sans">
                    <BarChart3 className="w-3.5 h-3.5 text-[#e30613]" />
                    <span>Utilization Analytics</span>
                  </div>
                  <h2 className="text-3xl sm:text-5xl font-black text-slate-900 dark:text-white font-display tracking-tight leading-tight">
                    Intelligent Space Utilization & Capacity Analytics
                  </h2>
                  <div className="w-12 h-1 bg-[#e30613] rounded-full mx-auto" />
                  <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed font-sans">
                    Data-driven real estate intelligence revealing peak vs average utilization, true cost per occupied seat, and footprint consolidation opportunities.
                  </p>
                </div>
              </Reveal3D>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[
                  { title: 'Spatial Density Heatmaps & Flow Vectors', desc: 'Visualizes departmental workstation usage, dwell duration, and dead zones to guide high-efficiency architectural reconfigurations.', icon: BarChart3 },
                  { title: 'Peak vs Average Seat Occupancy Profiling', desc: 'Quantifies Tuesday-to-Thursday peak office attendance vs Monday/Friday hybrid lulls, pinpointing exact desk demand.', icon: TrendingUp },
                  { title: 'Desk-to-Human Ratio Optimization Models', desc: 'Provides data-backed recommendations transitioning facilities from rigid 1:1 assigned seating to agile 1:0.7 sharing.', icon: Users },
                  { title: 'Meeting Room Sizing Discrepancy Diagnostics', desc: 'Highlights small 2-person discussions occupying 12-person boardrooms, recommending optimal partitioning into smaller pods.', icon: Compass },
                  { title: 'Real Estate Cost-Per-Occupied-Seat Tracking', desc: 'Calculates true rent, utility, and maintenance expenditures per utilized desk to drive massive commercial lease savings.', icon: FileText },
                  { title: 'Ambient Acoustic Decibel Level Mapping', desc: 'Identifies noisy collaborative hubs vs quiet focus zones across open-plan floors to ensure acoustic comfort.', icon: Activity }
                ].map((item, idx) => {
                  const ItemIcon = item.icon;
                  return (
                    <Reveal3D key={idx} direction="up" delay={idx * 0.05}>
                      <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-md hover:shadow-xl transition-all flex items-start gap-4 group cursor-default">
                        <div className="w-12 h-12 rounded-2xl bg-red-100 text-[#e30613] flex items-center justify-center shrink-0 shadow-xs">
                          <ItemIcon className="w-6 h-6" />
                        </div>
                        <div className="space-y-1">
                          <h3 className="text-base font-extrabold text-slate-900 dark:text-white font-display">{item.title}</h3>
                          <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed font-sans">{item.desc}</p>
                        </div>
                      </div>
                    </Reveal3D>
                  );
                })}
              </div>
            </div>
          </section>


          {/* SECTION: SMART ROOM & WORKSPACE MANAGEMENT */}
          <section id="space-room-management" className="py-24 px-4 sm:px-6 lg:px-8 bg-white dark:bg-bg-primary border-b border-border-color relative">
            <div className="max-w-7xl mx-auto space-y-12">
              <Reveal3D direction="up">
                <div className="text-center max-w-3xl mx-auto space-y-4">
                  <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-red-100/80 dark:bg-red-950/40 text-[#e30613] text-xs font-bold font-sans">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#e30613]" />
                    <span>Frictionless Operations</span>
                  </div>
                  <h2 className="text-3xl sm:text-5xl font-black text-slate-900 dark:text-white font-display tracking-tight leading-tight">
                    Frictionless Room & Desk Allocation Management
                  </h2>
                  <div className="w-12 h-1 bg-[#e30613] rounded-full mx-auto" />
                  <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed font-sans">
                    Automate conference room releases, fresh air ventilation, interactive floorplan wayfinding, and on-demand custodial maintenance.
                  </p>
                </div>
              </Reveal3D>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[
                  { title: 'Automated Ghost Meeting Room Release', desc: 'Cancels calendar reservations and returns conference rooms to the available pool if human presence is not detected within 10 minutes.', icon: CheckCircle2 },
                  { title: 'Headcount-Driven Dynamic Ventilation (DCV)', desc: 'Ramps fresh air CFM through VAV box dampers as boardroom headcount rises, keeping CO2 under 600 PPM for cognitive focus.', icon: Wind },
                  { title: 'Interactive Floorplan Wayfinding Kiosks', desc: 'Digital touchscreen signage and mobile workplace apps displaying live green (open) vs red (occupied) desk and room states.', icon: Compass },
                  { title: 'Smart Hot-Desk Booking & RFID Check-In', desc: 'Touch-to-reserve desk pucks with automatic cancellation on no-show and automatic release upon end-of-day checkout.', icon: Cpu },
                  { title: 'On-Demand Custodial Cleaning Dispatch', desc: 'Generates restroom and pantry cleaning work orders only after cumulative usage reaches 50 visits, ending rigid hourly rounds.', icon: Wrench },
                  { title: 'Smart Employee Day Lockers & Amenities', desc: 'BLE-enabled smart lockers with automated allocation, parcel delivery alerts, and sanitization cycle tracking.', icon: ShieldCheck }
                ].map((item, idx) => {
                  const ItemIcon = item.icon;
                  return (
                    <Reveal3D key={idx} direction="up" delay={idx * 0.05}>
                      <div className="p-6 rounded-3xl bg-slate-50/70 dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-md hover:shadow-xl transition-all flex items-start gap-4 group cursor-default">
                        <div className="w-12 h-12 rounded-2xl bg-red-100 text-[#e30613] flex items-center justify-center shrink-0 shadow-xs">
                          <ItemIcon className="w-6 h-6" />
                        </div>
                        <div className="space-y-1">
                          <h3 className="text-base font-extrabold text-slate-900 dark:text-white font-display">{item.title}</h3>
                          <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed font-sans">{item.desc}</p>
                        </div>
                      </div>
                    </Reveal3D>
                  );
                })}
              </div>
            </div>
          </section>


          {/* SECTION: CENTRALIZED SPACE INTELLIGENCE */}
          <section 
            id="space-centralized-intelligence" 
            className="py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden bg-cover bg-center border-b border-border-color"
            style={{ backgroundImage: "url('https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1920&q=80')" }}
          >
            {/* Crisp neutral dark scrim so background photo stays sharp without muddy blur or blue tint */}
            <div className="absolute inset-0 bg-black/55 dark:bg-black/70 pointer-events-none z-0" />
            <div className="absolute top-1/2 -right-24 w-96 h-96 bg-[#e30613]/10 dark:bg-red-500/15 rounded-full blur-3xl pointer-events-none z-0" />

            <div className="max-w-5xl mx-auto space-y-12 relative z-10">
              <Reveal3D direction="up">
                <div className="text-center max-w-3xl mx-auto space-y-4">
                  <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/95 dark:bg-red-500/20 border border-red-200 dark:border-red-400/30 text-[#e30613] dark:text-red-300 text-xs font-bold font-sans shadow-sm">
                    <Server className="w-3.5 h-3.5 text-[#e30613] dark:text-red-400" />
                    <span>Portfolio Spatial Command</span>
                  </div>
                  <h2 className="text-3xl sm:text-5xl font-black text-white font-display tracking-tight leading-tight drop-shadow-sm">
                    Centralized Space Intelligence & Real Estate Planning
                  </h2>
                  <div className="w-12 h-1 bg-[#e30613] rounded-full mx-auto" />
                  <p className="text-sm sm:text-base text-white/90 leading-relaxed font-sans">
                    Unify multi-building real estate portfolio occupancy, hybrid workplace metrics, and schedule an on-site workplace audit.
                  </p>
                </div>
              </Reveal3D>

              {/* Consultation Card */}
              <Reveal3D direction="up">
                <div className="p-8 sm:p-12 rounded-3xl bg-white/95 dark:bg-slate-900/90 border border-red-100 dark:border-slate-700/80 shadow-xl dark:shadow-2xl space-y-8 relative overflow-hidden text-center backdrop-blur-md">
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-left">
                    <div className="p-4 rounded-2xl bg-red-50/50 dark:bg-slate-800/80 border border-red-100 dark:border-slate-700/80 shadow-xs space-y-2">
                      <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                      <h4 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white font-display">Workplace Utilization Audit</h4>
                      <p className="text-[11px] text-slate-600 dark:text-slate-300 leading-relaxed font-sans">
                        Full assessment of corporate floorplans, desk assignments, and meeting room ghost booking rates.
                      </p>
                    </div>
                    <div className="p-4 rounded-2xl bg-red-50/50 dark:bg-slate-800/80 border border-red-100 dark:border-slate-700/80 shadow-xs space-y-2">
                      <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                      <h4 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white font-display">Sensorized Pilot Floor Blueprint</h4>
                      <p className="text-[11px] text-slate-600 dark:text-slate-300 leading-relaxed font-sans">
                        Non-invasive wireless PIR and mmWave sensor mapping ensuring zero IT network dependencies.
                      </p>
                    </div>
                    <div className="p-4 rounded-2xl bg-red-50/50 dark:bg-slate-800/80 border border-red-100 dark:border-slate-700/80 shadow-xs space-y-2">
                      <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                      <h4 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white font-display">Real Estate Right-Sizing ROI</h4>
                      <p className="text-[11px] text-slate-600 dark:text-slate-300 leading-relaxed font-sans">
                        Data-backed financial model projecting annual lease savings and desk sharing optimization.
                      </p>
                    </div>
                  </div>

                  <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
                    <button
                      type="button"
                      onClick={() => setIsLeadModalOpen(true)}
                      className="px-8 py-3.5 rounded-full bg-[#e30613] hover:bg-[#c00510] text-white font-bold text-xs uppercase tracking-widest transition-all shadow-xl shadow-red-600/30 flex items-center gap-2 cursor-pointer hover:scale-105 active:scale-95 duration-200"
                    >
                      <span>Request Space Management Consultation</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                    <a
                      href="mailto:hashim@aptiveight.com?subject=Space%20Management%20Consultation%20Inquiry"
                      className="px-6 py-3.5 rounded-full bg-white dark:bg-slate-800 hover:bg-red-50 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-white font-bold text-xs uppercase tracking-wider transition-all flex items-center gap-2 cursor-pointer shadow-xs"
                    >
                      <Mail className="w-4 h-4 text-[#e30613]" />
                      <span>Email: hashim@aptiveight.com</span>
                    </a>
                  </div>
                </div>
              </Reveal3D>
            </div>
          </section>

        </div>
      )}


      {/* ========================================================================= */}
      {/* GLOBAL BOTTOM PAGE SWITCHER (MATCHING A8 CMMS PAGE NAVIGATION BAR) */}
      {/* ========================================================================= */}
      <section className="py-12 px-4 bg-slate-50 dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 transition-colors">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4">
          <div>
            <span className="text-xs font-mono font-bold text-slate-500 uppercase tracking-widest block">Explore Next Domain:</span>
            <span className="text-sm font-extrabold text-slate-900 dark:text-white font-display">
              {activePage === 1 && 'Next: Page 2 — Smart Retail'}
              {activePage === 2 && 'Next: Page 3 — Facility Management'}
              {activePage === 3 && 'Next: Page 4 — Energy Management'}
              {activePage === 4 && 'Next: Page 5 — Space Management'}
              {activePage === 5 && 'Next: Page 1 — Smart Building'}
            </span>
          </div>

          <div className="flex items-center gap-3">
            {activePage > 1 && (
              <button
                onClick={() => setActivePage(activePage - 1)}
                className="px-6 py-3 rounded-2xl bg-white dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-900 dark:text-white font-bold text-xs flex items-center gap-2 border border-slate-200 dark:border-slate-700 transition-all shadow-md cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Page {activePage - 1}</span>
              </button>
            )}

            <button
              onClick={() => setIsLeadModalOpen(true)}
              className="px-6 py-3 rounded-2xl bg-[#e30613] hover:bg-[#c00510] text-white font-bold text-xs flex items-center gap-2 shadow-lg shadow-red-500/25 transition-all cursor-pointer"
            >
              <Sparkles className="w-4 h-4 text-amber-300" />
              <span>Request IoT Consultation</span>
            </button>

            {activePage < 5 ? (
              <button
                onClick={() => setActivePage(activePage + 1)}
                className="px-6 py-3 rounded-2xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-bold text-xs flex items-center gap-2 shadow-md transition-all cursor-pointer"
              >
                <span>Page {activePage + 1}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                onClick={() => setActivePage(1)}
                className="px-6 py-3 rounded-2xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-bold text-xs flex items-center gap-2 shadow-md transition-all cursor-pointer"
              >
                <span>Back to Page 1</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Sticky Bottom-Right Floating CTA (Portaled directly to document.body, never overlaps footer) */}
      {createPortal(
        <div
          className="fixed right-6 z-[9990] transition-all duration-150"
          style={{ bottom: `${bottomOffset}px` }}
        >
          <button
            type="button"
            onClick={() => setIsLeadModalOpen(true)}
            className="flex items-center gap-2.5 px-5 py-3.5 rounded-full bg-gradient-to-r from-[#e30613] via-red-600 to-amber-600 hover:from-[#c20510] hover:to-amber-700 text-white font-extrabold text-xs uppercase tracking-wider shadow-2xl shadow-red-600/40 hover:scale-105 active:scale-95 transition-all cursor-pointer group"
          >
            <span className="w-2.5 h-2.5 rounded-full bg-white animate-ping" />
            <span>Request IoT Demo</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>,
        document.body
      )}

      {/* Embedded Lead Capture Modal for direct IoT consultation submission */}
      <A8IotLeadForm
        isModal={true}
        isOpen={isLeadModalOpen}
        onClose={() => setIsLeadModalOpen(false)}
        activePage={activePage}
      />
    </div>
  );
}
