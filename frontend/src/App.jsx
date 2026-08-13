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
    { id: 'work', label: 'Projects' },
    { id: 'journey', label: 'Journey' },
    { id: 'contact', label: 'Contact' }
  ];

  // Active Section Tracker on Scroll
  useEffect(() => {
    let animationFrame;

    const handleScroll = () => {
      const headerOffset = 80;
      const scrollRoot = document.scrollingElement || document.documentElement;
      const scrollTop = scrollRoot.scrollTop;
      const viewportHeight = scrollRoot.clientHeight;
      const scrollPosition = scrollTop + headerOffset + (viewportHeight - headerOffset) * 0.35;
      let currentSection = navItems[0].id;

      for (const item of navItems) {
        const el = document.getElementById(item.id);
        const sectionTop = el ? el.getBoundingClientRect().top + scrollTop : 0;
        if (el && scrollPosition >= sectionTop) {
          currentSection = item.id;
        }
      }

      // The last section may be shorter than the viewport. Its top can then
      // remain below the focal point even at the maximum scroll position.
      // Use the actual scrolling element for both visibility and scroll-end.
      const lastItem = navItems[navItems.length - 1];
      const lastSection = document.getElementById(lastItem.id);
      const lastSectionBounds = lastSection?.getBoundingClientRect();
      const isLastSectionVisible = lastSectionBounds
        && lastSectionBounds.top <= viewportHeight - headerOffset
        && lastSectionBounds.bottom > headerOffset;
      const isAtScrollEnd = scrollTop >= scrollRoot.scrollHeight - viewportHeight - 1;

      if (lastSection && (isLastSectionVisible || isAtScrollEnd)) {
        currentSection = lastItem.id;
      }

      setActiveSection((previousSection) => previousSection === currentSection ? previousSection : currentSection);
    };

    const requestScrollUpdate = () => {
      cancelAnimationFrame(animationFrame);
      animationFrame = requestAnimationFrame(handleScroll);
    };

    handleScroll();
    window.addEventListener('scroll', requestScrollUpdate, { passive: true });
    window.addEventListener('resize', requestScrollUpdate);
    return () => {
      cancelAnimationFrame(animationFrame);
      window.removeEventListener('scroll', requestScrollUpdate);
      window.removeEventListener('resize', requestScrollUpdate);
    };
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
              TATHAGAT
            </span>
          </div>

          {/* Desktop Nav Items */}
          <nav className="hidden min-[900px]:flex items-center gap-1 bg-slate-950/40 p-1 rounded-full border border-white/5">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                aria-current={activeSection === item.id ? 'page' : undefined}
                className={`inline-flex h-8 items-center justify-center rounded-full border border-transparent px-4 text-xs font-semibold tracking-wide transition-colors duration-200 ease-out ${
                  activeSection === item.id 
                    ? 'border-violet-400/20 bg-violet-500/10 text-violet-100 shadow-[0_0_12px_rgba(139,92,246,0.12)]'
                    : 'text-slate-400 hover:border-white/10 hover:bg-white/5 hover:text-slate-200'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Resume Trigger (Desktop) */}
          <div className="hidden min-[900px]:block">
            <button 
              onClick={() => handleNavClick('contact')}
              className="bg-white/5 hover:bg-white/10 px-4 py-2 rounded-lg text-xs font-bold border border-white/10 hover:border-purple-500/30 transition-all duration-300"
            >
              Resume
            </button>
          </div>

          {/* Mobile Menu Icon */}
          <button 
            className="min-[900px]:hidden p-2 text-slate-400 hover:text-white"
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
              className="absolute top-20 left-0 right-0 bg-[#090d16]/95 border-b border-white/5 backdrop-blur-xl px-6 py-8 flex flex-col gap-4 min-[900px]:hidden z-40"
            >
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  aria-current={activeSection === item.id ? 'page' : undefined}
                  className={`flex min-h-10 w-full items-center rounded-lg border border-transparent px-4 py-2.5 text-left text-sm font-semibold tracking-wide transition-colors duration-200 ease-out ${
                    activeSection === item.id 
                    ? 'border-violet-400/20 bg-violet-500/10 text-violet-100 shadow-[0_0_12px_rgba(139,92,246,0.1)]'
                      : 'text-slate-400 hover:border-white/10 hover:bg-white/5 hover:text-slate-200'
                  }`}
                >
                  {item.label}
                </button>
              ))}
              <button 
                onClick={() => handleNavClick('contact')}
                className="mt-2 w-full bg-gradient-to-r from-blue-600 to-purple-600 py-3 rounded-lg text-xs font-bold text-center"
              >
                Resume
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

          <div className="space-y-10">
            {['Programming Languages', 'Frontend', 'Backend'].map((category) => (
              <div key={category}>
                <h3 className="mb-4 text-xs font-mono font-bold uppercase tracking-[0.18em] text-slate-500">{category}</h3>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  {skills.filter((skill) => skill.category === category).map((skill, index) => (
                    <motion.div
                      key={skill.name}
                      initial={{ opacity: 0, y: 15 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: index * 0.05 }}
                      className="glass-panel p-5 rounded-xl border border-white/5 flex flex-col justify-between h-36 group glow-hover-teal transition-all duration-300"
                    >
                      <div className={`w-fit p-2.5 rounded-lg bg-gradient-to-br ${skill.color} text-white`}>
                        <SkillIcon name={skill.icon} className="w-5 h-5" />
                      </div>
                      <div className="text-left">
                        <h4 className="font-display font-bold text-lg text-white group-hover:text-teal-400 transition-colors">{skill.name}</h4>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* PROJECTS SECTION */}
        <section id="work" className="pt-20 pb-10 sm:pb-12 border-t border-slate-900">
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
        <section id="journey" className="pt-10 pb-16 sm:pt-12 sm:pb-20 border-t border-slate-900">
          <div className="text-left space-y-2 mb-10 sm:mb-12">
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-white">
              The <span className="text-gradient">Journey</span>
            </h2>
            <p className="text-slate-400 text-sm max-w-md">
              Learn, build, understand, integrate, and grow into an engineer.
            </p>
          </div>

          {/* Chronological Timeline */}
          <div className="relative border-l border-slate-800 ml-4 md:ml-6 space-y-12 sm:space-y-14 text-left">
            <div className="relative pl-8 md:pl-10">
              <span className="absolute -left-3.5 top-1 flex items-center justify-center w-7 h-7 rounded-full bg-slate-900 border-2 border-purple-500 text-purple-400"><FileCode size={14} /></span>
              <div className="space-y-3">
                <p className="font-mono text-sm font-semibold text-purple-300">Stage 1</p>
                <h3 className="font-display text-2xl font-bold text-white sm:text-[26px]">Web Foundations</h3>
                <p className="max-w-3xl text-base leading-7 text-slate-400 sm:text-lg">Started with the fundamentals of the web, building small interactive projects while learning HTML, CSS, JavaScript, DOM manipulation, events, and browser APIs. Focused on understanding how things work before moving into frameworks.</p>
              </div>
            </div>

            <div className="relative pl-8 md:pl-10">
              <span className="absolute -left-3.5 top-1 flex items-center justify-center w-7 h-7 rounded-full bg-slate-900 border-2 border-blue-500 text-blue-400"><Atom size={14} /></span>
              <div className="space-y-3">
                <p className="font-mono text-sm font-semibold text-blue-300">Stage 2</p>
                <h3 className="font-display text-2xl font-bold text-white sm:text-[26px]">Frontend Engineering</h3>
                <p className="max-w-3xl text-base leading-7 text-slate-400 sm:text-lg">Moved from vanilla JavaScript into React, learning components, props, state, hooks, routing, reusable UI, and application structure. Built projects to turn concepts into working interfaces rather than just following tutorials.</p>
              </div>
            </div>

            <div className="relative pl-8 md:pl-10">
              <span className="absolute -left-3.5 top-1 flex items-center justify-center w-7 h-7 rounded-full bg-slate-900 border-2 border-teal-500 text-teal-400"><Server size={14} /></span>
              <div className="space-y-3">
                <p className="font-mono text-sm font-semibold text-teal-300">Stage 3</p>
                <h3 className="font-display text-2xl font-bold text-white sm:text-[26px]">Backend &amp; APIs</h3>
                <p className="max-w-3xl text-base leading-7 text-slate-400 sm:text-lg">Started building beyond the browser with Node.js and Express. Learned HTTP, routing, middleware, controllers, REST APIs, filesystem operations, and backend architecture, with databases becoming the next step toward persistent applications.</p>
              </div>
            </div>

            <div className="relative pl-8 md:pl-10">
              <span className="absolute -left-3.5 top-1 flex items-center justify-center w-7 h-7 rounded-full bg-slate-900 border-2 border-amber-500 text-amber-400"><Layers size={14} /></span>
              <div className="space-y-3">
                <p className="font-mono text-sm font-semibold text-amber-300">Stage 4</p>
                <h3 className="font-display text-2xl font-bold text-white sm:text-[26px]">Full-Stack Development</h3>
                <p className="max-w-3xl text-base leading-7 text-slate-400 sm:text-lg">Began connecting frontend and backend into complete applications. Focused on authentication, APIs, database integration, state management, Git/GitHub, deployment, and writing code that is structured to grow beyond a single project.</p>
              </div>
            </div>

            <div className="relative pl-8 md:pl-10">
              <span className="absolute -left-3.5 top-1 flex items-center justify-center w-7 h-7 rounded-full bg-slate-900 border-2 border-rose-500 text-rose-400"><Cpu size={14} /></span>
              <div className="space-y-3">
                <p className="font-mono text-sm font-semibold text-rose-300">Stage 5</p>
                <h3 className="font-display text-2xl font-bold text-white sm:text-[26px]">Software Engineering</h3>
                <p className="max-w-3xl text-base leading-7 text-slate-400 sm:text-lg">Expanding beyond simply building websites. Developing problem-solving skills through DSA, contributing to real repositories, improving Git/GitHub workflows, and learning how production software is designed, reviewed, tested, and maintained.</p>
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
        <div className="flex items-center justify-center gap-4 mb-3">
          <a href="https://github.com/Aryan689t" target="_blank" rel="noreferrer" className="hover:text-white transition-colors">GitHub</a>
          <a href="https://www.linkedin.com/in/tathagat-aryan-4993a1286" target="_blank" rel="noreferrer" className="hover:text-white transition-colors">LinkedIn</a>
          <a href="https://leetcode.com/u/Ary230/" target="_blank" rel="noreferrer" className="hover:text-white transition-colors">LeetCode</a>
          <a href="mailto:tathagataryan2006@gmail.com" className="hover:text-white transition-colors">Email</a>
        </div>
        <p>&copy; {new Date().getFullYear()} Tathagat. All rights reserved. Credibility &amp; code-driven scrolling.</p>
      </footer>
    </div>
  );
}

export default App;
