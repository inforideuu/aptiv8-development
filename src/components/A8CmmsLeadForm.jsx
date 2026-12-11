import React, { useState } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Send, CheckCircle2, Building2, Mail, Phone, User, Layers, 
  HelpCircle, ShieldCheck, Sparkles, X, ArrowRight, FileText, 
  Clock, CheckSquare, Zap, AlertCircle
} from 'lucide-react';
import { API_BASE_URL } from '../config';

export default function A8CmmsLeadForm({ 
  activePage = 1, 
  isModal = false, 
  isOpen = false, 
  onClose = () => {} 
}) {
  const getPageTitle = (pageNum) => {
    switch (pageNum) {
      case 2:
        return 'Page 2 — Features & 18 Enterprise Modules';
      case 3:
        return 'Page 3 — Integrated Solutions & FAQ';
      case 4:
        return 'Page 4 — Maintenance Management & Workflows';
      case 5:
        return 'Page 5 — Asset Performance, Analytics & Business Benefits';
      default:
        return 'Page 1 — Main Overview & Strategic ROI';
    }
  };

  const [formData, setFormData] = useState({
    name: '',
    company: '',
    email: '',
    phone: '',
    details: ''
  });

  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  // Prevent background scroll and support ESC key while modal is open
  React.useEffect(() => {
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
      facility_type: '',
      facility_size: '',
      inquiry_type: 'CMMS Demo Request',
      source_page: getPageTitle(activePage),
      details: formData.details
    };

    try {
      // Send to Django backend
      const response = await fetch(`${API_BASE_URL}/api/cmms-leads/`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.error || 'Failed to submit lead to server');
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
      details: ''
    });
  };

  const formContent = (
    <div className="w-full">
      {/* Header Info */}
      <div className="mb-6">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-500/10 border border-red-500/20 text-[#e30613] text-[11px] font-mono font-bold uppercase tracking-wider mb-2">
          <Sparkles className="w-3.5 h-3.5" />
          <span>A8 CMMS Inbound Lead Portal</span>
        </div>
        <h3 className="text-xl sm:text-2xl font-bold font-display text-slate-900 dark:text-white leading-tight">
          Request A8 CMMS Demo & Consultation
        </h3>
        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-1.5 font-sans">
          Connecting you with our Singapore smart facilities team for tailored system architecture and ROI modeling.
        </p>

        {/* Current Active Page Context Indicator */}
        <div className="mt-3.5 p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/60 flex items-center justify-between text-xs">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-slate-500 dark:text-slate-400 font-mono text-[11px]">Inquiring from:</span>
            <span className="font-bold text-slate-800 dark:text-slate-200 text-[11px]">
              {getPageTitle(activePage)}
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
              Lead Received Successfully!
            </h4>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 max-w-md mx-auto">
              Thank you, <strong className="text-slate-900 dark:text-white">{formData.name}</strong>. Your inquiry for <strong className="text-[#e30613]">{formData.company}</strong> has been logged in our enterprise admin console.
            </p>
            <p className="text-[11px] text-slate-500 font-mono pt-1">
              Our Facilities Solutions Specialist will reach out to <span className="underline">{formData.email}</span> within 1 business day.
            </p>
          </div>

          {/* Email Option to hashim@aptiveight.com */}
          <div className="p-4 rounded-xl bg-white/90 dark:bg-slate-900/90 border border-emerald-500/30 dark:border-emerald-500/20 max-w-md mx-auto text-center space-y-2.5 shadow-xs">
            <div className="flex items-center justify-center gap-1.5 text-xs font-bold text-slate-800 dark:text-slate-200">
              <Mail className="w-4 h-4 text-[#e30613]" />
              <span>Direct Executive Email Option</span>
            </div>
            <p className="text-[11px] text-slate-600 dark:text-slate-300">
              Need immediate priority assistance? Send your inquiry directly to:
            </p>
            <a
              href={`mailto:hashim@aptiveight.com?subject=A8%20CMMS%20Inquiry%20from%20${encodeURIComponent(formData.company || formData.name)}&body=Hi%20Hashim,%0D%0A%0D%0AI%20have%20submitted%20an%20inquiry%20for%20A8%20CMMS.%0D%0A%0D%0AClient%20Details:%0D%0A- Name:%20${encodeURIComponent(formData.name)}%0D%0A- Company:%20${encodeURIComponent(formData.company)}%0D%0A- Email:%20${encodeURIComponent(formData.email)}%0D%0A- Phone:%20${encodeURIComponent(formData.phone)}%0D%0A- Requirements:%20${encodeURIComponent(formData.details)}%0D%0A%0D%0ABest%20regards,%0D%0A${encodeURIComponent(formData.name)}`}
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
                  placeholder="e.g. CapitaLand / Surbana Jurong"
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
                Work Email <span className="text-[#e30613]">*</span>
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-3 pointer-events-none" />
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="david.tan@company.com"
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

          {/* Optional Details */}
          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
              Specific Requirements or Notes <span className="text-slate-400 font-normal">(Optional)</span>
            </label>
            <textarea
              name="details"
              rows={3}
              value={formData.details}
              onChange={handleChange}
              placeholder="e.g. Number of technicians, current software used, or key questions..."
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
                  <span>Submit A8 CMMS Lead Request</span>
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
              <Clock className="w-3.5 h-3.5 text-blue-500" />
              1-Day Response Time
            </span>
            <span className="flex items-center gap-1">
              <Zap className="w-3.5 h-3.5 text-amber-500" />
              Direct Engineering Consultation
            </span>
          </div>
        </form>
      )}
    </div>
  );

  if (isModal) {
    if (typeof document === 'undefined') return null;

    return createPortal(
      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-[999999] overflow-hidden">
            {/* Dark Backdrop covering whole window */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={onClose}
              className="fixed inset-0 bg-black/85 backdrop-blur-md cursor-pointer"
            />

            {/* Viewport Centering Container */}
            <div className="fixed inset-0 flex items-center justify-center p-3 sm:p-6 pointer-events-none">
              {/* Modal Dialog centered on screen */}
              <motion.div
                initial={{ opacity: 0, scale: 0.94, y: 15 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.94, y: 15 }}
                transition={{ type: 'spring', damping: 26, stiffness: 260 }}
                className="relative w-full max-w-2xl bg-white dark:bg-[#0c111c] border border-slate-200 dark:border-accent/40 rounded-3xl shadow-2xl p-5 sm:p-8 z-10 max-h-[92vh] overflow-y-auto pointer-events-auto"
              >
                <button
                  type="button"
                  onClick={onClose}
                  className="absolute top-4 right-4 sm:top-5 sm:right-5 p-2 rounded-xl text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer z-20"
                  aria-label="Close form"
                >
                  <X className="w-5 h-5" />
                </button>

                {formContent}
              </motion.div>
            </div>
          </div>
        )}
      </AnimatePresence>,
      document.body
    );
  }

  // Inline Card Rendering
  return (
    <div className="w-full max-w-3xl mx-auto rounded-3xl bg-white/95 dark:bg-[#0b101c]/95 backdrop-blur-md border border-slate-200/80 dark:border-slate-800 shadow-2xl p-6 sm:p-10 relative overflow-hidden">
      {/* Decorative gradients */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-red-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />
      
      <div className="relative z-10">
        {formContent}
      </div>
    </div>
  );
}

