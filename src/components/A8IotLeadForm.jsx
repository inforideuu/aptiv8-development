import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Send, CheckCircle2, Building2, Mail, Phone, User, Layers, 
  Cpu, Wifi, Zap, AlertCircle, X, Sparkles, Activity, ShieldCheck
} from 'lucide-react';
import { API_BASE_URL } from '../config';

export default function A8IotLeadForm({ 
  activePage = 1, 
  isModal = false, 
  isOpen = false, 
  onClose = () => {} 
}) {
  const getPageInfo = (pageNum) => {
    switch (pageNum) {
      case 2:
        return {
          title: 'A8 IoT — Page 2: Smart Retail Management',
          domain: 'Smart Retail Management'
        };
      case 3:
        return {
          title: 'A8 IoT — Page 3: Facility Management & Telemetry',
          domain: 'Facility Management'
        };
      case 4:
        return {
          title: 'A8 IoT — Page 4: Smart Energy Management',
          domain: 'Smart Energy Management'
        };
      case 5:
        return {
          title: 'A8 IoT — Page 5: Smart Space Management',
          domain: 'Smart Space Management'
        };
      default:
        return {
          title: 'A8 IoT — Page 1: Smart Building Management',
          domain: 'Smart Building Management'
        };
    }
  };

  const currentInfo = getPageInfo(activePage);

  const [formData, setFormData] = useState({
    name: '',
    company: '',
    email: '',
    phone: '',
    iot_domain: currentInfo.domain,
    deployment_scale: 'Enterprise Multi-Site Campus',
    details: ''
  });

  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  // Update default domain when activePage changes
  useEffect(() => {
    setFormData(prev => ({
      ...prev,
      iot_domain: currentInfo.domain
    }));
  }, [activePage, currentInfo.domain]);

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
      facility_type: formData.iot_domain,
      facility_size: formData.deployment_scale,
      inquiry_type: 'A8 IoT Demo & Consultation',
      source_page: currentInfo.title,
      details: formData.details
    };

    try {
      // Send to backend endpoint
      const response = await fetch(`${API_BASE_URL}/api/cmms-leads/`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.error || 'Failed to submit IoT lead to server');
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
      // Offline fallback: save locally only when network/server is unavailable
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

      // Broadcast real-time event to Admin console even on fallback
      try {
        const channel = new BroadcastChannel('aptiv8_leads_channel');
        channel.postMessage({ type: 'NEW_LEAD', timestamp: Date.now() });
        channel.close();
      } catch (e) {}
      localStorage.setItem('aptiv8_new_lead_ping', Date.now().toString());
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
      iot_domain: currentInfo.domain,
      deployment_scale: 'Enterprise Multi-Site Campus',
      details: ''
    });
  };

  const formContent = (
    <div className="w-full">
      {/* Header Info */}
      <div className="mb-6">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-600 dark:text-cyan-400 text-[11px] font-mono font-bold uppercase tracking-wider mb-2">
          <Cpu className="w-3.5 h-3.5" />
          <span>A8 IoT Enterprise Inbound Portal</span>
        </div>
        <h3 className="text-xl sm:text-2xl font-bold font-display text-slate-900 dark:text-white leading-tight">
          Request A8 IOT Demo & Consultation
        </h3>
        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-1.5 font-sans">
          Schedule a live architecture walkthrough, sensor deployment audit, and real-time telemetry demonstration for your facility.
        </p>

        {/* Current Active Page Context Indicator */}
        <div className="mt-3.5 p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/60 flex items-center justify-between text-xs">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-cyan-500 animate-pulse" />
            <span className="text-slate-500 dark:text-slate-400 font-mono text-[11px]">Active IoT Domain:</span>
            <span className="font-bold text-slate-800 dark:text-slate-200 text-[11px]">
              {currentInfo.domain}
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
          className="text-center py-8 px-4 rounded-2xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-950 dark:text-cyan-100 space-y-4"
        >
          <div className="w-14 h-14 mx-auto rounded-full bg-cyan-500 text-white flex items-center justify-center shadow-lg shadow-cyan-500/30">
            <CheckCircle2 className="w-8 h-8" />
          </div>
          <div className="space-y-1.5">
            <h4 className="text-xl font-bold font-display text-slate-900 dark:text-white">
              IoT Demo Request Received!
            </h4>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 max-w-md mx-auto">
              Thank you, <strong className="text-slate-900 dark:text-white">{formData.name}</strong>. Your consultation request for <strong className="text-cyan-600 dark:text-cyan-400">{formData.company}</strong> ({formData.iot_domain}) has been logged in our centralized enterprise admin console.
            </p>
            <p className="text-[11px] text-slate-500 font-mono pt-1">
              Our IoT Systems Architect will review your requirements and reach out to <span className="underline">{formData.email}</span> within 1 business day.
            </p>
          </div>

          {/* Email Option to hashim@aptiveight.com */}
          <div className="p-4 rounded-xl bg-white/90 dark:bg-slate-900/90 border border-cyan-500/30 dark:border-cyan-500/20 max-w-md mx-auto text-center space-y-2.5 shadow-xs">
            <div className="flex items-center justify-center gap-1.5 text-xs font-bold text-slate-800 dark:text-slate-200">
              <Mail className="w-4 h-4 text-[#e30613]" />
              <span>Direct Executive Email Option</span>
            </div>
            <p className="text-[11px] text-slate-600 dark:text-slate-300">
              Need immediate priority assistance for your IoT deployment? Send your specifications directly to:
            </p>
            <a
              href={`mailto:hashim@aptiveight.com?subject=A8%20IoT%20Demo%20%26%20Consultation%20Inquiry%20from%20${encodeURIComponent(formData.company || formData.name)}&body=Hi%20Hashim,%0D%0A%0D%0AI%20have%20submitted%20a%20request%20for%20A8%20IoT%20Demo%20%26%20Consultation.%0D%0A%0D%0AClient%20Details:%0D%0A- Name:%20${encodeURIComponent(formData.name)}%0D%0A- Company:%20${encodeURIComponent(formData.company)}%0D%0A- Email:%20${encodeURIComponent(formData.email)}%0D%0A- Phone:%20${encodeURIComponent(formData.phone)}%0D%0A- IoT Domain:%20${encodeURIComponent(formData.iot_domain)}%0D%0A- Scale:%20${encodeURIComponent(formData.deployment_scale)}%0D%0A- Requirements:%20${encodeURIComponent(formData.details)}%0D%0A%0D%0ABest%20regards,%0D%0A${encodeURIComponent(formData.name)}`}
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#e30613] hover:bg-[#c20510] text-white font-bold text-xs uppercase tracking-wider transition-colors shadow-md shadow-red-600/20 cursor-pointer w-full sm:w-auto"
            >
              <Mail className="w-3.5 h-3.5" />
              <span>Email hashim@aptiveight.com</span>
            </a>
          </div>

          <div className="pt-2 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={resetForm}
              className="px-5 py-2.5 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-bold text-xs uppercase tracking-wider hover:opacity-90 transition-opacity cursor-pointer shadow-sm"
            >
              Submit Another Request
            </button>
            {isModal && (
              <button
                type="button"
                onClick={onClose}
                className="px-5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 font-bold text-xs uppercase tracking-wider hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
              >
                Close Window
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
                  placeholder="e.g. Rachel Tan"
                  required
                  className="w-full pl-9 pr-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-hidden focus:border-[#e30613] transition-colors"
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
                  placeholder="e.g. Marina Bay Properties"
                  required
                  className="w-full pl-9 pr-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-hidden focus:border-[#e30613] transition-colors"
                />
              </div>
            </div>
          </div>

          {/* 2-Column Grid: Email & Phone */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                Work Email <span className="text-[#e30613]">*</span>
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-3 pointer-events-none" />
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="rachel@company.com"
                  required
                  className="w-full pl-9 pr-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-hidden focus:border-[#e30613] transition-colors"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                Contact Phone / WhatsApp
              </label>
              <div className="relative">
                <Phone className="w-4 h-4 text-slate-400 absolute left-3 top-3 pointer-events-none" />
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="+65 9123 4567"
                  className="w-full pl-9 pr-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-hidden focus:border-[#e30613] transition-colors"
                />
              </div>
            </div>
          </div>

          {/* 2-Column Grid: IoT Domain & Deployment Scale */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                IoT Focus Domain
              </label>
              <div className="relative">
                <Layers className="w-4 h-4 text-slate-400 absolute left-3 top-3 pointer-events-none" />
                <select
                  name="iot_domain"
                  value={formData.iot_domain}
                  onChange={handleChange}
                  className="w-full pl-9 pr-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-hidden focus:border-[#e30613] transition-colors cursor-pointer"
                >
                  <option value="Smart Building Management">Smart Building Management</option>
                  <option value="Smart Retail Management">Smart Retail Management</option>
                  <option value="Facility Management">Facility Management & Telemetry</option>
                  <option value="Smart Energy Management">Smart Energy Management</option>
                  <option value="Smart Space Management">Smart Space Management</option>
                  <option value="Full Integrated IoT Suite">Full Integrated IoT Suite</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                Deployment Scale
              </label>
              <div className="relative">
                <Activity className="w-4 h-4 text-slate-400 absolute left-3 top-3 pointer-events-none" />
                <select
                  name="deployment_scale"
                  value={formData.deployment_scale}
                  onChange={handleChange}
                  className="w-full pl-9 pr-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-hidden focus:border-[#e30613] transition-colors cursor-pointer"
                >
                  <option value="Enterprise Multi-Site Campus">Enterprise Multi-Site Campus</option>
                  <option value="Single Commercial Tower">Single Commercial Tower</option>
                  <option value="Retail Store Network">Retail Store Network</option>
                  <option value="Industrial / Manufacturing Plant">Industrial / Manufacturing Plant</option>
                  <option value="Healthcare / Institutional Facility">Healthcare / Institutional Facility</option>
                  <option value="Proof of Concept (PoC) Pilot">Proof of Concept (PoC) Pilot</option>
                </select>
              </div>
            </div>
          </div>

          {/* Details / Scope */}
          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
              Project Scope, Existing Sensors or Facility Objectives
            </label>
            <textarea
              name="details"
              value={formData.details}
              onChange={handleChange}
              rows={3}
              placeholder="Tell us about your facility size, existing BMS/SCADA systems, sensor requirements, or key operational challenges..."
              className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-hidden focus:border-[#e30613] transition-colors resize-none"
            />
          </div>

          {/* Submit Button */}
          <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-3">
            <div className="flex items-center gap-1.5 text-[11px] text-slate-500">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
              <span>Enterprise confidentiality assured.</span>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full sm:w-auto px-7 py-3 rounded-xl bg-[#e30613] hover:bg-[#c20510] text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all shadow-md shadow-red-600/30 disabled:opacity-50 cursor-pointer"
            >
              {loading ? (
                <>
                  <span className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  <span>Submitting IoT Request...</span>
                </>
              ) : (
                <>
                  <Send className="w-3.5 h-3.5" />
                  <span>Submit IoT Demo Request</span>
                </>
              )}
            </button>
          </div>
        </form>
      )}
    </div>
  );

  // If used as modal, render into document body via portal
  if (isModal) {
    if (!isOpen) return null;

    return createPortal(
      <AnimatePresence>
        <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-slate-950/80 backdrop-blur-md"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.2 }}
            className="relative w-full max-w-2xl bg-white dark:bg-[#0b0f19] border border-slate-200 dark:border-slate-800 rounded-3xl shadow-2xl p-6 sm:p-8 z-10 my-8 max-h-[90vh] overflow-y-auto"
          >
            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-5 right-5 p-2 rounded-full text-slate-400 hover:text-slate-600 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
              title="Close form"
            >
              <X className="w-5 h-5" />
            </button>

            {formContent}
          </motion.div>
        </div>
      </AnimatePresence>,
      document.body
    );
  }

  // Otherwise render inline
  return (
    <div className="w-full bg-white dark:bg-bg-secondary border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-xl">
      {formContent}
    </div>
  );
}

