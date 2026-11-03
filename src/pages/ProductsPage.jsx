import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Layers, ArrowRight, LayoutGrid, CheckCircle, ChevronRight, Play, Video,
  Wind, Activity, Cpu, TrendingUp, Sparkles, Network, Wrench, Building2,
  Gauge, Thermometer, ShieldCheck, ArrowUpRight, CheckCircle2, Mail, Phone
} from 'lucide-react';
import Card from '../components/Card';
import { svgs, productsList, showcasesList } from '../data/websiteData';
import Reveal3D from '../components/Reveal3D';

import { API_BASE_URL } from '../config';

export default function ProductsPage() {
  const location = useLocation();
  const [filter, setFilter] = useState('All');
  const [dbProducts, setDbProducts] = useState([]);
  const [dbShowcases, setDbShowcases] = useState([]);

  useEffect(() => {
    const fetchCmsData = async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/api/cms/`);
        if (response.ok) {
          const data = await response.json();
          setDbProducts(data.products || []);
          setDbShowcases(data.showcases || []);
        }
      } catch (err) {
        console.error('Error fetching CMS data:', err);
      }
    };
    fetchCmsData();
  }, []);

  // Smooth hash navigation (e.g. #a8-acmv, #acmv)
  useEffect(() => {
    if (location.hash) {
      const id = location.hash.replace('#', '');
      const scrollToTarget = () => {
        const element = document.getElementById(id);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' });
          return true;
        }
        return false;
      };

      if (!scrollToTarget()) {
        const t1 = setTimeout(scrollToTarget, 100);
        const t2 = setTimeout(scrollToTarget, 300);
        const t3 = setTimeout(scrollToTarget, 650);
        return () => {
          clearTimeout(t1);
          clearTimeout(t2);
          clearTimeout(t3);
        };
      }
    }
  }, [location.hash, location.pathname]);

  const categories = [
    'All',
    'Planning & Design',
    'Pre-Construction',
    'Construction',
    'Operations & Maintenance',
    'Real Estate',
    'Other Sectors'
  ];

  const mergedProductsMap = {};
  productsList.forEach(p => {
    mergedProductsMap[p.id] = p;
  });
  dbProducts.forEach(p => {
    mergedProductsMap[p.product_id] = {
      id: p.product_id,
      title: p.title,
      category: p.category,
      status: p.status,
      description: p.description,
      image: p.image
    };
  });
  const products = Object.values(mergedProductsMap).filter(p => p.title !== '__DELETED__');

  const filteredProducts = filter === 'All'
    ? products
    : products.filter(p => p.category === filter);

  const mergedShowcasesMap = {};
  showcasesList.forEach(s => {
    mergedShowcasesMap[s.title] = s;
  });
  dbShowcases.forEach(s => {
    mergedShowcasesMap[s.title] = s;
  });
  const showcases = Object.values(mergedShowcasesMap).filter(s => s.video !== '__DELETED__' && s.title !== '__DELETED__');

  return (
    <div className="relative pt-20">

      {/* HERO SECTION */}
      <section 
        className="relative py-36 px-4 bg-cover bg-center overflow-hidden flex items-center justify-center min-h-[calc(100vh-80px)] w-full"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1507537297725-24a1c029d3ca?auto=format&fit=crop&w=1600&q=80')" }}
      >
        {/* Dark blue/black overlay for text contrast */}
        <div className="absolute inset-0 bg-slate-950/75 z-0 pointer-events-none" />

        <div className="max-w-4xl mx-auto text-center relative z-10 w-full flex flex-col items-center justify-center my-auto">
          {/* Subtitle in Gold/Amber uppercase */}
          <motion.span
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-xs font-bold font-mono tracking-[0.25em] text-[#c5a880] uppercase mb-4 block"
          >
            INTELLIGENT AGENTS. ROBUST ECOSYSTEM.
          </motion.span>

          {/* Main Headline in Times New Roman */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl sm:text-5xl md:text-7xl font-bold text-white tracking-tight leading-[1.1] mb-6"
            style={{ fontFamily: "'Times New Roman', Times, serif" }}
          >
            Our AI Products Suite
          </motion.h1>

          {/* Centered description text */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-sm sm:text-base md:text-lg text-white/80 max-w-2xl mx-auto leading-relaxed"
          >
            Enterprise software solutions purpose-built for smart infrastructure engineering, design checking, and asset operation.
          </motion.p>
        </div>
      </section>

      {/* FILTER CONTROLS */}
      <section className="py-8 bg-bg-primary border-b border-border-color sticky top-20 z-20 backdrop-blur-md bg-bg-primary/80">
        <div className="max-w-7xl mx-auto px-4 flex flex-wrap gap-2 justify-center">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-6 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer ${filter === cat
                  ? 'bg-accent text-white shadow-md'
                  : 'bg-bg-secondary text-text-secondary border border-border-color hover:border-accent/40'
                }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* PRODUCTS BENTO GRID */}
      <section className="py-16 px-4 bg-bg-primary">
        <Reveal3D>
          <div className="max-w-7xl mx-auto">

            <motion.div
              layout
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              <AnimatePresence mode="popLayout">
                {filteredProducts.map((prod) => (
                  <motion.div
                    key={prod.id}
                    layout
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.4 }}
                    className="h-full"
                  >
                    <Card
                      image={prod.image}
                      category={prod.category}
                      title={prod.title}
                      status={prod.status}
                      description={prod.description}
                      isCoreProduct={prod.id === 'sdsa'}
                      href="/contact"
                      onClick={() => { }}
                    />
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>

          </div>
        </Reveal3D>
      </section>

      {/* ========================================================================= */}
      {/* A8 ACMV INTELLIGENCE PLATFORM (FLAGSHIP ENTERPRISE SPOTLIGHT)             */}
      {/* ========================================================================= */}
      <section id="a8-acmv" className="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-bg-primary via-bg-secondary/40 to-bg-primary border-t border-border-color scroll-mt-24 relative overflow-hidden">
        {/* Dual anchors for versatile linking */}
        <div id="acmv" className="absolute top-0 pointer-events-none" />
        <div id="acmv-platform" className="absolute top-0 pointer-events-none" />
        {/* Subtle Ambient Atmosphere Glows */}
        <div className="absolute top-1/4 -left-20 w-96 h-96 bg-red-500/5 dark:bg-red-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-[#c5a880]/10 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto relative z-10 space-y-20">
          
          {/* 1. CINEMATIC SPLIT HERO SPOTLIGHT */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
            
            {/* Left Column: Authoritative Editorial & Narrative */}
            <div className="lg:col-span-6 space-y-6">
              <Reveal3D direction="up">
                <div className="space-y-3.5">
                  <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-accent/10 border border-accent/20">
                    <Wind className="w-3.5 h-3.5 text-accent" />
                    <span className="text-[11px] font-mono font-bold tracking-[0.2em] text-accent uppercase">
                      FLAGSHIP PLATFORM SPOTLIGHT
                    </span>
                  </div>

                  <h2 
                    className="text-4xl sm:text-5xl lg:text-6xl font-bold text-text-primary tracking-tight leading-[1.1]"
                    style={{ fontFamily: "'Times New Roman', Times, serif" }}
                  >
                    A8 ACMV Intelligence Platform
                  </h2>

                  <p className="text-xs sm:text-sm font-mono font-bold tracking-[0.2em] text-[#c5a880] uppercase">
                    Intelligent Building Operations. Smarter Climate Management.
                  </p>
                </div>
              </Reveal3D>

              <Reveal3D direction="up" delay={0.1}>
                <div className="space-y-4 text-sm sm:text-base text-text-secondary leading-relaxed font-sans">
                  <p>
                    Transform building cooling and ventilation operations with the <strong className="text-text-primary font-semibold">A8 ACMV Intelligence Platform</strong> — an intelligent solution designed to enhance operational visibility, support informed decisions and advance building performance.
                  </p>
                  <p>
                    By bringing together building systems, operational data and AI-driven intelligence, A8 helps facility teams gain deeper insights into ACMV operations and move towards smarter, more efficient building management.
                  </p>
                </div>
              </Reveal3D>

              {/* Core Feature Bullet Highlights */}
              <Reveal3D direction="up" delay={0.15}>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                  {[
                    "Chiller Plant & AHU Optimization",
                    "Dynamic Airflow & Thermal Comfort",
                    "Continuous Sensor Telemetry",
                    "Predictive Fault Detection (FDD)"
                  ].map((feat, idx) => (
                    <div key={idx} className="flex items-center gap-2.5 text-xs sm:text-sm text-text-primary font-medium">
                      <div className="w-5 h-5 rounded-full bg-emerald-500/10 text-emerald-500 flex items-center justify-center shrink-0">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                      </div>
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </Reveal3D>

              {/* CTAs */}
              <Reveal3D direction="up" delay={0.2}>
                <div className="pt-4 flex flex-wrap items-center gap-4">
                  <a
                    href="/contact"
                    className="px-7 py-3.5 rounded-full bg-accent hover:bg-[#c20510] text-white font-bold text-xs uppercase tracking-widest transition-all shadow-xl shadow-red-600/25 hover:scale-105 active:scale-95 flex items-center gap-2 cursor-pointer"
                  >
                    <span>Request Platform Demo</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>

                  <a
                    href="/a8-iot"
                    className="px-7 py-3.5 rounded-full bg-bg-secondary hover:bg-bg-tertiary border border-border-color text-text-primary font-bold text-xs uppercase tracking-widest transition-all flex items-center gap-2 cursor-pointer hover:border-accent/40"
                  >
                    <span>Explore IoT Telemetry</span>
                    <ArrowUpRight className="w-4 h-4 text-accent" />
                  </a>
                </div>
              </Reveal3D>
            </div>

            {/* Right Column: High-Tech Telemetry Showcase Preview */}
            <div className="lg:col-span-6">
              <Reveal3D direction="left" delay={0.15}>
                <div className="relative rounded-3xl overflow-hidden border border-slate-200 dark:border-slate-800 shadow-xl dark:shadow-2xl bg-white dark:bg-slate-950 group">
                  
                  {/* High Quality Industrial Plant Image */}
                  <div className="relative h-[380px] sm:h-[440px] w-full overflow-hidden">
                    <img 
                      src="https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1200&q=80" 
                      alt="Central Chiller Plant & ACMV Control" 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-white/95 via-white/40 to-transparent dark:from-slate-950 dark:via-slate-950/50 dark:to-transparent" />
                  </div>

                  {/* Top Overlay Badge */}
                  <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-10">
                    <div className="px-3 py-1.5 rounded-xl bg-white/90 dark:bg-slate-950/85 backdrop-blur-md border border-slate-200/80 dark:border-white/10 text-slate-800 dark:text-white flex items-center gap-2 shadow-sm">
                      <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
                      <span className="text-[11px] font-mono uppercase tracking-wider font-bold">
                        A8 ACMV AI Twin • Active
                      </span>
                    </div>

                    <div className="px-3 py-1.5 rounded-xl bg-white/90 dark:bg-slate-950/85 backdrop-blur-md border border-slate-200/80 dark:border-white/10 text-amber-600 dark:text-amber-300 font-mono text-[11px] font-bold shadow-sm">
                      COP: 6.42
                    </div>
                  </div>

                  {/* Floating Telemetry Glassmorphism Cards Over Image */}
                  <div className="absolute bottom-5 left-5 right-5 z-10 space-y-3">
                    <div className="grid grid-cols-2 gap-3">
                      {/* Metric 1 */}
                      <div className="p-3.5 rounded-2xl bg-white/95 dark:bg-slate-950/85 backdrop-blur-md border border-slate-200/90 dark:border-white/10 text-slate-900 dark:text-white shadow-lg">
                        <div className="flex items-center justify-between text-[11px] font-mono text-slate-500 dark:text-slate-300 mb-1">
                          <span>Central ΔT Lift</span>
                          <Thermometer className="w-3.5 h-3.5 text-blue-500 dark:text-blue-400" />
                        </div>
                        <div className="text-xl font-bold font-display text-slate-900 dark:text-white">
                          5.8°C <span className="text-[11px] font-mono font-normal text-emerald-600 dark:text-emerald-400">Optimal</span>
                        </div>
                        <div className="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5">Zero Low Delta-T Waste</div>
                      </div>

                      {/* Metric 2 */}
                      <div className="p-3.5 rounded-2xl bg-white/95 dark:bg-slate-950/85 backdrop-blur-md border border-slate-200/90 dark:border-white/10 text-slate-900 dark:text-white shadow-lg">
                        <div className="flex items-center justify-between text-[11px] font-mono text-slate-500 dark:text-slate-300 mb-1">
                          <span>Chiller Efficiency</span>
                          <Gauge className="w-3.5 h-3.5 text-accent" />
                        </div>
                        <div className="text-xl font-bold font-display text-slate-900 dark:text-white">
                          0.548 <span className="text-[11px] font-mono font-normal text-emerald-600 dark:text-emerald-400">kW/RT</span>
                        </div>
                        <div className="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5">BCA Green Mark Platinum</div>
                      </div>
                    </div>

                    {/* Metric 3: Airflow Status Bar */}
                    <div className="p-3 rounded-2xl bg-white/95 dark:bg-slate-950/85 backdrop-blur-md border border-slate-200/90 dark:border-white/10 text-slate-900 dark:text-white flex items-center justify-between text-xs shadow-lg">
                      <div className="flex items-center gap-2">
                        <Wind className="w-4 h-4 text-cyan-600 dark:text-cyan-400" />
                        <span className="font-semibold text-slate-700 dark:text-slate-200">Dynamic AHU Ventilation:</span>
                        <span className="font-mono text-cyan-600 dark:text-cyan-300 font-bold">18,400 CFM</span>
                      </div>
                      <span className="text-[11px] font-mono text-emerald-600 dark:text-emerald-400 font-bold">CO₂ &lt; 540 PPM</span>
                    </div>
                  </div>

                </div>
              </Reveal3D>
            </div>

          </div>

          {/* 2. KEY VALUE AREAS (6 VISUAL FLAGSHIP CARDS WITH DEDICATED IMAGES) */}
          <div className="space-y-12">
            <Reveal3D>
              <div className="text-center max-w-3xl mx-auto space-y-3">
                <span className="text-xs font-mono font-bold tracking-[0.25em] text-[#c5a880] uppercase">
                  ENTERPRISE CAPABILITIES
                </span>
                <h3 
                  className="text-3xl sm:text-4xl md:text-5xl font-bold text-text-primary tracking-tight"
                  style={{ fontFamily: "'Times New Roman', Times, serif" }}
                >
                  Key Value Areas
                </h3>
                <p className="text-xs sm:text-sm text-text-secondary leading-relaxed">
                  Engineered to bring real-time intelligence, operational visibility, and autonomous optimization to mission-critical building facilities.
                </p>
              </div>
            </Reveal3D>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                {
                  id: "01",
                  title: "Intelligent Monitoring",
                  desc: "Gain improved visibility into ACMV system operations and equipment performance.",
                  tag: "Visibility & Telemetry",
                  image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80",
                  icon: Activity,
                  iconColor: "text-blue-500",
                  accentBg: "bg-blue-500/10 text-blue-500 border-blue-500/20"
                },
                {
                  id: "02",
                  title: "Operational Intelligence",
                  desc: "Turn building operational data into meaningful insights for facility teams.",
                  tag: "Analytics & Insights",
                  image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80",
                  icon: Cpu,
                  iconColor: "text-red-500",
                  accentBg: "bg-red-500/10 text-red-500 border-red-500/20"
                },
                {
                  id: "03",
                  title: "Performance Optimisation",
                  desc: "Support data-driven decisions to improve system performance and operational efficiency.",
                  tag: "Efficiency & kW/RT",
                  image: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80",
                  icon: TrendingUp,
                  iconColor: "text-emerald-500",
                  accentBg: "bg-emerald-500/10 text-emerald-500 border-emerald-500/20"
                },
                {
                  id: "04",
                  title: "Predictive Insights",
                  desc: "Identify potential operational issues through intelligent analysis of available system data.",
                  tag: "Anomaly Detection & FDD",
                  image: "https://images.unsplash.com/photo-1581092334651-ddf26d9a09d0?auto=format&fit=crop&w=800&q=80",
                  icon: Sparkles,
                  iconColor: "text-amber-500",
                  accentBg: "bg-amber-500/10 text-amber-500 border-amber-500/20"
                },
                {
                  id: "05",
                  title: "Connected Building Systems",
                  desc: "Enable integration with relevant building management and IoT infrastructure.",
                  tag: "BMS & IoT Connectivity",
                  image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=800&q=80",
                  icon: Network,
                  iconColor: "text-cyan-500",
                  accentBg: "bg-cyan-500/10 text-cyan-500 border-cyan-500/20"
                },
                {
                  id: "06",
                  title: "Smarter Facility Management",
                  desc: "Support maintenance teams with better operational information and decision-making.",
                  tag: "Decision Support & Workflows",
                  image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=800&q=80",
                  icon: Wrench,
                  iconColor: "text-purple-500",
                  accentBg: "bg-purple-500/10 text-purple-500 border-purple-500/20"
                }
              ].map((card, idx) => {
                const CardIcon = card.icon;
                return (
                  <Reveal3D key={card.id} delay={idx * 0.08}>
                    <div className="group h-full flex flex-col justify-between bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl overflow-hidden shadow-md hover:shadow-2xl hover:-translate-y-1.5 transition-all duration-300 relative">
                      
                      {/* Top Crisp Image Header */}
                      <div className="h-48 sm:h-52 w-full relative overflow-hidden bg-slate-100 dark:bg-slate-800">
                        <img 
                          src={card.image} 
                          alt={card.title} 
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                        />
                        
                        {/* Top Badges */}
                        <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between z-10">
                          <span className="px-2.5 py-1 rounded-full bg-slate-950/75 backdrop-blur-md text-white font-mono text-[10px] font-bold border border-white/10">
                            {card.id}
                          </span>

                          <span className={`px-2.5 py-1 rounded-full text-[10px] font-mono font-bold uppercase tracking-wider backdrop-blur-md border ${card.accentBg}`}>
                            {card.tag}
                          </span>
                        </div>

                        {/* Floating Icon in bottom corner of image */}
                        <div className="absolute bottom-3 right-3 w-10 h-10 rounded-xl bg-white dark:bg-slate-900 shadow-md flex items-center justify-center z-10 border border-slate-200/80 dark:border-slate-700">
                          <CardIcon className={`w-5 h-5 ${card.iconColor}`} />
                        </div>
                      </div>

                      {/* Card Content Details */}
                      <div className="p-6 sm:p-7 flex flex-col justify-between flex-grow space-y-4">
                        <div className="space-y-2.5">
                          <h4 className="text-xl font-bold font-display text-slate-900 dark:text-white group-hover:text-accent transition-colors leading-snug">
                            {card.title}
                          </h4>
                          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed font-sans">
                            {card.desc}
                          </p>
                        </div>

                        <div className="pt-4 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between text-xs font-semibold text-accent">
                          <a href="/contact" className="inline-flex items-center gap-1.5 hover:underline">
                            <span>Inquire ACMV Solution</span>
                            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                          </a>
                        </div>
                      </div>

                      {/* Animated Bottom Border Reveal Line */}
                      <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-gradient-to-r from-accent via-amber-500 to-accent transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
                    </div>
                  </Reveal3D>
                );
              })}
            </div>
          </div>

          {/* 3. BUILT FOR INTELLIGENT BUILDING OPERATIONS (GRAND EXECUTIVE SPOTLIGHT) */}
          <Reveal3D delay={0.2}>
            <div 
              className="rounded-3xl p-8 sm:p-14 text-white relative overflow-hidden shadow-2xl border border-slate-800 bg-cover bg-center"
              style={{
                backgroundImage: "url('https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1600&q=80')"
              }}
            >
              {/* Dark Rich Architectural Overlay for Contrast */}
              <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/90 to-slate-950/80 backdrop-blur-xs" />
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(227,6,19,0.2)_0%,transparent_60%)] pointer-events-none" />

              <div className="relative z-10 max-w-3xl space-y-6">
                <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-mono font-bold uppercase tracking-widest bg-white/10 text-white border border-white/20 backdrop-blur-md">
                  <Building2 className="w-3.5 h-3.5 text-amber-400" />
                  <span>ENTERPRISE BUILDING STANDARD</span>
                </span>

                <h3 
                  className="text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight leading-tight"
                  style={{ fontFamily: "'Times New Roman', Times, serif" }}
                >
                  Built for Intelligent Building Operations
                </h3>

                <p className="text-base sm:text-lg text-slate-200 leading-relaxed font-sans">
                  A8 ACMV Intelligence Platform brings AI-driven intelligence into building operations, helping organisations move towards more connected, informed and performance-oriented facility management.
                </p>

                <div className="pt-3 flex flex-wrap gap-4 items-center">
                  <a
                    href="/contact"
                    className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-accent hover:bg-[#c20510] text-white font-bold text-xs uppercase tracking-widest transition-all shadow-xl shadow-red-600/30 hover:scale-105 active:scale-95 cursor-pointer"
                  >
                    <span>Request ACMV Platform Demo</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>

                  <a
                    href="/a8-iot"
                    className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-white/10 hover:bg-white/20 border border-white/30 text-white font-bold text-xs uppercase tracking-widest transition-all backdrop-blur-md cursor-pointer"
                  >
                    <span>Explore Connected IoT Telemetry</span>
                    <ArrowUpRight className="w-4 h-4 text-amber-300" />
                  </a>
                </div>

                {/* Direct Executive Line */}
                <div className="pt-2 flex items-center gap-2 text-xs text-slate-400 font-mono">
                  <Mail className="w-3.5 h-3.5 text-accent" />
                  <span>Priority Executive Inquiries:</span>
                  <a href="mailto:hashim@aptiveight.com" className="text-amber-300 hover:underline">
                    hashim@aptiveight.com
                  </a>
                </div>
              </div>
            </div>
          </Reveal3D>

        </div>
      </section>

      {/* VIDEO SHOWCASE SECTION */}
      <section id="other-sectors" className="py-24 px-4 bg-bg-primary border-t border-border-color scroll-mt-24">
        <Reveal3D>
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <span className="text-accent text-xs font-semibold uppercase tracking-wider mb-3 block font-display">
                AI Solutions in Action
              </span>
              <h2 className="text-3xl md:text-4xl font-bold font-display text-text-primary mb-4">
                AI Solutions for other Sectors
              </h2>
              <p className="text-text-secondary max-w-xl mx-auto text-sm leading-relaxed">
                Experience our specialized generative AI workflows and platform features in real-world scenarios.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {showcases.map((showcase, index) => (
                <Reveal3D key={index} delay={index * 0.12} amount={0.1}>
                  <div
                    className="group relative bg-gradient-to-br from-bg-secondary via-bg-secondary to-bg-tertiary/40 border border-border-color/80 hover:border-accent/60 rounded-3xl overflow-hidden shadow-lg hover:shadow-[0_20px_40px_rgba(239,68,68,0.06)] hover:-translate-y-1.5 transition-all duration-500 ease-out flex flex-col justify-between h-full"
                  >
                    <div>
                      {/* Video Player */}
                      <div className="relative aspect-video bg-black overflow-hidden border-b border-border-color/50">
                        <video
                          src={showcase.video}
                          controls
                          preload="metadata"
                          className="w-full h-full object-cover"
                          poster={showcase.poster}
                        />
                        <div className="absolute top-4 left-4 z-10 px-2.5 py-1 rounded-xl bg-black/60 backdrop-blur-md border border-white/10 text-white font-mono text-[9px] uppercase tracking-wider font-bold flex items-center gap-1.5">
                          <Video className="h-3 w-3 text-accent" /> Video Demo
                        </div>
                      </div>

                      {/* Content */}
                      <div className="p-6">
                        <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-accent block mb-2">
                          {showcase.category}
                        </span>
                        <h3 className="text-xl font-bold font-display text-text-primary mb-3 group-hover:text-accent transition-colors duration-300">
                          {showcase.title}
                        </h3>
                        <p className="text-sm text-text-secondary leading-relaxed">
                          {showcase.description}
                        </p>
                      </div>
                    </div>
                    
                    {/* Subtle Interactive Footer */}
                    <div className="px-6 pb-6 pt-2 flex items-center justify-between border-t border-border-color/30">
                      <span className="text-xs font-semibold text-text-secondary group-hover:text-accent transition-colors">
                        Interactive Showcase
                      </span>
                      <Play className="h-4 w-4 text-text-secondary/50 group-hover:text-accent group-hover:scale-110 transition-all duration-300" />
                    </div>
                  </div>
                </Reveal3D>
              ))}
            </div>
          </div>
        </Reveal3D>
      </section>

      {/* UNDERLYING PLATFORM / TECHNOLOGY SECTION */}
      {/* <section className="py-24 px-4 bg-bg-secondary border-t border-b border-border-color">
        <Reveal3D>
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <span className="text-accent text-xs font-semibold uppercase tracking-wider mb-3 block font-display">
                Technology Architecture
              </span>
              <h2 className="text-3xl md:text-4xl font-bold font-display text-text-primary mb-4">
                Underlying Platform & Technology
              </h2>
              <p className="text-text-secondary max-w-xl mx-auto text-sm leading-relaxed">
                The enterprise foundation powering all Aptiv8 custom-trained agents, low-code orchestrations, and secure cloud operations.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <motion.div
                whileHover={{
                  y: [0, -10, 0]
                }}
                transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
                className="bg-bg-primary p-8 rounded-3xl border border-border-color hover:bg-bg-secondary hover:border-accent hover:shadow-lg dark:hover:shadow-[0_20px_40px_rgba(255,59,71,0.08)] transition-all duration-300 group cursor-pointer"
              >
                <h3 className="text-lg font-bold font-display text-text-primary mb-4 group-hover:text-accent transition-colors">Aptiv8 GenAI Low-Code Platform</h3>
                <ul className="space-y-4 text-xs text-text-secondary group-hover:text-text-primary transition-colors">
                  <li className="flex items-start gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-accent mt-1.5 shrink-0" />
                    <span><strong className="group-hover:text-text-primary transition-colors">Chatflow Orchestration:</strong> LLM orchestration connecting models with custom memory, data loaders, caching layers, and moderation guardrails.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-accent mt-1.5 shrink-0" />
                    <span><strong className="group-hover:text-text-primary transition-colors">Agents & Assistants:</strong> Autonomous agent models utilizing custom external tools, OpenAI Assistant API, and functional routing.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-accent mt-1.5 shrink-0" />
                    <span><strong className="group-hover:text-text-primary transition-colors">Developer Toolkits:</strong> Developer-friendly APIs, SDK integrations, and secure embeddable chat widgets for client web apps.</span>
                  </li>
                </ul>
              </motion.div>

              <motion.div
                whileHover={{
                  y: [0, -10, 0]
                }}
                transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
                className="bg-bg-primary p-8 rounded-3xl border border-border-color hover:bg-bg-secondary hover:border-accent hover:shadow-lg dark:hover:shadow-[0_20px_40px_rgba(255,59,71,0.08)] transition-all duration-300 group cursor-pointer"
              >
                <h3 className="text-lg font-bold font-display text-text-primary mb-4 group-hover:text-accent transition-colors">Platform-Agnostic Deployment</h3>
                <ul className="space-y-4 text-xs text-text-secondary group-hover:text-text-primary transition-colors">
                  <li className="flex items-start gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-accent mt-1.5 shrink-0" />
                    <span><strong className="group-hover:text-text-primary transition-colors">Open-Source LLMs:</strong> Native support for models like Llama 2, Mistral, Vicuna, Orca, and Llava hosted via HuggingFace, Ollama, LocalAI, or Replicate.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-accent mt-1.5 shrink-0" />
                    <span><strong className="group-hover:text-text-primary transition-colors">Infrastructure Sovereignty:</strong> Secure self-hosting configurations across AWS, Microsoft Azure, or Google Cloud.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-accent mt-1.5 shrink-0" />
                    <span><strong className="group-hover:text-text-primary transition-colors">Air-Gapped Deployments:</strong> Fully isolated local hosting solutions for secure defense, public government, or enterprise requirements.</span>
                  </li>
                </ul>
              </motion.div>

              <motion.div
                whileHover={{
                  y: [0, -10, 0]
                }}
                transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
                className="bg-bg-primary p-8 rounded-3xl border border-border-color hover:bg-bg-secondary hover:border-accent hover:shadow-lg dark:hover:shadow-[0_20px_40px_rgba(255,59,71,0.08)] transition-all duration-300 group cursor-pointer"
              >
                <h3 className="text-lg font-bold font-display text-text-primary mb-4 group-hover:text-accent transition-colors">Enterprise Architecture Components</h3>
                <ul className="space-y-4 text-xs text-text-secondary group-hover:text-text-primary transition-colors">
                  <li className="flex items-start gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-accent mt-1.5 shrink-0" />
                    <span><strong className="group-hover:text-text-primary transition-colors">Cognitive Retrieval:</strong> Vector/graph database engines and Cognitive Search for grounding models in enterprise manuals.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-accent mt-1.5 shrink-0" />
                    <span><strong className="group-hover:text-text-primary transition-colors">Fine-Tuning Services:</strong> Custom fine-tuning and training services supporting specialized domain models (e.g. MRO, Fleet, and Work Order Domain Models).</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-accent mt-1.5 shrink-0" />
                    <span><strong className="group-hover:text-text-primary transition-colors">Guardrail Services:</strong> Advanced prompt validation, safety boundaries, PII redactors, and token optimization filters.</span>
                  </li>
                </ul>
              </motion.div>
            </div>
          </div>
        </Reveal3D>
      </section> */}

      {/* FOOTER ACTION BANNER */}
      {/* <section className="py-20 px-4 bg-bg-secondary text-center border-t border-border-color relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,rgba(37,99,235,0.08),transparent_60%)] pointer-events-none" />
        <Reveal3D>
          <motion.div
            whileHover={{ rotateX: 6, rotateY: -6, scale: 1.01 }}
            transition={{ type: "spring", stiffness: 150, damping: 15 }}
            style={{ transformStyle: "preserve-3d", perspective: "1000px" }}
            className="group bg-white/80 dark:bg-[#0b1528] border border-red-500/50 dark:border-[#c5a880]/50 rounded-[32px] p-10 md:p-16 max-w-4xl mx-auto shadow-2xl relative overflow-hidden hover:bg-[#0b1528] dark:hover:bg-slate-900/60 hover:shadow-[0_30px_60px_rgba(239,68,68,0.15)] hover:border-red-500/50 dark:hover:border-red-500/50 transition-all duration-500 cursor-default"
          >
            <h2 className="text-4xl md:text-5xl font-extrabold font-display text-text-primary dark:text-[#D4AF37] group-hover:text-[#D4AF37] dark:group-hover:text-text-primary mb-6 transition-colors duration-500">
              Custom Local Dataset Training
            </h2>
            <p className="text-text-secondary dark:text-blue-100/70 group-hover:text-blue-100/70 dark:group-hover:text-text-secondary max-w-md mx-auto mb-8 leading-relaxed text-sm transition-colors duration-500">
              We provide private sandboxed deployments configured with custom datasets, giving architecture firms full model data sovereignty.
            </p>
            <a
              href="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 bg-accent dark:bg-[#D4AF37] text-white dark:text-[#0b1528] group-hover:bg-[#D4AF37] dark:group-hover:bg-accent group-hover:text-[#0b1528] dark:group-hover:text-white rounded-full font-semibold transition-all duration-500 shadow-lg group-hover:shadow-accent-glow"
            >
              Request Sandbox Trial <ChevronRight className="h-5 w-5" />
            </a>
          </motion.div>
        </Reveal3D>
      </section> */}

    </div>
  );
}
