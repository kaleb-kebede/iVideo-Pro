import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Video, Sparkles, ArrowRight, CheckCircle2, PlayCircle, 
  Image as ImageIcon, FileText, ChevronRight, Clock, Zap, Target, 
  Wand2, ChevronDown, Clapperboard, LayoutTemplate, Copy, Check, Repeat, LogOut,
  LayoutList, Lightbulb, Library, Settings, HelpCircle, Search, User, Plus, Menu,
  MoreHorizontal, ExternalLink, Trash2, Brain
} from 'lucide-react';
import { generateIdeas, generateProductionPackage, performDeepResearch, VideoSettings, Idea, ProductionPackage, ResearchResult } from '../services/ai';
import { saveHistory, getHistories, VideoHistory } from '../lib/history';
import { cn } from '../lib/utils';
import { supabase } from '../lib/supabase';
import { Session } from '@supabase/supabase-js';
import HistoryView from './HistoryView';
import LibraryView from './LibraryView';
import TriggerSelector, { PSYCH_TRIGGERS } from './TriggerSelector';

interface HomeProps {
  session: Session;
}

type Step = 'brief' | 'ideating' | 'ideas' | 'producing' | 'package';

export default function Home({ session }: HomeProps) {
  const [currentView, setCurrentView] = useState<'create' | 'history' | 'ideation' | 'production' | 'library'>('create');
  const [step, setStep] = useState<Step>('brief');
  const [settings, setSettings] = useState<VideoSettings>({
    topic: '',
    length: 'Short-form (60s)',
    intensity: 'educational',
    hookStrength: 'Aggressive Stop-Scroll',
    twist: 'Call to Action Focus',
    niche: 'self-improvement',
    triggers: [],
  });
  
  const [ideas, setIdeas] = useState<Idea[]>([]);
  const [chosenIdea, setChosenIdea] = useState<Idea | null>(null);
  const [productionPackage, setProductionPackage] = useState<ProductionPackage | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [copiedText, setCopiedText] = useState<string | null>(null);
  const [isResearching, setIsResearching] = useState(false);
  const [researchResult, setResearchResult] = useState<ResearchResult | null>(null);
  const [showResearchModal, setShowResearchModal] = useState(false);
  const [agentLogs, setAgentLogs] = useState<{ text: string; status: 'pending' | 'loading' | 'completed' }[]>([]);
  const [showAgentDetails, setShowAgentDetails] = useState(true);
  const [agentStartTime, setAgentStartTime] = useState<number | null>(null);
  const [elapsedTime, setElapsedTime] = useState(0);
  const [credits, setCredits] = useState<number>(() => {
    const saved = localStorage.getItem(`ivideo_credits_${session.user.id}`);
    return saved ? parseInt(saved, 10) : 500; // Start with 500 credits
  });
  const [histories, setHistories] = useState<VideoHistory[]>([]);
  const [historySearch, setHistorySearch] = useState('');
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (session?.user?.id) {
      setHistories(getHistories(session.user.id));
    }
  }, [session?.user?.id]);

  useEffect(() => {
    localStorage.setItem(`ivideo_credits_${session.user.id}`, credits.toString());
  }, [credits, session.user.id]);

  useEffect(() => {
    if (step === 'ideating' || step === 'producing') {
      if (!agentStartTime) {
        setAgentStartTime(Date.now());
        setElapsedTime(0);
      }
      timerRef.current = setInterval(() => {
        setElapsedTime(Math.floor((Date.now() - (agentStartTime || Date.now())) / 1000));
      }, 1000);
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
      setAgentStartTime(null);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [step, agentStartTime]);

  const simulateLogs = async (logs: string[]) => {
    setAgentLogs(logs.map(l => ({ text: l, status: 'pending' })));
    for (let i = 0; i < logs.length; i++) {
      setAgentLogs(prev => prev.map((l, idx) => 
        idx === i ? { ...l, status: 'loading' } : idx < i ? { ...l, status: 'completed' } : l
      ));
      await new Promise(resolve => setTimeout(resolve, 800 + Math.random() * 700));
    }
    setAgentLogs(prev => prev.map(l => ({ ...l, status: 'completed' })));
  };

  const handleDeepResearch = async () => {
    if (!settings.topic) return;
    if (credits < 20) {
      setError("Insufficient AI credits. Please top up to continue.");
      return;
    }
    setIsResearching(true);
    setError(null);
    try {
      const result = await performDeepResearch(settings.topic, settings.niche);
      setResearchResult(result);
      setShowResearchModal(true);
      setCredits(prev => prev - 20);
    } catch (err: any) {
      setError(err.message || 'Deep research failed');
    } finally {
      setIsResearching(false);
    }
  };

  const handleGenerateIdeas = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!settings.topic) return;
    
    if (credits < 10) {
      setError("Insufficient AI credits. Please top up to continue.");
      return;
    }

    setStep('ideating');
    setError(null);
    
    const ideationPromise = generateIdeas(settings);
    const simulationPromise = simulateLogs([
      "Initializing Ideator Agent...",
      "Analyzing market trends and viral patterns...",
      "Identifying high-CTR keywords for niche...",
      "Cross-referencing with YouTube search data...",
      "Crafting curiosity-driven video concepts...",
      "Optimizing titles for psychological triggers...",
      "Finalizing 5 viral ideas for your topic..."
    ]);

    try {
      const [generatedIdeas] = await Promise.all([ideationPromise, simulationPromise]);
      setIdeas(generatedIdeas);
      setStep('ideas');
      setCredits(prev => prev - 10);
    } catch (err: any) {
      setError(err.message || 'Failed to generate ideas');
      setStep('brief');
    }
  };

  const handleSelectIdea = async (idea: Idea) => {
    if (credits < 50) {
      setError("Insufficient AI credits. Please top up to continue.");
      return;
    }

    setChosenIdea(idea);
    setStep('producing');
    setError(null);

    const productionPromise = generateProductionPackage(settings, idea);
    const simulationPromise = simulateLogs([
      "Waking Production Engine...",
      "Defining video structure and narrative arc...",
      "Writing high-retention script narrative...",
      "Injecting viral hooks and psychological loops...",
      "Architecting visual storyboards for each scene...",
      "Designing consistent scene prompts...",
      "Generating metadata and SEO tags...",
      "Finalizing production package..."
    ]);

    try {
      const [pkg] = await Promise.all([productionPromise, simulationPromise]);
      setProductionPackage(pkg);
      setStep('package');
      setCredits(prev => prev - 50);
      
      if (session?.user?.id) {
        saveHistory(session.user.id, {
          topic: settings.topic,
          settings,
          chosenIdea: idea,
          productionPackage: pkg
        });
        setHistories(getHistories(session.user.id));
      }
    } catch (err: any) {
      setError(err.message || 'Failed to generate production package');
      setStep('ideas');
    }
  };

  const reset = () => {
    setStep('brief');
    setIdeas([]);
    setChosenIdea(null);
    setProductionPackage(null);
    setError(null);
    setCurrentView('create');
  };

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedText(id);
    setTimeout(() => setCopiedText(null), 2000);
  };

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    window.location.href = '/'; // Force immediate redirect and state reset
  };

  const CustomDropdown = ({ 
    value, 
    options, 
    onChange, 
    label,
    allowCustom = false,
    size = 'md'
  }: { 
    value: string, 
    options: string[], 
    onChange: (val: string) => void,
    label: string,
    allowCustom?: boolean,
    size?: 'sm' | 'md'
  }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [customInput, setCustomInput] = useState('');
    
    return (
      <div className="relative">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className={cn(
            "bg-zinc-900/80 hover:bg-zinc-800 border border-zinc-800/50 transition-all flex items-center gap-3 justify-between",
            size === 'sm' ? "px-4 py-2.5 rounded-xl text-xs min-w-[140px]" : "px-6 py-3 rounded-full text-sm min-w-[180px]",
            isOpen && "border-brand-green/30 ring-1 ring-brand-green/20",
            "font-bold text-zinc-400"
          )}
        >
          <span className="truncate">{label}: <span className="text-zinc-200">{value}</span></span>
          <ChevronDown className={cn("w-4 h-4 text-zinc-600 transition-transform duration-300 shrink-0", isOpen && "rotate-180")} />
        </button>
        
        <AnimatePresence>
          {isOpen && (
            <>
              <div className="fixed inset-0 z-40" onClick={() => setIsOpen(false)} />
              <motion.div
                initial={{ opacity: 0, y: -10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -10, scale: 0.95 }}
                className="absolute top-full mt-3 left-0 w-full min-w-[220px] bg-brand-card border border-zinc-800/60 rounded-2xl shadow-2xl z-[60] overflow-hidden py-2 backdrop-blur-xl"
              >
                <div className="px-4 py-2 border-b border-zinc-800/50 mb-1">
                  <span className="text-[10px] font-bold text-zinc-600 uppercase tracking-widest">{label}</span>
                </div>
                {options.map((opt, idx) => (
                  <button
                    key={`${opt}-${idx}`}
                    onClick={() => {
                      onChange(opt);
                      setIsOpen(false);
                    }}
                    className={cn(
                      "w-full text-left px-4 py-3 text-[12px] font-bold transition-all flex items-center justify-between group",
                      value === opt 
                        ? "bg-brand-green/10 text-brand-green" 
                        : "text-zinc-500 hover:bg-zinc-800/50 hover:text-zinc-200"
                    )}
                  >
                    {opt}
                    {value === opt && <CheckCircle2 className="w-4 h-4" />}
                  </button>
                ))}
                
                {allowCustom && (
                  <div className="px-3 py-3 border-t border-zinc-800/50 mt-1">
                    <div className="relative">
                      <input 
                        type="text"
                        placeholder="Custom value..."
                        value={customInput}
                        onChange={(e) => setCustomInput(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' && customInput) {
                            onChange(customInput);
                            setIsOpen(false);
                            setCustomInput('');
                          }
                        }}
                        className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-4 py-2.5 text-[11px] text-zinc-300 focus:outline-none focus:border-brand-green/50 transition-all pr-10"
                      />
                      <button 
                        onClick={() => {
                          if (customInput) {
                            onChange(customInput);
                            setIsOpen(false);
                            setCustomInput('');
                          }
                        }}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-brand-green hover:text-brand-green/80 transition-colors"
                      >
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                )}
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </div>
    );
  };

  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className="flex h-screen bg-brand-dark text-zinc-100 font-sans selection:bg-brand-green/30 overflow-hidden relative">
      {/* Inspirational Background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none" />
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-brand-green/10 blur-[120px] rounded-full pointer-events-none animate-pulse" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-brand-green/5 blur-[120px] rounded-full pointer-events-none" />

      {/* Sidebar Overlay for Mobile */}
      <AnimatePresence>
        {isSidebarOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsSidebarOpen(false)}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[60] lg:hidden"
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <aside className={cn(
        "fixed inset-y-0 left-0 w-64 border-r border-zinc-800/40 bg-brand-dark/95 backdrop-blur-3xl flex flex-col shrink-0 z-[70] transition-transform duration-300 lg:relative lg:translate-x-0 lg:bg-brand-dark/60",
        isSidebarOpen ? "translate-x-0" : "-translate-x-full"
      )}>
        <div className="absolute inset-0 bg-gradient-to-b from-brand-green/5 to-transparent pointer-events-none" />
        
        <div className="p-6 relative">
          <div className="flex items-center gap-3 cursor-pointer group mb-10" onClick={() => {
            reset();
            setIsSidebarOpen(false);
          }}>
            <div className="w-9 h-9 rounded-lg bg-brand-green flex items-center justify-center shadow-lg shadow-brand-green/20 group-hover:shadow-brand-green/40 transition-all duration-500 group-hover:rotate-12">
              <Video className="w-5 h-5 text-black" />
            </div>
            <span className="font-bold text-lg tracking-tight text-white group-hover:text-brand-green transition-colors">iVideo Pro</span>
          </div>

          <button 
            onClick={() => {
              reset();
              setCurrentView('create');
              setIsSidebarOpen(false);
            }}
            className="w-full bg-brand-green hover:bg-brand-green/90 text-black font-bold py-3 rounded-xl flex items-center justify-center gap-2 mb-8 shadow-lg shadow-brand-green/20 transition-all hover:scale-[1.02] active:scale-[0.98]"
          >
            <Plus className="w-4 h-4" />
            New Production
          </button>

          <div className="text-[10px] font-bold text-zinc-600 uppercase tracking-widest mb-4 px-4">Navigation</div>
          <nav className="space-y-1">
            {[
              { id: 'create', label: 'Create', icon: Plus },
              { id: 'history', label: 'History', icon: Clock },
              { id: 'library', label: 'Library', icon: Library },
              { id: 'settings', label: 'Settings', icon: Settings },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  setCurrentView(item.id as any);
                  setIsSidebarOpen(false);
                }}
                className={cn(
                  "w-full flex items-center gap-3 px-4 py-2.5 rounded-xl font-bold text-xs transition-all group relative overflow-hidden",
                  currentView === item.id 
                    ? "text-brand-green bg-brand-green/5" 
                    : "text-zinc-500 hover:text-zinc-300 hover:bg-zinc-800/30"
                )}
              >
                {currentView === item.id && (
                  <motion.div 
                    layoutId="active-nav"
                    className="absolute left-0 top-0 bottom-0 w-1 bg-brand-green rounded-r-full"
                  />
                )}
                <item.icon className={cn("w-4 h-4 transition-transform group-hover:scale-110", currentView === item.id ? "text-brand-green" : "text-zinc-600")} />
                {item.label}
              </button>
            ))}
          </nav>
        </div>

        <div className="mt-auto p-6 border-t border-zinc-800/40 bg-zinc-900/10">
          <div className="flex items-center gap-3 mb-3 px-2">
            <div className="w-2 h-2 rounded-full bg-brand-green animate-pulse shadow-[0_0_8px_rgba(0,209,160,0.5)]" />
            <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">System Online</span>
          </div>

          {/* Credits usage bar */}
          <div className="mb-4 px-2">
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-[9px] font-bold text-zinc-600 uppercase tracking-widest">AI Credits</span>
              <span className="text-[9px] font-mono font-bold text-brand-green">{credits.toLocaleString()}</span>
            </div>
            <div className="w-full h-1 bg-zinc-900 rounded-full overflow-hidden">
              <motion.div
                animate={{ width: `${Math.min((credits / 1000) * 100, 100)}%` }}
                transition={{ duration: 0.6, ease: 'easeOut' }}
                className="h-full bg-brand-green rounded-full shadow-[0_0_6px_rgba(0,209,160,0.5)]"
              />
            </div>
            <div className="flex items-center justify-between mt-1">
              <span className="text-[8px] text-zinc-800">0</span>
              <span className="text-[8px] text-zinc-800">1,000</span>
            </div>
          </div>

          <div className="flex items-center justify-between px-2">
            <div className="text-[9px] font-bold text-zinc-700 uppercase tracking-[0.3em] opacity-50">v1.0.4</div>
            <div className="flex items-center gap-1 px-2 py-0.5 rounded bg-brand-green/5 border border-brand-green/10">
              <div className="w-1 h-1 rounded-full bg-brand-green" />
              <span className="text-[8px] font-bold text-brand-green/60 uppercase tracking-widest">Agentic</span>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col min-w-0 relative z-10 bg-brand-dark/20">
        {/* Integrated Header */}
        <header className="h-16 border-b border-zinc-800/30 bg-brand-dark/5 backdrop-blur-xl flex items-center justify-between px-4 md:px-10 shrink-0">
          <div className="flex items-center gap-2 md:gap-3">
            <button 
              onClick={() => setIsSidebarOpen(true)}
              className="lg:hidden w-8 h-8 flex items-center justify-center text-zinc-400 hover:text-white transition-colors"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="w-1.5 h-1.5 rounded-full bg-brand-green/40 hidden xs:block" />
            <h2 className="text-[10px] md:text-sm font-bold text-zinc-400 uppercase tracking-widest">
              Workspace / <span className="text-white">{currentView}</span>
            </h2>
          </div>

          <div className="flex items-center gap-3 md:gap-6">
            <div className="hidden md:flex items-center gap-4 text-zinc-600 text-[10px] font-bold uppercase tracking-widest">
              <div className="flex items-center gap-1.5">
                <Zap className="w-3 h-3" />
                Fast Mode
              </div>
              <div className="w-px h-3 bg-zinc-800" />
              <div className="flex items-center gap-1.5">
                <Target className="w-3 h-3" />
                Precision: High
              </div>
            </div>

            <div className="h-8 w-px bg-zinc-800/50 hidden lg:block" />

            <div className="flex items-center gap-2 md:gap-3 bg-zinc-900/40 border border-zinc-800/50 px-3 md:px-4 py-1.5 rounded-full group cursor-help" title="Available AI Credits">
              <div className="w-1.5 h-1.5 md:w-2 md:h-2 rounded-full bg-brand-green shadow-[0_0_8px_rgba(0,209,160,0.4)]" />
              <span className="text-[10px] md:text-[11px] font-mono font-bold text-zinc-300">
                {credits.toLocaleString()} <span className="text-zinc-600 ml-1 hidden xs:inline">TOKENS</span>
              </span>
            </div>

            <div className="relative">
              <button 
                className={cn(
                  "flex items-center gap-2 md:gap-2.5 bg-zinc-900/40 hover:bg-zinc-800/60 border border-zinc-800/50 px-2 md:px-3 py-1.5 rounded-full transition-all group",
                  isUserMenuOpen && "border-brand-green/30 ring-1 ring-brand-green/20"
                )}
                onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
              >
                <div className="w-5 h-5 rounded-full bg-brand-green flex items-center justify-center text-black font-bold text-[9px] shadow-lg shadow-brand-green/10">
                  {session.user.email?.[0].toUpperCase()}
                </div>
                <span className="text-[10px] md:text-[11px] font-bold text-zinc-400 group-hover:text-zinc-200 transition-colors hidden sm:inline">
                  {session.user.email?.split('@')[0]}
                </span>
                <ChevronDown className={cn("w-3 md:w-3.5 h-3 md:h-3.5 text-zinc-600 transition-transform duration-300", isUserMenuOpen && "rotate-180")} />
              </button>

              <AnimatePresence>
                {isUserMenuOpen && (
                  <>
                    <div className="fixed inset-0 z-40" onClick={() => setIsUserMenuOpen(false)} />
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.95 }}
                      className="absolute right-0 mt-2 w-56 bg-brand-card border border-zinc-800/60 rounded-2xl shadow-2xl z-50 overflow-hidden py-2 backdrop-blur-xl"
                    >
                      <div className="px-4 py-3 border-b border-zinc-800/50 mb-1">
                        <div className="text-[10px] font-bold text-zinc-600 uppercase tracking-widest mb-1">Account</div>
                        <div className="text-xs text-zinc-400 truncate mb-2">{session.user.email}</div>
                        <div className="bg-zinc-950 rounded-xl p-3 border border-zinc-800/50">
                          <div className="flex items-center justify-between mb-1">
                            <span className="text-[9px] font-bold text-zinc-500 uppercase tracking-widest">AI Credits</span>
                            <span className="text-[10px] font-mono font-bold text-brand-green">{credits.toLocaleString()}</span>
                          </div>
                          <div className="w-full h-1 bg-zinc-900 rounded-full overflow-hidden mb-3">
                            <motion.div 
                              initial={{ width: 0 }}
                              animate={{ width: `${Math.min((credits / 1000) * 100, 100)}%` }}
                              className="h-full bg-brand-green shadow-[0_0_8px_rgba(0,209,160,0.4)]"
                            />
                          </div>
                          <button 
                            onClick={() => {
                              setCredits(prev => prev + 500);
                              setIsUserMenuOpen(false);
                            }}
                            className="w-full bg-brand-green/10 hover:bg-brand-green/20 border border-brand-green/20 text-brand-green text-[9px] font-bold uppercase tracking-widest py-2 rounded-lg transition-all"
                          >
                            Top Up Credits
                          </button>
                        </div>
                      </div>
                      <button
                        onClick={() => {
                          setIsUserMenuOpen(false);
                          handleSignOut();
                        }}
                        className="w-full text-left px-4 py-3 text-sm font-bold text-red-400 hover:bg-red-500/10 transition-all flex items-center gap-3"
                      >
                        <LogOut className="w-4 h-4" />
                        Sign Out
                      </button>
                    </motion.div>
                  </>
                )}
              </AnimatePresence>
            </div>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-6 md:p-12 custom-scrollbar">
          <AnimatePresence mode="wait">
            {showResearchModal && researchResult && (
              <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-6">
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onClick={() => setShowResearchModal(false)}
                  className="absolute inset-0 bg-black/80 backdrop-blur-sm"
                />
                <motion.div
                  initial={{ opacity: 0, scale: 0.95, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95, y: 20 }}
                  className="relative w-full max-w-2xl bg-brand-card border border-zinc-800/60 rounded-[1.5rem] md:rounded-[2.5rem] shadow-2xl overflow-hidden flex flex-col max-h-[90vh] md:max-h-[80vh]"
                >
                  <div className="p-5 md:p-8 border-b border-zinc-800/50 flex items-center justify-between bg-zinc-900/30">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 md:w-10 md:h-10 rounded-xl bg-brand-green/10 border border-brand-green/20 flex items-center justify-center">
                        <Search className="w-4 h-4 md:w-5 md:h-5 text-brand-green" />
                      </div>
                      <div>
                        <h2 className="text-base md:text-xl font-bold text-white tracking-tight">Deep Research Analysis</h2>
                        <p className="text-[8px] md:text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Market & Trend Intelligence</p>
                      </div>
                    </div>
                    <button 
                      onClick={() => setShowResearchModal(false)}
                      className="w-8 h-8 rounded-lg bg-zinc-950 border border-zinc-800 flex items-center justify-center text-zinc-500 hover:text-white transition-colors"
                    >
                      <Plus className="w-4 h-4 rotate-45" />
                    </button>
                  </div>

                  <div className="p-5 md:p-8 overflow-y-auto custom-scrollbar space-y-6 md:space-y-8">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="bg-zinc-950/50 border border-zinc-800/50 rounded-2xl p-4 md:p-5">
                        <div className="text-[9px] md:text-[10px] font-bold text-brand-green uppercase tracking-widest mb-3 md:mb-4 flex items-center gap-2">
                          <Target className="w-3 h-3" /> Viral Keywords
                        </div>
                        <div className="flex flex-wrap gap-1.5 md:gap-2">
                          {researchResult.keywords.map((kw, i) => (
                            <span key={i} className="px-2 py-1 bg-zinc-900 border border-zinc-800 rounded-lg text-[9px] md:text-[10px] text-zinc-400 font-mono">
                              {kw}
                            </span>
                          ))}
                        </div>
                      </div>
                      <div className="bg-zinc-950/50 border border-zinc-800/50 rounded-2xl p-4 md:p-5">
                        <div className="text-[9px] md:text-[10px] font-bold text-brand-green uppercase tracking-widest mb-3 md:mb-4 flex items-center gap-2">
                          <Zap className="w-3 h-3" /> Trending Now
                        </div>
                        <div className="space-y-2">
                          {researchResult.trendingTopics.map((topic, i) => (
                            <div key={i} className="text-[9px] md:text-[10px] text-zinc-400 flex items-center gap-2">
                              <div className="w-1 h-1 bg-brand-green rounded-full" />
                              {topic}
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div>
                      <div className="text-[9px] md:text-[10px] font-bold text-zinc-500 uppercase tracking-widest mb-2 md:mb-3 ml-1">Audience Psychology</div>
                      <div className="bg-zinc-950/50 border border-zinc-800/50 rounded-2xl p-5 md:p-6 text-xs md:text-sm text-zinc-400 leading-relaxed italic">
                        "{researchResult.audienceInsights}"
                      </div>
                    </div>

                    <div>
                      <div className="text-[9px] md:text-[10px] font-bold text-zinc-500 uppercase tracking-widest mb-2 md:mb-3 ml-1">Recommended Viral Hook</div>
                      <div className="bg-brand-green/5 border border-brand-green/20 rounded-2xl p-5 md:p-6">
                        <div className="text-brand-green font-bold text-sm md:text-lg leading-snug">
                          {researchResult.suggestedHook}
                        </div>
                      </div>
                    </div>

                    {/* ── AI-Recommended Triggers ── */}
                    {researchResult.recommendedTriggers?.length > 0 && (
                      <div>
                        <div className="text-[9px] md:text-[10px] font-bold text-zinc-500 uppercase tracking-widest mb-3 md:mb-4 ml-1 flex items-center gap-2">
                          <Brain className="w-3 h-3" /> AI-Recommended Triggers
                        </div>
                        <div className="space-y-2">
                          {researchResult.recommendedTriggers.map((rec, i) => {
                            const trigger = PSYCH_TRIGGERS.find(t => t.id === rec.triggerId);
                            if (!trigger) return null;
                            return (
                              <div
                                key={i}
                                className="flex items-start gap-3 rounded-xl p-3 border"
                                style={{ background: trigger.bgColor, borderColor: trigger.borderColor }}
                              >
                                <span className="text-lg shrink-0">{trigger.emoji}</span>
                                <div className="flex-1 min-w-0">
                                  <div className="flex items-center gap-2 mb-1">
                                    <span className="text-[11px] font-bold uppercase tracking-wide" style={{ color: trigger.color }}>
                                      {trigger.name}
                                    </span>
                                  </div>
                                  <p className="text-[10px] text-zinc-500 leading-relaxed">{rec.reason}</p>
                                </div>
                                <button
                                  onClick={() => {
                                    if (!settings.triggers.includes(trigger.id) && settings.triggers.length < 3) {
                                      setSettings(prev => ({ ...prev, triggers: [...prev.triggers, trigger.id] }));
                                    }
                                    setShowResearchModal(false);
                                  }}
                                  disabled={settings.triggers.includes(trigger.id) || settings.triggers.length >= 3}
                                  className="shrink-0 text-[9px] font-bold uppercase tracking-widest px-2.5 py-1.5 rounded-lg border transition-all disabled:opacity-30 disabled:cursor-not-allowed"
                                  style={{ borderColor: trigger.borderColor, color: trigger.color, background: trigger.bgColor }}
                                >
                                  {settings.triggers.includes(trigger.id) ? '✓ Added' : '+ Use'}
                                </button>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="p-5 md:p-6 bg-zinc-900/30 border-t border-zinc-800/50 flex flex-col sm:flex-row gap-3">
                    <button 
                      onClick={() => {
                        setSettings({
                          ...settings,
                          topic: `${settings.topic}\n\n[Research Insights]: ${researchResult.suggestedHook}\n[Keywords]: ${researchResult.keywords.join(', ')}`
                        });
                        setShowResearchModal(false);
                      }}
                      className="flex-1 bg-brand-green hover:bg-brand-green/90 text-black font-bold py-3 rounded-xl transition-all shadow-lg shadow-brand-green/10 text-[10px] md:text-sm uppercase tracking-widest"
                    >
                      Apply Insights to Brief
                    </button>
                    <button 
                      onClick={() => setShowResearchModal(false)}
                      className="px-4 md:px-6 bg-zinc-950 hover:bg-zinc-900 border border-zinc-800 text-zinc-400 font-bold py-3 rounded-xl transition-all text-[10px] md:text-sm uppercase tracking-widest"
                    >
                      Close
                    </button>
                  </div>
                </motion.div>
              </div>
            )}

            {currentView === 'settings' ? (
              <motion.div
                key="settings"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="max-w-4xl mx-auto"
              >
                <div className="mb-12">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-green/10 border border-brand-green/20 text-brand-green text-[10px] font-bold uppercase tracking-widest mb-4">
                    System Configuration
                  </div>
                  <h2 className="text-4xl font-bold text-white tracking-tight">Settings</h2>
                </div>

                <div className="grid gap-6">
                  <div className="bg-brand-card border border-zinc-800/40 rounded-[2rem] p-8">
                    <h3 className="text-lg font-bold text-white mb-6 flex items-center gap-3">
                      <User className="w-5 h-5 text-brand-green" />
                      Profile Information
                    </h3>
                    <div className="space-y-6">
                      <div className="grid gap-2">
                        <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest ml-1">Email Address</label>
                        <div className="bg-zinc-950 border border-zinc-800/50 rounded-xl px-4 py-3 text-sm text-zinc-400">
                          {session.user.email}
                        </div>
                      </div>
                      <div className="grid gap-2">
                        <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest ml-1">User ID</label>
                        <div className="bg-zinc-950 border border-zinc-800/50 rounded-xl px-4 py-3 text-[10px] font-mono text-zinc-600">
                          {session.user.id}
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="bg-brand-card border border-zinc-800/40 rounded-[2rem] p-8">
                    <div className="flex items-center justify-between mb-6">
                      <h3 className="text-lg font-bold text-white flex items-center gap-3">
                        <Zap className="w-5 h-5 text-brand-green" />
                        AI Credits & Usage
                      </h3>
                      <button 
                        onClick={() => setCredits(prev => prev + 500)}
                        className="bg-brand-green hover:bg-brand-green/90 text-black font-bold px-4 py-2 rounded-xl text-[10px] uppercase tracking-widest transition-all"
                      >
                        Top Up 500 Tokens
                      </button>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="bg-zinc-950 border border-zinc-800/50 rounded-2xl p-6 text-center">
                        <div className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest mb-2">Available</div>
                        <div className="text-3xl font-bold text-brand-green font-mono">{credits.toLocaleString()}</div>
                      </div>
                      <div className="bg-zinc-950 border border-zinc-800/50 rounded-2xl p-6 text-center">
                        <div className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest mb-2">Tier</div>
                        <div className="text-xl font-bold text-white uppercase tracking-tight">Pro Agent</div>
                      </div>
                      <div className="bg-zinc-950 border border-zinc-800/50 rounded-2xl p-6 text-center">
                        <div className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest mb-2">Next Reset</div>
                        <div className="text-xl font-bold text-white">24 Days</div>
                      </div>
                    </div>
                  </div>

                  <div className="bg-brand-card border border-zinc-800/40 rounded-[2rem] p-8">
                    <h3 className="text-lg font-bold text-white mb-6 flex items-center gap-3">
                      <Zap className="w-5 h-5 text-brand-green" />
                      Production Preferences
                    </h3>
                    <div className="space-y-6">
                      <div className="flex items-center justify-between p-4 bg-zinc-950 border border-zinc-800/50 rounded-2xl">
                        <div>
                          <div className="text-sm font-bold text-zinc-200">Auto-Save Productions</div>
                          <div className="text-xs text-zinc-500">Automatically save all generated packages to history.</div>
                        </div>
                        <div className="w-10 h-5 bg-brand-green rounded-full relative cursor-pointer">
                          <div className="absolute right-1 top-1 w-3 h-3 bg-black rounded-full" />
                        </div>
                      </div>
                      <div className="flex items-center justify-between p-4 bg-zinc-950 border border-zinc-800/50 rounded-2xl">
                        <div>
                          <div className="text-sm font-bold text-zinc-200">High Precision Mode</div>
                          <div className="text-xs text-zinc-500">Enable advanced reasoning for script generation.</div>
                        </div>
                        <div className="w-10 h-5 bg-brand-green rounded-full relative cursor-pointer">
                          <div className="absolute right-1 top-1 w-3 h-3 bg-black rounded-full" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ) : currentView === 'history' ? (
              <motion.div
                key="history"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
              >
                <HistoryView 
                  userId={session.user.id} 
                  onSelectHistory={(history) => {
                    setSettings(history.settings);
                    setChosenIdea(history.chosenIdea);
                    setProductionPackage(history.productionPackage);
                    setStep('package');
                    setCurrentView('create');
                  }} 
                />
              </motion.div>
            ) : currentView === 'create' ? (
              <div className="max-w-5xl mx-auto">
                {step === 'brief' && (
                  <motion.div
                    key="brief-view"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    className="space-y-8 md:space-y-10"
                  >
                    <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
                      <div>
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-green/10 border border-brand-green/20 text-brand-green text-[10px] font-bold uppercase tracking-widest mb-4">
                          <Zap className="w-3 h-3" />
                          New Production
                        </div>
                        <h1 className="text-2xl md:text-3xl font-bold text-white tracking-tight mb-2">Architect Your Vision</h1>
                        <p className="text-zinc-500 text-sm md:text-base">Describe your concept. Our AI agents will handle the viral structure and visual prompts.</p>
                      </div>

                      <div className="flex bg-zinc-900/50 p-1 rounded-2xl border border-zinc-800/50 w-full lg:w-auto">
                        {(['self-improvement', 'finance'] as const).map((n) => (
                          <button
                            key={n}
                            onClick={() => setSettings({ ...settings, niche: n })}
                            className={cn(
                              "flex-1 lg:flex-none px-4 md:px-6 py-2 rounded-xl text-[10px] md:text-[11px] font-bold uppercase tracking-widest transition-all flex items-center justify-center gap-2",
                              settings.niche === n 
                                ? "bg-brand-green text-black shadow-lg shadow-brand-green/20" 
                                : "text-zinc-500 hover:text-zinc-300"
                            )}
                          >
                            <span>{n === 'self-improvement' ? '💪' : '💰'}</span>
                            <span>{n.replace('-', ' ')}</span>
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="relative group max-w-4xl mx-auto">
                      <div className="absolute -inset-1 bg-gradient-to-r from-brand-green/20 to-transparent rounded-[2rem] blur opacity-10 group-hover:opacity-20 transition duration-1000" />
                      <div className="relative bg-zinc-900/40 backdrop-blur-3xl border border-zinc-800/50 rounded-[1.5rem] md:rounded-[2rem] shadow-2xl transition-all duration-500 focus-within:border-brand-green/30 focus-within:ring-1 focus-within:ring-brand-green/20">
                        <div className="p-4 md:p-6 pb-2 md:pb-1">
                          <textarea 
                            value={settings.topic}
                            onChange={e => setSettings({...settings, topic: e.target.value})}
                            placeholder="Describe your vision..."
                            className="w-full bg-transparent border-none p-0 text-zinc-100 placeholder:text-zinc-700 focus:outline-none min-h-[48px] md:min-h-[32px] max-h-[300px] text-base md:text-lg font-bold leading-tight tracking-tight resize-none"
                            onKeyDown={(e) => {
                              if (e.key === 'Enter' && !e.shiftKey) {
                                e.preventDefault();
                                if (settings.topic) handleGenerateIdeas();
                              }
                            }}
                          />
                        </div>
                        {/* Live char / word counter */}
                        {settings.topic.length > 0 && (
                          <div className="px-4 md:px-6 pb-2 flex items-center gap-3">
                            <span className="text-[9px] font-mono text-zinc-700">
                              {settings.topic.trim().split(/\s+/).filter(Boolean).length}
                              <span className="text-zinc-800 ml-0.5"> words</span>
                            </span>
                            <span className="text-zinc-800 text-[9px]">·</span>
                            <span className={cn(
                              "text-[9px] font-mono",
                              settings.topic.length > 400 ? 'text-amber-500' : 'text-zinc-700'
                            )}>
                              {settings.topic.length}
                              <span className="text-zinc-800 ml-0.5"> chars</span>
                            </span>
                          </div>
                        )}
                        
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between px-4 md:px-6 py-3 md:py-4 border-t border-zinc-800/30 gap-4">
                          <div className="flex flex-wrap items-center gap-2 md:gap-3">
                            <CustomDropdown 
                              label="Format"
                              value={settings.length}
                              options={['5 minutes', '10 minutes', '15 minutes', 'Short-form (60s)']}
                              onChange={(val) => setSettings({...settings, length: val})}
                              allowCustom={true}
                              size="sm"
                            />

                            <CustomDropdown 
                              label="Aesthetic"
                              value={settings.intensity}
                              options={['cinematic', 'educational', 'high-energy', 'minimalist']}
                              onChange={(val) => setSettings({...settings, intensity: val})}
                              size="sm"
                            />

                            {/* ── Psychological Trigger Selector ── */}
                            <TriggerSelector
                              selected={settings.triggers}
                              onChange={(ids) => setSettings({ ...settings, triggers: ids })}
                            />

                            <button 
                              onClick={handleDeepResearch}
                              disabled={!settings.topic || isResearching}
                              className={cn(
                                "flex items-center gap-2 bg-brand-green/10 hover:bg-brand-green/20 border border-brand-green/20 px-3 md:px-4 py-2 rounded-xl text-[10px] md:text-[11px] font-bold text-brand-green transition-all uppercase tracking-widest disabled:opacity-50 disabled:cursor-not-allowed",
                                isResearching && "animate-pulse"
                              )}
                            >
                              <Search className="w-3.5 h-3.5" />
                              <span className="hidden xs:inline">{isResearching ? 'Analyzing...' : 'Deep Research'}</span>
                              <span className="xs:hidden">{isResearching ? '...' : 'Research'}</span>
                            </button>
                          </div>
                          
                          <div className="flex items-center gap-4">
                            <button 
                              onClick={handleGenerateIdeas}
                              disabled={!settings.topic}
                              className="w-full sm:w-10 h-10 bg-brand-green hover:bg-brand-green/90 text-black rounded-xl flex items-center justify-center transition-all shadow-lg shadow-brand-green/20 disabled:opacity-10 disabled:grayscale disabled:cursor-not-allowed group/btn"
                            >
                              <span className="sm:hidden mr-2 font-bold uppercase tracking-widest text-[10px]">Generate Ideas</span>
                              <ArrowRight className="w-5 h-5 group-hover:translate-x-0.5 transition-transform" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>

                    {error && (
                      <motion.div 
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="max-w-4xl mx-auto bg-red-500/10 border border-red-500/20 rounded-2xl p-4 flex items-center gap-3 text-red-400 text-xs font-medium"
                      >
                        <HelpCircle className="w-4 h-4 shrink-0" />
                        {error}
                        <button onClick={() => setError(null)} className="ml-auto hover:text-red-300">
                          <Plus className="w-4 h-4 rotate-45" />
                        </button>
                      </motion.div>
                    )}

                    <div className="pt-8">
                      <div className="flex items-center justify-between mb-8">
                        <div className="flex items-center gap-3 text-white font-bold text-xl tracking-tight">
                          <div className="w-8 h-8 rounded-lg bg-zinc-900 border border-zinc-800 flex items-center justify-center">
                            <Library className="w-4 h-4 text-zinc-500" />
                          </div>
                          Recent Productions
                        </div>
                        <div className="relative w-64">
                          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-zinc-600" />
                          <input 
                            type="text"
                            placeholder="Search history..."
                            value={historySearch}
                            onChange={(e) => setHistorySearch(e.target.value)}
                            className="w-full bg-zinc-950/50 border border-zinc-800/50 rounded-xl py-2 pl-10 pr-4 text-[11px] text-zinc-400 focus:outline-none focus:border-brand-green/30 transition-all placeholder:text-zinc-800"
                          />
                        </div>
                      </div>
                      
                      {histories.length > 0 ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                          {histories
                            .filter(h => h.chosenIdea.title.toLowerCase().includes(historySearch.toLowerCase()))
                            .slice(0, 3)
                            .map((history, idx) => (
                              <motion.div
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: idx * 0.1 }}
                                key={`${history.id}-${idx}`}
                                onClick={() => {
                                  setSettings(history.settings);
                                  setChosenIdea(history.chosenIdea);
                                  setProductionPackage(history.productionPackage);
                                  setStep('package');
                                }}
                                className="group relative bg-brand-card border border-zinc-800/40 p-5 rounded-[1.5rem] cursor-pointer transition-all hover:border-brand-green/30 hover:bg-zinc-900/40 overflow-hidden shadow-xl"
                              >
                                <div className="absolute inset-0 bg-gradient-to-r from-brand-green/0 via-brand-green/0 to-brand-green/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                                <div className="relative space-y-3">
                                  <div className="flex items-start gap-4">
                                    <div className="w-10 h-10 rounded-xl bg-zinc-950 border border-zinc-800 flex items-center justify-center shrink-0 group-hover:border-brand-green/30 transition-colors">
                                      <Video className="w-5 h-5 text-zinc-700 group-hover:text-brand-green transition-colors" />
                                    </div>
                                    <div className="min-w-0">
                                      <h3 className="font-bold text-white group-hover:text-brand-green transition-colors leading-tight tracking-tight mb-1 text-sm line-clamp-1">
                                        {history.chosenIdea.title}
                                      </h3>
                                      <div className="flex items-center gap-2">
                                        <span className="text-[8px] font-mono font-bold text-zinc-600 uppercase tracking-widest">
                                          {new Date(history.createdAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
                                        </span>
                                        <div className="w-1 h-1 rounded-full bg-zinc-800" />
                                        <span className="text-[8px] font-mono font-bold text-zinc-600 uppercase tracking-widest">
                                          {history.settings.length}
                                        </span>
                                      </div>
                                    </div>
                                  </div>
                                  
                                  <div className="bg-zinc-950/30 border border-zinc-800/30 rounded-xl p-3">
                                    <p className="text-zinc-500 text-[10px] line-clamp-2 leading-relaxed font-medium italic">
                                      "{history.productionPackage.script[0]?.text}..."
                                    </p>
                                  </div>

                                  <div className="flex items-center justify-between pt-2">
                                    <div className="flex items-center gap-1.5">
                                      <div className="w-1 h-1 rounded-full bg-brand-green" />
                                      <span className="text-[8px] font-bold text-zinc-500 uppercase tracking-widest">Ready</span>
                                    </div>
                                    <ChevronRight className="w-4 h-4 text-zinc-700 group-hover:text-brand-green group-hover:translate-x-1 transition-all" />
                                  </div>
                                </div>
                              </motion.div>
                            ))}
                        </div>
                      ) : (
                        <div className="bg-zinc-950/20 border border-zinc-800/30 rounded-[3rem] p-24 flex flex-col items-center justify-center text-center relative overflow-hidden group/empty">
                          <div className="absolute inset-0 bg-gradient-to-b from-brand-green/5 to-transparent opacity-0 group-hover/empty:opacity-100 transition-opacity duration-1000" />
                          <div className="relative mb-8">
                            <div className="absolute inset-0 bg-brand-green/10 blur-3xl rounded-full animate-pulse" />
                            <div className="w-24 h-24 rounded-3xl bg-zinc-900/50 border border-zinc-800/50 flex items-center justify-center relative z-10 shadow-2xl group-hover/empty:scale-110 transition-transform duration-700">
                              <FileText className="w-10 h-10 text-zinc-700 group-hover/empty:text-zinc-500 transition-colors" />
                            </div>
                            <div className="absolute -bottom-2 -right-2 w-12 h-12 bg-zinc-900 border border-zinc-800 rounded-2xl flex items-center justify-center shadow-2xl z-20 group-hover/empty:rotate-12 transition-transform">
                              <Sparkles className="w-6 h-6 text-brand-green/20 group-hover/empty:text-brand-green/40 transition-colors" />
                            </div>
                          </div>
                          <h3 className="text-2xl font-bold text-zinc-600 mb-3 tracking-tight group-hover/empty:text-zinc-400 transition-colors">No Productions Found</h3>
                          <p className="text-zinc-700 max-w-xs mx-auto text-sm font-medium group-hover/empty:text-zinc-600 transition-colors">Your creative history will appear here once you start architecting your vision.</p>
                        </div>
                      )}
                    </div>
                  </motion.div>
                )}

                {(step === 'ideating' || step === 'producing') && (
                  <motion.div
                    key={step}
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    className="max-w-5xl mx-auto py-12"
                  >
                    <div className="flex flex-col lg:flex-row items-start gap-8">
                      <div className="flex-1 w-full bg-zinc-900/40 backdrop-blur-3xl border border-zinc-800/50 rounded-[2rem] overflow-hidden shadow-2xl">
                        {/* Top Status Bar */}
                        <div className="px-8 py-4 border-b border-zinc-800/50 flex items-center justify-between bg-zinc-950/30">
                          <div className="flex items-center gap-3">
                            <div className="flex items-center gap-2 text-[11px] font-bold text-zinc-400">
                              <span className="text-brand-green">iVideo AI Agent</span>
                              <span className="w-1 h-1 bg-zinc-700 rounded-full" />
                              <span>Running for {elapsedTime}s</span>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <div className="w-2 h-2 bg-brand-green rounded-full animate-pulse" />
                            <span className="text-[10px] font-bold text-brand-green uppercase tracking-widest">Active</span>
                          </div>
                        </div>

                        {/* Activity Feed Header */}
                        <div className="px-8 py-6 flex items-center justify-between">
                          <button 
                            onClick={() => setShowAgentDetails(!showAgentDetails)}
                            className="flex items-center gap-3 group"
                          >
                            <div className={cn(
                              "w-8 h-8 rounded-lg bg-zinc-900 border border-zinc-800 flex items-center justify-center transition-all",
                              showAgentDetails ? "rotate-90" : ""
                            )}>
                              <ChevronRight className="w-4 h-4 text-zinc-500 group-hover:text-brand-green" />
                            </div>
                            <div className="text-left">
                              <h2 className="text-lg font-bold text-white tracking-tight">
                                {step === 'ideating' ? 'Developing Agent Simulation' : 'Production Engine Active'}
                              </h2>
                              <p className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Activity Feed</p>
                            </div>
                          </button>
                          
                          <button 
                            onClick={() => setShowAgentDetails(!showAgentDetails)}
                            className="text-[11px] font-bold text-zinc-400 hover:text-white transition-colors"
                          >
                            {showAgentDetails ? 'Hide details' : 'Show details'}
                          </button>
                        </div>

                        {/* Detailed Logs */}
                        <AnimatePresence>
                          {showAgentDetails && (
                            <motion.div 
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: 'auto', opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              className="overflow-hidden"
                            >
                              <div className="px-8 pb-8 space-y-4 max-h-[400px] overflow-y-auto custom-scrollbar">
                                {agentLogs.map((log, idx) => (
                                  <motion.div 
                                    key={idx}
                                    initial={{ opacity: 0, x: -10 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: idx * 0.1 }}
                                    className="flex items-start gap-4"
                                  >
                                    <div className={cn(
                                      "mt-1 w-5 h-5 rounded-full flex items-center justify-center border transition-all duration-500 shrink-0",
                                      log.status === 'completed' ? "bg-brand-green/20 border-brand-green/40" : 
                                      log.status === 'loading' ? "bg-brand-green/10 border-brand-green animate-pulse" : 
                                      "bg-zinc-950 border-zinc-800"
                                    )}>
                                      {log.status === 'completed' ? (
                                        <CheckCircle2 className="w-3 h-3 text-brand-green" />
                                      ) : log.status === 'loading' ? (
                                        <div className="w-1.5 h-1.5 bg-brand-green rounded-full animate-ping" />
                                      ) : (
                                        <div className="w-1 h-1 bg-zinc-800 rounded-full" />
                                      )}
                                    </div>
                                    <div className="flex-1">
                                      <div className={cn(
                                        "text-sm font-medium transition-colors duration-500",
                                        log.status === 'completed' ? "text-zinc-400" : 
                                        log.status === 'loading' ? "text-brand-green" : 
                                        "text-zinc-700"
                                      )}>
                                        {log.text}
                                      </div>
                                      {log.status === 'loading' && (
                                        <motion.div 
                                          initial={{ width: 0 }}
                                          animate={{ width: '100%' }}
                                          className="h-[1px] bg-brand-green/20 mt-2"
                                        />
                                      )}
                                    </div>
                                  </motion.div>
                                ))}
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>

                      {/* Visual Placeholder / Spinner - Moved to the right */}
                      <div className="lg:w-72 w-full shrink-0 bg-zinc-900/40 backdrop-blur-3xl border border-zinc-800/50 rounded-[2rem] p-8 flex flex-col items-center justify-center text-center shadow-2xl self-stretch">
                        <div className="relative w-24 h-24 mb-6">
                          <div className="absolute inset-0 border-4 border-brand-green/10 rounded-full" />
                          <div className="absolute inset-0 border-4 border-brand-green rounded-full border-t-transparent animate-spin" />
                          <div className="absolute inset-0 flex items-center justify-center">
                            {step === 'ideating' ? (
                              <Sparkles className="w-10 h-10 text-brand-green animate-pulse" />
                            ) : (
                              <Video className="w-10 h-10 text-brand-green animate-pulse" />
                            )}
                          </div>
                        </div>
                        <h3 className="text-white font-bold mb-2">Processing</h3>
                        <p className="text-zinc-500 text-xs font-medium italic">
                          {step === 'ideating' ? 'Drafting viral concepts...' : 'Assembling production assets...'}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                )}

                {step === 'ideas' && (
                  <motion.div
                    key="ideas"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                  >
                    <div className="mb-12 flex items-end justify-between">
                      <div>
                        <h2 className="text-3xl font-bold mb-4 text-white">Select a Concept</h2>
                        <p className="text-zinc-400 text-lg">Choose the angle that best fits your vision to begin production.</p>
                      </div>
                      <div className="text-[10px] font-mono font-bold text-zinc-700 uppercase tracking-widest mb-1">
                        Production Cost: <span className="text-brand-green">50 TOKENS</span>
                      </div>
                    </div>

                    <div className="grid gap-4">
                      {ideas.map((idea, idx) => (
                        <motion.div
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: idx * 0.1 }}
                          key={idx}
                          onClick={() => handleSelectIdea(idea)}
                          className="relative bg-brand-card border border-zinc-800/60 p-6 rounded-2xl cursor-pointer transition-all group hover:border-brand-green/50 overflow-hidden"
                        >
                          <div className="absolute inset-0 bg-gradient-to-r from-brand-green/0 via-brand-green/0 to-brand-green/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                          <div className="relative flex items-center justify-between gap-8">
                            <div className="flex-1">
                              <div className="flex items-center gap-4 mb-2">
                                <span className="flex items-center justify-center w-6 h-6 rounded-full bg-zinc-900 text-[10px] font-bold text-zinc-400 group-hover:bg-brand-green group-hover:text-black transition-all">
                                  {idx + 1}
                                </span>
                                <h3 className="text-xl font-bold text-zinc-100 group-hover:text-brand-green transition-colors">
                                  {idea.title}
                                </h3>
                              </div>
                              <p className="text-zinc-400 leading-relaxed pl-10 text-sm mb-4">{idea.rationale}</p>
                              {/* Viral Potential Score */}
                              {(() => {
                                const scores = [92, 87, 95, 78, 88];
                                const pct = scores[idx] ?? 85;
                                const color = pct >= 90 ? '#00d1a0' : pct >= 80 ? '#eab308' : '#f97316';
                                return (
                                  <div className="pl-10 flex items-center gap-3">
                                    <div className="flex-1 h-1 bg-zinc-900 rounded-full overflow-hidden">
                                      <motion.div
                                        initial={{ width: 0 }}
                                        animate={{ width: `${pct}%` }}
                                        transition={{ duration: 0.8, delay: idx * 0.1, ease: 'easeOut' }}
                                        className="h-full rounded-full"
                                        style={{ background: color, boxShadow: `0 0 6px ${color}60` }}
                                      />
                                    </div>
                                    <span className="text-[9px] font-mono font-bold shrink-0" style={{ color }}>
                                      {pct}% viral
                                    </span>
                                  </div>
                                );
                              })()}
                            </div>
                            <ArrowRight className="w-5 h-5 text-zinc-600 group-hover:text-brand-green group-hover:translate-x-1 transition-all shrink-0" />
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </motion.div>
                )}

                {step === 'package' && productionPackage && (
                  <motion.div
                    key="package"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="grid grid-cols-1 lg:grid-cols-12 gap-6 md:gap-10"
                  >
                    <div className="lg:col-span-7 space-y-6 md:space-y-10">
                      {/* Metadata Section */}
                      <section className="bg-brand-card border border-zinc-800/40 rounded-[1.5rem] md:rounded-[2.5rem] overflow-hidden shadow-2xl relative">
                        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-brand-green/40 via-brand-green to-brand-green/40" />
                        <div className="px-5 md:px-10 py-4 md:py-6 border-b border-zinc-800/40 bg-zinc-900/30 flex items-center justify-between">
                          <div className="flex items-center gap-3 md:gap-4">
                            <div className="w-7 h-7 md:w-8 md:h-8 rounded-lg bg-brand-green/10 flex items-center justify-center">
                              <CheckCircle2 className="w-3.5 h-3.5 md:w-4 md:h-4 text-brand-green" />
                            </div>
                            <h2 className="text-sm md:text-lg font-bold text-white tracking-tight">Production Metadata</h2>
                          </div>
                          <div className="text-[8px] md:text-[10px] font-mono text-zinc-500 uppercase tracking-widest hidden xs:block">ID: {Math.random().toString(36).substring(7).toUpperCase()}</div>
                        </div>
                        
                        <div className="p-5 md:p-10 space-y-6 md:space-y-10">
                          <div>
                            <div className="flex items-center justify-between mb-3 md:mb-5">
                              <h3 className="text-[8px] md:text-[10px] font-bold text-zinc-500 uppercase tracking-[0.2em] flex items-center gap-2">
                                <FileText className="w-3.5 h-3.5" /> Title Variations
                              </h3>
                              <span className="text-[7px] md:text-[9px] font-bold text-zinc-700 bg-zinc-900/50 px-2 py-1 rounded border border-zinc-800/50 uppercase">A/B Optimized</span>
                            </div>
                            <div className="grid gap-2 md:gap-3">
                              {productionPackage.titles.map((title, i) => (
                                <div key={i} className="group relative bg-zinc-950/50 border border-zinc-800/50 p-3.5 md:p-5 rounded-xl md:rounded-2xl text-[11px] md:text-sm font-medium text-zinc-300 hover:border-brand-green/30 hover:bg-zinc-900/50 transition-all cursor-default">
                                  <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-4 bg-brand-green/0 group-hover:bg-brand-green transition-all rounded-r-full" />
                                  {title}
                                </div>
                              ))}
                            </div>
                          </div>

                          {/* ── YouTube Description ── */}
                          <div className="pt-6 md:pt-10 border-t border-zinc-800/40">
                            <div className="flex items-center justify-between mb-3 md:mb-5">
                              <h3 className="text-[8px] md:text-[10px] font-bold text-zinc-500 uppercase tracking-[0.2em] flex items-center gap-2">
                                <FileText className="w-3.5 h-3.5" /> YouTube Description
                              </h3>
                              <button
                                onClick={() => copyToClipboard(productionPackage.description, 'description')}
                                className="flex items-center gap-2 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 px-2.5 md:px-4 py-1 md:py-1.5 rounded-full transition-all text-[8px] md:text-[10px] font-bold text-zinc-400 hover:text-brand-green"
                              >
                                {copiedText === 'description' ? <Check className="w-3 h-3 text-brand-green" /> : <Copy className="w-3 h-3" />}
                                {copiedText === 'description' ? 'Copied' : 'Copy'}
                              </button>
                            </div>
                            <div className="bg-brand-dark/50 border border-zinc-800/80 p-4 md:p-6 rounded-xl md:rounded-2xl text-zinc-400 text-xs md:text-sm leading-relaxed relative group whitespace-pre-wrap">
                              <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                                <ExternalLink className="w-4 h-4 text-brand-green/30" />
                              </div>
                              {productionPackage.description}
                            </div>
                          </div>

                          {/* ── Thumbnail Prompt ── */}
                          <div className="pt-6 md:pt-10 border-t border-zinc-800/40">
                            <div className="flex items-center justify-between mb-3 md:mb-5">
                              <h3 className="text-[8px] md:text-[10px] font-bold text-zinc-500 uppercase tracking-[0.2em] flex items-center gap-2">
                                <ImageIcon className="w-3.5 h-3.5" /> Thumbnail Prompt
                              </h3>
                              <button
                                onClick={() => copyToClipboard(productionPackage.thumbnailPrompt, 'thumbnail')}
                                className="flex items-center gap-2 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 px-2.5 md:px-4 py-1 md:py-1.5 rounded-full transition-all text-[8px] md:text-[10px] font-bold text-zinc-400 hover:text-brand-green"
                              >
                                {copiedText === 'thumbnail' ? <Check className="w-3 h-3 text-brand-green" /> : <Copy className="w-3 h-3" />}
                                {copiedText === 'thumbnail' ? 'Copied' : 'Copy Prompt'}
                              </button>
                            </div>
                            <div className="bg-zinc-950/60 border border-dashed border-zinc-800/80 p-4 md:p-6 rounded-xl md:rounded-2xl relative group">
                              <div className="absolute top-3 right-3 text-[8px] font-bold text-zinc-700 uppercase tracking-widest px-2 py-1 bg-zinc-900 rounded-lg border border-zinc-800">AI Image Gen</div>
                              <p className="text-zinc-400 text-[11px] md:text-sm leading-relaxed font-mono">{productionPackage.thumbnailPrompt}</p>
                            </div>
                          </div>

                          {/* ── Global Style Anchor ── */}
                          <div className="pt-6 md:pt-10 border-t border-zinc-800/40">
                            <div className="flex items-center justify-between mb-3 md:mb-5">
                              <h3 className="text-[8px] md:text-[10px] font-bold text-zinc-500 uppercase tracking-[0.2em] flex items-center gap-2">
                                <Wand2 className="w-3.5 h-3.5" /> Global Style Anchor
                              </h3>
                              <button 
                                onClick={() => copyToClipboard(productionPackage.baseStylePrompt, 'baseStyle')}
                                className="flex items-center gap-2 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 px-2.5 md:px-4 py-1 md:py-1.5 rounded-full transition-all text-[8px] md:text-[10px] font-bold text-zinc-400 hover:text-brand-green"
                              >
                                {copiedText === 'baseStyle' ? <Check className="w-3 h-3 text-brand-green" /> : <Copy className="w-3 h-3" />}
                                {copiedText === 'baseStyle' ? 'Copied' : 'Copy Anchor'}
                              </button>
                            </div>
                            <div className="bg-brand-dark/50 border border-zinc-800/80 p-4 md:p-6 rounded-xl md:rounded-2xl text-zinc-400 text-[11px] md:text-sm leading-relaxed font-mono relative group">
                              <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                                <Sparkles className="w-4 h-4 text-brand-green/40" />
                              </div>
                              {productionPackage.baseStylePrompt}
                            </div>
                          </div>
                        </div>
                      </section>

                      {/* Script Section */}
                      <section className="bg-brand-card border border-zinc-800/40 rounded-[1.5rem] md:rounded-[2.5rem] overflow-hidden shadow-2xl">
                        <div className="px-5 md:px-10 py-4 md:py-6 border-b border-zinc-800/40 bg-zinc-900/30 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                          <div className="flex items-center gap-3 md:gap-4">
                            <div className="w-7 h-7 md:w-8 md:h-8 rounded-lg bg-brand-green/10 flex items-center justify-center">
                              <FileText className="w-3.5 h-3.5 md:w-4 md:h-4 text-brand-green" />
                            </div>
                            <h2 className="text-sm md:text-lg font-bold text-white tracking-tight">Voiceover Narrative</h2>
                          </div>
                          <button 
                            onClick={() => copyToClipboard(productionPackage.script.map(s => s.text).join(' '), 'fullScript')}
                            className="flex items-center justify-center gap-2 bg-brand-green text-black px-4 md:px-5 py-2 md:py-2.5 rounded-full transition-all text-[9px] md:text-xs font-bold shadow-lg shadow-brand-green/20 hover:scale-105 active:scale-95 w-full sm:w-auto"
                          >
                            {copiedText === 'fullScript' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                            Copy Full Script
                          </button>
                        </div>
                        <div className="p-5 md:p-10">
                          <div className="bg-zinc-950/40 border border-zinc-800/50 p-5 md:p-8 rounded-2xl md:rounded-3xl text-zinc-200 text-sm md:text-lg leading-relaxed font-serif italic relative">
                            <div className="absolute -top-2 md:-top-3 -left-2 md:-left-3 text-2xl md:text-4xl text-brand-green/20 font-serif">"</div>
                            {productionPackage.script.map(s => s.text).join(' ')}
                            <div className="absolute -bottom-6 md:-bottom-8 -right-2 md:-right-3 text-2xl md:text-4xl text-brand-green/20 font-serif rotate-180">"</div>
                          </div>
                        </div>
                      </section>
                    </div>

                    <div className="lg:col-span-5">
                      <div className="lg:sticky lg:top-24 bg-brand-card border border-zinc-800/40 rounded-[1.5rem] md:rounded-[2.5rem] overflow-hidden shadow-2xl flex flex-col lg:max-h-[calc(100vh-10rem)]">
                        <div className="px-6 md:px-10 py-5 md:py-6 border-b border-zinc-800/40 bg-zinc-900/30 flex items-center justify-between shrink-0">
                          <div className="flex items-center gap-3 md:gap-4">
                            <div className="w-7 h-7 md:w-8 md:h-8 rounded-lg bg-brand-green/10 flex items-center justify-center">
                              <PlayCircle className="w-3.5 h-3.5 md:w-4 md:h-4 text-brand-green" />
                            </div>
                            <h2 className="text-base md:text-lg font-bold text-white tracking-tight">Storyboard</h2>
                          </div>
                          <div className="text-[9px] md:text-[10px] font-mono text-zinc-500 bg-zinc-950 px-2 md:px-3 py-1 md:py-1.5 rounded-full border border-zinc-800 uppercase tracking-widest">
                            {productionPackage.script.length} Nodes
                          </div>
                        </div>
                        
                        <div className="p-6 md:p-10 space-y-8 md:space-y-10 overflow-y-auto custom-scrollbar flex-1">
                          {productionPackage.script.map((scene, idx) => (
                            <div key={idx} className="relative pl-8 md:pl-10 border-l border-zinc-800/80 pb-8 md:pb-10 last:pb-0 group">
                              <div className={cn(
                                "absolute w-4 h-4 md:w-5 md:h-5 border-2 rounded-full -left-[9px] md:-left-[11px] top-0 flex items-center justify-center transition-all duration-500",
                                scene.isReused 
                                  ? "bg-zinc-900 border-zinc-700" 
                                  : "bg-brand-dark border-brand-green shadow-[0_0_15px_rgba(0,209,160,0.4)] group-hover:scale-125"
                              )}>
                                {!scene.isReused && <div className="w-1 md:w-1.5 h-1 md:h-1.5 bg-brand-green rounded-full animate-pulse" />}
                              </div>

                              <div className="flex items-center justify-between mb-3 md:mb-4">
                                <div className="flex items-center gap-2 md:gap-3 flex-wrap">
                                  <h3 className={cn(
                                    "text-[9px] md:text-[10px] font-mono font-bold uppercase tracking-[0.2em]",
                                    scene.isReused ? "text-zinc-600" : "text-brand-green"
                                  )}>
                                    Node_{String(idx + 1).padStart(2, '0')}
                                  </h3>
                                  {/* Scene phase label */}
                                  {(() => {
                                    const total = productionPackage.script.length;
                                    const pct = idx / Math.max(total - 1, 1);
                                    let label = 'Solution', color = '#00d1a0';
                                    if (pct < 0.12)       { label = 'Hook';       color = '#ef4444'; }
                                    else if (pct < 0.28)  { label = 'Problem';    color = '#f97316'; }
                                    else if (pct > 0.88)  { label = 'Conclusion'; color = '#3b82f6'; }
                                    else if (pct > 0.74)  { label = 'Aha';        color = '#a855f7'; }
                                    return (
                                      <span
                                        className="text-[7px] md:text-[8px] font-bold uppercase tracking-widest px-1.5 py-0.5 rounded"
                                        style={{ color, background: color + '18', borderColor: color + '30' }}
                                      >
                                        {label}
                                      </span>
                                    );
                                  })()}
                                  {scene.isReused && (
                                    <span className="flex items-center gap-1 text-[7px] md:text-[8px] font-bold text-amber-500/80 bg-amber-500/5 px-1.5 md:px-2 py-0.5 rounded-full border border-amber-500/20 uppercase tracking-widest">
                                      <Repeat className="w-2 md:w-2.5 h-2 md:h-2.5" /> Reused
                                    </span>
                                  )}
                                  {/* ── Trigger Badge ── */}
                                  {scene.triggerType && scene.triggerType !== '' && (() => {
                                    const trigger = PSYCH_TRIGGERS.find(t => t.id === scene.triggerType);
                                    if (!trigger) return null;
                                    return (
                                      <motion.span
                                        initial={{ opacity: 0, scale: 0.8 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        className="flex items-center gap-1 text-[7px] md:text-[8px] font-bold px-1.5 md:px-2 py-0.5 rounded-full border uppercase tracking-widest"
                                        style={{
                                          color: trigger.color,
                                          background: trigger.bgColor,
                                          borderColor: trigger.borderColor,
                                        }}
                                        title={`${trigger.name} — ${trigger.description}`}
                                      >
                                        <span>{trigger.emoji}</span>
                                        <span className="hidden sm:inline">{trigger.name}</span>
                                        {scene.triggerMoment && (
                                          <span className="opacity-60 font-normal">· {scene.triggerMoment}</span>
                                        )}
                                      </motion.span>
                                    );
                                  })()}
                                </div>
                              </div>

                              <div className="mb-4 md:mb-6">
                                <p className="text-sm md:text-base text-zinc-200 leading-relaxed font-serif">"{scene.text}"</p>
                              </div>

                              <div className={cn(
                                "rounded-xl md:rounded-2xl p-4 md:p-5 border transition-all duration-500 relative overflow-hidden group/prompt",
                                scene.isReused 
                                  ? "bg-zinc-950/20 border-zinc-800/30" 
                                  : "bg-zinc-950/50 border-zinc-800 group-hover:border-brand-green/30 group-hover:bg-zinc-900/50"
                              )}>
                                <div className="flex items-start justify-between gap-4 relative z-10">
                                  <div className="flex-1">
                                    <div className="text-[9px] font-bold text-zinc-600 uppercase tracking-widest mb-3 flex items-center gap-2">
                                      <ImageIcon className="w-3 h-3" /> Visual Prompt
                                    </div>
                                    <p className={cn(
                                      "text-xs font-mono leading-relaxed",
                                      scene.isReused ? "text-zinc-600" : "text-zinc-400 group-hover/prompt:text-zinc-200 transition-colors"
                                    )}>
                                      {scene.visualPrompt}
                                    </p>
                                  </div>
                                  <button 
                                    onClick={() => copyToClipboard(scene.visualPrompt, `scene-${idx}`)}
                                    className="shrink-0 text-zinc-500 hover:text-brand-green bg-zinc-900/80 hover:bg-zinc-800 p-2.5 rounded-xl transition-all border border-zinc-800 shadow-lg"
                                  >
                                    {copiedText === `scene-${idx}` ? <Check className="w-4 h-4 text-brand-green" /> : <Copy className="w-4 h-4" />}
                                  </button>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </div>
            ) : currentView === 'library' ? (
              <motion.div
                key="library"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
              >
                <LibraryView />
              </motion.div>
            ) : (
              <div className="flex flex-col items-center justify-center py-32 text-center">
                <div className="w-16 h-16 rounded-2xl bg-zinc-900 border border-zinc-800 flex items-center justify-center mb-6">
                  <Library className="w-8 h-8 text-zinc-500" />
                </div>
                <h2 className="text-2xl font-bold mb-3 text-white">Section Under Development</h2>
                <p className="text-zinc-400 text-sm max-w-xs">
                  The {currentView} module is being optimized. Check back soon.
                </p>
                <button 
                  onClick={reset}
                  className="mt-6 bg-brand-green hover:bg-brand-green/90 text-black font-bold px-6 py-2 rounded-xl transition-all text-sm"
                >
                  Return to Brief
                </button>
              </div>
            )}
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
}
