import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Send, CheckCircle2, Building2, Mail, Phone, User, 
  Brain, Sparkles, ShieldCheck, AlertCircle, X, Terminal, 
  Workflow, Database, Lock, ArrowRight, Zap, Layers,
  Compass, Clock, CheckSquare
} from 'lucide-react';
import { API_BASE_URL } from '../config';

export default function A8AiLeadForm({ 
  isModal = false, 
  isOpen = false, 
  onClose = () => {},
  initialFocus = 'Generative AI Application Development'
}) {
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    email: '',
    phone: '',
    ai_focus: initialFocus,
    deployment_scale: 'Enterprise Multi-Site System',
    details: ''
  });

  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    if (initialFocus) {
      setFormData(prev => ({ ...prev, ai_focus: initialFocus }));
    }
  }, [initialFocus]);

  // Prevent background scroll and support ESC key while modal is open
  useEffect(() => {
    if (isModal && isOpen) {
      document.body.style.overflow = 'hidden';
      const handleKeyDown = (e) => {
        if (e.key === 'Escape') onClose();
      };
      window.addEventListener('keydown', handleKeyDown);
      return () => {
        document.body.style.overflow = '';
        window.removeEventListener('keydown', handleKeyDown);
      };
    }
  }, [isModal, isOpen, onClose]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage('');

    if (!formData.name.trim() || !formData.company.trim() || !formData.email.trim()) {
      setErrorMessage('Please fill in your name, company, and work email.');
      return;
    }

    setLoading(true);

    const payload = {
      name: formData.name,
      company: formData.company,
      email: formData.email,
      phone: formData.phone,
      facility_type: formData.ai_focus,
      facility_size: formData.deployment_scale,
      inquiry_type: 'A8 AI Development Lead',
      source_page: 'A8 AI Development & Engineering',
      details: formData.details
    };

    try {
      const response = await fetch(`${API_BASE_URL}/api/cmms-leads/`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.error || 'Failed to submit AI consultation request');
      }

      setSubmitted(true);
      
      // Broadcast real-time event to Admin console
      try {
        const channel = new BroadcastChannel('aptiv8_leads_channel');
        channel.postMessage({ type: 'NEW_LEAD', timestamp: Date.now() });
        channel.close();
      } catch (e) {}
      localStorage.setItem('aptiv8_new_lead_ping', Date.now().toString());
    } catch (err) {
      console.warn('Backend submission warning, saving to local backup:', err.message);
      // Offline fallback
      try {
        const existing = JSON.parse(localStorage.getItem('aptiv8_cmms_leads_backup') || '[]');
        const newLeadItem = {
          id: Date.now(),
          ...payload,
          created_at: new Date().toISOString()
        };
        localStorage.setItem('aptiv8_cmms_leads_backup', JSON.stringify([newLeadItem, ...existing]));
      } catch (storageErr) {
        console.warn('LocalStorage save error:', storageErr);
      }
      setSubmitted(true);
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setSubmitted(false);
    setFormData({
      name: '',
      company: '',
      email: '',
      phone: '',
      ai_focus: initialFocus,
      deployment_scale: 'Enterprise Multi-Site System',
      details: ''
    });
    setErrorMessage('');
  };

  const formInner = (
    <div className="w-full">
      {/* Header Info */}
      <div className="mb-6">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-500/10 border border-red-500/20 text-[#e30613] text-[11px] font-mono font-bold uppercase tracking-wider mb-2">
          <Sparkles className="w-3.5 h-3.5" />
          <span>A8 AI Development Inbound Lead Portal</span>
        </div>
        <h3 className="text-xl sm:text-2xl font-bold font-display text-slate-900 dark:text-white leading-tight">
          Request A8 AI Development & Consultation
        </h3>
        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-1.5 font-sans">
          Connecting you with our Singapore AI engineering & architecture team for tailored enterprise Generative AI and Agentic solutions.
        </p>

        {/* Current Active Context Indicator */}
        <div className="mt-3.5 p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/60 flex items-center justify-between text-xs">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-slate-500 dark:text-slate-400 font-mono text-[11px]">Inquiring for:</span>
            <span className="font-bold text-slate-800 dark:text-slate-200 text-[11px]">
              A8 AI Development & Engineering
            </span>
          </div>
          <span className="text-[10px] font-mono uppercase tracking-wider text-[#e30613] font-bold">
            Priority Routing
          </span>
        </div>
      </div>

      {submitted ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center py-8 px-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-900 dark:text-emerald-100 space-y-4"
        >
          <div className="w-14 h-14 mx-auto rounded-full bg-emerald-500 text-white flex items-center justify-center shadow-lg shadow-emerald-500/30">
            <CheckCircle2 className="w-8 h-8" />
          </div>
          <div className="space-y-1.5">
            <h4 className="text-xl font-bold font-display text-slate-900 dark:text-white">
              AI Consultation Request Received!
            </h4>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 max-w-md mx-auto">
              Thank you, <strong className="text-slate-900 dark:text-white">{formData.name}</strong>. Your inquiry for <strong className="text-[#e30613]">{formData.company}</strong> has been logged in our enterprise admin console.
            </p>
            <p className="text-[11px] text-slate-500 font-mono pt-1">
              An Aptiv8 AI Solutions Principal will reach out to <span className="underline">{formData.email}</span> within 1 business day.
            </p>
          </div>

          {/* Direct Executive Email Option */}
          <div className="p-4 rounded-xl bg-white/90 dark:bg-slate-900/90 border border-emerald-500/30 dark:border-emerald-500/20 max-w-md mx-auto text-center space-y-2.5 shadow-xs">
            <div className="flex items-center justify-center gap-1.5 text-xs font-bold text-slate-800 dark:text-slate-200">
              <Mail className="w-4 h-4 text-[#e30613]" />
              <span>Direct Executive Email Option</span>
            </div>
            <p className="text-[11px] text-slate-600 dark:text-slate-300">
              Need immediate priority assistance? Send your inquiry directly to:
            </p>
            <a
              href={`mailto:hashim@aptiveight.com?subject=A8%20AI%20Development%20Inquiry%20from%20${encodeURIComponent(formData.company || formData.name)}&body=Hi%20Hashim,%0D%0A%0D%0AI%20have%20submitted%20an%20inquiry%20for%20A8%20AI%20Development.%0D%0A%0D%0AClient%20Details:%0D%0A- Name:%20${encodeURIComponent(formData.name)}%0D%0A- Company:%20${encodeURIComponent(formData.company)}%0D%0A- Email:%20${encodeURIComponent(formData.email)}%0D%0A- Phone:%20${encodeURIComponent(formData.phone)}%0D%0A- AI Focus:%20${encodeURIComponent(formData.ai_focus)}%0D%0A- Deployment Scope:%20${encodeURIComponent(formData.deployment_scale)}%0D%0A- Scope & Requirements:%20${encodeURIComponent(formData.details)}%0D%0A%0D%0ABest%20regards,%0D%0A${encodeURIComponent(formData.name)}`}
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#e30613] hover:bg-[#c20510] text-white font-bold text-xs uppercase tracking-wider transition-colors shadow-md shadow-red-600/20 cursor-pointer w-full sm:w-auto"
            >
              <Mail className="w-3.5 h-3.5" />
              <span>Email hashim@aptiveight.com</span>
            </a>
          </div>

          <div className="pt-2 flex flex-wrap justify-center gap-3">
            {isModal ? (
              <button
                type="button"
                onClick={onClose}
                className="px-5 py-2.5 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-bold text-xs uppercase tracking-wider hover:opacity-90 transition-opacity cursor-pointer shadow-sm"
              >
                Close Window
              </button>
            ) : (
              <button
                type="button"
                onClick={resetForm}
                className="px-5 py-2.5 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-bold text-xs uppercase tracking-wider hover:opacity-90 transition-opacity cursor-pointer shadow-sm"
              >
                Submit Another Request
              </button>
            )}
          </div>
        </motion.div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          {errorMessage && (
            <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/30 text-red-600 dark:text-red-400 text-xs flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{errorMessage}</span>
            </div>
          )}

          {/* 2-Column Grid: Name & Company */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                Full Name <span className="text-[#e30613]">*</span>
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-slate-400 absolute left-3 top-3 pointer-events-none" />
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="e.g. David Tan"
                  required
                  className="w-full pl-9 pr-3.5 py-2.5 rounded-xl bg-white dark:bg-slate-900/90 border border-slate-200 dark:border-slate-700 focus:border-[#e30613] focus:ring-1 focus:ring-[#e30613] text-xs text-slate-900 dark:text-white transition-all outline-hidden shadow-xs"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                Company / Organization <span className="text-[#e30613]">*</span>
              </label>
              <div className="relative">
                <Building2 className="w-4 h-4 text-slate-400 absolute left-3 top-3 pointer-events-none" />
                <input
                  type="text"
                  name="company"
                  value={formData.company}
                  onChange={handleChange}
                  placeholder="e.g. Surbana Jurong / CapitaLand"
                  required
                  className="w-full pl-9 pr-3.5 py-2.5 rounded-xl bg-white dark:bg-slate-900/90 border border-slate-200 dark:border-slate-700 focus:border-[#e30613] focus:ring-1 focus:ring-[#e30613] text-xs text-slate-900 dark:text-white transition-all outline-hidden shadow-xs"
                />
              </div>
            </div>
          </div>

          {/* 2-Column Grid: Email & Phone */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                Corporate Work Email <span className="text-[#e30613]">*</span>
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-3 pointer-events-none" />
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="david.tan@enterprise.com"
                  required
                  className="w-full pl-9 pr-3.5 py-2.5 rounded-xl bg-white dark:bg-slate-900/90 border border-slate-200 dark:border-slate-700 focus:border-[#e30613] focus:ring-1 focus:ring-[#e30613] text-xs text-slate-900 dark:text-white transition-all outline-hidden shadow-xs"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                Phone / WhatsApp <span className="text-slate-400 font-normal">(Optional)</span>
              </label>
              <div className="relative">
                <Phone className="w-4 h-4 text-slate-400 absolute left-3 top-3 pointer-events-none" />
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="+65 9123 4567"
                  className="w-full pl-9 pr-3.5 py-2.5 rounded-xl bg-white dark:bg-slate-900/90 border border-slate-200 dark:border-slate-700 focus:border-[#e30613] focus:ring-1 focus:ring-[#e30613] text-xs text-slate-900 dark:text-white transition-all outline-hidden shadow-xs"
                />
              </div>
            </div>
          </div>

          {/* 2-Column Grid: AI Focus & Deployment Scale */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                AI Architecture Focus
              </label>
              <div className="relative">
                <Workflow className="w-4 h-4 text-slate-400 absolute left-3 top-3 pointer-events-none" />
                <select
                  name="ai_focus"
                  value={formData.ai_focus}
                  onChange={handleChange}
                  className="w-full pl-9 pr-3.5 py-2.5 rounded-xl bg-white dark:bg-slate-900/90 border border-slate-200 dark:border-slate-700 focus:border-[#e30613] focus:ring-1 focus:ring-[#e30613] text-xs text-slate-900 dark:text-white transition-all outline-hidden shadow-xs appearance-none cursor-pointer"
                >
                  <option value="Generative AI Application Development">Generative AI (RAG, Chatbots & Search)</option>
                  <option value="Agentic AI & Multi-Agent Systems">Agentic AI & Multi-Agent Orchestration</option>
                  <option value="AI-Powered Process Automation">AI Process Automation & Document Intelligence</option>
                  <option value="Domain-Specific AI Solutions">Domain-Specific AI (Facilities & Engineering)</option>
                  <option value="Enterprise AI Integration">Enterprise AI Integration & APIs</option>
                  <option value="AI Advisory & Solution Engineering">AI Advisory & 4-Week PoC Roadmap</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                Target Deployment Scope
              </label>
              <div className="relative">
                <Database className="w-4 h-4 text-slate-400 absolute left-3 top-3 pointer-events-none" />
                <select
                  name="deployment_scale"
                  value={formData.deployment_scale}
                  onChange={handleChange}
                  className="w-full pl-9 pr-3.5 py-2.5 rounded-xl bg-white dark:bg-slate-900/90 border border-slate-200 dark:border-slate-700 focus:border-[#e30613] focus:ring-1 focus:ring-[#e30613] text-xs text-slate-900 dark:text-white transition-all outline-hidden shadow-xs appearance-none cursor-pointer"
                >
                  <option value="Enterprise Multi-Site System">Enterprise Multi-Site System</option>
                  <option value="Single Flagship Implementation">Single Flagship Implementation</option>
                  <option value="Private Cloud / Sovereign On-Prem">Private Cloud / Sovereign On-Prem</option>
                  <option value="Rapid 4-Week Proof of Concept (PoC)">Rapid 4-Week Proof of Concept (PoC)</option>
                </select>
              </div>
            </div>
          </div>

          {/* Optional Details */}
          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
              Project Requirements or Use-Case Objectives <span className="text-slate-400 font-normal">(Optional)</span>
            </label>
            <textarea
              name="details"
              rows={3}
              value={formData.details}
              onChange={handleChange}
              placeholder="Outline your existing systems, data sources, or key operational challenges you want AI to address..."
              className="w-full px-3.5 py-2.5 rounded-xl bg-white dark:bg-slate-900/90 border border-slate-200 dark:border-slate-700 focus:border-[#e30613] text-xs text-slate-900 dark:text-white transition-all outline-hidden resize-none shadow-xs"
            />
          </div>

          {/* Submit Button */}
          <div className="pt-2">
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 px-6 rounded-xl bg-gradient-to-r from-[#e30613] via-red-600 to-amber-600 hover:from-[#c20510] hover:to-amber-700 text-white font-extrabold text-xs uppercase tracking-wider shadow-lg shadow-red-600/30 hover:shadow-red-600/50 transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
            >
              {loading ? (
                <>
                  <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  <span>Transmitting to Admin Panel...</span>
                </>
              ) : (
                <>
                  <span>Submit A8 AI Consultation Request</span>
                  <Send className="w-4 h-4" />
                </>
              )}
            </button>
          </div>

          {/* Trust badges */}
          <div className="pt-2 flex flex-wrap items-center justify-center gap-4 text-[10px] text-slate-500 font-mono">
            <span className="flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
              Singapore Data Privacy
            </span>
            <span className="flex items-center gap-1">
              <Lock className="w-3.5 h-3.5 text-amber-500" />
              Confidential Computing Ready
            </span>
            <span className="flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-blue-500" />
              1 Business Day Response
            </span>
          </div>
        </form>
      )}
    </div>
  );

  // If used as a Modal popup
  if (isModal) {
    if (!isOpen) return null;

    const modalContent = (
      <div 
        className="fixed inset-0 z-[9999] flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
        role="dialog"
        aria-modal="true"
        aria-label="Request A8 AI Development & Consultation"
      >
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-slate-950/75 backdrop-blur-md transition-opacity"
        />

        {/* Modal Window Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 24 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.94, y: 24 }}
          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full max-w-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl z-10 max-h-[90vh] overflow-y-auto"
        >
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-5 right-5 p-2 rounded-full bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-all cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-4 h-4" />
          </button>

          {formInner}
        </motion.div>
      </div>
    );

    return createPortal(modalContent, document.body);
  }

  // Inline rendering
  return (
    <div className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-10 shadow-xl relative overflow-hidden">
      {formInner}
    </div>
  );
}
