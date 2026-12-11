import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Calendar, Layers, Clock, Mail, Phone, Trash2, Plus, Save,
  Sparkles, RefreshCw, BarChart3, Database, ShieldAlert, Award,
  Lock, Eye, EyeOff, FileText, Users, Heart, Edit3, X, Play, Video,
  ChevronRight, ChevronDown, Network, User, Bell, Menu, Filter, LogOut,
  Building2, Download, ExternalLink, ShieldCheck, Volume2,
  Cpu, Wifi, Brain
} from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { productsList, projectsData, showcasesList } from '../data/websiteData';
import ThreeWireframe from '../components/ThreeWireframe';
import { API_BASE_URL } from '../config';

const moreLinks = [
  { name: 'Services Offered', href: '/services', desc: 'Enterprise IT, Cloud & Advisory Solutions' },
  { name: 'Co-Developed Projects', href: '/projects', desc: 'Joint Venture Technology & Innovation Highlights' },
  { name: 'Case Studies', href: '/case-studies', desc: 'Proven Client Digital Transformation Stories' },
  { name: 'Industries We Serve', href: '/industries', desc: 'Customized Vertical-Specific Deployments' },
  { name: 'Partners Ecosystem', href: '/partners', desc: 'Global Technology Alliances & Integrations' },
  { name: 'Resources & Insights', href: '/resources', desc: 'Whitepapers, Industry Articles & Technical Guides' },
];

const navLinks = [
  { name: 'Home', href: '/' },
  { name: 'About Us', href: '/about' },
  { name: 'A8 Product Suite', href: '/products' },
  {
    name: 'AI Powered Smart Integrated Facilities Management',
    href: '/a8-cmms',
    subPages: [
      {
        title: 'A8 CMMS',
        href: '/a8-cmms?page=1',
        desc: 'Computerized Maintenance Management System',
        pages: [
          { title: 'Page 1 — Main Overview', href: '/a8-cmms?page=1', desc: 'Basics, Mobile CMMS App & Strategic ROI' },
          { title: 'Page 2 — Features & Capabilities', href: '/a8-cmms?page=2', desc: '18 Enterprise CMMS Feature Modules' },
          { title: 'Page 3 — Integrated Solutions & FAQ', href: '/a8-cmms?page=3', desc: 'Integrated Solutions & Enterprise FAQ' },
        ]
      },
      { title: 'A8 IOT', href: '/a8-iot', desc: 'IoT & Condition-Based Monitoring Platform' },
      { title: 'A8 AI Development', href: '/a8-ai-development', desc: 'Frontier Industrial AI, PINNs & Agentic Swarms' }
    ]
  },
  { name: 'Book Consultation', href: '/contact' },
  {
    name: 'More',
    isMore: true,
    items: moreLinks
  },
  { name: 'Admin Console', href: '/admin' },
];

// Persistent AudioContext singleton so background notification chimes stay unlocked after first user interaction
let sharedAudioCtx = null;

const getSharedAudioContext = () => {
  const AudioContextClass = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextClass) return null;
  if (!sharedAudioCtx || sharedAudioCtx.state === 'closed') {
    sharedAudioCtx = new AudioContextClass();
  }
  return sharedAudioCtx;
};

// High-tech synthesized notification chime using Web Audio API
const playNotificationSound = async () => {
  try {
    const ctx = getSharedAudioContext();
    if (!ctx) return;
    if (ctx.state === 'suspended') {
      await ctx.resume();
    }
    const now = ctx.currentTime;

    // Primary Tone: D5 -> A5
    const osc1 = ctx.createOscillator();
    const gain1 = ctx.createGain();
    osc1.type = 'sine';
    osc1.frequency.setValueAtTime(587.33, now);
    osc1.frequency.exponentialRampToValueAtTime(880, now + 0.12);
    gain1.gain.setValueAtTime(0.2, now);
    gain1.gain.exponentialRampToValueAtTime(0.001, now + 0.35);
    osc1.connect(gain1);
    gain1.connect(ctx.destination);
    osc1.start(now);
    osc1.stop(now + 0.35);

    // Harmonic chime note: D6
    const osc2 = ctx.createOscillator();
    const gain2 = ctx.createGain();
    osc2.type = 'sine';
    osc2.frequency.setValueAtTime(1174.66, now + 0.12);
    gain2.gain.setValueAtTime(0.25, now + 0.12);
    gain2.gain.exponentialRampToValueAtTime(0.001, now + 0.55);
    osc2.connect(gain2);
    gain2.connect(ctx.destination);
    osc2.start(now + 0.12);
    osc2.stop(now + 0.55);
  } catch (err) {
    console.warn('Unable to play notification sound:', err);
  }
};

export default function AdminPage({ theme, toggleTheme }) {
  const location = useLocation();
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    return localStorage.getItem('isAdminAuthenticated') === 'true';
  });
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loginError, setLoginError] = useState('');
  const [isNavDrawerOpen, setIsNavDrawerOpen] = useState(false);
  const [navCmmsOpen, setNavCmmsOpen] = useState(true);
  const [navShowSubMenu, setNavShowSubMenu] = useState(false);
  const [navShowMoreMenu, setNavShowMoreMenu] = useState(false);

  const [bookings, setBookings] = useState([]);
  const [cmmsLeads, setCmmsLeads] = useState([]);
  const [leadSearchQuery, setLeadSearchQuery] = useState('');
  const [leadSourceFilter, setLeadSourceFilter] = useState('all');
  const lastLeadCountRef = useRef(null);

  // Unlock and keep persistent AudioContext active on first user interaction
  useEffect(() => {
    const unlockAudio = async () => {
      try {
        const ctx = getSharedAudioContext();
        if (ctx && ctx.state === 'suspended') {
          await ctx.resume();
        }
      } catch (e) { }
    };
    window.addEventListener('pointerdown', unlockAudio, { once: true });
    window.addEventListener('click', unlockAudio, { once: true });
    window.addEventListener('keydown', unlockAudio, { once: true });
    return () => {
      window.removeEventListener('pointerdown', unlockAudio);
      window.removeEventListener('click', unlockAudio);
      window.removeEventListener('keydown', unlockAudio);
    };
  }, []);

  // Bell & Filter States
  const [notifications, setNotifications] = useState([]);
  const [showNotifDropdown, setShowNotifDropdown] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [showSearch, setShowSearch] = useState(false);

  // CMS Content States
  const [overviews, setOverviews] = useState({
    overview: { title: '', paragraph_1: '', paragraph_2: '', paragraph_3: '' },
    challenges: { title: '', paragraph_1: '', paragraph_2: '', paragraph_3: '' },
    adaptability: { title: '', paragraph_1: '', paragraph_2: '', paragraph_3: '' }
  });
  const [timeline, setTimeline] = useState([]);
  const [missionVision, setMissionVision] = useState({ vision_text: '', mission_text: '' });
  const [stats, setStats] = useState([]);
  const [leadership, setLeadership] = useState([]);

  // Seperate page CMS arrays
  const [services, setServices] = useState([]);
  const [products, setProducts] = useState([]);
  const [showcases, setShowcases] = useState([]);
  const [projects, setProjects] = useState([]);
  const [caseStudies, setCaseStudies] = useState([]);
  const [partners, setPartners] = useState([]);
  const [resources, setResources] = useState([]);

  // Form states for inputs
  const [newEvent, setNewEvent] = useState({ year: '', title: '', description: '' });
  const [newStat, setNewStat] = useState({ label: '', value: '' });
  const [newLeader, setNewLeader] = useState({ name: '', role: '', bio: '', icon_name: 'Briefcase' });

  const [newService, setNewService] = useState({ service_id: '', title: '', badge: '', description: '', color: 'from-blue-500 to-cyan-500', image: '', highlights: '' });
  const [newProduct, setNewProduct] = useState({ product_id: '', title: '', category: 'Planning & Design', status: '', description: '', image: '' });
  const [newShowcase, setNewShowcase] = useState({ title: '', video: '', poster: '', category: '', description: '' });
  const [newProject, setNewProject] = useState({ project_id: '', title: '', category: 'Built Environment', status: '', description: '', client_industry: '', key_features: '', image: '' });
  const [newCaseStudy, setNewCaseStudy] = useState({ case_id: '', industry: '', title: '', problem: '', solution: '', implementation: '', results: '', impact: '', before: '', after: '', image: 'planning', video_url: '' });
  const [newPartner, setNewPartner] = useState({ title: '', description: '', partners: '' });
  const [newResource, setNewResource] = useState({ resource_id: '', title: '', category: 'Articles', summary: '', image: 'sustainability', date: '', trending: false, featured: false, read_time: '' });

  // Editing state indicators
  const [editingEventId, setEditingEventId] = useState(null);
  const [editingStatId, setEditingStatId] = useState(null);
  const [editingLeaderId, setEditingLeaderId] = useState(null);
  const [editingServiceId, setEditingServiceId] = useState(null);
  const [editingProductId, setEditingProductId] = useState(null);
  const [editingShowcaseId, setEditingShowcaseId] = useState(null);
  const [editingProjectId, setEditingProjectId] = useState(null);
  const [editingCaseStudyId, setEditingCaseStudyId] = useState(null);
  const [editingPartnerId, setEditingPartnerId] = useState(null);
  const [editingResourceId, setEditingResourceId] = useState(null);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalType, setModalType] = useState(''); // timeline | stat | leader | service | product | showcase | project | casestudy | partner | resource

  const openModal = (type) => {
    setModalType(type);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setModalType('');
    resetForms();
  };

  const resetForms = () => {
    setEditingEventId(null);
    setNewEvent({ year: '', title: '', description: '' });

    setEditingStatId(null);
    setNewStat({ label: '', value: '' });

    setEditingLeaderId(null);
    setNewLeader({ name: '', role: '', bio: '', icon_name: 'Briefcase' });

    setEditingServiceId(null);
    setNewService({ service_id: '', title: '', badge: '', description: '', color: 'from-blue-500 to-cyan-500', image: '', highlights: '' });

    setEditingProductId(null);
    setNewProduct({ product_id: '', title: '', category: 'Planning & Design', status: '', description: '', image: '' });

    setEditingShowcaseId(null);
    setNewShowcase({ title: '', video: '', poster: '', category: '', description: '' });

    setEditingProjectId(null);
    setNewProject({ project_id: '', title: '', category: 'Built Environment', status: '', description: '', client_industry: '', key_features: '', image: '' });

    setEditingCaseStudyId(null);
    setNewCaseStudy({ case_id: '', industry: '', title: '', problem: '', solution: '', implementation: '', results: '', impact: '', before: '', after: '', image: 'planning', video_url: '' });

    setEditingPartnerId(null);
    setNewPartner({ title: '', description: '', partners: '' });

    setEditingResourceId(null);
    setNewResource({ resource_id: '', title: '', category: 'Articles', summary: '', image: 'sustainability', date: '', trending: false, featured: false, read_time: '' });
  };

  const handleImageUpload = async (file, setterKey, stateSetter) => {
    if (!file) return;
    const formData = new FormData();
    formData.append('file', file);
    try {
      const response = await fetch(`${API_BASE_URL}/api/upload/`, {
        method: 'POST',
        body: formData
      });
      if (response.ok) {
        const data = await response.json();
        stateSetter(prev => ({ ...prev, [setterKey]: data.url }));
      } else {
        alert('Failed to upload image.');
      }
    } catch (err) {
      console.error(err);
      alert('Error uploading image.');
    }
  };

  const handleVideoUpload = async (file, setterKey, stateSetter) => {
    if (!file) return;
    const limit = 20 * 1024 * 1024; // 20MB limit
    if (file.size > limit) {
      alert('Video file size exceeds the 20MB limit.');
      return;
    }
    const formData = new FormData();
    formData.append('file', file);
    try {
      const response = await fetch(`${API_BASE_URL}/api/upload/`, {
        method: 'POST',
        body: formData
      });
      if (response.ok) {
        const data = await response.json();
        stateSetter(prev => ({ ...prev, [setterKey]: data.url }));
      } else {
        const errorData = await response.json();
        alert(errorData.error || 'Failed to upload video.');
      }
    } catch (err) {
      console.error(err);
      alert('Error uploading video.');
    }
  };

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Navigation tabs
  const [activeTab, setActiveTab] = useState('bookings'); // bookings | cms-editor
  const [cmsSubTab, setCmsSubTab] = useState('about'); // about | services | products | showcases | projects | casestudies | partners | resources

  const handleLogin = (e) => {
    e.preventDefault();
    if (username === 'aptiv8admin' && password === 'a8singapore') {
      setIsAuthenticated(true);
      localStorage.setItem('isAdminAuthenticated', 'true');
      setLoginError('');
      fetchData();
    } else {
      setLoginError('Invalid username or password.');
    }
  };

  const fetchData = async (isSilent = false, forceSound = false) => {
    if (!isSilent) setLoading(true);
    setError(null);
    try {
      const adminRes = await fetch(`${API_BASE_URL}/api/admin-data/`);
      if (adminRes.ok) {
        const adminData = await adminRes.json();
        const list = adminData.bookings || [];
        setBookings(list);

        let serverLeads = adminData.cmms_leads || [];

        // Clean up and synchronize offline backups without creating duplicates
        try {
          const localBackups = JSON.parse(localStorage.getItem('aptiv8_cmms_leads_backup') || '[]');
          if (serverLeads.length > 0 && localBackups.length > 0) {
            const serverEmails = new Set(serverLeads.map(l => (l.email || '').toLowerCase().trim()));
            const serverPhones = new Set(serverLeads.map(l => (l.phone || '').trim()));
            // Keep only local records that truly never reached the server
            const unSynced = localBackups.filter(l =>
              (!l.email || !serverEmails.has(l.email.toLowerCase().trim())) &&
              (!l.phone || !serverPhones.has(l.phone.trim()))
            );
            localStorage.setItem('aptiv8_cmms_leads_backup', JSON.stringify(unSynced));
            serverLeads = [...serverLeads, ...unSynced];
          } else if (serverLeads.length === 0 && localBackups.length > 0) {
            serverLeads = [...localBackups];
          }
        } catch (e) {
          console.warn('Error syncing CMMS leads backup:', e);
        }

        // Deduplicate leads by unique ID and unique email+company signature
        const seenIds = new Set();
        const seenSignatures = new Set();
        const deduplicatedLeads = [];
        for (const lead of serverLeads) {
          const signature = `${(lead.email || '').toLowerCase().trim()}|${(lead.company || '').toLowerCase().trim()}|${(lead.phone || '').trim()}`;
          if (!seenIds.has(lead.id) && !seenSignatures.has(signature)) {
            seenIds.add(lead.id);
            seenSignatures.add(signature);
            deduplicatedLeads.push(lead);
          }
        }
        setCmmsLeads(deduplicatedLeads);

        // Dynamically build notifications from BOTH cmms_leads and bookings
        const savedCleared = localStorage.getItem('clearedNotificationIds');
        const clearedIds = savedCleared ? JSON.parse(savedCleared) : [];

        const cmmsNotifs = deduplicatedLeads.map((l) => {
          const isIot = (l.inquiry_type || '').toLowerCase().includes('iot') || (l.source_page || '').toLowerCase().includes('iot');
          return {
            id: `cmms-${l.id}`,
            category: isIot ? 'iot' : 'cmms',
            title: isIot ? 'A8 IoT Demo & Consultation' : 'A8 CMMS Demo Request',
            text: `${l.company || l.name || 'New Client'} requested ${isIot ? 'an A8 IoT' : 'an A8 CMMS'} Consultation`,
            subText: `${l.name} • ${l.facility_type || l.source_page || ''} • ${l.email || l.phone || ''}`,
            time: l.created_at ? new Date(l.created_at).toLocaleString() : 'Recently',
            timestamp: l.created_at ? new Date(l.created_at).getTime() : Date.now(),
            tab: 'cmms-leads'
          };
        });

        const bookingNotifs = list.map((b) => ({
          id: `booking-${b.id}`,
          category: 'booking',
          title: 'Consultation Booking',
          text: `New consultation request from ${b.company}`,
          subText: `${b.service || 'Advisory'} • ${b.email || ''}`,
          time: b.date ? `${b.date} • ${b.time}` : 'Recently',
          timestamp: b.date ? new Date(b.date).getTime() : 0,
          tab: 'bookings'
        }));

        const combinedNotifs = [...cmmsNotifs, ...bookingNotifs]
          .sort((a, b) => b.timestamp - a.timestamp)
          .filter(n => !clearedIds.includes(n.id));

        setNotifications(combinedNotifs);

        // Sound trigger on new lead/booking detection
        const currentTotal = deduplicatedLeads.length + list.length;
        if (forceSound || (lastLeadCountRef.current !== null && currentTotal > lastLeadCountRef.current)) {
          playNotificationSound();
        }
        lastLeadCountRef.current = currentTotal;
      }

      // Fetch About content
      const aboutRes = await fetch(`${API_BASE_URL}/api/about/`);
      if (aboutRes.ok) {
        const aboutData = await aboutRes.json();
        const ovData = {
          overview: { title: '', paragraph_1: '', paragraph_2: '', paragraph_3: '' },
          challenges: { title: '', paragraph_1: '', paragraph_2: '', paragraph_3: '' },
          adaptability: { title: '', paragraph_1: '', paragraph_2: '', paragraph_3: '' }
        };
        (aboutData.overview || []).forEach(item => {
          if (ovData[item.block_key]) ovData[item.block_key] = item;
        });
        setOverviews(ovData);
        setTimeline(aboutData.timeline || []);
        if (aboutData.mission_vision) setMissionVision(aboutData.mission_vision);
        setStats(aboutData.stats || []);
        setLeadership(aboutData.leadership || []);
      }

      // Fetch dynamic CMS data
      const cmsRes = await fetch(`${API_BASE_URL}/api/cms/`);
      if (cmsRes.ok) {
        const cmsData = await cmsRes.json();
        setServices(cmsData.services || []);
        setProducts(cmsData.products || []);
        setShowcases(cmsData.showcases || []);
        setProjects(cmsData.projects || []);
        setCaseStudies(cmsData.case_studies || []);
        setPartners(cmsData.partners || []);
        setResources(cmsData.resources || []);
      }

    } catch (err) {
      if (!isSilent) setError('Cannot connect to Django backend. Make sure it is running on port 8000.');
    } finally {
      if (!isSilent) setLoading(false);
    }
  };

  useEffect(() => {
    if (!isAuthenticated) return;

    // Initial fetch
    fetchData();

    // 1. Polling every 7 seconds for silent updates
    const pollInterval = setInterval(() => {
      fetchData(true);
    }, 7000);

    // 2. BroadcastChannel for instant cross-tab sound & sync
    let channel;
    try {
      channel = new BroadcastChannel('aptiv8_leads_channel');
      channel.onmessage = (event) => {
        if (event.data?.type === 'NEW_LEAD') {
          fetchData(true, true);
        }
      };
    } catch (e) { }

    // 3. Storage event fallback
    const handleStorageEvent = (e) => {
      if (e.key === 'aptiv8_new_lead_ping') {
        fetchData(true, true);
      }
    };
    window.addEventListener('storage', handleStorageEvent);

    // 4. Tab focus
    const handleFocus = () => {
      fetchData(true);
    };
    window.addEventListener('focus', handleFocus);

    return () => {
      clearInterval(pollInterval);
      if (channel) channel.close();
      window.removeEventListener('storage', handleStorageEvent);
      window.removeEventListener('focus', handleFocus);
    };
  }, [isAuthenticated]);

  // Actions for Bookings
  const handleDeleteBooking = async (id) => {
    if (!window.confirm('Are you sure you want to delete this booking?')) return;
    try {
      const response = await fetch(`${API_BASE_URL}/api/bookings/${id}/`, { method: 'DELETE' });
      if (response.ok) {
        setBookings(prev => prev.filter(b => b.id !== id));
        setNotifications(prev => prev.filter(n => n.id !== `booking-${id}`));
      }
    } catch (err) { console.error(err); }
  };

  // Actions for Unified AI-Powered Facilities Management Leads (IoT + CMMS)
  const handleDeleteCmmsLead = async (id) => {
    if (!window.confirm('Are you sure you want to delete this lead?')) return;
    try {
      await fetch(`${API_BASE_URL}/api/cmms-leads/${id}/`, { method: 'DELETE' });
    } catch (err) { console.error(err); }
    setCmmsLeads(prev => prev.filter(l => l.id !== id));
    setNotifications(prev => prev.filter(n => n.id !== `cmms-${id}`));
    try {
      const existing = JSON.parse(localStorage.getItem('aptiv8_cmms_leads_backup') || '[]');
      localStorage.setItem('aptiv8_cmms_leads_backup', JSON.stringify(existing.filter(l => l.id !== id)));
    } catch (e) { }
  };

  const handleExportCmmsLeadsCsv = () => {
    if (cmmsLeads.length === 0) {
      alert('No leads available to export.');
      return;
    }

    // Explicit text formatting to completely avoid Excel ##### column-width error
    const formatCsvDate = (dateVal) => {
      if (!dateVal) return '""';
      const d = new Date(dateVal);
      if (isNaN(d.getTime())) return `"${dateVal}"`;
      const yyyy = d.getFullYear();
      const mm = String(d.getMonth() + 1).padStart(2, '0');
      const dd = String(d.getDate()).padStart(2, '0');
      let hours = d.getHours();
      const ampm = hours >= 12 ? 'PM' : 'AM';
      hours = hours % 12 || 12;
      const min = String(d.getMinutes()).padStart(2, '0');
      // Using ="YYYY-MM-DD hh:mm AM" forces Excel to display exact text without ##### width error
      return `="${yyyy}-${mm}-${dd} ${hours}:${min} ${ampm}"`;
    };

    const headers = ['ID', 'Origin Type', 'Date/Time', 'Name', 'Company', 'Email', 'Phone', 'Domain / Facility Type', 'Deployment Scale', 'Inquiry Type', 'Source Page', 'Requirements'];
    const rows = cmmsLeads.map(l => {
      const isIot = (l.inquiry_type || '').toLowerCase().includes('iot') || (l.source_page || '').toLowerCase().includes('iot');
      return [
        l.id,
        isIot ? '"A8 IoT"' : '"A8 CMMS"',
        formatCsvDate(l.created_at),
        `"${(l.name || '').replace(/"/g, '""')}"`,
        `"${(l.company || '').replace(/"/g, '""')}"`,
        `"${(l.email || '').replace(/"/g, '""')}"`,
        `"${(l.phone || '').replace(/"/g, '""')}"`,
        `"${(l.facility_type || '').replace(/"/g, '""')}"`,
        `"${(l.facility_size || '').replace(/"/g, '""')}"`,
        `"${(l.inquiry_type || (isIot ? 'A8 IoT Demo & Consultation' : 'CMMS Demo Request')).replace(/"/g, '""')}"`,
        `"${(l.source_page || '').replace(/"/g, '""')}"`,
        `"${(l.details || '').replace(/"/g, '""')}"`
      ];
    });

    // UTF-8 Byte Order Mark (\uFEFF) ensures Excel renders all characters and columns without format glitch
    const bom = '\uFEFF';
    const csvContent = bom + [headers.join(','), ...rows.map(e => e.join(','))].join('\r\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `AI_Integrated_FM_Leads_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  // Company Overview Action
  const handleSaveOverview = async (blockKey) => {
    try {
      const block = overviews[blockKey];
      const response = await fetch(`${API_BASE_URL}/api/about/overview/`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ block_key: blockKey, ...block })
      });
      if (response.ok) alert(`${blockKey.toUpperCase()} overview section saved!`);
    } catch (err) { console.error(err); }
  };

  // Timeline Actions
  const handleAddTimeline = async (e) => {
    e.preventDefault();
    try {
      const payload = editingEventId ? { id: editingEventId, ...newEvent } : newEvent;
      const response = await fetch(`${API_BASE_URL}/api/about/timeline/`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      if (response.ok) {
        const saved = await response.json();
        if (editingEventId) {
          setTimeline(prev => prev.map(item => item.id === editingEventId ? saved : item).sort((a, b) => a.year.localeCompare(b.year)));
        } else {
          setTimeline(prev => [...prev, saved].sort((a, b) => a.year.localeCompare(b.year)));
        }
        closeModal();
      }
    } catch (err) { console.error(err); }
  };

  const handleDeleteTimeline = async (id) => {
    if (!window.confirm('Delete this event?')) return;
    try {
      const response = await fetch(`${API_BASE_URL}/api/about/timeline/${id}/`, { method: 'DELETE' });
      if (response.ok) {
        setTimeline(prev => prev.filter(i => i.id !== id));
        if (editingEventId === id) setEditingEventId(null);
      }
    } catch (err) { console.error(err); }
  };

  // Mission & Vision Action
  const handleSaveMissionVision = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch(`${API_BASE_URL}/api/about/mission-vision/`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(missionVision)
      });
      if (response.ok) alert('Mission & Vision updated!');
    } catch (err) { console.error(err); }
  };

  // Stat Card Actions
  const handleAddStat = async (e) => {
    e.preventDefault();
    try {
      const payload = editingStatId ? { id: editingStatId, ...newStat } : newStat;
      const response = await fetch(`${API_BASE_URL}/api/about/stats/`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      if (response.ok) {
        const saved = await response.json();
        if (editingStatId) {
          setStats(prev => prev.map(i => i.id === editingStatId ? saved : i));
        } else {
          setStats(prev => [...prev, saved]);
        }
        closeModal();
      }
    } catch (err) { console.error(err); }
  };

  const handleDeleteStat = async (id) => {
    if (!window.confirm('Delete this stat?')) return;
    try {
      const response = await fetch(`${API_BASE_URL}/api/about/stats/${id}/`, { method: 'DELETE' });
      if (response.ok) setStats(prev => prev.filter(i => i.id !== id));
    } catch (err) { console.error(err); }
  };

  // Leadership Actions
  const handleAddLeader = async (e) => {
    e.preventDefault();
    try {
      const payload = editingLeaderId ? { id: editingLeaderId, ...newLeader } : newLeader;
      const response = await fetch(`${API_BASE_URL}/api/about/leadership/`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      if (response.ok) {
        const saved = await response.json();
        if (editingLeaderId) {
          setLeadership(prev => prev.map(i => i.id === editingLeaderId ? saved : i));
        } else {
          setLeadership(prev => [...prev, saved]);
        }
        closeModal();
      }
    } catch (err) { console.error(err); }
  };

  const handleDeleteLeader = async (id) => {
    if (!window.confirm('Delete member?')) return;
    try {
      const response = await fetch(`${API_BASE_URL}/api/about/leadership/${id}/`, { method: 'DELETE' });
      if (response.ok) setLeadership(prev => prev.filter(i => i.id !== id));
    } catch (err) { console.error(err); }
  };

  // Service Actions
  const handleSaveService = async (e) => {
    e.preventDefault();
    try {
      const payload = editingServiceId ? { id: editingServiceId, ...newService } : newService;
      const response = await fetch(`${API_BASE_URL}/api/cms/services/`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      if (response.ok) {
        alert('Service saved successfully!');
        fetchData();
        closeModal();
      }
    } catch (err) { console.error(err); }
  };

  const handleDeleteService = async (id) => {
    if (!window.confirm('Delete this service?')) return;
    try {
      const response = await fetch(`${API_BASE_URL}/api/cms/services/${id}/`, { method: 'DELETE' });
      if (response.ok) setServices(prev => prev.filter(i => i.id !== id));
    } catch (err) { console.error(err); }
  };

  // Product Actions
  const handleSaveProduct = async (e) => {
    e.preventDefault();
    try {
      const payload = editingProductId ? { id: editingProductId, ...newProduct } : newProduct;
      const response = await fetch(`${API_BASE_URL}/api/cms/products/`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      if (response.ok) {
        alert('Product saved successfully!');
        fetchData();
        closeModal();
      }
    } catch (err) { console.error(err); }
  };

  const handleDeleteProduct = async (id) => {
    if (!window.confirm('Delete this product?')) return;
    try {
      const response = await fetch(`${API_BASE_URL}/api/cms/products/${id}/`, { method: 'DELETE' });
      if (response.ok) setProducts(prev => prev.filter(i => i.id !== id));
    } catch (err) { console.error(err); }
  };

  // Showcase Actions
  const handleSaveShowcase = async (e) => {
    e.preventDefault();
    try {
      const payload = editingShowcaseId ? { id: editingShowcaseId, ...newShowcase } : newShowcase;
      const response = await fetch(`${API_BASE_URL}/api/cms/showcases/`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      if (response.ok) {
        alert('Showcase saved successfully!');
        fetchData();
        closeModal();
      }
    } catch (err) { console.error(err); }
  };

  const handleDeleteShowcase = async (id) => {
    if (!window.confirm('Delete this showcase?')) return;
    try {
      const response = await fetch(`${API_BASE_URL}/api/cms/showcases/${id}/`, { method: 'DELETE' });
      if (response.ok) setShowcases(prev => prev.filter(i => i.id !== id));
    } catch (err) { console.error(err); }
  };

  // Project Actions
  const handleSaveProject = async (e) => {
    e.preventDefault();
    try {
      const payload = editingProjectId ? { id: editingProjectId, ...newProject } : newProject;
      const response = await fetch(`${API_BASE_URL}/api/cms/projects/`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      if (response.ok) {
        alert('Project saved successfully!');
        fetchData();
        closeModal();
      }
    } catch (err) { console.error(err); }
  };

  const handleDeleteProject = async (id) => {
    if (!window.confirm('Delete this project?')) return;
    try {
      const response = await fetch(`${API_BASE_URL}/api/cms/projects/${id}/`, { method: 'DELETE' });
      if (response.ok) setProjects(prev => prev.filter(i => i.id !== id));
    } catch (err) { console.error(err); }
  };

  // Case Study Actions
  const handleSaveCaseStudy = async (e) => {
    e.preventDefault();
    try {
      const payload = editingCaseStudyId ? { id: editingCaseStudyId, ...newCaseStudy } : newCaseStudy;
      const response = await fetch(`${API_BASE_URL}/api/cms/casestudies/`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      if (response.ok) {
        alert('Case Study saved successfully!');
        fetchData();
        closeModal();
      }
    } catch (err) { console.error(err); }
  };

  const handleDeleteCaseStudy = async (id) => {
    if (!window.confirm('Delete this case study?')) return;
    try {
      const response = await fetch(`${API_BASE_URL}/api/cms/casestudies/${id}/`, { method: 'DELETE' });
      if (response.ok) setCaseStudies(prev => prev.filter(i => i.id !== id));
    } catch (err) { console.error(err); }
  };

  // Partner Actions
  const handleSavePartner = async (e) => {
    e.preventDefault();
    try {
      const payload = editingPartnerId ? { id: editingPartnerId, ...newPartner } : newPartner;
      const response = await fetch(`${API_BASE_URL}/api/cms/partners/`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      if (response.ok) {
        alert('Partner category saved successfully!');
        fetchData();
        closeModal();
      }
    } catch (err) { console.error(err); }
  };

  const handleDeletePartner = async (id) => {
    if (!window.confirm('Delete this partner category?')) return;
    try {
      const response = await fetch(`${API_BASE_URL}/api/cms/partners/${id}/`, { method: 'DELETE' });
      if (response.ok) setPartners(prev => prev.filter(i => i.id !== id));
    } catch (err) { console.error(err); }
  };

  // Resource Actions
  const handleSaveResource = async (e) => {
    e.preventDefault();
    try {
      const payload = editingResourceId ? { id: editingResourceId, ...newResource } : newResource;
      const response = await fetch(`${API_BASE_URL}/api/cms/resources/`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      if (response.ok) {
        alert('Resource saved successfully!');
        fetchData();
        closeModal();
      }
    } catch (err) { console.error(err); }
  };

  const handleDeleteResource = async (id) => {
    if (!window.confirm('Delete this resource?')) return;
    try {
      const response = await fetch(`${API_BASE_URL}/api/cms/resources/${id}/`, { method: 'DELETE' });
      if (response.ok) setResources(prev => prev.filter(i => i.id !== id));
    } catch (err) { console.error(err); }
  };

  // Render Login Page
  if (!isAuthenticated) {
    return (
      <div
        className="min-h-screen flex items-center justify-center px-4 py-24 relative overflow-hidden bg-cover bg-center"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1600&q=80')" }}
      >
        <div className="absolute inset-0 bg-slate-950/75 z-0 pointer-events-none" />

        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ type: "spring", stiffness: 100, damping: 15 }}
          whileHover={{ rotateX: 6, rotateY: -6, scale: 1.015 }}
          style={{ transformStyle: 'preserve-3d', perspective: '1000px' }}
          className="w-full max-w-md bg-white/90 backdrop-blur-md border border-accent/30 rounded-[32px] p-8 md:p-10 shadow-2xl relative z-10 hover:shadow-[0_20px_50px_rgba(239,68,68,0.3)] hover:border-accent transition-all duration-500"
        >
          <div className="text-center mb-8">
            <div className="inline-flex p-3 bg-accent/5 border border-accent/20 text-accent rounded-2xl mb-4">
              <Lock className="h-6 w-6" />
            </div>
            <h2 className="text-2xl font-bold font-display text-slate-900 leading-tight">Admin Authentication</h2>
            <p className="text-xs text-slate-500 mt-1">Access the A8 secure backend logs portal</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <label className="block text-xs font-mono font-bold uppercase tracking-wider text-slate-700 mb-2">Username</label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
                className="w-full px-5 py-3 rounded-2xl border border-slate-200 bg-white/80 text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-accent/40 focus:border-accent text-sm transition-all"
                placeholder="Enter admin username"
              />
            </div>

            <div>
              <label className="block text-xs font-mono font-bold uppercase tracking-wider text-slate-700 mb-2">Password</label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="w-full px-5 py-3 rounded-2xl border border-slate-200 bg-white/80 text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-accent/40 focus:border-accent text-sm transition-all"
                  placeholder="Enter secure password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors"
                >
                  {showPassword ? <EyeOff className="h-4.5 w-4.5" /> : <Eye className="h-4.5 w-4.5" />}
                </button>
              </div>
            </div>

            {loginError && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-xs text-accent font-semibold bg-accent/5 p-3.5 rounded-xl border border-accent/20"
              >
                {loginError}
              </motion.div>
            )}

            <button
              type="submit"
              className="w-full py-4 bg-accent text-white rounded-2xl font-semibold hover:bg-accent-hover transition-colors shadow-lg hover:shadow-[0_10px_25px_rgba(239,68,68,0.25)] flex items-center justify-center gap-2 cursor-pointer"
            >
              Sign In <Sparkles className="h-4 w-4" />
            </button>
          </form>
        </motion.div>
      </div>
    );
  }

  const mergedProducts = (() => {
    const map = {};
    productsList.forEach(p => {
      map[p.id] = { id: p.id, product_id: p.id, title: p.title, category: p.category, status: p.status, description: p.description, image: p.image };
    });
    products.forEach(p => {
      map[p.product_id] = p;
    });
    return Object.values(map).filter(p => p.title !== '__DELETED__');
  })();

  const mergedProjects = (() => {
    const map = {};
    projectsData.forEach(p => {
      map[p.id] = { id: p.id, project_id: p.id, title: p.title, category: p.category, status: p.status, description: p.description, client_industry: p.clientIndustry, key_features: p.keyFeatures, image: p.image };
    });
    projects.forEach(p => {
      map[p.project_id] = p;
    });
    return Object.values(map).filter(p => p.title !== '__DELETED__');
  })();

  const mergedShowcases = (() => {
    const map = {};
    showcasesList.forEach(s => {
      map[s.title] = { id: s.id || s.title, title: s.title, video: s.video, poster: s.poster, category: s.category, description: s.description };
    });
    showcases.forEach(s => {
      map[s.title] = s;
    });
    return Object.values(map).filter(s => s.video !== '__DELETED__' && s.title !== '__DELETED__');
  })();

  return (
    <div className="admin-panel admin-panel-bg min-h-screen text-slate-800 flex flex-col md:flex-row relative overflow-hidden pt-0">

      {/* SIDEBAR NAVIGATION */}
      <aside className="w-full md:w-80 bg-gradient-to-b from-[#0e131f] via-[#080b12] to-black border-r border-[#1e293b]/50 p-6 flex flex-col justify-between shrink-0 z-10 shadow-xl relative overflow-hidden">
        {/* Ambient glow red graphics at top and bottom */}
        <div className="absolute top-0 left-0 w-full h-32 bg-[radial-gradient(circle_at_top_left,rgba(227,6,19,0.15),transparent_60%)] pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-full h-32 bg-[radial-gradient(circle_at_bottom_left,rgba(227,6,19,0.12),transparent_60%)] pointer-events-none" />

        <div className="flex flex-col gap-8 relative z-10">
          <div className="pb-6 border-b border-slate-800/40">
            {/* Logo and Subtitle */}
            <div className="flex flex-col mb-4">
              <img src="/logo.png" alt="Aptiv8 logo" className="h-10 w-max object-contain mb-1" />
              <span className="text-[10px] uppercase tracking-[0.25em] text-[#e30613] font-bold block ml-1 font-mono">DIGITALISE IT</span>
            </div>

            {/* Pulsing Command Console Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#111827]/80 border border-slate-800 text-[9px] font-semibold text-slate-300 uppercase font-mono tracking-wider shadow-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-red-600 animate-pulse shrink-0" />
              APTIV8 COMMAND CONSOLE
            </div>

            <h2 className="text-xl font-bold font-display text-white mt-5 leading-tight">Admin Dashboard</h2>
            <p className="text-[10px] text-slate-400 mt-1.5 flex items-center gap-1.5">
              Live Database Synchronization
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse shrink-0" />
              <span className="text-emerald-500 font-bold">Live</span>
            </p>
          </div>

          {/* Navigation Items */}
          <nav className="flex flex-col gap-2.5">
            <button
              onClick={() => setActiveTab('cmms-leads')}
              className={`flex items-center justify-between px-4 py-3.5 rounded-2xl text-sm font-semibold transition-all duration-300 cursor-pointer ${activeTab === 'cmms-leads'
                ? 'bg-gradient-to-r from-[#e30613] to-red-600 text-white shadow-lg shadow-red-600/30'
                : 'text-slate-400 hover:text-white hover:bg-white/5'
                }`}
            >
              <div className="flex items-center gap-3">
                <ShieldCheck className="h-5 w-5 shrink-0 text-red-400" />
                <div className="flex flex-col text-left">
                  <span className="font-bold text-xs sm:text-[13px] leading-tight">AI Powered SIFM lead</span>
                  <span className="text-[10px] text-slate-400 font-mono mt-0.5">
                    {cmmsLeads.length} Unified Inbound Inquiries
                  </span>
                </div>
              </div>
              {activeTab === 'cmms-leads' ? (
                <ChevronRight className="h-4 w-4 shrink-0" />
              ) : (
                <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse shrink-0" />
              )}
            </button>

            <button
              onClick={() => setActiveTab('bookings')}
              className={`flex items-center justify-between px-5 py-4 rounded-2xl text-sm font-semibold transition-all duration-300 cursor-pointer ${activeTab === 'bookings'
                ? 'bg-accent text-white shadow-lg shadow-accent/20'
                : 'text-slate-400 hover:text-white hover:bg-white/5'
                }`}
            >
              <div className="flex items-center gap-3.5">
                <Calendar className="h-5 w-5 shrink-0" />
                <span>Consultations ({bookings.length})</span>
              </div>
              {activeTab === 'bookings' && <ChevronRight className="h-4 w-4" />}
            </button>

            <button
              onClick={() => setActiveTab('cms-editor')}
              className={`flex items-center justify-between px-5 py-4 rounded-2xl text-sm font-semibold transition-all duration-300 cursor-pointer ${activeTab === 'cms-editor'
                ? 'bg-accent text-white shadow-lg shadow-accent/20'
                : 'text-slate-400 hover:text-white hover:bg-white/5'
                }`}
            >
              <div className="flex items-center gap-3.5">
                <Edit3 className="h-5 w-5 shrink-0" />
                <span>Page Contents CMS</span>
              </div>
              {activeTab === 'cms-editor' && <ChevronRight className="h-4 w-4 text-slate-500" />}
            </button>
          </nav>
        </div>

        {/* City Skyline SVG Silhouette Faintly at the bottom */}
        <div className="relative z-10 mt-auto pt-6 border-t border-slate-800/40 flex flex-col gap-4">
          <div className="w-full opacity-10 pointer-events-none absolute bottom-[100px] left-0 right-0 px-4">
            <svg viewBox="0 0 100 30" className="w-full h-auto text-white fill-current">
              <path d="M0,30 L5,30 L5,20 L8,20 L8,30 L12,30 L12,15 L18,15 L18,30 L22,30 L22,10 L30,10 L30,30 L35,30 L35,5 L42,5 L42,30 L45,30 L45,18 L50,18 L50,30 L55,30 L55,12 L60,12 L60,30 L65,30 L65,8 L70,8 L70,30 L75,30 L75,15 L82,15 L82,30 L85,30 L85,5 L92,5 L92,30 L100,30 Z" />
            </svg>
          </div>

          <button
            onClick={fetchData}
            className="flex items-center justify-center gap-2 w-full py-3.5 rounded-2xl border border-slate-800 hover:border-accent bg-[#0e1626]/80 hover:bg-accent/5 font-semibold text-xs uppercase tracking-wider font-mono text-slate-300 hover:text-accent transition-all duration-300 cursor-pointer shadow-md"
          >
            <RefreshCw className={`h-4.5 w-4.5 ${loading ? 'animate-spin' : ''}`} />
            Refresh Data
          </button>
          <div className="text-[10px] text-slate-500 font-mono text-center flex items-center justify-center gap-1.5">
            Database Status: <span className="text-emerald-500 font-bold">ONLINE</span>
          </div>
          <button
            onClick={() => {
              setIsAuthenticated(false);
              localStorage.removeItem('isAdminAuthenticated');
            }}
            className="flex items-center justify-center gap-2 w-full py-2.5 rounded-xl border border-dashed border-slate-800 hover:border-red-500/50 bg-[#0e1626]/20 hover:bg-red-500/5 text-slate-400 hover:text-red-400 text-xs font-semibold transition-all duration-300 cursor-pointer relative z-10"
          >
            <LogOut className="h-4 w-4" />
            Sign Out
          </button>
        </div>
      </aside>

      {/* MAIN CONTENT AREA */}
      <main className="flex-grow flex flex-col min-h-screen overflow-y-auto max-h-screen relative bg-[#f8fafc] dark:bg-[#080b11]">
        {/* Top Header Bar */}
        <header className="h-20 border-b border-slate-200/60 dark:border-slate-800/40 px-8 flex items-center justify-between bg-white/50 dark:bg-bg-secondary/40 backdrop-blur-md sticky top-0 z-30 shrink-0">
          <div className="flex items-center gap-4">
            <button className="p-2.5 rounded-full border border-slate-200 dark:border-slate-800 bg-white dark:bg-bg-secondary text-slate-600 dark:text-slate-300 shadow-xs cursor-pointer hover:border-accent transition-colors">
              <Menu className="h-4.5 w-4.5" />
            </button>
          </div>

          <div className="flex items-center gap-4">


            {/* Theme Toggle (Capsule shape) */}
            <div
              onClick={toggleTheme}
              className="flex items-center justify-between bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-full px-2 py-1 cursor-pointer transition-all w-16 h-8 relative"
            >
              <span className="text-xs">🌙</span>
              <span className="text-xs">☀️</span>
              <motion.div
                className="w-6 h-6 rounded-full bg-white dark:bg-bg-secondary shadow-md flex items-center justify-center absolute"
                layout
                animate={{ left: theme === 'dark' ? 4 : 32 }}
                transition={{ type: 'spring', stiffness: 500, damping: 30 }}
              />
            </div>

            {/* Notification Bell */}
            <div className="relative">
              <button
                onClick={() => setShowNotifDropdown(!showNotifDropdown)}
                className="p-2.5 rounded-full border border-slate-200 dark:border-slate-800 bg-white dark:bg-bg-secondary text-slate-600 dark:text-slate-300 shadow-xs relative cursor-pointer hover:border-accent transition-colors"
                title="View Notifications"
              >
                <Bell className="h-4.5 w-4.5" />
                {notifications.length > 0 && (
                  <span className="absolute -top-1 -right-1 w-4.5 h-4.5 rounded-full bg-red-600 text-[9px] font-bold text-white flex items-center justify-center border border-white animate-pulse">
                    {notifications.length}
                  </span>
                )}
              </button>

              <AnimatePresence>
                {showNotifDropdown && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    className="absolute right-0 mt-2.5 w-84 max-w-[90vw] bg-white dark:bg-bg-secondary border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xl p-4 z-50 text-slate-800 dark:text-slate-100"
                  >
                    <div className="flex justify-between items-center border-b border-slate-100 dark:border-slate-800/80 pb-2 mb-2">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold font-display">Notifications</span>
                        <span className="px-1.5 py-0.5 rounded-full bg-red-100 dark:bg-red-950/60 text-[#e30613] text-[10px] font-bold font-mono">
                          {notifications.length}
                        </span>
                      </div>

                      <div className="flex items-center gap-2">
                        {/* Notification sound button */}
                        <button
                          onClick={playNotificationSound}
                          className="p-1 rounded-md text-slate-400 hover:text-accent hover:bg-slate-100 dark:hover:bg-slate-850 transition-colors cursor-pointer"
                          title="Play notification chime sound"
                        >
                          <Volume2 className="h-3.5 w-3.5 text-accent" />
                        </button>

                        {notifications.length > 0 && (
                          <button
                            onClick={() => {
                              const savedCleared = localStorage.getItem('clearedNotificationIds');
                              const existingCleared = savedCleared ? JSON.parse(savedCleared) : [];
                              const newCleared = [...existingCleared, ...notifications.map(n => n.id)];
                              localStorage.setItem('clearedNotificationIds', JSON.stringify(newCleared));
                              setNotifications([]);
                            }}
                            className="text-[10px] text-accent hover:underline font-semibold cursor-pointer"
                          >
                            Clear All
                          </button>
                        )}
                      </div>
                    </div>
                    {notifications.length === 0 ? (
                      <div className="text-center py-6 text-xs text-slate-400 space-y-1">
                        <Bell className="w-5 h-5 mx-auto text-slate-300 dark:text-slate-600 mb-1" />
                        <p className="font-semibold text-slate-600 dark:text-slate-300">No new notifications</p>
                        <p className="text-[10px] text-slate-400">Inbound CMMS demo requests and bookings will appear here.</p>
                      </div>
                    ) : (
                      <div className="space-y-2 max-h-72 overflow-y-auto pr-1">
                        {notifications.map(n => (
                          <div
                            key={n.id}
                            onClick={() => {
                              if (n.tab) setActiveTab(n.tab);
                              setShowNotifDropdown(false);
                            }}
                            className="p-2.5 bg-slate-50 hover:bg-slate-100/80 dark:bg-bg-tertiary/40 dark:hover:bg-bg-tertiary/80 rounded-xl text-xs flex flex-col gap-1 border border-slate-100 dark:border-slate-800/40 cursor-pointer transition-colors"
                          >
                            <div className="flex items-center justify-between">
                              <span className="font-bold text-slate-800 dark:text-white flex items-center gap-1.5">
                                <span className={`w-1.5 h-1.5 rounded-full ${n.category === 'iot' ? 'bg-cyan-500' : n.category === 'cmms' ? 'bg-[#e30613]' : 'bg-blue-500'}`} />
                                {n.title}
                              </span>
                              <span className="text-[9px] text-slate-400 font-mono">{n.time}</span>
                            </div>
                            <span className="text-slate-700 dark:text-slate-200 text-[11px] font-medium">{n.text}</span>
                            {n.subText && (
                              <span className="text-[10px] text-slate-400 font-sans">{n.subText}</span>
                            )}
                          </div>
                        ))}
                      </div>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Menu Dropdown */}
            <button
              onClick={() => setIsNavDrawerOpen(true)}
              className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-accent hover:bg-accent-hover text-white text-xs font-bold uppercase transition-colors shadow-sm cursor-pointer"
            >
              <span>MENU</span>
              <Menu className="h-4 w-4" />
            </button>
          </div>
        </header>

        {/* Content Container */}
        <div className="p-6 md:p-12 flex-grow space-y-8 max-w-7xl w-full mx-auto">
          {loading ? (
            <div className="flex flex-col items-center justify-center py-24 text-slate-400 font-mono text-sm gap-3">
              <RefreshCw className="h-8 w-8 animate-spin text-accent" />
              <span>Fetching secure database records...</span>
            </div>
          ) : (
            <AnimatePresence mode="wait">

              {/* BOOKINGS VIEW */}
              {activeTab === 'bookings' && (
                <motion.div
                  key="bookings"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  className="space-y-6 relative"
                >
                  {/* Interactive 3D Wireframe Grid Background */}
                  <ThreeWireframe theme={theme} />

                  <div className="flex justify-between items-start border-b border-slate-200/60 dark:border-slate-800/40 pb-6 mb-8 relative">
                    {/* wavy vector lines backdrop */}
                    <div className="absolute top-0 right-0 w-64 h-20 opacity-10 pointer-events-none">
                      <svg viewBox="0 0 100 20" className="w-full h-full text-slate-400 fill-none stroke-current stroke-1">
                        <path d="M0,10 Q25,0 50,10 T100,10" />
                        <path d="M0,15 Q25,5 50,15 T100,15" />
                      </svg>
                    </div>
                    <div>
                      <h3 className="text-3xl md:text-4xl font-bold font-display text-slate-900 dark:text-white leading-tight">Consultation Bookings</h3>
                      <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">Manage and view consultation requests seamlessly.</p>
                      <div className="w-16 h-1 bg-red-500 mt-4 rounded-full" />
                    </div>
                    <button
                      onClick={() => setShowSearch(!showSearch)}
                      className={`p-3 rounded-xl border transition-all cursor-pointer relative z-10 ${showSearch
                        ? 'bg-accent/15 border-accent text-accent shadow-inner'
                        : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-bg-secondary text-slate-600 dark:text-slate-300 shadow-xs hover:border-accent'
                        }`}
                    >
                      <Filter className="h-4.5 w-4.5" />
                    </button>
                  </div>

                  {showSearch && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      className="mb-6 relative z-10"
                    >
                      <input
                        type="text"
                        placeholder="Search bookings by representative, email, company, date or time..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full px-4 py-3 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-bg-secondary text-slate-800 dark:text-slate-100 text-sm focus:outline-none focus:border-accent shadow-md"
                        autoFocus
                      />
                    </motion.div>
                  )}

                  {(() => {
                    const filteredBookings = bookings.filter(b => {
                      const q = searchQuery.toLowerCase();
                      return (
                        b.name.toLowerCase().includes(q) ||
                        b.company.toLowerCase().includes(q) ||
                        b.email.toLowerCase().includes(q) ||
                        b.phone.toLowerCase().includes(q) ||
                        (b.date && b.date.toLowerCase().includes(q)) ||
                        (b.time && b.time.toLowerCase().includes(q))
                      );
                    });

                    return (
                      <div className="grid grid-cols-1 gap-5 relative z-10">
                        {filteredBookings.length === 0 ? (
                          <div className="text-center py-16 bg-white/80 dark:bg-bg-secondary/80 backdrop-blur-md border border-slate-200 dark:border-slate-800 rounded-3xl text-slate-400 relative z-10 space-y-3">
                            <Calendar className="w-10 h-10 mx-auto text-slate-300 dark:text-slate-600" />
                            <p className="text-sm font-semibold">No consultation bookings found matching current query.</p>
                            <p className="text-xs text-slate-400">Bookings submitted from the consultation scheduler will appear here.</p>
                          </div>
                        ) : (
                          filteredBookings.map((booking) => (
                            <div
                              key={booking.id}
                              className="w-full p-6 bg-white/95 dark:bg-bg-secondary/95 border border-slate-200/80 dark:border-slate-800 rounded-3xl shadow-lg hover:shadow-xl transition-all duration-300 space-y-4 relative overflow-hidden"
                            >
                              {/* Top Bar of Card */}
                              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 dark:border-slate-800 pb-3.5">
                                <div className="flex items-center gap-2.5">
                                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-mono font-bold uppercase tracking-wider border bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/30">
                                    <Calendar className="w-3 h-3" />
                                    <span>Consultation Booking</span>
                                  </span>

                                  <span className="text-[10px] font-mono text-slate-400 flex items-center gap-1">
                                    <Clock className="w-3 h-3" />
                                    {booking.date ? `${booking.date} • ${booking.time || ''}` : 'Scheduled Session'}
                                  </span>
                                </div>

                                <button
                                  onClick={() => handleDeleteBooking(booking.id)}
                                  className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-400 hover:text-red-600 hover:border-red-500/40 hover:bg-red-500/10 transition-all cursor-pointer"
                                  title="Delete booking"
                                >
                                  <Trash2 className="w-4 h-4" />
                                </button>
                              </div>

                              {/* Company & Representative */}
                              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                                <div>
                                  <h4 className="text-xl sm:text-2xl font-bold font-display text-slate-900 dark:text-white">
                                    {booking.company}
                                  </h4>
                                  <div className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-300 mt-0.5">
                                    <User className="w-3.5 h-3.5 text-slate-400" />
                                    <span className="font-semibold">{booking.name}</span>
                                    {booking.service && (
                                      <>
                                        <span className="text-slate-300 dark:text-slate-700">•</span>
                                        <span className="text-amber-600 dark:text-amber-400 font-mono text-[11px] font-bold">{booking.service}</span>
                                      </>
                                    )}
                                  </div>
                                </div>
                              </div>

                              {/* Details Grid - Clean 3-column layout */}
                              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-100 dark:border-slate-800/80 text-xs">
                                <div>
                                  <span className="text-[10px] font-mono text-slate-400 block uppercase font-bold">Email Address</span>
                                  <a href={`mailto:${booking.email}`} className="font-semibold text-slate-800 dark:text-slate-200 hover:text-amber-500 transition-colors truncate block">
                                    {booking.email}
                                  </a>
                                </div>

                                <div>
                                  <span className="text-[10px] font-mono text-slate-400 block uppercase font-bold">Phone / WhatsApp</span>
                                  {booking.phone ? (
                                    <a href={`tel:${booking.phone}`} className="font-semibold text-slate-800 dark:text-slate-200 hover:text-amber-500 transition-colors block">
                                      {booking.phone}
                                    </a>
                                  ) : (
                                    <span className="text-slate-400 italic">Not provided</span>
                                  )}
                                </div>

                                <div>
                                  <span className="text-[10px] font-mono text-slate-400 block uppercase font-bold">Consultation Slot</span>
                                  <span className="font-semibold text-slate-800 dark:text-slate-200 block truncate">
                                    {booking.date ? `${booking.date} (${booking.time || 'TBD'})` : 'To be confirmed'}
                                  </span>
                                </div>
                              </div>

                              {/* Requirements / Notes */}
                              {booking.details && (
                                <div className="p-3.5 rounded-2xl bg-amber-50/60 dark:bg-amber-950/20 border border-amber-200/50 dark:border-amber-900/30 text-xs">
                                  <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-amber-700 dark:text-amber-400 block mb-1">
                                    Consultation Scope / Client Notes:
                                  </span>
                                  <p className="text-slate-700 dark:text-slate-300 font-sans leading-relaxed">
                                    "{booking.details}"
                                  </p>
                                </div>
                              )}

                              {/* Card Actions */}
                              <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                                <span className="text-[11px] text-slate-400 font-mono">
                                  Booking ID: <strong className="text-slate-600 dark:text-slate-300 font-bold">#{booking.id}</strong>
                                </span>

                                <div className="flex items-center gap-2">
                                  <a
                                    href={`mailto:${booking.email}?subject=Aptiv8%20Consultation%20Confirmation%20for%20${encodeURIComponent(booking.company)}&body=Hi%20${encodeURIComponent(booking.name)},%0D%0A%0D%0AThank%20you%20for%20booking%20a%20consultation%20with%20Aptiv8.%20We%20confirm%20your%20session%20on%20${encodeURIComponent(booking.date || '')}%20at%20${encodeURIComponent(booking.time || '')}.%0D%0A%0D%0ABest%20regards,%0D%0AAptiv8%20Advisory%20Team`}
                                    className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-bold text-xs flex items-center gap-1.5 transition-colors cursor-pointer shadow-xs"
                                  >
                                    <Mail className="w-3.5 h-3.5" />
                                    <span>Email Client</span>
                                  </a>
                                  {booking.phone && (
                                    <a
                                      href={`https://wa.me/${(booking.phone || '').replace(/[^0-9]/g, '')}`}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className="px-4 py-2 rounded-xl border border-emerald-500/40 text-emerald-600 dark:text-emerald-400 hover:bg-emerald-500/10 font-bold text-xs flex items-center gap-1.5 transition-colors cursor-pointer"
                                    >
                                      <Phone className="w-3.5 h-3.5" />
                                      <span>WhatsApp</span>
                                    </a>
                                  )}
                                </div>
                              </div>
                            </div>
                          ))
                        )}
                      </div>
                    );
                  })()}
                </motion.div>
              )}

              {/* DEDICATED AI POWERED SMART INTEGRATED FACILITIES MANAGEMENT LEADS VIEW */}
              {activeTab === 'cmms-leads' && (
                <motion.div
                  key="cmms-leads"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  className="space-y-6 relative"
                >
                  <ThreeWireframe theme={theme} />

                  {/* Header */}
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200/60 dark:border-slate-800/40 pb-6 mb-6 relative">
                    <div>
                      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-500/10 border border-red-500/20 text-[#e30613] text-[10px] font-mono font-bold uppercase tracking-wider mb-2">
                        <Sparkles className="w-3 h-3" />
                        <span>Unified Inbound Intelligence</span>
                      </div>
                      <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold font-display text-slate-900 dark:text-white leading-tight">
                        AI Powered SIFM lead
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1 max-w-3xl">
                        Unified inbound consultation pipeline capturing A8 IoT (Smart Building, Retail, Facility, Energy, Space) and A8 CMMS enterprise inquiries in one centralized command center.
                      </p>
                      <div className="w-20 h-1 bg-gradient-to-r from-red-600 via-cyan-500 to-amber-500 mt-3 rounded-full" />
                    </div>

                    <div className="flex items-center gap-3 relative z-10 shrink-0">
                      <button
                        onClick={handleExportCmmsLeadsCsv}
                        className="px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-bg-secondary hover:border-emerald-500 text-slate-700 dark:text-slate-200 hover:text-emerald-500 text-xs font-bold transition-all flex items-center gap-2 shadow-xs cursor-pointer"
                        title="Download CSV spreadsheet of all unified leads"
                      >
                        <Download className="w-4 h-4 text-emerald-500" />
                        <span>Export CSV</span>
                      </button>

                      <button
                        onClick={fetchData}
                        className="p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-bg-secondary hover:border-accent text-slate-600 dark:text-slate-300 hover:text-accent transition-all cursor-pointer shadow-xs"
                        title="Refresh leads"
                      >
                        <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
                      </button>
                    </div>
                  </div>

                  {/* Summary KPI Cards */}
                  {(() => {
                    const iotLeadsCount = cmmsLeads.filter(l => (l.inquiry_type || '').toLowerCase().includes('iot') || (l.source_page || '').toLowerCase().includes('iot')).length;
                    const cmmsLeadsCount = cmmsLeads.length - iotLeadsCount;
                    const directContactCount = cmmsLeads.filter(l => Boolean(l.phone && l.email)).length;

                    return (
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 relative z-10">
                        <div className="p-4 rounded-2xl bg-white/90 dark:bg-bg-secondary/90 border border-slate-200/80 dark:border-slate-800 shadow-sm backdrop-blur-xs">
                          <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400 font-bold block">
                            Total Unified Leads
                          </span>
                          <div className="text-2xl sm:text-3xl font-black font-display text-slate-900 dark:text-white mt-1">
                            {cmmsLeads.length}
                          </div>
                          <span className="text-[10px] text-emerald-500 font-semibold flex items-center gap-1 mt-1">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                            Live Synchronized
                          </span>
                        </div>

                        <div className="p-4 rounded-2xl bg-white/90 dark:bg-bg-secondary/90 border border-slate-200/80 dark:border-slate-800 shadow-sm backdrop-blur-xs">
                          <span className="text-[10px] font-mono uppercase tracking-wider text-[#e30613] font-bold block">
                            A8 CMMS Inbound Leads
                          </span>
                          <div className="text-2xl sm:text-3xl font-black font-display text-slate-900 dark:text-white mt-1">
                            {cmmsLeadsCount}
                          </div>
                          <span className="text-[10px] text-slate-400 font-sans mt-1 block">
                            Maintenance, Assets & Work Orders
                          </span>
                        </div>

                        <div className="p-4 rounded-2xl bg-white/90 dark:bg-bg-secondary/90 border border-slate-200/80 dark:border-slate-800 shadow-sm backdrop-blur-xs">
                          <span className="text-[10px] font-mono uppercase tracking-wider text-cyan-600 dark:text-cyan-400 font-bold block">
                            A8 IoT Consultations
                          </span>
                          <div className="text-2xl sm:text-3xl font-black font-display text-slate-900 dark:text-white mt-1">
                            {iotLeadsCount}
                          </div>
                          <span className="text-[10px] text-slate-400 font-sans mt-1 block">
                            Smart Building, Energy, Retail & Space
                          </span>
                        </div>

                        <div className="p-4 rounded-2xl bg-white/90 dark:bg-bg-secondary/90 border border-slate-200/80 dark:border-slate-800 shadow-sm backdrop-blur-xs">
                          <span className="text-[10px] font-mono uppercase tracking-wider text-amber-500 font-bold block">
                            Direct Contact Verified
                          </span>
                          <div className="text-2xl sm:text-3xl font-black font-display text-slate-900 dark:text-white mt-1">
                            {directContactCount}
                          </div>
                          <span className="text-[10px] text-slate-400 font-sans mt-1 block">
                            Verified Phone & Email Available
                          </span>
                        </div>
                      </div>
                    );
                  })()}

                  {/* Filter Pills & Search Bar */}
                  <div className="p-4 rounded-2xl bg-white/90 dark:bg-bg-secondary/90 border border-slate-200/80 dark:border-slate-800 shadow-sm backdrop-blur-xs relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-3">
                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        onClick={() => setLeadSourceFilter('all')}
                        className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${leadSourceFilter === 'all'
                          ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-900 shadow-xs'
                          : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                          }`}
                      >
                        All Leads ({cmmsLeads.length})
                      </button>

                      <button
                        onClick={() => setLeadSourceFilter('cmms')}
                        className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${leadSourceFilter === 'cmms'
                          ? 'bg-[#e30613] text-white shadow-xs'
                          : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                          }`}
                      >
                        <Sparkles className="w-3 h-3" />
                        <span>A8 CMMS ({cmmsLeads.filter(l => !((l.inquiry_type || '').toLowerCase().includes('iot') || (l.source_page || '').toLowerCase().includes('iot') || (l.inquiry_type || '').toLowerCase().includes('ai') || (l.source_page || '').toLowerCase().includes('ai'))).length})</span>
                      </button>

                      <button
                        onClick={() => setLeadSourceFilter('iot')}
                        className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${leadSourceFilter === 'iot'
                          ? 'bg-cyan-600 text-white shadow-xs'
                          : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                          }`}
                      >
                        <Cpu className="w-3 h-3" />
                        <span>A8 IoT ({cmmsLeads.filter(l => !((l.inquiry_type || '').toLowerCase().includes('ai') || (l.source_page || '').toLowerCase().includes('ai')) && ((l.inquiry_type || '').toLowerCase().includes('iot') || (l.source_page || '').toLowerCase().includes('iot'))).length})</span>
                      </button>

                      <button
                        onClick={() => setLeadSourceFilter('ai')}
                        className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${leadSourceFilter === 'ai'
                          ? 'bg-violet-600 text-white shadow-xs'
                          : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                          }`}
                      >
                        <Brain className="w-3 h-3" />
                        <span>A8 AI ({cmmsLeads.filter(l => (l.inquiry_type || '').toLowerCase().includes('ai') || (l.source_page || '').toLowerCase().includes('ai')).length})</span>
                      </button>
                    </div>

                    <div className="flex-1 md:max-w-md">
                      <input
                        type="text"
                        placeholder="Search leads by name, company, email, domain, phone, or requirements..."
                        value={leadSearchQuery}
                        onChange={(e) => setLeadSearchQuery(e.target.value)}
                        className="w-full px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-xs text-slate-900 dark:text-white focus:outline-hidden focus:border-[#e30613]"
                      />
                    </div>
                  </div>

                  {/* Leads List Rendering */}
                  {(() => {
                    const isAiLead = (l) => (l.inquiry_type || '').toLowerCase().includes('ai') || (l.source_page || '').toLowerCase().includes('ai');
                    const isIotLead = (l) => !isAiLead(l) && ((l.inquiry_type || '').toLowerCase().includes('iot') || (l.source_page || '').toLowerCase().includes('iot'));
                    const isCmmsLead = (l) => !isAiLead(l) && !isIotLead(l);

                    const filtered = cmmsLeads.filter((l) => {
                      if (leadSourceFilter === 'cmms' && !isCmmsLead(l)) return false;
                      if (leadSourceFilter === 'iot' && !isIotLead(l)) return false;
                      if (leadSourceFilter === 'ai' && !isAiLead(l)) return false;

                      const q = leadSearchQuery.toLowerCase();
                      if (!q) return true;
                      return (
                        (l.name || '').toLowerCase().includes(q) ||
                        (l.company || '').toLowerCase().includes(q) ||
                        (l.email || '').toLowerCase().includes(q) ||
                        (l.phone || '').toLowerCase().includes(q) ||
                        (l.facility_type || '').toLowerCase().includes(q) ||
                        (l.facility_size || '').toLowerCase().includes(q) ||
                        (l.source_page || '').toLowerCase().includes(q) ||
                        (l.inquiry_type || '').toLowerCase().includes(q) ||
                        (l.details || '').toLowerCase().includes(q)
                      );
                    });

                    if (filtered.length === 0) {
                      return (
                        <div className="text-center py-16 bg-white/80 dark:bg-bg-secondary/80 backdrop-blur-md border border-slate-200 dark:border-slate-800 rounded-3xl text-slate-400 relative z-10 space-y-3">
                          <ShieldCheck className="w-10 h-10 mx-auto text-slate-300 dark:text-slate-600" />
                          <p className="text-sm font-semibold">No leads found matching current query or category filter.</p>
                          <p className="text-xs text-slate-400">Inbound requests submitted from A8 AI, A8 IoT or A8 CMMS forms will instantly appear here.</p>
                        </div>
                      );
                    }

                    return (
                      <div className="grid grid-cols-1 gap-5 relative z-10">
                        {filtered.map((lead) => {
                          const isAi = isAiLead(lead);
                          const isIot = isIotLead(lead);

                          return (
                            <div
                              key={lead.id}
                              className={`w-full p-6 bg-white/95 dark:bg-bg-secondary/95 border rounded-3xl shadow-lg hover:shadow-xl transition-all duration-300 space-y-4 relative overflow-hidden ${isAi
                                ? 'border-violet-500/30 hover:border-violet-500/60'
                                : isIot
                                  ? 'border-cyan-500/30 hover:border-cyan-500/60'
                                  : 'border-slate-200/80 dark:border-slate-800 hover:border-red-500/40'
                                }`}
                            >
                              {/* Top Bar of Card */}
                              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 dark:border-slate-800 pb-3.5">
                                <div className="flex flex-wrap items-center gap-2">
                                  {isAi ? (
                                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-mono font-bold uppercase tracking-wider border bg-violet-500/10 text-violet-600 dark:text-violet-400 border-violet-500/30">
                                      <Brain className="w-3 h-3" />
                                      <span>A8 AI Lead</span>
                                    </span>
                                  ) : isIot ? (
                                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-mono font-bold uppercase tracking-wider border bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 border-cyan-500/30">
                                      <Cpu className="w-3 h-3" />
                                      <span>A8 IoT Lead</span>
                                    </span>
                                  ) : (
                                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-mono font-bold uppercase tracking-wider border bg-red-500/10 text-[#e30613] border-red-500/30">
                                      <Sparkles className="w-3 h-3" />
                                      <span>A8 CMMS Lead</span>
                                    </span>
                                  )}

                                  {lead.facility_type && (
                                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-mono font-semibold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700">
                                      <Layers className="w-2.5 h-2.5 text-accent" />
                                      {lead.facility_type}
                                    </span>
                                  )}

                                  {lead.source_page && (
                                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-mono text-slate-500 dark:text-slate-400 bg-slate-100/60 dark:bg-slate-800/60 border border-slate-200/60 dark:border-slate-700/60">
                                      {lead.source_page}
                                    </span>
                                  )}

                                  <span className="text-[10px] font-mono text-slate-400 flex items-center gap-1 ml-auto sm:ml-0">
                                    <Clock className="w-3 h-3" />
                                    {lead.created_at ? new Date(lead.created_at).toLocaleString() : 'Just now'}
                                  </span>
                                </div>

                                <button
                                  onClick={() => handleDeleteCmmsLead(lead.id)}
                                  className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-400 hover:text-red-600 hover:border-red-500/40 hover:bg-red-500/10 transition-all cursor-pointer"
                                  title="Delete lead"
                                >
                                  <Trash2 className="w-4 h-4" />
                                </button>
                              </div>

                              {/* Company & Rep */}
                              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                                <div>
                                  <h4 className="text-xl sm:text-2xl font-bold font-display text-slate-900 dark:text-white">
                                    {lead.company}
                                  </h4>
                                  <div className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-300 mt-0.5">
                                    <User className="w-3.5 h-3.5 text-slate-400" />
                                    <span className="font-semibold">{lead.name}</span>
                                  </div>
                                </div>
                              </div>

                              {/* Details Grid - Responsive layout */}
                              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-100 dark:border-slate-800/80 text-xs">
                                <div>
                                  <span className="text-[10px] font-mono text-slate-400 block uppercase font-bold">Email Address</span>
                                  <a href={`mailto:${lead.email}`} className="font-semibold text-slate-800 dark:text-slate-200 hover:text-[#e30613] transition-colors truncate block">
                                    {lead.email}
                                  </a>
                                </div>

                                <div>
                                  <span className="text-[10px] font-mono text-slate-400 block uppercase font-bold">Phone / WhatsApp</span>
                                  {lead.phone ? (
                                    <a href={`tel:${lead.phone}`} className="font-semibold text-slate-800 dark:text-slate-200 hover:text-[#e30613] transition-colors block">
                                      {lead.phone}
                                    </a>
                                  ) : (
                                    <span className="text-slate-400 italic">Not provided</span>
                                  )}
                                </div>

                                <div>
                                  <span className="text-[10px] font-mono text-slate-400 block uppercase font-bold">Domain / Type</span>
                                  <span className="font-semibold text-slate-800 dark:text-slate-200 truncate block">
                                    {lead.facility_type || lead.inquiry_type || 'General Consultation'}
                                  </span>
                                </div>

                                <div>
                                  <span className="text-[10px] font-mono text-slate-400 block uppercase font-bold">Deployment Scale</span>
                                  <span className="font-semibold text-slate-800 dark:text-slate-200 truncate block">
                                    {lead.facility_size || 'Enterprise Standard'}
                                  </span>
                                </div>
                              </div>

                              {/* Requirements / Notes */}
                              {lead.details && (
                                <div className="p-3.5 rounded-2xl bg-amber-50/60 dark:bg-amber-950/20 border border-amber-200/50 dark:border-amber-900/30 text-xs">
                                  <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-amber-700 dark:text-amber-400 block mb-1">
                                    Specific Client Requirements:
                                  </span>
                                  <p className="text-slate-700 dark:text-slate-300 font-sans leading-relaxed">
                                    "{lead.details}"
                                  </p>
                                </div>
                              )}

                              {/* Card Actions */}
                              <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                                <span className="text-[11px] text-slate-400 font-mono">
                                  Lead ID: <strong className="text-slate-600 dark:text-slate-300 font-bold">#{lead.id}</strong>
                                </span>

                                <div className="flex items-center gap-2">
                                  <a
                                    href={
                                      isAi
                                        ? `mailto:${lead.email}?subject=A8%20AI%20Engineering%20%26%20Architecture%20Consultation%20for%20${encodeURIComponent(lead.company)}&body=Hi%20${encodeURIComponent(lead.name)},%0D%0A%0D%0AThank%20you%20for%20requesting%20an%20A8%20AI%20Architecture%20Consultation%20for%20${encodeURIComponent(lead.company)}%20(${encodeURIComponent(lead.facility_type || 'Industrial AI')}).%0D%0A%0D%0ABest%20regards,%0D%0AAptiv8%20AI%20Solutions`
                                        : isIot
                                          ? `mailto:${lead.email}?subject=A8%20IoT%20Demo%20%26%20Consultation%20for%20${encodeURIComponent(lead.company)}&body=Hi%20${encodeURIComponent(lead.name)},%0D%0A%0D%0AThank%20you%20for%20requesting%20an%20A8%20IoT%20Demo%20%26%20Consultation%20for%20${encodeURIComponent(lead.company)}%20(${encodeURIComponent(lead.facility_type || 'Smart Facilities')}).%0D%0A%0D%0ABest%20regards,%0D%0AAptiv8%20Solutions`
                                          : `mailto:${lead.email}?subject=A8%20CMMS%20Consultation%20for%20${encodeURIComponent(lead.company)}&body=Hi%20${encodeURIComponent(lead.name)},%0D%0A%0D%0AThank%20you%20for%20your%20inquiry%20regarding%20A8%20CMMS.%0D%0A%0D%0ABest%20regards,%0D%0AAptiv8%20Solutions`
                                    }
                                    className={`px-4 py-2 rounded-xl text-white font-bold text-xs flex items-center gap-1.5 transition-colors cursor-pointer shadow-xs ${isAi
                                      ? 'bg-violet-600 hover:bg-violet-700'
                                      : isIot
                                        ? 'bg-cyan-600 hover:bg-cyan-700'
                                        : 'bg-[#e30613] hover:bg-[#c20510]'
                                      }`}
                                  >
                                    <Mail className="w-3.5 h-3.5" />
                                    <span>{isAi ? 'Email AI Lead' : isIot ? 'Email IoT Lead' : 'Email CMMS Lead'}</span>
                                  </a>
                                  {lead.phone && (
                                    <a
                                      href={`https://wa.me/${(lead.phone || '').replace(/[^0-9]/g, '')}`}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className="px-4 py-2 rounded-xl border border-emerald-500/40 text-emerald-600 dark:text-emerald-400 hover:bg-emerald-500/10 font-bold text-xs flex items-center gap-1.5 transition-colors cursor-pointer"
                                    >
                                      <Phone className="w-3.5 h-3.5" />
                                      <span>WhatsApp</span>
                                    </a>
                                  )}
                                </div>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    );
                  })()}
                </motion.div>
              )}

              {/* UNIFIED CMS EDITOR */}
              {activeTab === 'cms-editor' && (
                <motion.div
                  key="cms-editor"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  className="space-y-8"
                >
                  {/* CMS Page Sub-navigation */}
                  <div className="border-b border-slate-200 pb-4 flex flex-wrap gap-2.5">
                    {[
                      { id: 'about', label: 'About Us' },
                      { id: 'services', label: 'Services' },
                      { id: 'products', label: 'Products' },
                      { id: 'showcases', label: 'Showcases' },
                      { id: 'projects', label: 'Projects' },
                      { id: 'casestudies', label: 'Case Studies' },
                      { id: 'partners', label: 'Partners' },
                      { id: 'resources', label: 'Resources' }
                    ].map(tab => (
                      <button
                        key={tab.id}
                        onClick={() => setCmsSubTab(tab.id)}
                        className={`px-4 py-2 rounded-xl text-xs font-bold uppercase transition-all duration-300 cursor-pointer ${cmsSubTab === tab.id
                          ? 'bg-accent text-white shadow-md'
                          : 'bg-white border border-slate-200 text-slate-600 hover:border-accent hover:text-accent'
                          }`}
                      >
                        {tab.label}
                      </button>
                    ))}
                  </div>

                  {/* --- ABOUT US SUB-EDITOR --- */}
                  {cmsSubTab === 'about' && (
                    <div className="space-y-12">
                      {/* 1. COMPANY OVERVIEW */}
                      <div className="p-8 bg-white border border-slate-200 rounded-3xl shadow-sm space-y-8">
                        <h4 className="text-lg font-bold text-slate-900 flex items-center gap-2 border-b border-slate-100 pb-3">
                          <FileText className="h-5 w-5 text-accent" /> Company Overview Section
                        </h4>
                        {['overview', 'challenges', 'adaptability'].map((key) => (
                          <div key={key} className="p-6 bg-slate-50 border border-slate-200 rounded-2xl space-y-4">
                            <span className="text-xs font-mono font-bold text-accent uppercase">{key} Block</span>
                            <div className="grid grid-cols-1 gap-4">
                              <input
                                type="text"
                                value={overviews[key]?.title || ''}
                                onChange={(e) => setOverviews(prev => ({
                                  ...prev,
                                  [key]: { ...prev[key], title: e.target.value }
                                }))}
                                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-sm"
                                placeholder="Block Title"
                              />
                              <textarea
                                value={overviews[key]?.paragraph_1 || ''}
                                onChange={(e) => setOverviews(prev => ({
                                  ...prev,
                                  [key]: { ...prev[key], paragraph_1: e.target.value }
                                }))}
                                className="w-full px-4 py-2 rounded-xl border border-slate-200 bg-white text-sm"
                                placeholder="Bullet point / Detail 1"
                                rows="2"
                              />
                              <textarea
                                value={overviews[key]?.paragraph_2 || ''}
                                onChange={(e) => setOverviews(prev => ({
                                  ...prev,
                                  [key]: { ...prev[key], paragraph_2: e.target.value }
                                }))}
                                className="w-full px-4 py-2 rounded-xl border border-slate-200 bg-white text-sm"
                                placeholder="Bullet point / Detail 2"
                                rows="2"
                              />
                              <textarea
                                value={overviews[key]?.paragraph_3 || ''}
                                onChange={(e) => setOverviews(prev => ({
                                  ...prev,
                                  [key]: { ...prev[key], paragraph_3: e.target.value }
                                }))}
                                className="w-full px-4 py-2 rounded-xl border border-slate-200 bg-white text-sm"
                                placeholder="Bullet point / Detail 3"
                                rows="2"
                              />
                            </div>
                            <button
                              onClick={() => handleSaveOverview(key)}
                              className="px-4 py-2 bg-accent text-white rounded-xl text-xs uppercase font-semibold flex items-center gap-1.5 cursor-pointer"
                            >
                              <Save className="h-4 w-4" /> Save {key} block
                            </button>
                          </div>
                        ))}
                      </div>

                      {/* 2. COMPANY HISTORY TIMELINE */}
                      <div className="p-8 bg-white border border-slate-200 rounded-3xl shadow-sm space-y-6">
                        <div className="flex justify-between items-center border-b border-slate-100 pb-3 mb-6">
                          <h4 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                            <Clock className="h-5 w-5 text-accent" /> Company History Timeline
                          </h4>
                          <button
                            onClick={() => { resetForms(); openModal('timeline'); }}
                            className="px-4 py-2 bg-accent hover:bg-accent-hover text-white rounded-xl text-xs uppercase font-semibold flex items-center gap-1.5 cursor-pointer shadow-sm transition-all"
                          >
                            <Plus className="h-4 w-4" /> Add Event
                          </button>
                        </div>
                        <div className="space-y-3">
                          {timeline.map(event => (
                            <motion.div initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} key={event.id} className="p-4 bg-white border border-slate-200 rounded-2xl flex justify-between items-center">
                              <div>
                                <span className="font-mono font-bold text-accent mr-3">[{event.year}]</span>
                                <strong className="text-slate-900">{event.title}</strong>
                                <p className="text-xs text-slate-500 mt-1">{event.description}</p>
                              </div>
                              <div className="flex gap-2">
                                <button onClick={() => { setEditingEventId(event.id); setNewEvent({ year: event.year, title: event.title, description: event.description }); openModal('timeline'); }} className="p-2 text-slate-400 hover:text-accent cursor-pointer flex items-center gap-1 text-xs">
                                  <Edit3 className="h-4 w-4" /> Edit
                                </button>
                                <button onClick={() => handleDeleteTimeline(event.id)} className="p-2 text-slate-400 hover:text-accent cursor-pointer">
                                  <Trash2 className="h-4.5 w-4.5" />
                                </button>
                              </div>
                            </motion.div>
                          ))}
                        </div>
                      </div>

                      {/* 3. MISSION & VISION */}
                      <div className="p-8 bg-white border border-slate-200 rounded-3xl shadow-sm space-y-6">
                        <h4 className="text-lg font-bold text-slate-900 flex items-center gap-2 border-b border-slate-100 pb-3">
                          <Heart className="h-5 w-5 text-accent" /> Mission & Vision Statement
                        </h4>
                        <form onSubmit={handleSaveMissionVision} className="space-y-4">
                          <textarea value={missionVision.vision_text} onChange={(e) => setMissionVision(prev => ({ ...prev, vision_text: e.target.value }))} className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 text-sm" rows="2" placeholder="Vision Statement" required />
                          <textarea value={missionVision.mission_text} onChange={(e) => setMissionVision(prev => ({ ...prev, mission_text: e.target.value }))} className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 text-sm" rows="2" placeholder="Mission Statement" required />
                          <button type="submit" className="px-6 py-3 bg-accent text-white font-semibold rounded-xl text-xs uppercase flex items-center gap-1.5 cursor-pointer">
                            <Save className="h-4.5 w-4.5" /> Save Statements
                          </button>
                        </form>
                      </div>

                      {/* 4. STATISTICS CARDS */}
                      <div className="p-8 bg-white border border-slate-200 rounded-3xl shadow-sm space-y-6">
                        <div className="flex justify-between items-center border-b border-slate-100 pb-3 mb-6">
                          <h4 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                            <BarChart3 className="h-5 w-5 text-accent" /> Statistics counters
                          </h4>
                          <button
                            onClick={() => { resetForms(); openModal('stat'); }}
                            className="px-4 py-2 bg-accent hover:bg-accent-hover text-white rounded-xl text-xs uppercase font-semibold flex items-center gap-1.5 cursor-pointer shadow-sm transition-all"
                          >
                            <Plus className="h-4 w-4" /> Add Stat
                          </button>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          {stats.map(stat => (
                            <motion.div initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} key={stat.id} className="p-5 bg-white border border-slate-200 rounded-2xl flex justify-between items-center shadow-sm">
                              <div>
                                <span className="text-2xl font-bold text-accent block">{stat.value}</span>
                                <span className="text-xs text-slate-500 uppercase font-semibold">{stat.label}</span>
                              </div>
                              <div className="flex gap-2">
                                <button onClick={() => { setEditingStatId(stat.id); setNewStat({ label: stat.label, value: stat.value }); openModal('stat'); }} className="p-2 text-slate-400 hover:text-accent cursor-pointer text-xs">Edit</button>
                                <button onClick={() => handleDeleteStat(stat.id)} className="p-2 text-slate-400 hover:text-accent cursor-pointer"><Trash2 className="h-4 w-4" /></button>
                              </div>
                            </motion.div>
                          ))}
                        </div>
                      </div>

                      {/* 5. LEADERSHIP TEAM */}
                      <div className="p-8 bg-white border border-slate-200 rounded-3xl shadow-sm space-y-6">
                        <div className="flex justify-between items-center border-b border-slate-100 pb-3 mb-6">
                          <h4 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                            <Users className="h-5 w-5 text-accent" /> Leadership Board Editor
                          </h4>
                          <button
                            onClick={() => { resetForms(); openModal('leader'); }}
                            className="px-4 py-2 bg-accent hover:bg-accent-hover text-white rounded-xl text-xs uppercase font-semibold flex items-center gap-1.5 cursor-pointer shadow-sm transition-all"
                          >
                            <Plus className="h-4 w-4" /> Add Member
                          </button>
                        </div>
                        <div className="space-y-3">
                          {leadership.map(member => (
                            <motion.div initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} key={member.id} className="p-4 bg-white border border-slate-200 rounded-2xl flex justify-between items-center shadow-xs">
                              <div>
                                <strong className="text-slate-900">{member.name}</strong>
                                <span className="text-[10px] text-accent uppercase ml-3 font-semibold">({member.role})</span>
                                <p className="text-xs text-slate-500 mt-1">{member.bio}</p>
                              </div>
                              <div className="flex gap-2">
                                <button onClick={() => { setEditingLeaderId(member.id); setNewLeader({ name: member.name, role: member.role, bio: member.bio, icon_name: member.icon_name }); openModal('leader'); }} className="p-2 text-slate-400 hover:text-accent cursor-pointer flex items-center gap-1 text-xs">Edit</button>
                                <button onClick={() => handleDeleteLeader(member.id)} className="p-2 text-slate-400 hover:text-accent cursor-pointer"><Trash2 className="h-4 w-4" /></button>
                              </div>
                            </motion.div>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}



                  {/* --- SERVICES SUB-EDITOR --- */}
                  {cmsSubTab === 'services' && (
                    <div className="p-8 bg-white border border-slate-200 rounded-3xl shadow-sm space-y-6">
                      <div className="flex justify-between items-center border-b border-slate-100 pb-3 mb-6">
                        <h4 className="text-lg font-bold text-slate-900">Services Offered</h4>
                        <button
                          onClick={() => { resetForms(); openModal('service'); }}
                          className="px-4 py-2 bg-accent hover:bg-accent-hover text-white rounded-xl text-xs uppercase font-semibold flex items-center gap-1.5 cursor-pointer shadow-sm transition-all"
                        >
                          <Plus className="h-4 w-4" /> Add Service
                        </button>
                      </div>
                      <div className="space-y-3">
                        {services.map(srv => (
                          <motion.div initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} key={srv.id} className="p-4 bg-white border border-slate-200 rounded-2xl flex justify-between items-center shadow-xs">
                            <div>
                              <strong className="text-slate-900">{srv.title}</strong>
                              <span className="text-xs text-accent uppercase font-semibold ml-2">({srv.badge})</span>
                            </div>
                            <div className="flex gap-2">
                              <button onClick={() => { setEditingServiceId(srv.id); setNewService({ ...srv, highlights: Array.isArray(srv.highlights) ? srv.highlights.join(',') : srv.highlights }); openModal('service'); }} className="p-2 text-slate-400 hover:text-accent cursor-pointer flex items-center gap-1 text-xs"><Edit3 className="h-4 w-4" /> Edit</button>
                              <button onClick={() => handleDeleteService(srv.id)} className="p-2 text-slate-400 hover:text-accent cursor-pointer"><Trash2 className="h-4 w-4" /></button>
                            </div>
                          </motion.div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* --- PRODUCTS SUB-EDITOR --- */}
                  {cmsSubTab === 'products' && (
                    <div className="p-8 bg-white border border-slate-200 rounded-3xl shadow-sm space-y-6">
                      <div className="flex justify-between items-center border-b border-slate-100 pb-3 mb-6">
                        <h4 className="text-lg font-bold text-slate-900">Products List</h4>
                        <button
                          onClick={() => { resetForms(); openModal('product'); }}
                          className="px-4 py-2 bg-accent hover:bg-accent-hover text-white rounded-xl text-xs uppercase font-semibold flex items-center gap-1.5 cursor-pointer shadow-sm transition-all"
                        >
                          <Plus className="h-4 w-4" /> Add Product
                        </button>
                      </div>
                      <div className="space-y-3">
                        {mergedProducts.map(prod => (
                          <motion.div initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} key={prod.id} className="p-4 bg-white border border-slate-200 rounded-2xl flex justify-between items-center shadow-xs">
                            <div>
                              <strong className="text-slate-900">{prod.title}</strong>
                              <span className="text-xs text-slate-500 font-mono ml-2">[{prod.category}]</span>
                            </div>
                            <div className="flex gap-2">
                              <button onClick={() => { setEditingProductId(prod.id); setNewProduct(prod); openModal('product'); }} className="p-2 text-slate-400 hover:text-accent cursor-pointer flex items-center gap-1 text-xs"><Edit3 className="h-4 w-4" /> Edit</button>
                              <button onClick={() => handleDeleteProduct(prod.id)} className="p-2 text-slate-400 hover:text-accent cursor-pointer"><Trash2 className="h-4 w-4" /></button>
                            </div>
                          </motion.div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* --- SHOWCASES SUB-EDITOR --- */}
                  {cmsSubTab === 'showcases' && (
                    <div className="p-8 bg-white border border-slate-200 rounded-3xl shadow-sm space-y-6">
                      <div className="flex justify-between items-center border-b border-slate-100 pb-3 mb-6">
                        <h4 className="text-lg font-bold text-slate-900">AI Solutions for other Sectors</h4>
                        <button
                          onClick={() => { resetForms(); openModal('showcase'); }}
                          className="px-4 py-2 bg-accent hover:bg-accent-hover text-white rounded-xl text-xs uppercase font-semibold flex items-center gap-1.5 cursor-pointer shadow-sm transition-all"
                        >
                          <Plus className="h-4 w-4" /> Add Showcase
                        </button>
                      </div>
                      <div className="space-y-3">
                        {mergedShowcases.map(sh => (
                          <motion.div initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} key={sh.id} className="p-4 bg-white border border-slate-200 rounded-2xl flex justify-between items-center shadow-xs">
                            <div>
                              <strong className="text-slate-900">{sh.title}</strong>
                              <span className="text-xs text-accent font-semibold ml-2">({sh.category})</span>
                            </div>
                            <div className="flex gap-2">
                              <button onClick={() => { setEditingShowcaseId(sh.id); setNewShowcase(sh); openModal('showcase'); }} className="p-2 text-slate-400 hover:text-accent cursor-pointer flex items-center gap-1 text-xs"><Edit3 className="h-4 w-4" /> Edit</button>
                              <button onClick={() => handleDeleteShowcase(sh.id)} className="p-2 text-slate-400 hover:text-accent cursor-pointer"><Trash2 className="h-4 w-4" /></button>
                            </div>
                          </motion.div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* --- PROJECTS SUB-EDITOR --- */}
                  {cmsSubTab === 'projects' && (
                    <div className="p-8 bg-white border border-slate-200 rounded-3xl shadow-sm space-y-6">
                      <div className="flex justify-between items-center border-b border-slate-100 pb-3 mb-6">
                        <h4 className="text-lg font-bold text-slate-900">Projects List</h4>
                        <button
                          onClick={() => { resetForms(); openModal('project'); }}
                          className="px-4 py-2 bg-accent hover:bg-accent-hover text-white rounded-xl text-xs uppercase font-semibold flex items-center gap-1.5 cursor-pointer shadow-sm transition-all"
                        >
                          <Plus className="h-4 w-4" /> Add Project
                        </button>
                      </div>
                      <div className="space-y-3">
                        {mergedProjects.map(pj => (
                          <motion.div initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} key={pj.id} className="p-4 bg-white border border-slate-200 rounded-2xl flex justify-between items-center shadow-xs">
                            <div>
                              <strong className="text-slate-900">{pj.title}</strong>
                              <span className="text-xs text-slate-500 font-mono ml-2">[{pj.category}]</span>
                            </div>
                            <div className="flex gap-2">
                              <button onClick={() => { setEditingProjectId(pj.id); setNewProject(pj); openModal('project'); }} className="p-2 text-slate-400 hover:text-accent cursor-pointer flex items-center gap-1 text-xs"><Edit3 className="h-4 w-4" /> Edit</button>
                              <button onClick={() => handleDeleteProject(pj.id)} className="p-2 text-slate-400 hover:text-accent cursor-pointer"><Trash2 className="h-4 w-4" /></button>
                            </div>
                          </motion.div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* --- CASE STUDIES SUB-EDITOR --- */}
                  {cmsSubTab === 'casestudies' && (
                    <div className="p-8 bg-white border border-slate-200 rounded-3xl shadow-sm space-y-6">
                      <div className="flex justify-between items-center border-b border-slate-100 pb-3 mb-6">
                        <h4 className="text-lg font-bold text-slate-900">Case Studies List</h4>
                        <button
                          onClick={() => { resetForms(); openModal('casestudy'); }}
                          className="px-4 py-2 bg-accent hover:bg-accent-hover text-white rounded-xl text-xs uppercase font-semibold flex items-center gap-1.5 cursor-pointer shadow-sm transition-all"
                        >
                          <Plus className="h-4 w-4" /> Add Case Study
                        </button>
                      </div>
                      <div className="space-y-3">
                        {caseStudies.map(cs => (
                          <motion.div initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} key={cs.id} className="p-4 bg-white border border-slate-200 rounded-2xl flex justify-between items-center shadow-xs">
                            <div>
                              <strong className="text-slate-900">{cs.title}</strong>
                              <span className="text-xs text-slate-500 font-mono ml-2">[{cs.industry}]</span>
                            </div>
                            <div className="flex gap-2">
                              <button onClick={() => { setEditingCaseStudyId(cs.id); setNewCaseStudy(cs); openModal('casestudy'); }} className="p-2 text-slate-400 hover:text-accent cursor-pointer flex items-center gap-1 text-xs"><Edit3 className="h-4 w-4" /> Edit</button>
                              <button onClick={() => handleDeleteCaseStudy(cs.id)} className="p-2 text-slate-400 hover:text-accent cursor-pointer"><Trash2 className="h-4.5 w-4.5" /></button>
                            </div>
                          </motion.div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* --- PARTNERS SUB-EDITOR --- */}
                  {cmsSubTab === 'partners' && (
                    <div className="p-8 bg-white border border-slate-200 rounded-3xl shadow-sm space-y-6">
                      <div className="flex justify-between items-center border-b border-slate-100 pb-3 mb-6">
                        <h4 className="text-lg font-bold text-slate-900">Partners & Alliances</h4>
                        <button
                          onClick={() => { resetForms(); openModal('partner'); }}
                          className="px-4 py-2 bg-accent hover:bg-accent-hover text-white rounded-xl text-xs uppercase font-semibold flex items-center gap-1.5 cursor-pointer shadow-sm transition-all"
                        >
                          <Plus className="h-4 w-4" /> Add Partner Category
                        </button>
                      </div>
                      <div className="space-y-3">
                        {partners.map(pt => (
                          <motion.div initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} key={pt.id} className="p-4 bg-white border border-slate-200 rounded-2xl flex justify-between items-center shadow-xs">
                            <div>
                              <strong className="text-slate-900">{pt.title}</strong>
                              <p className="text-xs text-slate-400 mt-1">{pt.partners}</p>
                            </div>
                            <div className="flex gap-2">
                              <button onClick={() => { setEditingPartnerId(pt.id); setNewPartner(pt); openModal('partner'); }} className="p-2 text-slate-400 hover:text-accent cursor-pointer flex items-center gap-1 text-xs"><Edit3 className="h-4 w-4" /> Edit</button>
                              <button onClick={() => handleDeletePartner(pt.id)} className="p-2 text-slate-400 hover:text-accent cursor-pointer"><Trash2 className="h-4 w-4" /></button>
                            </div>
                          </motion.div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* --- RESOURCES SUB-EDITOR --- */}
                  {cmsSubTab === 'resources' && (
                    <div className="p-8 bg-white border border-slate-200 rounded-3xl shadow-sm space-y-6">
                      <div className="flex justify-between items-center border-b border-slate-100 pb-3 mb-6">
                        <h4 className="text-lg font-bold text-slate-900">Resource Materials</h4>
                        <button
                          onClick={() => { resetForms(); openModal('resource'); }}
                          className="px-4 py-2 bg-accent hover:bg-accent-hover text-white rounded-xl text-xs uppercase font-semibold flex items-center gap-1.5 cursor-pointer shadow-sm transition-all"
                        >
                          <Plus className="h-4 w-4" /> Add Resource
                        </button>
                      </div>
                      <div className="space-y-3">
                        {resources.map(res => (
                          <motion.div initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} key={res.id} className="p-4 bg-white border border-slate-200 rounded-2xl flex justify-between items-center shadow-xs">
                            <div>
                              <strong className="text-slate-900">{res.title}</strong>
                              <span className="text-xs text-slate-500 font-mono ml-2">[{res.category}]</span>
                            </div>
                            <div className="flex gap-2">
                              <button onClick={() => { setEditingResourceId(res.id); setNewResource(res); openModal('resource'); }} className="p-2 text-slate-400 hover:text-accent cursor-pointer flex items-center gap-1 text-xs"><Edit3 className="h-4 w-4" /> Edit</button>
                              <button onClick={() => handleDeleteResource(res.id)} className="p-2 text-slate-400 hover:text-accent cursor-pointer"><Trash2 className="h-4 w-4" /></button>
                            </div>
                          </motion.div>
                        ))}
                      </div>
                    </div>
                  )}

                </motion.div>
              )}

            </AnimatePresence>
          )}
        </div>
      </main>

      {/* MODAL OVERLAY FOR EDITOR FORMS */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeModal}
              className="absolute inset-0 bg-slate-950/60 backdrop-blur-sm cursor-pointer"
            />

            {/* Modal Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ type: "spring", stiffness: 150, damping: 18 }}
              className="bg-white border border-slate-200 rounded-3xl p-6 md:p-8 w-full max-w-2xl shadow-2xl relative max-h-[90vh] overflow-y-auto z-10 text-slate-800"
            >
              {/* Close Button */}
              <button
                onClick={closeModal}
                className="absolute right-5 top-5 p-2 rounded-xl text-slate-400 hover:text-slate-950 hover:bg-slate-100 transition-all cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="mb-6 border-b border-slate-100 pb-3">
                <h3 className="text-xl font-bold font-display text-slate-900">
                  {editingEventId || editingStatId || editingLeaderId || editingServiceId || editingProductId || editingShowcaseId || editingProjectId || editingCaseStudyId || editingPartnerId || editingResourceId ? 'Edit Data Record' : 'Create New Record'}
                </h3>
                <p className="text-xs text-slate-500 mt-1 uppercase font-semibold tracking-wider font-mono">
                  Module: {modalType}
                </p>
              </div>

              {/* 1. TIMELINE FORM */}
              {modalType === 'timeline' && (
                <form onSubmit={handleAddTimeline} className="space-y-4">
                  <div className="grid grid-cols-1 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-500 mb-1">Year</label>
                      <input type="text" value={newEvent.year} onChange={(e) => setNewEvent(prev => ({ ...prev, year: e.target.value }))} className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-sm" placeholder="e.g. 2026" required />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-500 mb-1">Title</label>
                      <input type="text" value={newEvent.title} onChange={(e) => setNewEvent(prev => ({ ...prev, title: e.target.value }))} className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-sm" placeholder="Title" required />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-500 mb-1">Description</label>
                      <textarea value={newEvent.description} onChange={(e) => setNewEvent(prev => ({ ...prev, description: e.target.value }))} className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-sm" placeholder="Description" rows="3" required />
                    </div>
                  </div>
                  <button type="submit" className="w-full px-5 py-3.5 bg-accent text-white font-semibold rounded-xl text-xs uppercase flex items-center justify-center gap-1.5 cursor-pointer">
                    <Save className="h-4.5 w-4.5" /> {editingEventId ? 'Save Event' : 'Add Event'}
                  </button>
                </form>
              )}

              {/* 2. STAT FORM */}
              {modalType === 'stat' && (
                <form onSubmit={handleAddStat} className="space-y-4">
                  <div className="grid grid-cols-1 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-500 mb-1">Label</label>
                      <input type="text" value={newStat.label} onChange={(e) => setNewStat(prev => ({ ...prev, label: e.target.value }))} className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-sm" placeholder="Label" required />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-500 mb-1">Value</label>
                      <input type="text" value={newStat.value} onChange={(e) => setNewStat(prev => ({ ...prev, value: e.target.value }))} className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-sm" placeholder="Value (e.g. 150+)" required />
                    </div>
                  </div>
                  <button type="submit" className="w-full px-5 py-3.5 bg-accent text-white font-semibold rounded-xl text-xs uppercase flex items-center justify-center gap-1.5 cursor-pointer">
                    <Save className="h-4.5 w-4.5" /> Save Stat
                  </button>
                </form>
              )}

              {/* 3. LEADER FORM */}
              {modalType === 'leader' && (
                <form onSubmit={handleAddLeader} className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="col-span-2">
                      <label className="block text-xs font-bold text-slate-500 mb-1">Name</label>
                      <input type="text" value={newLeader.name} onChange={(e) => setNewLeader(prev => ({ ...prev, name: e.target.value }))} className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-sm" placeholder="Name" required />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-500 mb-1">Role</label>
                      <input type="text" value={newLeader.role} onChange={(e) => setNewLeader(prev => ({ ...prev, role: e.target.value }))} className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-sm" placeholder="Role" required />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-500 mb-1">Icon Type</label>
                      <select value={newLeader.icon_name} onChange={(e) => setNewLeader(prev => ({ ...prev, icon_name: e.target.value }))} className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-sm">
                        <option value="Briefcase">Briefcase</option>
                        <option value="Cpu">Cpu</option>
                        <option value="Settings">Settings</option>
                      </select>
                    </div>
                    <div className="col-span-2">
                      <label className="block text-xs font-bold text-slate-500 mb-1">Bio</label>
                      <textarea value={newLeader.bio} onChange={(e) => setNewLeader(prev => ({ ...prev, bio: e.target.value }))} className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-sm" placeholder="Bio" rows="3" required />
                    </div>
                  </div>
                  <button type="submit" className="w-full px-5 py-3.5 bg-accent text-white font-semibold rounded-xl text-xs uppercase flex items-center justify-center gap-1.5 cursor-pointer">
                    <Save className="h-4.5 w-4.5" /> Save Profile
                  </button>
                </form>
              )}

              {/* 4. SERVICE FORM */}
              {modalType === 'service' && (
                <form onSubmit={handleSaveService} className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-500 mb-1">Service ID</label>
                      <input type="text" value={newService.service_id} onChange={(e) => setNewService(prev => ({ ...prev, service_id: e.target.value }))} className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-sm" placeholder="Unique ID" required disabled={!!editingServiceId} />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-500 mb-1">Title</label>
                      <input type="text" value={newService.title} onChange={(e) => setNewService(prev => ({ ...prev, title: e.target.value }))} className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-sm" placeholder="Title" required />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-500 mb-1">Badge</label>
                      <input type="text" value={newService.badge} onChange={(e) => setNewService(prev => ({ ...prev, badge: e.target.value }))} className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-sm" placeholder="Badge" required />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-500 mb-1">Image Upload</label>
                      <div className="flex items-center gap-3">
                        <input
                          type="file"
                          accept="image/*"
                          onChange={(e) => handleImageUpload(e.target.files[0], 'image', setNewService)}
                          className="w-full text-xs text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-semibold file:bg-accent/10 file:text-accent hover:file:bg-accent/20 cursor-pointer"
                        />
                        {newService.image && <img src={newService.image} className="h-10 w-10 object-cover rounded-xl shadow-xs shrink-0" alt="Preview" />}
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-500 mb-1">Gradient Theme Class</label>
                      <input type="text" value={newService.color} onChange={(e) => setNewService(prev => ({ ...prev, color: e.target.value }))} className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-sm" placeholder="e.g. from-blue-500 to-cyan-500" required />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-500 mb-1">Highlights (comma separated)</label>
                      <input type="text" value={newService.highlights} onChange={(e) => setNewService(prev => ({ ...prev, highlights: e.target.value }))} className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-sm" placeholder="Highlight 1, Highlight 2" required />
                    </div>
                    <div className="col-span-2">
                      <label className="block text-xs font-bold text-slate-500 mb-1">Description</label>
                      <textarea value={newService.description} onChange={(e) => setNewService(prev => ({ ...prev, description: e.target.value }))} className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-white text-sm" placeholder="Description content" rows="3" required />
                    </div>
                  </div>
                  <button type="submit" className="w-full py-3 bg-accent text-white font-semibold rounded-xl text-xs uppercase flex items-center justify-center gap-1.5 cursor-pointer">
                    <Save className="h-4 w-4" /> Save Service
                  </button>
                </form>
              )}

              {/* 5. PRODUCT FORM */}
              {modalType === 'product' && (
                <form onSubmit={handleSaveProduct} className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-500 mb-1">Product ID</label>
                      <input type="text" value={newProduct.product_id} onChange={(e) => setNewProduct(prev => ({ ...prev, product_id: e.target.value }))} className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-sm" placeholder="Unique ID" required disabled={!!editingProductId} />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-500 mb-1">Title</label>
                      <input type="text" value={newProduct.title} onChange={(e) => setNewProduct(prev => ({ ...prev, title: e.target.value }))} className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-sm" placeholder="Title" required />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-500 mb-1">Category</label>
                      <select value={newProduct.category} onChange={(e) => setNewProduct(prev => ({ ...prev, category: e.target.value }))} className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-sm">
                        <option value="Planning & Design">Planning & Design</option>
                        <option value="Pre-Construction">Pre-Construction</option>
                        <option value="Construction">Construction</option>
                        <option value="Operations & Maintenance">Operations & Maintenance</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-500 mb-1">Status Badge</label>
                      <input type="text" value={newProduct.status} onChange={(e) => setNewProduct(prev => ({ ...prev, status: e.target.value }))} className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-sm" placeholder="e.g. Seeking Partners" required />
                    </div>
                    <div className="col-span-2">
                      <label className="block text-xs font-bold text-slate-500 mb-1">Image Upload</label>
                      <div className="flex items-center gap-3">
                        <input
                          type="file"
                          accept="image/*"
                          onChange={(e) => handleImageUpload(e.target.files[0], 'image', setNewProduct)}
                          className="w-full text-xs text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-semibold file:bg-accent/10 file:text-accent hover:file:bg-accent/20 cursor-pointer"
                        />
                        {newProduct.image && <img src={newProduct.image} className="h-10 w-10 object-cover rounded-xl shadow-xs shrink-0" alt="Preview" />}
                      </div>
                    </div>
                    <div className="col-span-2">
                      <label className="block text-xs font-bold text-slate-500 mb-1">Description</label>
                      <textarea value={newProduct.description} onChange={(e) => setNewProduct(prev => ({ ...prev, description: e.target.value }))} className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-white text-sm" placeholder="Description content" rows="3" required />
                    </div>
                  </div>
                  <button type="submit" className="w-full py-3 bg-accent text-white font-semibold rounded-xl text-xs uppercase flex items-center justify-center gap-1.5 cursor-pointer">
                    <Save className="h-4 w-4" /> Save Product
                  </button>
                </form>
              )}

              {/* 6. SHOWCASE FORM */}
              {modalType === 'showcase' && (
                <form onSubmit={handleSaveShowcase} className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-500 mb-1">Title</label>
                      <input type="text" value={newShowcase.title} onChange={(e) => setNewShowcase(prev => ({ ...prev, title: e.target.value }))} className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-sm" placeholder="Showcase Title" required />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-500 mb-1">Category</label>
                      <input type="text" value={newShowcase.category} onChange={(e) => setNewShowcase(prev => ({ ...prev, category: e.target.value }))} className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-sm" placeholder="Category" required />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-500 mb-1">Video Demo (Upload max 20MB)</label>
                      <div className="flex flex-col gap-1.5">
                        <input
                          type="file"
                          accept="video/*"
                          onChange={(e) => handleVideoUpload(e.target.files[0], 'video', setNewShowcase)}
                          className="w-full text-xs text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-semibold file:bg-accent/10 file:text-accent hover:file:bg-accent/20 cursor-pointer"
                        />
                        {newShowcase.video && (
                          <span className="text-[11px] text-emerald-600 font-mono break-all bg-emerald-50 dark:bg-emerald-950/20 px-2 py-1 rounded-md">
                            Uploaded: {newShowcase.video}
                          </span>
                        )}
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-500 mb-1">Poster Image Upload</label>
                      <div className="flex items-center gap-3">
                        <input
                          type="file"
                          accept="image/*"
                          onChange={(e) => handleImageUpload(e.target.files[0], 'poster', setNewShowcase)}
                          className="w-full text-xs text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-semibold file:bg-accent/10 file:text-accent hover:file:bg-accent/20 cursor-pointer"
                        />
                        {newShowcase.poster && <img src={newShowcase.poster} className="h-10 w-10 object-cover rounded-xl shadow-xs shrink-0" alt="Preview" />}
                      </div>
                    </div>
                    <div className="col-span-2">
                      <label className="block text-xs font-bold text-slate-500 mb-1">Description</label>
                      <textarea value={newShowcase.description} onChange={(e) => setNewShowcase(prev => ({ ...prev, description: e.target.value }))} className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-white text-sm" placeholder="Description content" rows="3" required />
                    </div>
                  </div>
                  <button type="submit" className="w-full py-3 bg-accent text-white font-semibold rounded-xl text-xs uppercase flex items-center justify-center gap-1.5 cursor-pointer">
                    <Save className="h-4 w-4" /> Save Showcase
                  </button>
                </form>
              )}

              {/* 7. PROJECT FORM */}
              {modalType === 'project' && (
                <form onSubmit={handleSaveProject} className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-500 mb-1">Project ID</label>
                      <input type="text" value={newProject.project_id} onChange={(e) => setNewProject(prev => ({ ...prev, project_id: e.target.value }))} className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-sm" placeholder="Project ID" required disabled={!!editingProjectId} />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-500 mb-1">Project Name</label>
                      <input type="text" value={newProject.title} onChange={(e) => setNewProject(prev => ({ ...prev, title: e.target.value }))} className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-sm" placeholder="Project Name" required />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-500 mb-1">Category</label>
                      <select value={newProject.category} onChange={(e) => setNewProject(prev => ({ ...prev, category: e.target.value }))} className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-sm">
                        <option value="Built Environment">Built Environment</option>
                        <option value="Public & Other Sectors">Public & Other Sectors</option>
                        <option value="Media & Storyboards">Media & Storyboards</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-500 mb-1">Status Label</label>
                      <input type="text" value={newProject.status} onChange={(e) => setNewProject(prev => ({ ...prev, status: e.target.value }))} className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-sm" placeholder="Status Label" required />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-500 mb-1">Client Industry</label>
                      <input type="text" value={newProject.client_industry} onChange={(e) => setNewProject(prev => ({ ...prev, client_industry: e.target.value }))} className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-sm" placeholder="Client Industry" required />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-500 mb-1">Key Features Summary</label>
                      <input type="text" value={newProject.key_features} onChange={(e) => setNewProject(prev => ({ ...prev, key_features: e.target.value }))} className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-sm" placeholder="Key Features" required />
                    </div>
                    <div className="col-span-2">
                      <label className="block text-xs font-bold text-slate-500 mb-1">Image Upload</label>
                      <div className="flex items-center gap-3">
                        <input
                          type="file"
                          accept="image/*"
                          onChange={(e) => handleImageUpload(e.target.files[0], 'image', setNewProject)}
                          className="w-full text-xs text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-semibold file:bg-accent/10 file:text-accent hover:file:bg-accent/20 cursor-pointer"
                        />
                        {newProject.image && <img src={newProject.image} className="h-10 w-10 object-cover rounded-xl shadow-xs shrink-0" alt="Preview" />}
                      </div>
                    </div>
                    <div className="col-span-2">
                      <label className="block text-xs font-bold text-slate-500 mb-1">Description</label>
                      <textarea value={newProject.description} onChange={(e) => setNewProject(prev => ({ ...prev, description: e.target.value }))} className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-white text-sm" placeholder="Description content" rows="3" required />
                    </div>
                  </div>
                  <button type="submit" className="w-full py-3 bg-accent text-white font-semibold rounded-xl text-xs uppercase flex items-center justify-center gap-1.5 cursor-pointer">
                    <Save className="h-4 w-4" /> Save Project
                  </button>
                </form>
              )}

              {/* 8. CASE STUDY FORM */}
              {modalType === 'casestudy' && (
                <form onSubmit={handleSaveCaseStudy} className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-500 mb-1">Case Study ID</label>
                      <input type="text" value={newCaseStudy.case_id} onChange={(e) => setNewCaseStudy(prev => ({ ...prev, case_id: e.target.value }))} className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-sm" placeholder="Case Study ID" required disabled={!!editingCaseStudyId} />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-500 mb-1">Industry</label>
                      <input type="text" value={newCaseStudy.industry} onChange={(e) => setNewCaseStudy(prev => ({ ...prev, industry: e.target.value }))} className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-sm" placeholder="Industry" required />
                    </div>
                    <div className="col-span-2">
                      <label className="block text-xs font-bold text-slate-500 mb-1">Headline / Title</label>
                      <input type="text" value={newCaseStudy.title} onChange={(e) => setNewCaseStudy(prev => ({ ...prev, title: e.target.value }))} className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-sm" placeholder="Headline / Title" required />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-500 mb-1">Metrics Before</label>
                      <input type="text" value={newCaseStudy.before} onChange={(e) => setNewCaseStudy(prev => ({ ...prev, before: e.target.value }))} className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-sm" placeholder="Metrics Before" required />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-500 mb-1">Metrics After</label>
                      <input type="text" value={newCaseStudy.after} onChange={(e) => setNewCaseStudy(prev => ({ ...prev, after: e.target.value }))} className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-sm" placeholder="Metrics After" required />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-500 mb-1">Video (Upload max 20MB)</label>
                      <div className="flex flex-col gap-1.5">
                        <input
                          type="file"
                          accept="video/*"
                          onChange={(e) => handleVideoUpload(e.target.files[0], 'video_url', setNewCaseStudy)}
                          className="w-full text-xs text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-semibold file:bg-accent/10 file:text-accent hover:file:bg-accent/20 cursor-pointer"
                        />
                        {newCaseStudy.video_url && (
                          <span className="text-[11px] text-emerald-600 font-mono break-all bg-emerald-50 dark:bg-emerald-950/20 px-2 py-1 rounded-md">
                            Uploaded: {newCaseStudy.video_url}
                          </span>
                        )}
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-500 mb-1">Image Representation (Upload)</label>
                      <div className="flex items-center gap-3">
                        <input
                          type="file"
                          accept="image/*"
                          onChange={(e) => handleImageUpload(e.target.files[0], 'image', setNewCaseStudy)}
                          className="w-full text-xs text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-semibold file:bg-accent/10 file:text-accent hover:file:bg-accent/20 cursor-pointer"
                        />
                        {newCaseStudy.image && (
                          <img
                            src={newCaseStudy.image.startsWith('/') || newCaseStudy.image.startsWith('http') ? newCaseStudy.image : ''}
                            className="h-10 w-10 object-cover rounded-xl shadow-xs shrink-0"
                            alt="Preview"
                            onError={(e) => { e.target.style.display = 'none'; }}
                          />
                        )}
                      </div>
                    </div>
                    <div className="col-span-2">
                      <label className="block text-xs font-bold text-slate-500 mb-1">Problem Details</label>
                      <textarea value={newCaseStudy.problem} onChange={(e) => setNewCaseStudy(prev => ({ ...prev, problem: e.target.value }))} className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-sm" placeholder="Problem Details" rows="2" required />
                    </div>
                    <div className="col-span-2">
                      <label className="block text-xs font-bold text-slate-500 mb-1">Solution Details</label>
                      <textarea value={newCaseStudy.solution} onChange={(e) => setNewCaseStudy(prev => ({ ...prev, solution: e.target.value }))} className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-sm" placeholder="Solution Details" rows="2" required />
                    </div>
                    <div className="col-span-2">
                      <label className="block text-xs font-bold text-slate-500 mb-1">Implementation Steps</label>
                      <textarea value={newCaseStudy.implementation} onChange={(e) => setNewCaseStudy(prev => ({ ...prev, implementation: e.target.value }))} className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-sm" placeholder="Implementation Steps" rows="2" required />
                    </div>
                    <div className="col-span-2">
                      <label className="block text-xs font-bold text-slate-500 mb-1">Results Summary</label>
                      <textarea value={newCaseStudy.results} onChange={(e) => setNewCaseStudy(prev => ({ ...prev, results: e.target.value }))} className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-sm" placeholder="Results summary" rows="2" required />
                    </div>
                    <div className="col-span-2">
                      <label className="block text-xs font-bold text-slate-500 mb-1">Impact Statement</label>
                      <textarea value={newCaseStudy.impact} onChange={(e) => setNewCaseStudy(prev => ({ ...prev, impact: e.target.value }))} className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-sm" placeholder="Impact statement" rows="2" required />
                    </div>
                  </div>
                  <button type="submit" className="w-full py-3 bg-accent text-white font-semibold rounded-xl text-xs uppercase flex items-center justify-center gap-1.5 cursor-pointer">
                    <Save className="h-4 w-4" /> Save Case Study
                  </button>
                </form>
              )}

              {/* 9. PARTNER FORM */}
              {modalType === 'partner' && (
                <form onSubmit={handleSavePartner} className="space-y-4">
                  <div className="grid grid-cols-1 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-500 mb-1">Category Title</label>
                      <input type="text" value={newPartner.title} onChange={(e) => setNewPartner(prev => ({ ...prev, title: e.target.value }))} className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-sm" placeholder="Technology Partners" required />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-500 mb-1">Affiliated Companies (comma separated)</label>
                      <input type="text" value={newPartner.partners} onChange={(e) => setNewPartner(prev => ({ ...prev, partners: e.target.value }))} className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-sm" placeholder="Google, Microsoft, AWS" required />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-500 mb-1">Category Scope Description</label>
                      <textarea value={newPartner.description} onChange={(e) => setNewPartner(prev => ({ ...prev, description: e.target.value }))} className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-white text-sm" placeholder="Category Scope Description" rows="3" required />
                    </div>
                  </div>
                  <button type="submit" className="w-full py-3 bg-accent text-white font-semibold rounded-xl text-xs uppercase flex items-center justify-center gap-1.5 cursor-pointer">
                    <Save className="h-4 w-4" /> Save Partner Type
                  </button>
                </form>
              )}

              {/* 10. RESOURCE FORM */}
              {modalType === 'resource' && (
                <form onSubmit={handleSaveResource} className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-500 mb-1">Resource ID</label>
                      <input type="text" value={newResource.resource_id} onChange={(e) => setNewResource(prev => ({ ...prev, resource_id: e.target.value }))} className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-sm" placeholder="Resource ID" required disabled={!!editingResourceId} />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-500 mb-1">Resource Title</label>
                      <input type="text" value={newResource.title} onChange={(e) => setNewResource(prev => ({ ...prev, title: e.target.value }))} className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-sm" placeholder="Resource Title" required />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-500 mb-1">Category</label>
                      <select value={newResource.category} onChange={(e) => setNewResource(prev => ({ ...prev, category: e.target.value }))} className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-sm">
                        <option value="Articles">Articles</option>
                        <option value="White Papers">White Papers</option>
                        <option value="Research Papers">Research Papers</option>
                        <option value="Tech Docs">Tech Docs</option>
                        <option value="Insights">Insights</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-500 mb-1">Publish Date</label>
                      <input type="text" value={newResource.date} onChange={(e) => setNewResource(prev => ({ ...prev, date: e.target.value }))} className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-sm" placeholder="Aug 12, 2026" required />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-500 mb-1">Read Time</label>
                      <input type="text" value={newResource.read_time} onChange={(e) => setNewResource(prev => ({ ...prev, read_time: e.target.value }))} className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-sm" placeholder="e.g. 10 min read" required />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-500 mb-1">Representation Icon</label>
                      <select value={newResource.image} onChange={(e) => setNewResource(prev => ({ ...prev, image: e.target.value }))} className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-sm">
                        <option value="sustainability">sustainability (Leaf)</option>
                        <option value="fireSafety">fireSafety (Fire)</option>
                        <option value="compliance">compliance (Shield)</option>
                        <option value="strata">strata (Strata)</option>
                        <option value="cortex">cortex (Mind)</option>
                        <option value="bidPrep">bidPrep (Chart)</option>
                      </select>
                    </div>
                    <div className="flex items-center gap-6 py-2 col-span-2">
                      <label className="flex items-center gap-2 text-xs font-bold text-slate-700 cursor-pointer">
                        <input type="checkbox" checked={newResource.trending} onChange={(e) => setNewResource(prev => ({ ...prev, trending: e.target.checked }))} className="rounded border-slate-300 text-accent focus:ring-accent" /> Trending Card
                      </label>
                      <label className="flex items-center gap-2 text-xs font-bold text-slate-700 cursor-pointer">
                        <input type="checkbox" checked={newResource.featured} onChange={(e) => setNewResource(prev => ({ ...prev, featured: e.target.checked }))} className="rounded border-slate-300 text-accent focus:ring-accent" /> Featured Card
                      </label>
                    </div>
                    <div className="col-span-2">
                      <label className="block text-xs font-bold text-slate-500 mb-1">Summary Content</label>
                      <textarea value={newResource.summary} onChange={(e) => setNewResource(prev => ({ ...prev, summary: e.target.value }))} className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-sm" placeholder="Summary Content" rows="3" required />
                    </div>
                  </div>
                  <button type="submit" className="w-full py-3 bg-accent text-white font-semibold rounded-xl text-xs uppercase flex items-center justify-center gap-1.5 cursor-pointer">
                    <Save className="h-4 w-4" /> Save Resource
                  </button>
                </form>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
      {/* Corporate Navigation Directory Drawer Overlay */}
      <AnimatePresence>
        {isNavDrawerOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs cursor-pointer"
              onClick={() => setIsNavDrawerOpen(false)}
            />

            {/* Right Drawer */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 bottom-0 z-55 w-full sm:w-[420px] max-w-full bg-white dark:bg-bg-secondary border-l border-slate-200 dark:border-slate-800 shadow-2xl p-6 sm:p-8 pt-24 pb-8 flex flex-col justify-between overflow-y-auto text-slate-800 dark:text-slate-100"
            >
              {/* Close Button */}
              <button
                onClick={() => setIsNavDrawerOpen(false)}
                className="absolute right-6 top-6 p-2 rounded-xl text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-all cursor-pointer shadow-xs"
              >
                <X className="h-6 w-6" />
              </button>

              <div className="w-full relative z-10">
                <span className="text-[10px] uppercase tracking-widest text-accent font-semibold block mb-6 font-display">
                  Corporate Navigation Directory
                </span>

                <motion.div
                  variants={{
                    hidden: {},
                    show: {
                      transition: {
                        staggerChildren: 0.05,
                        delayChildren: 0.08
                      }
                    }
                  }}
                  initial="hidden"
                  animate="show"
                  className="flex flex-col gap-1.5"
                >
                  {navLinks.map((link) => {
                    const hasSubPages = Boolean(link.subPages);
                    const isMore = Boolean(link.isMore);
                    const isActive = location.pathname === link.href;
                    const isMoreActive = isMore && moreLinks.some(sub => location.pathname === sub.href);

                    return (
                      <motion.div
                        key={link.name}
                        variants={{
                          hidden: { opacity: 0, x: 25 },
                          show: { opacity: 1, x: 0, transition: { type: 'spring', stiffness: 120, damping: 14 } }
                        }}
                        className="relative"
                        onMouseEnter={() => {
                          if (hasSubPages) setNavShowSubMenu(true);
                          if (isMore) setNavShowMoreMenu(true);
                        }}
                        onMouseLeave={() => {
                          if (hasSubPages) setNavShowSubMenu(false);
                          if (isMore) setNavShowMoreMenu(false);
                        }}
                      >
                        <div className="flex flex-col">
                          {hasSubPages ? (
                            <button
                              type="button"
                              onClick={() => setNavShowSubMenu(!navShowSubMenu)}
                              className="group flex items-start justify-between py-2.5 border-b border-slate-100 dark:border-slate-800/40 hover:border-accent/40 transition-colors cursor-pointer text-left w-full"
                            >
                              <span className={`text-xs sm:text-sm md:text-base font-bold font-display group-hover:text-accent transition-colors leading-snug whitespace-nowrap overflow-hidden text-ellipsis ${location.pathname.startsWith('/a8-')
                                ? 'bg-clip-text text-transparent bg-gradient-to-r from-accent via-[#ff6a75] to-amber-500 font-extrabold drop-shadow-sm'
                                : 'text-slate-900 dark:text-slate-100'
                                }`}>
                                {link.name}
                              </span>
                              <ChevronDown className={`w-4 h-4 text-accent transition-transform duration-300 shrink-0 mt-1 ${navShowSubMenu ? 'rotate-180' : ''}`} />
                            </button>
                          ) : isMore ? (
                            <button
                              type="button"
                              onClick={() => setNavShowMoreMenu(!navShowMoreMenu)}
                              className="group flex items-center justify-between py-2.5 border-b border-slate-100 dark:border-slate-800/40 hover:border-accent/40 transition-colors cursor-pointer text-left w-full"
                            >
                              <div className="flex items-center gap-2">
                                <span className={`text-base sm:text-lg font-bold font-display group-hover:text-accent transition-colors leading-snug ${isMoreActive
                                  ? 'bg-clip-text text-transparent bg-gradient-to-r from-accent via-[#ff6a75] to-amber-500 font-extrabold drop-shadow-sm'
                                  : 'text-slate-900 dark:text-slate-100'
                                  }`}>
                                  {link.name}
                                </span>
                                {isMoreActive && (
                                  <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
                                )}
                              </div>
                              <div className="flex items-center gap-2 shrink-0">
                                <span className="text-[11px] font-semibold text-slate-400 group-hover:text-accent font-display transition-colors">
                                  {link.items.length} items
                                </span>
                                <ChevronDown className={`w-4 h-4 text-accent transition-transform duration-300 ${navShowMoreMenu ? 'rotate-180' : ''}`} />
                              </div>
                            </button>
                          ) : (
                            <Link
                              to={link.href}
                              onClick={() => setIsNavDrawerOpen(false)}
                              className="group flex items-start justify-between py-2.5 border-b border-slate-100 dark:border-slate-800/40 hover:border-accent/40 transition-colors cursor-pointer"
                            >
                              <span className={`text-base sm:text-lg font-bold font-display group-hover:text-accent transition-colors leading-snug pr-2 ${location.pathname === link.href
                                ? 'bg-clip-text text-transparent bg-gradient-to-r from-accent via-[#ff6a75] to-amber-500 font-extrabold drop-shadow-sm'
                                : 'text-slate-900 dark:text-slate-100'
                                }`}>
                                {link.name}
                              </span>
                              <span className="text-xs font-semibold text-accent/0 group-hover:text-accent/100 transform translate-x-[-10px] group-hover:translate-x-0 transition-all font-display shrink-0 mt-1">
                                Explore →
                              </span>
                            </Link>
                          )}

                          {/* Hover / Click Interactive Small Window Popover for Facilities Management */}
                          <AnimatePresence>
                            {hasSubPages && navShowSubMenu && (
                              <motion.div
                                initial={{ opacity: 0, y: -8, height: 0 }}
                                animate={{ opacity: 1, y: 0, height: 'auto' }}
                                exit={{ opacity: 0, y: -8, height: 0 }}
                                transition={{ duration: 0.25 }}
                                className="mt-2 mb-2 p-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-accent/30 rounded-2xl shadow-xl backdrop-blur-md overflow-hidden space-y-2"
                              >
                                <span className="text-[10px] uppercase tracking-wider text-accent font-mono font-bold block px-1">
                                  Facilities Management Packages
                                </span>

                                <div className="grid grid-cols-1 gap-2">
                                  {link.subPages.map((sub) => {
                                    const hasPages = Boolean(sub.pages);
                                    return (
                                      <div key={sub.title} className="rounded-xl border border-slate-200/80 dark:border-slate-700/50 bg-white dark:bg-slate-800/80 overflow-hidden">

                                        {/* Module Header Row */}
                                        <div
                                          className="p-2.5 flex items-center justify-between hover:bg-accent/10 transition-colors cursor-pointer group/sub"
                                          onMouseEnter={() => hasPages && setNavCmmsOpen(true)}
                                          onClick={() => {
                                            if (hasPages) {
                                              setNavCmmsOpen(!navCmmsOpen);
                                            } else {
                                              setIsNavDrawerOpen(false);
                                              setNavShowSubMenu(false);
                                            }
                                          }}
                                        >
                                          <Link
                                            to={sub.href}
                                            onClick={(e) => {
                                              e.stopPropagation();
                                              setIsNavDrawerOpen(false);
                                              setNavShowSubMenu(false);
                                            }}
                                            className="flex-1"
                                          >
                                            <div className="text-xs font-extrabold text-slate-900 dark:text-white group-hover/sub:text-accent font-display flex items-center gap-1.5">
                                              <span className="w-2 h-2 rounded-full bg-accent"></span>
                                              {sub.title}
                                            </div>
                                            <span className="text-[10px] text-slate-500 dark:text-slate-400 font-sans block mt-0.5">
                                              {sub.desc}
                                            </span>
                                          </Link>

                                          {hasPages && (
                                            <button
                                              onClick={(e) => {
                                                e.stopPropagation();
                                                setNavCmmsOpen(!navCmmsOpen);
                                              }}
                                              className="p-1 rounded-md text-accent hover:bg-accent/20 transition-all cursor-pointer ml-2 shrink-0"
                                            >
                                              <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-300 ${navCmmsOpen ? 'rotate-180' : ''}`} />
                                            </button>
                                          )}
                                        </div>

                                        {/* Nested 3 Pages for A8 CMMS */}
                                        {hasPages && navCmmsOpen && (
                                          <div className="p-2 pt-1 border-t border-slate-200/50 dark:border-slate-700/40 bg-slate-50/70 dark:bg-slate-900/60 space-y-1.5">
                                            <span className="text-[9px] uppercase font-mono font-bold text-slate-400 dark:text-slate-500 px-1">
                                              A8 CMMS Sections (5 Pages)
                                            </span>
                                            {sub.pages.map((p, pIdx) => (
                                              <Link
                                                key={p.title}
                                                to={p.href}
                                                onClick={() => {
                                                  setIsNavDrawerOpen(false);
                                                  setNavShowSubMenu(false);
                                                }}
                                                className="p-2 rounded-lg bg-white dark:bg-slate-800 hover:bg-accent/15 dark:hover:bg-accent/25 border border-slate-200/60 dark:border-slate-700/40 hover:border-accent transition-all flex items-center justify-between group/page"
                                              >
                                                <div className="flex items-center gap-2">
                                                  <span className="w-5 h-5 rounded-md bg-red-100 dark:bg-red-950/60 text-[#e30613] text-[10px] font-bold font-mono flex items-center justify-center shrink-0">
                                                    0{pIdx + 1}
                                                  </span>
                                                  <div>
                                                    <div className="text-[11px] font-bold text-slate-900 dark:text-white group-hover/page:text-[#e30613] font-display">
                                                      {p.title}
                                                    </div>
                                                    <div className="text-[9px] text-slate-500 dark:text-slate-400 font-sans">
                                                      {p.desc}
                                                    </div>
                                                  </div>
                                                </div>
                                                <span className="text-xs text-[#e30613] font-bold opacity-0 group-hover/page:opacity-100 transition-opacity">
                                                  →
                                                </span>
                                              </Link>
                                            ))}
                                          </div>
                                        )}

                                      </div>
                                    );
                                  })}
                                </div>
                              </motion.div>
                            )}
                          </AnimatePresence>

                          {/* Hover / Click Interactive Popover for More Menu */}
                          <AnimatePresence>
                            {isMore && navShowMoreMenu && (
                              <motion.div
                                initial={{ opacity: 0, y: -8, height: 0 }}
                                animate={{ opacity: 1, y: 0, height: 'auto' }}
                                exit={{ opacity: 0, y: -8, height: 0 }}
                                transition={{ duration: 0.25 }}
                                className="mt-2 mb-2 p-2.5 sm:p-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-accent/30 rounded-2xl shadow-xl backdrop-blur-md overflow-hidden space-y-1.5"
                              >
                                <div className="flex items-center justify-between px-2 pt-1 pb-0.5">
                                  <span className="text-[10px] uppercase tracking-wider text-accent font-mono font-bold block">
                                    More Corporate Pages
                                  </span>
                                  <span className="text-[9px] text-slate-400 font-mono">
                                    Hover / Click to View
                                  </span>
                                </div>

                                <div className="grid grid-cols-1 gap-1.5">
                                  {link.items.map((subItem) => {
                                    const isItemActive = location.pathname === subItem.href;
                                    return (
                                      <Link
                                        key={subItem.name}
                                        to={subItem.href}
                                        onClick={() => {
                                          setIsNavDrawerOpen(false);
                                          setNavShowMoreMenu(false);
                                        }}
                                        className={`p-2.5 rounded-xl border transition-all flex items-center justify-between group/subitem ${isItemActive
                                          ? 'bg-accent/15 border-accent text-accent font-semibold'
                                          : 'bg-white dark:bg-slate-800/80 border-slate-200/50 dark:border-slate-700/50 hover:bg-accent/10 hover:border-accent/40 text-slate-900 dark:text-slate-100'
                                          }`}
                                      >
                                        <div className="flex-1 pr-2">
                                          <div className={`text-xs sm:text-sm font-bold font-display group-hover/subitem:text-accent transition-colors flex items-center gap-2 ${isItemActive ? 'text-accent' : ''
                                            }`}>
                                            <span className={`w-1.5 h-1.5 rounded-full ${isItemActive ? 'bg-accent' : 'bg-accent/60 group-hover/subitem:bg-accent'} shrink-0`} />
                                            <span>{subItem.name}</span>
                                          </div>
                                          {subItem.desc && (
                                            <p className="text-[10px] text-slate-500 dark:text-slate-400 font-sans mt-0.5 pl-3.5 line-clamp-1">
                                              {subItem.desc}
                                            </p>
                                          )}
                                        </div>
                                        <span className={`text-xs font-semibold text-accent transition-all shrink-0 ${isItemActive ? 'opacity-100 translate-x-0' : 'opacity-0 group-hover/subitem:opacity-100 translate-x-[-4px] group-hover/subitem:translate-x-0'
                                          }`}>
                                          →
                                        </span>
                                      </Link>
                                    );
                                  })}
                                </div>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      </motion.div>
                    );
                  })}
                </motion.div>
              </div>

              {/* Sidebar Footer */}
              <div className="w-full border-t border-slate-200/60 dark:border-slate-800/60 pt-6 mt-8 flex flex-col gap-3 text-[11px] text-slate-400 relative z-10">
                <p>© {new Date().getFullYear()} Aptiv8 IT Solutions. All rights reserved.</p>
                <div className="flex flex-col gap-1">
                  <span>Singapore Hub: 8 Burn Rd, Trivex</span>
                  <a href="mailto:Admin@Aptiveight.com" className="hover:underline text-accent">Admin@Aptiveight.com</a>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

    </div>
  );
}
