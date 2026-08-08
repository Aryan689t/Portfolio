import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Terminal, Cpu, FileCode, Palette, Braces, Atom, Server, Layers,
  Github, Linkedin, ExternalLink, Mail, FileText, Send, CheckCircle2,
  AlertCircle, Menu, X, ArrowUpRight, Award, HelpCircle
} from 'lucide-react';
import { skills } from './config/skills';
import './App.css';

// Dynanic Icon component mapping
const IconMap = {
  Terminal, Cpu, FileCode, Palette, Braces, Atom, Server, Layers
};

function SkillIcon({ name, className }) {
  const IconComponent = IconMap[name] || FileCode;
  return <IconComponent className={className} />;
}


// A small editorial cover gives every repository a distinct visual identity.
function ProjectVisual({ title, language }) {
  const getGradient = (lang) => {
    switch (lang?.toLowerCase()) {
      case 'javascript': return 'from-amber-500/35 to-orange-600/20';
      case 'typescript': return 'from-blue-500/35 to-indigo-600/20';
      case 'c++': return 'from-purple-500/35 to-indigo-600/20';
      case 'c': return 'from-blue-600/35 to-sky-700/20';
      case 'html': return 'from-orange-500/35 to-red-600/20';
      case 'css': return 'from-pink-500/35 to-rose-600/20';
      default: return 'from-teal-500/35 to-emerald-600/20';
    }
  };

  return (
    <div className={`w-full h-32 sm:h-36 bg-gradient-to-br ${getGradient(language)} rounded-xl border border-white/10 flex items-end p-4 relative overflow-hidden select-none group-hover:scale-[1.02] transition-transform duration-300`}>
      <div className="absolute -top-10 -right-8 w-32 h-32 rounded-full bg-white/10"></div>
      <div className="absolute bottom-5 right-7 w-12 h-12 rounded-full border border-white/20"></div>
      <div className="absolute top-5 left-5 w-7 h-7 bg-white/10 rounded-full"></div>
      <div className="relative z-10 text-left">
        <div className="text-[10px] tracking-[0.16em] uppercase text-white/60 mb-1">Selected work</div>
        <div className="font-display text-base sm:text-lg font-bold text-white leading-tight">{title.replace(/[-_]/g, ' ')}</div>
      </div>
    </div>
  );
}

function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [projects, setProjects] = useState([]);
  const [leetcode, setLeetcode] = useState(null);
  const [projectsLoading, setProjectsLoading] = useState(true);
  const [leetcodeLoading, setLeetcodeLoading] = useState(true);
  
  // Contact Form States
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [formStatus, setFormStatus] = useState(null); // 'sending', 'success', 'error'

  const backendUrl = '';

  // Navigation Links
  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'skills', label: 'Skills' },
    { id: 'work', label: 'Work' },
    { id: 'journey', label: 'Journey' },
    { id: 'contact', label: 'Contact' }
  ];

  // Active Section Tracker on Scroll
  useEffect(() => {
    const handleScroll = () => {
      // Track the section at the reader's focal point instead of relying on
      // the bottom of a section. This also works reliably for the final section.
      const scrollPosition = window.scrollY + window.innerHeight * 0.35;
      let currentSection = navItems[0].id;

      for (const item of navItems) {
        const el = document.getElementById(item.id);
        if (el && scrollPosition >= el.offsetTop - 80) {
          currentSection = item.id;
        }
      }

      setActiveSection(currentSection);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Fetch GitHub Projects and Leetcode Stats
  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const res = await fetch(`${backendUrl}/api/projects`);
        if (!res.ok) throw new Error('API failed');
        const data = await res.json();
        setProjects(data);
      } catch (err) {
        console.error('Error fetching projects:', err);
      } finally {
        setProjectsLoading(false);
      }
    };

    const fetchLeetcode = async () => {
      try {
        const res = await fetch(`${backendUrl}/api/leetcode`);
        if (!res.ok) throw new Error('API failed');
        const data = await res.json();
        setLeetcode(data);
      } catch (err) {
        console.error('Error fetching Leetcode stats:', err);
      } finally {
        setLeetcodeLoading(false);
      }
    };

    fetchProjects();
    fetchLeetcode();
  }, []);

  // Handle Contact Submit
  const handleContactSubmit = async (e) => {
    e.preventDefault();
    if (!email || !message) return;

    setFormStatus('sending');
    try {
      const res = await fetch(`${backendUrl}/api/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, message })
      });
      if (res.ok) {
        setFormStatus('success');
        setName('');
        setEmail('');
        setMessage('');
      } else {
        throw new Error('Server error submitting contact form');
      }
    } catch (err) {
      console.error(err);
      setFormStatus('error');
    }
  };

  const handleNavClick = (id) => {
    setIsMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      window.scrollTo({
        top: el.offsetTop - 80,
        behavior: 'smooth'
      });
      setActiveSection(id);
    }
  };

  return (
    <div className="relative min-h-screen bg-[#0c0e14] text-slate-100 overflow-hidden font-sans selection:bg-violet-600 selection:text-white">
      
      {/* Background — clean soft ambient blobs, no grid */}
      <div className="portfolio-background absolute inset-0 pointer-events-none z-0 overflow-hidden" aria-hidden="true">
        {/* Top-left warm indigo blob */}
        <div className="absolute top-[-18%] left-[-12%] w-[58%] h-[58%] rounded-full bg-indigo-600/12 blur-[150px] animate-blob-1"></div>
        {/* Bottom-right violet blob */}
        <div className="absolute bottom-[-18%] right-[-12%] w-[62%] h-[62%] rounded-full bg-violet-600/10 blur-[160px] animate-blob-2"></div>
        {/* Centre-right subtle rose accent */}
        <div className="absolute top-[38%] right-[12%] w-[26%] h-[32%] rounded-full bg-fuchsia-500/5 blur-[120px] animate-blob-1"></div>
      </div>

      {/* Sticky Header */}
      <header className="fixed top-0 left-0 right-0 z-50 glass-nav">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center cursor-pointer" onClick={() => handleNavClick('home')}>
            <span className="font-display font-extrabold text-xl tracking-tight text-white flex items-center gap-1">
              TATHAGAT<span className="w-1.5 h-1.5 rounded-full bg-purple-500 shadow-[0_0_8px_#a855f7]"></span>
            </span>
          </div>

          {/* Desktop Nav Items */}
          <nav className="hidden md:flex items-center gap-1.5 bg-slate-950/40 p-1 rounded-full border border-white/5">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`px-4 py-1.5 rounded-full text-xs font-semibold tracking-wide transition-all duration-300 ${
                  activeSection === item.id 
                    ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg shadow-purple-500/20' 
                    : 'text-slate-400 hover:text-slate-200 hover:bg-white/5'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Contact Trigger (Desktop) */}
          <div className="hidden md:block">
            <button 
              onClick={() => handleNavClick('contact')}
              className="bg-white/5 hover:bg-white/10 px-4 py-2 rounded-lg text-xs font-bold border border-white/10 hover:border-purple-500/30 transition-all duration-300"
            >
              Resume / Contact
            </button>
          </div>

          {/* Mobile Menu Icon */}
          <button 
            className="md:hidden p-2 text-slate-400 hover:text-white"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Dropdown Nav */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="absolute top-20 left-0 right-0 bg-[#090d16]/95 border-b border-white/5 backdrop-blur-xl px-6 py-8 flex flex-col gap-4 md:hidden z-40"
            >
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`text-left py-2.5 px-4 rounded-lg text-sm font-semibold tracking-wide transition-all duration-200 ${
                    activeSection === item.id 
                      ? 'bg-gradient-to-r from-blue-600/35 to-purple-600/35 text-white border-l-2 border-purple-500' 
                      : 'text-slate-400 hover:text-slate-200 hover:bg-white/5'
                  }`}
                >
                  {item.label}
                </button>
              ))}
              <button 
                onClick={() => handleNavClick('contact')}
                className="mt-2 w-full bg-gradient-to-r from-blue-600 to-purple-600 py-3 rounded-lg text-xs font-bold text-center"
              >
                Resume & Contact
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Main Container */}
      <main className="max-w-7xl mx-auto px-6 relative z-10 pt-20">
        
        {/* HERO SECTION */}
        <section id="home" className="min-h-[85vh] flex flex-col justify-center py-20 relative">
          <div className="max-w-3xl space-y-6 text-left">
            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 bg-purple-500/10 px-3.5 py-1.5 rounded-full border border-purple-500/20"
            >
              <span className="w-2 h-2 rounded-full bg-purple-500 animate-pulse"></span>
              <span className="text-[10px] sm:text-xs font-bold tracking-widest text-purple-300 uppercase">Available for Work & Collabs</span>
            </motion.div>

            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-display font-extrabold text-5xl sm:text-7xl leading-tight text-white tracking-tight"
            >
              Hi, I'm <span className="text-gradient">Tathagat</span>
            </motion.h1>

            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="font-display text-xl sm:text-3xl font-medium text-slate-300 tracking-wide max-w-2xl leading-relaxed"
            >
              Full-stack developer building highly performant, AI-integrated web apps.
            </motion.p>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-wrap items-center gap-4 pt-4"
            >
              <button 
                onClick={() => handleNavClick('work')}
                className="px-6 py-3 rounded-lg bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-xs font-bold tracking-wider uppercase text-white shadow-lg shadow-purple-500/20 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 flex items-center gap-2"
              >
                See My Work
                <ArrowUpRight size={16} />
              </button>
              
              <button 
                onClick={() => handleNavClick('contact')}
                className="px-6 py-3 rounded-lg bg-white/5 hover:bg-white/10 text-xs font-bold tracking-wider uppercase text-slate-300 hover:text-white border border-white/10 hover:border-purple-500/20 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200"
              >
                Get In Touch
              </button>
            </motion.div>

            {/* Quick Links strip */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="flex items-center gap-5 pt-8 text-slate-400"
            >
              <a href="https://github.com/Aryan689t" target="_blank" rel="noreferrer" className="hover:text-purple-400 transition-colors">
                <Github size={20} />
              </a>
              <a href="https://www.linkedin.com/in/tathagat-aryan-4993a1286" target="_blank" rel="noreferrer" className="hover:text-purple-400 transition-colors">
                <Linkedin size={20} />
              </a>
              <a href="https://leetcode.com/u/Ary230/" target="_blank" rel="noreferrer" className="hover:text-purple-400 transition-colors flex items-center gap-1 font-mono text-xs">
                <Award size={18} className="text-amber-500" /> LeetCode
              </a>
            </motion.div>
          </div>
        </section>

        {/* SKILLS SECTION */}
        <section id="skills" className="py-20 border-t border-slate-900">
          <div className="text-left space-y-2 mb-12">
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-white">
              Skills <span className="text-purple-500">&amp;</span> Expertise
            </h2>
            <p className="text-slate-400 text-sm max-w-md">
              A curated technology stack optimized for building fast web portals and complex application servers.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {skills.map((skill, index) => (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="glass-panel p-5 rounded-xl border border-white/5 flex flex-col justify-between h-36 group glow-hover-teal transition-all duration-300"
              >
                <div className="flex items-center justify-between">
                  <div className={`p-2.5 rounded-lg bg-gradient-to-br ${skill.color} text-white`}>
                    <SkillIcon name={skill.icon} className="w-5 h-5" />
                  </div>
                  <span className="text-[10px] font-mono text-slate-500 tracking-wider uppercase">{skill.category}</span>
                </div>
                <div className="text-left">
                  <h3 className="font-display font-bold text-lg text-white group-hover:text-teal-400 transition-colors">{skill.name}</h3>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* PROJECTS SECTION */}
        <section id="work" className="py-20 border-t border-slate-900">
          <div className="text-left space-y-2 mb-12">
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-white">
              Featured <span className="text-gradient">Projects</span>
            </h2>
            <p className="text-slate-400 text-sm max-w-md">
              Direct evidence of implementation capacity. Curated repositories fetched directly from GitHub.
            </p>
          </div>


          {/* GitHub Repos Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projectsLoading ? (
              // Loading State Skeletons
              [1, 2, 3].map(i => (
                <div key={i} className="glass-panel p-6 rounded-xl border border-white/5 animate-pulse h-[300px]"></div>
              ))
            ) : (
              projects
                .map((repo) => (
                  <motion.div
                    key={repo.id}
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="glass-panel p-5 rounded-xl border border-white/5 flex flex-col justify-between h-[340px] text-left hover:border-purple-500/20 hover:scale-[1.01] transition-all duration-300 group glow-hover"
                  >
                    <div className="space-y-4">
                      {/* Interactive Visual schematic representation */}
                      <ProjectVisual title={repo.name} language={repo.language} />
                      
                      <div className="space-y-1.5">
                        <h4 className="font-display font-bold text-lg text-white group-hover:text-purple-400 transition-colors line-clamp-1">
                          {repo.name.replace(/[-_]/g, ' ')}
                        </h4>
                        <p className="text-slate-400 text-xs line-clamp-2 leading-relaxed">
                          {repo.description || 'No description provided. Click the link below to inspect files on GitHub.'}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between border-t border-slate-900 pt-3 mt-4">
                      <span className="text-[10px] font-mono text-purple-300 font-bold bg-purple-950/40 px-2 py-0.5 rounded border border-purple-500/10">
                        {repo.language || 'Code'}
                      </span>
                      <a 
                        href={repo.html_url} 
                        target="_blank" 
                        rel="noreferrer"
                        className="text-xs font-bold text-slate-400 hover:text-white flex items-center gap-1 transition-colors"
                      >
                        GitHub <ExternalLink size={12} />
                      </a>
                    </div>
                  </motion.div>
                ))
            )}
          </div>

          {/* LEETCODE COMPANION STRIP */}
          <div className="mt-12 bg-slate-950/40 border border-white/5 rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-8 relative overflow-hidden">
            <div className="text-left space-y-2 z-10">
              <div className="inline-flex items-center gap-1.5 text-xs text-[#f0b96a] font-bold uppercase tracking-wider">
                <Award size={16} /> Problem solving practice
              </div>
              <h3 className="font-display font-bold text-xl sm:text-2xl text-white">LeetCode Metrics</h3>
              <p className="text-slate-400 text-xs max-w-sm">
                Live totals from my LeetCode profile, refreshed every 15 minutes.
              </p>
            </div>

            {leetcodeLoading ? (
              <div className="w-full md:w-auto flex items-center gap-4 animate-pulse">
                <div className="w-20 h-20 bg-slate-900 rounded-full"></div>
                <div className="space-y-2">
                  <div className="w-32 h-4 bg-slate-900 rounded"></div>
                  <div className="w-20 h-4 bg-slate-900 rounded"></div>
                </div>
              </div>
            ) : (
              leetcode && (
                <div className="w-full md:w-auto flex flex-col sm:flex-row items-center gap-6 sm:gap-10 z-10">
                  {/* Solved Count Circle */}
                  <div className="flex items-center gap-4 bg-black/15 border border-white/10 px-6 py-4 rounded-xl">
                    <div className="text-center">
                      <div className="text-3xl font-extrabold text-white">{leetcode.totalSolved}</div>
                      <div className="text-[9px] text-slate-400 uppercase tracking-widest mt-0.5">Problems Solved</div>
                    </div>
                    <div className="w-px h-10 bg-slate-800"></div>
                    <div>
                      <div className="text-xs text-slate-400">Profile: <a href={`https://leetcode.com/u/${leetcode.username || 'Ary230'}/`} target="_blank" rel="noreferrer" className="text-[#f0b96a] font-bold hover:underline">view live</a></div>
                      <div className="text-xs text-slate-400">Acceptance: <span className="text-[#98c7af] font-bold">{leetcode.acceptanceRate}%</span></div>
                    </div>
                  </div>

                  {/* Level Progress meters */}
                  <div className="w-full sm:w-48 space-y-2 text-left">
                    {/* Easy */}
                    <div>
                      <div className="flex justify-between text-[10px] font-mono text-slate-400 mb-0.5">
                        <span>Easy</span>
                        <span className="text-emerald-400">{leetcode.easySolved}</span>
                      </div>
                      <div className="w-full h-1.5 bg-slate-900 rounded-full overflow-hidden">
                        <div className="bg-emerald-400 h-full rounded-full" style={{ width: `${leetcode.totalSolved ? (leetcode.easySolved / leetcode.totalSolved) * 100 : 0}%` }}></div>
                      </div>
                    </div>
                    
                    {/* Medium */}
                    <div>
                      <div className="flex justify-between text-[10px] font-mono text-slate-400 mb-0.5">
                        <span>Medium</span>
                        <span className="text-amber-400">{leetcode.mediumSolved}</span>
                      </div>
                      <div className="w-full h-1.5 bg-slate-900 rounded-full overflow-hidden">
                        <div className="bg-amber-400 h-full rounded-full" style={{ width: `${leetcode.totalSolved ? (leetcode.mediumSolved / leetcode.totalSolved) * 100 : 0}%` }}></div>
                      </div>
                    </div>

                    {/* Hard */}
                    <div>
                      <div className="flex justify-between text-[10px] font-mono text-slate-400 mb-0.5">
                        <span>Hard</span>
                        <span className="text-rose-500">{leetcode.hardSolved}</span>
                      </div>
                      <div className="w-full h-1.5 bg-slate-900 rounded-full overflow-hidden">
                        <div className="bg-rose-500 h-full rounded-full" style={{ width: `${leetcode.totalSolved ? (leetcode.hardSolved / leetcode.totalSolved) * 100 : 0}%` }}></div>
                      </div>
                    </div>
                  </div>
                </div>
              )
            )}
            
            {/* Subtle background light */}
            <div className="absolute right-0 top-0 w-48 h-48 bg-amber-500/5 rounded-full blur-3xl pointer-events-none"></div>
          </div>
        </section>

        {/* JOURNEY SECTION */}
        <section id="journey" className="py-20 border-t border-slate-900">
          <div className="text-left space-y-2 mb-12">
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-white">
              The <span className="text-gradient">Journey</span>
            </h2>
            <p className="text-slate-400 text-sm max-w-md">
              Proof of initiative and structural progression — showing daily dedication to software mastery.
            </p>
          </div>

          {/* Chronological Timeline */}
          <div className="relative border-l border-slate-800 ml-4 md:ml-6 space-y-12 text-left">
            
            {/* Step 1 */}
            <div className="relative pl-8 md:pl-10">
              <span className="absolute -left-3.5 top-1 flex items-center justify-center w-7 h-7 rounded-full bg-slate-900 border-2 border-purple-500 text-purple-400">
                <FileCode size={14} />
              </span>
              <div className="space-y-2">
                <span className="text-[10px] font-mono text-purple-300 font-bold bg-purple-950/40 px-2 py-0.5 rounded border border-purple-500/10">STAGE 1: FOUNDATIONS</span>
                <h3 className="font-display font-bold text-xl text-white">JS Foundations &amp; Micro-Projects</h3>
                <p className="text-slate-400 text-sm max-w-2xl leading-relaxed">
                  Built and shipped several interactive web projects to establish clean DOM manipulation, event-driven architecture, and browser state management (task manager, quiz sites, and attendance calculators) before moving to full-stack logic.
                </p>
              </div>
            </div>

            {/* Step 2 */}
            <div className="relative pl-8 md:pl-10">
              <span className="absolute -left-3.5 top-1 flex items-center justify-center w-7 h-7 rounded-full bg-slate-900 border-2 border-blue-500 text-blue-400">
                <Terminal size={14} />
              </span>
              <div className="space-y-2">
                <span className="text-[10px] font-mono text-blue-300 font-bold bg-blue-950/40 px-2 py-0.5 rounded border border-blue-500/10">STAGE 2: ALGORITHMIC RIGOR</span>
                <h3 className="font-display font-bold text-xl text-white">Striver's A2Z DSA Sheet</h3>
                <p className="text-slate-400 text-sm max-w-2xl leading-relaxed">
                  Currently executing Striver's A2Z Roadmap to solidify data structures and algorithms. Actively solving core problems covering arrays, trees, dynamic programming, and complexity reduction.
                </p>
              </div>
            </div>

            {/* Step 3 */}
            <div className="relative pl-8 md:pl-10">
              <span className="absolute -left-3.5 top-1 flex items-center justify-center w-7 h-7 rounded-full bg-slate-900 border-2 border-teal-500 text-teal-400">
                <Cpu size={14} />
              </span>
              <div className="space-y-2">
                <span className="text-[10px] font-mono text-teal-300 font-bold bg-teal-950/40 px-2 py-0.5 rounded border border-teal-500/10">STAGE 3: HARDWARE &amp; NETWORKS</span>
                <h3 className="font-display font-bold text-xl text-white">Maker Challenge '26 (SRM)</h3>
                <p className="text-slate-400 text-sm max-w-2xl leading-relaxed">
                  Designed the **Smart Waste Overflow Alert Network** concept. Engineered the linkage of ultrasonic IoT nodes to monitor fills, paired with server-side route optimization algorithms to speed up waste management collection.
                </p>
              </div>
            </div>

            {/* Step 4 */}
            <div className="relative pl-8 md:pl-10">
              <span className="absolute -left-3.5 top-1 flex items-center justify-center w-7 h-7 rounded-full bg-slate-900 border-2 border-amber-500 text-amber-400">
                <Server size={14} />
              </span>
              <div className="space-y-2">
                <span className="text-[10px] font-mono text-amber-300 font-bold bg-amber-950/40 px-2 py-0.5 rounded border border-amber-500/10">STAGE 4: SYSTEMS ARCHITECT</span>
                <h3 className="font-display font-bold text-xl text-white">Full-Stack Portals</h3>
                <p className="text-slate-400 text-sm max-w-2xl leading-relaxed">
                  Creating integrated web systems and this portfolio. Focusing on caching client proxies, security middleware, and state sync databases to deliver optimized developer architectures.
                </p>
              </div>
            </div>

          </div>
        </section>

        {/* CONTACT SECTION */}
        <section id="contact" className="py-20 border-t border-slate-900">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 text-left">
            
            {/* Left Info Side */}
            <div className="lg:col-span-5 space-y-6">
              <div className="space-y-2">
                <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-white">
                  Get in <span className="text-gradient">Touch</span>
                </h2>
                <p className="text-slate-400 text-sm leading-relaxed max-w-sm">
                  Whether you have an project opening, a codebase to optimize, or simply want to chat syntax — send a message.
                </p>
              </div>

              <div className="space-y-4 pt-4">
                <a href="mailto:tathagataryan2006@gmail.com" className="flex items-center gap-3 text-slate-300 hover:text-purple-400 transition-colors text-sm font-mono">
                  <span className="p-2 rounded-lg bg-slate-950/80 border border-white/5"><Mail size={16} /></span>
                  tathagataryan2006@gmail.com
                </a>
                <a href="https://github.com/Aryan689t" target="_blank" rel="noreferrer" className="flex items-center gap-3 text-slate-300 hover:text-purple-400 transition-colors text-sm font-mono">
                  <span className="p-2 rounded-lg bg-slate-950/80 border border-white/5"><Github size={16} /></span>
                  github.com/Aryan689t
                </a>
                <a href="https://www.linkedin.com/in/tathagat-aryan-4993a1286" target="_blank" rel="noreferrer" className="flex items-center gap-3 text-slate-300 hover:text-purple-400 transition-colors text-sm font-mono">
                  <span className="p-2 rounded-lg bg-slate-950/80 border border-white/5"><Linkedin size={16} /></span>
                  linkedin.com/in/tathagat-aryan
                </a>
              </div>

              <div className="pt-6">
                <div className="inline-flex items-center gap-2 px-5 py-2.5 bg-slate-950/80 border border-white/5 text-xs font-bold rounded-lg text-slate-500 cursor-not-allowed select-none">
                  <FileText size={16} />
                  Resume
                  <span className="ml-1 text-[9px] font-mono bg-purple-500/10 text-purple-400 border border-purple-500/20 px-1.5 py-0.5 rounded-full tracking-wider uppercase">Coming Soon</span>
                </div>
              </div>
            </div>

            {/* Right Form Side */}
            <div className="lg:col-span-7">
              <div className="glass-panel p-6 sm:p-8 rounded-2xl border border-white/5 relative">
                <form onSubmit={handleContactSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-wider">Your Name</label>
                      <input 
                        type="text" 
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Elon Musk" 
                        className="w-full bg-slate-950/50 border border-white/5 focus:border-purple-500/50 focus:outline-none rounded-lg px-4 py-3 text-sm text-white placeholder-slate-600 transition-colors"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-wider">Email Address *</label>
                      <input 
                        type="email" 
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="elon@spacex.com" 
                        className="w-full bg-slate-950/50 border border-white/5 focus:border-purple-500/50 focus:outline-none rounded-lg px-4 py-3 text-sm text-white placeholder-slate-600 transition-colors"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-wider">Message *</label>
                    <textarea 
                      rows="4"
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="I noticed your work. Let's discuss an engineering role or collaboration..." 
                      className="w-full bg-slate-950/50 border border-white/5 focus:border-purple-500/50 focus:outline-none rounded-lg px-4 py-3 text-sm text-white placeholder-slate-600 transition-colors resize-none"
                    ></textarea>
                  </div>

                  <button 
                    type="submit"
                    disabled={formStatus === 'sending'}
                    className="w-full py-3 rounded-lg bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 disabled:opacity-50 text-xs font-bold uppercase tracking-wider text-white shadow-lg shadow-purple-500/20 hover:scale-[1.01] active:scale-[0.99] transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer"
                  >
                    {formStatus === 'sending' ? (
                      'Transmitting message...'
                    ) : (
                      <>
                        Send Message
                        <Send size={14} />
                      </>
                    )}
                  </button>

                  {/* Notification Banners */}
                  <AnimatePresence>
                    {formStatus === 'success' && (
                      <motion.div 
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        className="flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 p-4 rounded-lg text-xs"
                      >
                        <CheckCircle2 size={16} />
                        <span>Message transmitted successfully! Tathagat will respond shortly.</span>
                      </motion.div>
                    )}

                    {formStatus === 'error' && (
                      <motion.div 
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        className="flex items-center gap-2 bg-red-500/10 border border-red-500/20 text-red-400 p-4 rounded-lg text-xs"
                      >
                        <AlertCircle size={16} />
                        <span>Transmission error. Please verify backend state or contact directly.</span>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </form>
              </div>
            </div>

          </div>
        </section>

      </main>

      {/* Footer */}
      <footer className="border-t border-slate-900 bg-slate-950/40 py-8 text-center text-xs text-slate-500 relative z-10">
        <p>&copy; {new Date().getFullYear()} Tathagat. All rights reserved. Credibility &amp; code-driven scrolling.</p>
      </footer>
    </div>
  );
}

export default App;
