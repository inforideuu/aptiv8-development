import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { motion } from 'framer-motion';
import { 
  Sparkles, ArrowRight, ChevronRight, Brain, Cpu, 
  Workflow, ShieldCheck, Activity, Database, CheckCircle2,
  Layers, Bot, Search, FileText, Zap, Compass, Building2,
  Factory, Plane, Briefcase, Network, Code, Server, 
  SlidersHorizontal, CheckSquare, MessageSquare, LineChart,
  HardDrive, Lock, ArrowUpRight
} from 'lucide-react';
import Reveal3D from '../components/Reveal3D';
import A8AiLeadForm from '../components/A8AiLeadForm';

export default function A8AiDevelopmentPage() {
  const [isLeadModalOpen, setIsLeadModalOpen] = useState(false);
  const [selectedFocus, setSelectedFocus] = useState('Generative AI Application Development');
  const [bottomOffset, setBottomOffset] = useState(24);

  // Dynamic bottom offset so floating button stays nicely positioned above footer
  useEffect(() => {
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

  const openLeadModal = (focus = 'Generative AI Application Development') => {
    setSelectedFocus(focus);
    setIsLeadModalOpen(true);
  };

  // 1. AI Development Capabilities Data
  const capabilities = [
    {
      id: 1,
      title: "Generative AI Application Development",
      desc: "We develop customised Generative AI applications that understand business information, process complex requests and deliver relevant, context-aware responses.",
      image: "https://images.unsplash.com/photo-1675865254433-6ba341f0f00b?auto=format&fit=crop&w=800&q=80",
      icon: Sparkles,
      iconColor: "text-red-500",
      accentBg: "bg-red-500/10 dark:bg-red-500/20 border-red-500/20",
      points: [
        "Enterprise AI assistants and intelligent chatbots",
        "Retrieval-Augmented Generation (RAG) applications",
        "Document intelligence and knowledge retrieval",
        "AI-powered search and information discovery",
        "Custom-trained and domain-specific AI applications"
      ]
    },
    {
      id: 2,
      title: "Agentic AI & Multi-Agent Systems",
      desc: "We engineer intelligent AI agents capable of interpreting objectives, coordinating tasks and executing defined workflows with appropriate human oversight.",
      image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=800&q=80",
      icon: Workflow,
      iconColor: "text-amber-500",
      accentBg: "bg-amber-500/10 dark:bg-amber-500/20 border-amber-500/20",
      points: [
        "Autonomous and specialised AI agents",
        "Multi-agent orchestration and coordination",
        "Intelligent workflow execution",
        "Task planning and decision support",
        "Human-in-the-loop approval and validation"
      ]
    },
    {
      id: 3,
      title: "AI-Powered Process Automation",
      desc: "We integrate AI into business workflows to reduce repetitive tasks, improve operational efficiency and support faster execution.",
      image: "https://images.unsplash.com/photo-1658219377461-956189f62c71?auto=format&fit=crop&w=800&q=80",
      icon: Zap,
      iconColor: "text-emerald-500",
      accentBg: "bg-emerald-500/10 dark:bg-emerald-500/20 border-emerald-500/20",
      points: [
        "Intelligent document processing",
        "Automated data extraction and classification",
        "Workflow automation and task routing",
        "AI-assisted reporting and analysis",
        "Business process optimisation"
      ]
    },
    {
      id: 4,
      title: "Domain-Specific AI Solutions",
      desc: "We develop AI systems tailored to industry requirements, specialised workflows and complex operational environments.",
      image: "https://images.unsplash.com/photo-1603901622056-0a5bee231395?auto=format&fit=crop&w=800&q=80",
      icon: Brain,
      iconColor: "text-cyan-500",
      accentBg: "bg-cyan-500/10 dark:bg-cyan-500/20 border-cyan-500/20",
      points: [
        "Engineering and technical design assistants",
        "Regulatory and compliance intelligence",
        "Maintenance and facility management intelligence",
        "Contract and tender analysis",
        "Industry-specific knowledge assistants"
      ]
    },
    {
      id: 5,
      title: "Enterprise AI Integration",
      desc: "We connect AI applications with existing enterprise platforms, databases and operational systems to create a unified digital environment.",
      image: "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&w=800&q=80",
      icon: Network,
      iconColor: "text-blue-500",
      accentBg: "bg-blue-500/10 dark:bg-blue-500/20 border-blue-500/20",
      points: [
        "API and enterprise system integration",
        "Database and knowledge-base connectivity",
        "IoT and operational data integration",
        "Digital Twin and connected-platform integration",
        "Secure enterprise AI deployment environments"
      ]
    },
    {
      id: 6,
      title: "AI Advisory & Solution Engineering",
      desc: "We help organisations identify meaningful AI opportunities and develop a practical roadmap for successful implementation.",
      image: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=800&q=80",
      icon: Compass,
      iconColor: "text-purple-500",
      accentBg: "bg-purple-500/10 dark:bg-purple-500/20 border-purple-500/20",
      points: [
        "AI readiness and opportunity assessment",
        "Use-case identification and prioritisation",
        "AI architecture and solution design",
        "Proof of Concept (PoC) development",
        "AI implementation and adoption roadmap"
      ]
    }
  ];

  // 2. Approach Steps Data
  const approachSteps = [
    {
      num: "01",
      title: "Discover & Assess",
      desc: "Understand business challenges, existing systems, workflows and opportunities where AI can deliver measurable value.",
      tag: "Opportunity Analysis"
    },
    {
      num: "02",
      title: "Architect & Design",
      desc: "Define the solution architecture, AI models, data requirements, integrations and deployment approach.",
      tag: "Solution Blueprint"
    },
    {
      num: "03",
      title: "Develop & Integrate",
      desc: "Build customised AI applications, agents and automation workflows, integrating them with relevant enterprise systems.",
      tag: "Agile Engineering"
    },
    {
      num: "04",
      title: "Validate & Optimise",
      desc: "Evaluate solution accuracy, reliability, performance and security through structured testing and user validation.",
      tag: "Rigorous Testing"
    },
    {
      num: "05",
      title: "Deploy & Evolve",
      desc: "Deploy the solution into the intended environment, monitor performance and continuously improve its capabilities.",
      tag: "Continuous Lifecycle"
    }
  ];

  // 3. Technologies Data
  const technologies = [
    {
      title: "Large Language Models (LLMs)",
      desc: "Intelligent language understanding and generation across proprietary models and enterprise API foundations.",
      icon: Bot,
      color: "from-red-500/20 to-red-500/5",
      badge: "Language Intelligence"
    },
    {
      title: "Retrieval-Augmented Generation (RAG)",
      desc: "Context-aware responses grounded strictly in approved corporate knowledge, PDFs, CAD and technical manuals.",
      icon: Search,
      color: "from-amber-500/20 to-amber-500/5",
      badge: "Grounded Truth"
    },
    {
      title: "AI Agents",
      desc: "Specialised autonomous agents engineered for complex reasoning, task execution, tool use and workflow coordination.",
      icon: Cpu,
      color: "from-emerald-500/20 to-emerald-500/5",
      badge: "Task Autonomy"
    },
    {
      title: "Multi-Agent Orchestration",
      desc: "Coordinated intelligence across multiple specialised agents exchanging state, plans and consensus checks.",
      icon: Workflow,
      color: "from-cyan-500/20 to-cyan-500/5",
      badge: "Swarm Harmony"
    },
    {
      title: "Data & Knowledge Engineering",
      desc: "Structured vector indexing, document parsing pipelines, metadata graphs and high-throughput enterprise retrieval.",
      icon: Database,
      color: "from-blue-500/20 to-blue-500/5",
      badge: "Vector Pipelines"
    },
    {
      title: "Enterprise Integration",
      desc: "Robust APIs, relational databases, SCADA/IoT platforms, CMMS systems and ERP business application bridges.",
      icon: HardDrive,
      color: "from-purple-500/20 to-purple-500/5",
      badge: "Unified Systems"
    }
  ];

  // 4. Industry Solutions Data
  const industries = [
    {
      title: "Built Environment & Infrastructure",
      desc: "AI solutions for planning, design, engineering, construction, facilities management and building operations.",
      image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1000&q=80",
      icon: Building2,
      tag: "Smart Facilities & BIM"
    },
    {
      title: "Manufacturing & Industrial Operations",
      desc: "Intelligent maintenance, operational assistance, technical knowledge retrieval and workflow automation.",
      image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1000&q=80",
      icon: Factory,
      tag: "Predictive Operations"
    },
    {
      title: "Aerospace & Engineering Services",
      desc: "AI-powered technical documentation, maintenance knowledge and specialised engineering assistance.",
      image: "https://images.unsplash.com/photo-1540962351504-03099e0a754b?auto=format&fit=crop&w=1000&q=80",
      icon: Plane,
      tag: "Mission-Critical Precision"
    },
    {
      title: "Enterprise & Professional Services",
      desc: "Intelligent customer service, document processing, business knowledge assistants and enterprise workflow automation.",
      image: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1000&q=80",
      icon: Briefcase,
      tag: "Enterprise Productivity"
    }
  ];

  return (
    <div className="relative pt-20 bg-bg-primary text-text-primary min-h-screen font-sans selection:bg-[#e30613]/20 selection:text-[#e30613]">
      {/* Consultation Modal */}
      <A8AiLeadForm
        isModal={true}
        isOpen={isLeadModalOpen}
        onClose={() => setIsLeadModalOpen(false)}
        initialFocus={selectedFocus}
      />

      {/* ========================================================================= */}
      {/* 1. HERO SECTION (ABOUT PAGE HERO STYLE WITH AI DEVELOPMENT IMAGE)         */}
      {/* ========================================================================= */}
      <section 
        className="relative py-36 px-4 bg-cover bg-center overflow-hidden flex items-center justify-center min-h-[580px]"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1920&q=80')" }}
      >
        {/* Dark overlay for rich contrast & readability */}
        <div className="absolute inset-0 bg-slate-950/75 z-0 pointer-events-none" />

        <div className="max-w-4xl mx-auto text-center relative z-10 w-full flex flex-col items-center">
          {/* Subtitle in Gold/Amber uppercase */}
          <motion.span
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-xs font-bold font-mono tracking-[0.25em] text-[#c5a880] uppercase mb-4 block"
          >
            BUILD SMARTER. AUTOMATE INTELLIGENTLY. INNOVATE WITH AI.
          </motion.span>

          {/* Main Headline in Times New Roman */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl sm:text-5xl md:text-7xl font-bold text-white tracking-tight leading-[1.1] mb-4"
            style={{ fontFamily: "'Times New Roman', Times, serif" }}
          >
            AI Development & Engineering
          </motion.h1>

          {/* Subheading */}
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="text-lg sm:text-xl md:text-2xl font-bold text-[#c5a880] tracking-tight mb-6 font-display"
          >
            Engineering Intelligent AI Solutions for the Enterprise
          </motion.h2>

          {/* Centered description text */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-sm sm:text-base md:text-lg text-white/80 max-w-2xl mx-auto leading-relaxed mb-10"
          >
            We design, develop and integrate advanced Generative AI and Agentic AI solutions that help organisations modernise operations, accelerate decision-making and unlock new opportunities for growth.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto"
          >
            {/* Discuss an AI Project Gold Button */}
            <button 
              onClick={() => openLeadModal('Discuss an AI Project')}
              className="w-full sm:w-auto px-8 py-3.5 rounded-lg bg-[#c5a059] hover:bg-[#e30613] hover:text-white text-slate-950 font-semibold text-sm transition-all duration-300 flex items-center justify-center gap-2 hover:-translate-y-0.5 cursor-pointer"
            >
              Discuss an AI Project <ArrowRight className="h-4 w-4" />
            </button>

            {/* Explore Capabilities Transparent Outline Button */}
            <button 
              onClick={() => {
                const el = document.getElementById('ai-capabilities');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
              className="w-full sm:w-auto px-8 py-3.5 rounded-lg border border-white/20 hover:border-white/50 hover:bg-white/5 text-white font-semibold text-sm transition-all duration-300 flex items-center justify-center cursor-pointer"
            >
              Explore Capabilities
            </button>
          </motion.div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 2. OUR AI DEVELOPMENT CAPABILITIES (6 PILLARS)                           */}
      {/* ========================================================================= */}
      <section id="ai-capabilities" className="py-24 px-4 sm:px-6 lg:px-8 bg-bg-secondary/60 relative overflow-hidden border-b border-border-color/60">
        <div className="max-w-7xl mx-auto space-y-16">
          {/* Section Header */}
          <Reveal3D direction="up">
            <div className="text-center max-w-3xl mx-auto space-y-4">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-mono font-bold uppercase tracking-wider bg-accent/10 text-accent border border-accent/25">
                <Brain className="w-3.5 h-3.5" />
                <span>Core Competencies</span>
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight font-display text-text-primary">
                Our AI Development Capabilities
              </h2>
              <p className="text-sm sm:text-base text-text-secondary leading-relaxed">
                Comprehensive end-to-end AI software engineering designed to solve mission-critical enterprise workflows.
              </p>
            </div>
          </Reveal3D>

          {/* 6 Capabilities Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {capabilities.map((item, idx) => {
              const IconComp = item.icon;
              return (
                <Reveal3D key={item.id} direction="up" delay={idx * 0.08}>
                  <div className="h-full rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 hover:border-red-500/40 dark:hover:border-red-500/50 shadow-md hover:shadow-2xl transition-all duration-300 flex flex-col justify-between group overflow-hidden">
                    {/* Clear, Crisp Photo Header Window — Zero dark shadow filter */}
                    <div className="relative h-48 w-full overflow-hidden bg-slate-100 dark:bg-slate-800">
                      <img 
                        src={item.image} 
                        alt={item.title} 
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/20 pointer-events-none" />

                      {/* Floating Icon Badge on top-left of image */}
                      <div className="absolute top-4 left-4">
                        <div className={`w-11 h-11 rounded-2xl ${item.accentBg} backdrop-blur-md border flex items-center justify-center ${item.iconColor} shadow-md`}>
                          <IconComp className="w-5 h-5" />
                        </div>
                      </div>

                      {/* Numbering badge on top-right */}
                      <div className="absolute top-4 right-4">
                        <span className="text-xs font-mono font-bold text-white px-2.5 py-1 rounded-full bg-slate-900/60 backdrop-blur-md border border-white/20 shadow-xs">
                          0{item.id}
                        </span>
                      </div>
                    </div>

                    {/* Card Body Content */}
                    <div className="p-7 flex flex-col justify-between flex-1 space-y-5">
                      <div className="space-y-3">
                        <h3 className="text-xl font-bold text-slate-900 dark:text-white font-display group-hover:text-[#e30613] dark:group-hover:text-amber-300 transition-colors">
                          {item.title}
                        </h3>
                        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed font-sans">
                          {item.desc}
                        </p>

                        <ul className="space-y-2 pt-3 border-t border-slate-100 dark:border-slate-800 text-xs text-slate-600 dark:text-slate-300">
                          {item.points.map((pt, pIdx) => (
                            <li key={pIdx} className="flex items-start gap-2.5">
                              <CheckCircle2 className="w-3.5 h-3.5 text-[#e30613] dark:text-amber-400 shrink-0 mt-0.5" />
                              <span className="leading-snug">{pt}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="pt-4 border-t border-slate-100 dark:border-slate-800">
                        <button
                          onClick={() => openLeadModal(item.title)}
                          className="text-xs font-semibold text-[#e30613] dark:text-amber-300 hover:underline flex items-center gap-1.5 cursor-pointer group/link transition-colors"
                        >
                          <span>Discuss this capability</span>
                          <ArrowUpRight className="w-3.5 h-3.5 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform" />
                        </button>
                      </div>
                    </div>
                  </div>
                </Reveal3D>
              );
            })}
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 3. OUR AI DEVELOPMENT APPROACH (5 STRUCTURED PHASES)                     */}
      {/* ========================================================================= */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-bg-primary relative overflow-hidden border-b border-border-color/60">
        <div className="max-w-7xl mx-auto space-y-16">
          <Reveal3D direction="up">
            <div className="text-center max-w-3xl mx-auto space-y-4">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-mono font-bold uppercase tracking-wider bg-accent/10 text-accent border border-accent/25">
                <Workflow className="w-3.5 h-3.5" />
                <span>Methodology</span>
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight font-display text-text-primary">
                Our AI Development Approach
              </h2>
              <p className="text-sm sm:text-base text-text-secondary leading-relaxed">
                We follow a structured engineering approach to ensure every AI solution is aligned with business objectives, operational requirements and enterprise expectations.
              </p>
            </div>
          </Reveal3D>

          {/* 5-Step Process Ribbon */}
          <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
            {approachSteps.map((step, idx) => (
              <Reveal3D key={step.num} direction="up" delay={idx * 0.1}>
                <div className="h-full p-6 rounded-3xl bg-bg-secondary/70 border border-border-color hover:border-accent/40 shadow-xs hover:shadow-lg transition-all duration-300 flex flex-col justify-between space-y-4 relative group">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-2xl font-black font-mono text-accent">
                        {step.num}
                      </span>
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-accent/10 text-accent font-semibold">
                        {step.tag}
                      </span>
                    </div>

                    <h3 className="text-lg font-bold text-text-primary font-display">
                      {step.title}
                    </h3>

                    <p className="text-xs text-text-secondary leading-relaxed">
                      {step.desc}
                    </p>
                  </div>

                  <div className="w-full h-1 bg-border-color/40 rounded-full overflow-hidden mt-4">
                    <div className="h-full bg-accent/60 w-1/3 group-hover:w-full transition-all duration-500" />
                  </div>
                </div>
              </Reveal3D>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 4. TECHNOLOGY-LED. BUSINESS-FOCUSED.                                     */}
      {/* ========================================================================= */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-bg-secondary/40 relative overflow-hidden border-b border-border-color/60">
        <div className="max-w-7xl mx-auto space-y-16">
          <Reveal3D direction="up">
            <div className="text-center max-w-3xl mx-auto space-y-4">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-mono font-bold uppercase tracking-wider bg-accent/10 text-accent border border-accent/25">
                <Cpu className="w-3.5 h-3.5" />
                <span>Engineering Stack</span>
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight font-display text-text-primary">
                Technology-Led. Business-Focused.
              </h2>
              <p className="text-sm sm:text-base text-text-secondary leading-relaxed">
                Our AI engineering approach brings together modern AI technologies and enterprise software engineering practices.
              </p>
            </div>
          </Reveal3D>

          {/* 6 Technology Pillars */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {technologies.map((tech, idx) => {
              const TechIcon = tech.icon;
              return (
                <Reveal3D key={tech.title} direction="up" delay={idx * 0.08}>
                  <div className="p-7 rounded-3xl bg-bg-primary border border-border-color hover:border-accent/40 shadow-xs hover:shadow-xl transition-all duration-300 space-y-4 group">
                    <div className="flex items-center justify-between">
                      <div className="w-12 h-12 rounded-2xl bg-accent/10 border border-accent/20 flex items-center justify-center text-accent group-hover:scale-110 transition-transform">
                        <TechIcon className="w-6 h-6" />
                      </div>
                      <span className="text-[10px] font-mono px-2.5 py-1 rounded-full bg-bg-secondary text-text-secondary border border-border-color font-semibold">
                        {tech.badge}
                      </span>
                    </div>

                    <div className="space-y-1.5">
                      <h3 className="text-base sm:text-lg font-bold text-text-primary font-display group-hover:text-accent transition-colors">
                        {tech.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-text-secondary leading-relaxed">
                        {tech.desc}
                      </p>
                    </div>
                  </div>
                </Reveal3D>
              );
            })}
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 5. AI SOLUTIONS ACROSS INDUSTRIES                                         */}
      {/* ========================================================================= */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-bg-primary relative overflow-hidden border-b border-border-color/60">
        <div className="max-w-7xl mx-auto space-y-16">
          <Reveal3D direction="up">
            <div className="text-center max-w-3xl mx-auto space-y-4">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-mono font-bold uppercase tracking-wider bg-accent/10 text-accent border border-accent/25">
                <Building2 className="w-3.5 h-3.5" />
                <span>Industry Applications</span>
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight font-display text-text-primary">
                AI Solutions Across Industries
              </h2>
              <p className="text-sm sm:text-base text-text-secondary leading-relaxed">
                We apply AI engineering to industry-specific challenges, creating solutions that work within real operational environments.
              </p>
            </div>
          </Reveal3D>

          {/* 4 Industries Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {industries.map((ind, idx) => {
              const IndIcon = ind.icon;
              return (
                <Reveal3D key={ind.title} direction="up" delay={idx * 0.1}>
                  <div className="group rounded-3xl bg-bg-secondary/70 border border-border-color hover:border-accent/40 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col md:flex-row">
                    {/* Realistic Photo Banner */}
                    <div className="md:w-5/12 relative overflow-hidden min-h-[200px] md:min-h-full">
                      <img 
                        src={ind.image} 
                        alt={ind.title} 
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent md:hidden" />
                      <div className="absolute bottom-3 left-3 md:hidden">
                        <span className="text-[10px] font-mono font-bold uppercase text-white bg-accent/80 px-2.5 py-0.5 rounded-full">
                          {ind.tag}
                        </span>
                      </div>
                    </div>

                    {/* Content Details */}
                    <div className="p-7 md:w-7/12 flex flex-col justify-between space-y-4">
                      <div className="space-y-3">
                        <div className="hidden md:flex items-center justify-between">
                          <span className="text-[10px] font-mono font-bold uppercase text-accent bg-accent/10 px-2.5 py-0.5 rounded-full border border-accent/20">
                            {ind.tag}
                          </span>
                          <IndIcon className="w-4 h-4 text-text-secondary" />
                        </div>

                        <h3 className="text-xl font-bold text-text-primary font-display group-hover:text-accent transition-colors">
                          {ind.title}
                        </h3>

                        <p className="text-xs sm:text-sm text-text-secondary leading-relaxed">
                          {ind.desc}
                        </p>
                      </div>

                      <div className="pt-2">
                        <button
                          onClick={() => openLeadModal(ind.title)}
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-accent hover:underline cursor-pointer"
                        >
                          <span>Explore Industry Architecture</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                </Reveal3D>
              );
            })}
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 6. DEDICATED INLINE LEAD CREATION & CONSULTATION INTAKE                   */}
      {/* ========================================================================= */}
      <section id="consultation-section" className="py-24 px-4 sm:px-6 lg:px-8 bg-bg-secondary/40 border-y border-border-primary/40 relative">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left Column: Context, Value Proposition & Direct Contact */}
            <div className="lg:col-span-5 space-y-6">
              <Reveal3D direction="left">
                <div className="space-y-4">
                  <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-bold uppercase tracking-wider bg-accent/10 text-accent border border-accent/20">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Inbound Lead & Consultation</span>
                  </span>

                  <h2 className="text-3xl sm:text-4xl font-extrabold text-text-primary tracking-tight font-display">
                    Start Your AI Engineering Engagement
                  </h2>

                  <p className="text-sm sm:text-base text-text-secondary leading-relaxed">
                    Connect directly with our AI architecture and engineering team in Singapore. Whether you require a specialized GenAI assistant, multi-agent orchestration, or domain-specific automation, we deliver production-ready AI aligned with your business objectives.
                  </p>
                </div>
              </Reveal3D>

              <Reveal3D direction="left" delay={0.1}>
                {/* Enterprise Guarantees List */}
                <div className="space-y-3.5 pt-2">
                  {[
                    {
                      title: "4-Week Rapid Proof-of-Concept",
                      desc: "Quick, structured turnaround from architecture design to functional prototype."
                    },
                    {
                      title: "Private & Sovereign Deployment",
                      desc: "Zero data leakage with private VPC, on-prem, and air-gapped high-security options."
                    },
                    {
                      title: "Full Enterprise Stack Integration",
                      desc: "Native connectivity to CMMS, IoT telemetry, ERPs, databases, and existing APIs."
                    }
                  ].map((item, idx) => (
                    <div key={idx} className="flex items-start gap-3 p-3.5 rounded-2xl bg-bg-primary border border-border-primary/60 shadow-xs">
                      <div className="w-8 h-8 rounded-xl bg-accent/10 text-accent flex items-center justify-center shrink-0 mt-0.5">
                        <CheckCircle2 className="w-4 h-4" />
                      </div>
                      <div>
                        <h4 className="text-xs font-bold text-text-primary uppercase tracking-wide">
                          {item.title}
                        </h4>
                        <p className="text-xs text-text-secondary mt-0.5">
                          {item.desc}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </Reveal3D>

              <Reveal3D direction="left" delay={0.2}>
                {/* Direct Executive Contact Box */}
                <div className="p-5 rounded-2xl bg-gradient-to-br from-slate-900 to-slate-950 text-white border border-slate-800 shadow-xl space-y-3">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                    <span className="text-[11px] font-mono uppercase tracking-wider text-slate-300">
                      Direct Executive Line
                    </span>
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    For enterprise RFP submissions, strategic partnerships, or urgent consultation requirements, reach out directly:
                  </p>
                  <a 
                    href="mailto:hashim@aptiveight.com"
                    className="inline-flex items-center gap-2 text-xs font-bold text-amber-300 hover:text-amber-200 transition-colors"
                  >
                    <span>hashim@aptiveight.com</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </Reveal3D>
            </div>

            {/* Right Column: Embedded Lead Creation Form */}
            <div className="lg:col-span-7">
              <Reveal3D direction="right" delay={0.15}>
                <A8AiLeadForm 
                  isModal={false} 
                  initialFocus={selectedFocus} 
                />
              </Reveal3D>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 7. FROM AI POSSIBILITIES TO REAL-WORLD SOLUTIONS (CLOSING CTA)           */}
      {/* ========================================================================= */}
      <section 
        className="relative py-24 px-4 sm:px-6 lg:px-8 bg-cover bg-center overflow-hidden"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=1920&q=80')"
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950/90 via-slate-950/85 to-slate-950/95 backdrop-blur-xs" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(227,6,19,0.15)_0%,transparent_70%)] pointer-events-none" />

        <div className="max-w-5xl mx-auto relative z-10 text-center space-y-8">
          <Reveal3D direction="up">
            <div className="space-y-4">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-mono font-bold uppercase tracking-wider bg-white/10 text-white border border-white/20 backdrop-blur-md">
                <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                <span>Next-Generation Partnership</span>
              </span>

              <h2 className="text-3xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight font-display">
                From AI Possibilities to Real-World Solutions
              </h2>

              <p className="text-base sm:text-lg text-slate-200/90 max-w-3xl mx-auto leading-relaxed pt-2">
                Whether you are exploring your first AI initiative or expanding an existing AI ecosystem, Aptiv8 works alongside your team to engineer solutions that address real business challenges.
              </p>

              <div className="pt-2">
                <p className="text-xl sm:text-2xl font-extrabold text-amber-300 font-display">
                  Let's Build Your Next AI Solution.
                </p>
                <p className="text-xs sm:text-sm text-slate-300 max-w-xl mx-auto mt-1">
                  Discuss your requirements with our AI engineering team and explore how customised AI can transform your organisation.
                </p>
              </div>
            </div>
          </Reveal3D>

          {/* Dual CTAs */}
          <Reveal3D direction="up" delay={0.15}>
            <div className="flex flex-wrap gap-4 justify-center items-center pt-4">
              <button
                onClick={() => openLeadModal('Custom Enterprise AI Solution')}
                className="px-8 py-4 rounded-full bg-[#e30613] hover:bg-[#c00510] text-white font-bold text-xs uppercase tracking-widest transition-all shadow-xl shadow-red-600/30 flex items-center gap-2.5 cursor-pointer hover:scale-105 active:scale-95 duration-200"
              >
                <span>Discuss an AI Project</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={() => openLeadModal('AI Advisory & Consultation')}
                className="px-8 py-4 rounded-full bg-white/10 hover:bg-white/20 border border-white/30 text-white font-bold text-xs uppercase tracking-widest transition-all backdrop-blur-md flex items-center gap-2 cursor-pointer"
              >
                <span>Schedule a Consultation</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </Reveal3D>
        </div>
      </section>

      {/* Floating Sticky CTA Button (bottom right, avoids footer) */}
      {createPortal(
        <div 
          className="fixed right-6 z-40 transition-all duration-300"
          style={{ bottom: `${bottomOffset}px` }}
        >
          <button
            type="button"
            onClick={() => openLeadModal('Custom Enterprise AI Solution')}
            className="flex items-center gap-2.5 px-5 py-3.5 rounded-full bg-gradient-to-r from-[#e30613] via-red-600 to-amber-600 hover:from-[#c20510] hover:to-amber-700 text-white font-extrabold text-xs uppercase tracking-wider shadow-2xl shadow-red-600/40 hover:scale-105 active:scale-95 transition-all cursor-pointer group"
          >
            <span className="w-2.5 h-2.5 rounded-full bg-white animate-ping" />
            <span>Discuss an AI Project</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>,
        document.body
      )}
    </div>
  );
}
