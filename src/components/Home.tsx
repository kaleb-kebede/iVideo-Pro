import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Library, Menu, User, LogOut } from 'lucide-react';
import { generateIdeas, generateProductionPackage, performDeepResearch, VideoSettings, Idea, ProductionPackage, ResearchResult } from '../services/ai';
import { saveHistory, getHistories, VideoHistory } from '../lib/history';
import { supabase } from '../lib/supabase';
import { Session } from '@supabase/supabase-js';

import HistoryView from './HistoryView';
import LibraryView from './LibraryView';
import Sidebar from './layout/Sidebar';
import BriefView from './views/BriefView';
import IdeationLoadingView from './views/IdeationLoadingView';
import IdeasView from './views/IdeasView';
import PackageView from './views/PackageView';
import { Step, ViewType, AgentLog } from '../types';

interface HomeProps {
  session: Session;
}

export default function Home({ session }: HomeProps) {
  const [currentView, setCurrentView] = useState<ViewType>('create');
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
  const [agentLogs, setAgentLogs] = useState<AgentLog[]>([]);
  const [showAgentDetails, setShowAgentDetails] = useState(true);
  const [agentStartTime, setAgentStartTime] = useState<number | null>(null);
  const [elapsedTime, setElapsedTime] = useState(0);
  const [credits, setCredits] = useState<number>(() => {
    const saved = localStorage.getItem(`ivideo_credits_${session.user.id}`);
    return saved ? parseInt(saved, 10) : 500;
  });
  const [histories, setHistories] = useState<VideoHistory[]>([]);
  const [historySearch, setHistorySearch] = useState('');
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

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
    window.location.href = '/';
  };

  return (
    <div className="flex h-screen bg-brand-dark text-zinc-100 font-sans selection:bg-brand-green/30 overflow-hidden relative">
      {/* Inspirational Background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none" />
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-brand-green/10 blur-[120px] rounded-full pointer-events-none animate-pulse" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-brand-green/5 blur-[120px] rounded-full pointer-events-none" />

      {/* Extracted Sidebar Navigation */}
      <Sidebar 
        currentView={currentView}
        setCurrentView={setCurrentView}
        reset={reset}
        isSidebarOpen={isSidebarOpen}
        setIsSidebarOpen={setIsSidebarOpen}
        credits={credits}
      />

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col h-screen overflow-hidden relative z-10">
        <header className="h-16 border-b border-zinc-800/40 bg-brand-dark/40 backdrop-blur-md flex items-center justify-between px-4 md:px-8 shrink-0">
          <button 
            onClick={() => setIsSidebarOpen(true)}
            className="p-2 -ml-2 rounded-lg hover:bg-zinc-800/50 text-zinc-400 transition-colors lg:hidden"
          >
            <Menu className="w-5 h-5" />
          </button>

          <div className="flex-1" />
          
          {error && (
            <div className="fixed top-4 right-1/2 translate-x-1/2 bg-red-500/90 text-white px-6 py-3 rounded-xl z-[100] font-bold shadow-2xl backdrop-blur-xl">
              Error: {error}
            </div>
          )}

          <div className="relative">
            <button 
              onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
              className="flex items-center gap-2 md:gap-3 hover:bg-zinc-800/40 p-1.5 md:p-2 rounded-full md:rounded-xl transition-all"
            >
              <div className="w-8 h-8 rounded-full bg-brand-green/20 border border-brand-green/30 flex items-center justify-center">
                <User className="w-4 h-4 text-brand-green" />
              </div>
              <div className="text-left hidden md:block">
                <div className="text-xs font-bold text-white">{session.user.email}</div>
                <div className="text-[10px] text-zinc-500 font-mono">Pro Agent Plan</div>
              </div>
            </button>

            <AnimatePresence>
              {isUserMenuOpen && (
                <>
                  <div className="fixed inset-0 z-40" onClick={() => setIsUserMenuOpen(false)} />
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    className="absolute right-0 top-full mt-2 w-64 bg-zinc-900 border border-zinc-800 rounded-2xl shadow-2xl overflow-hidden z-50 backdrop-blur-xl"
                  >
                    <div className="p-4 border-b border-zinc-800/50 bg-zinc-950/50">
                      <div className="text-xs font-bold text-white mb-1 truncate">{session.user.email}</div>
                      <div className="text-[10px] text-brand-green uppercase tracking-widest font-bold">Pro Agent Plan Active</div>
                    </div>
                    <div className="p-2">
                      <button 
                        onClick={handleSignOut}
                        className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-bold text-red-500 hover:bg-red-500/10 transition-colors"
                      >
                        <LogOut className="w-4 h-4" />
                        Sign Out
                      </button>
                    </div>
                  </motion.div>
                </>
              )}
            </AnimatePresence>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto custom-scrollbar p-4 sm:p-6 lg:p-10 relative">
          <AnimatePresence mode="wait">
            {currentView === 'history' ? (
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
                  <BriefView 
                    settings={settings}
                    setSettings={setSettings}
                    handleGenerateIdeas={handleGenerateIdeas}
                    handleDeepResearch={handleDeepResearch}
                    isResearching={isResearching}
                    showResearchModal={showResearchModal}
                    setShowResearchModal={setShowResearchModal}
                    researchResult={researchResult}
                    histories={histories}
                    onSelectHistory={(history) => {
                      setSettings(history.settings);
                      setChosenIdea(history.chosenIdea);
                      setProductionPackage(history.productionPackage);
                      setStep('package');
                      setCurrentView('create');
                    }}
                  />
                )}

                {(step === 'ideating' || step === 'producing') && (
                  <IdeationLoadingView 
                    step={step}
                    elapsedTime={elapsedTime}
                    showAgentDetails={showAgentDetails}
                    setShowAgentDetails={setShowAgentDetails}
                    agentLogs={agentLogs}
                  />
                )}

                {step === 'ideas' && (
                  <IdeasView 
                    ideas={ideas}
                    handleSelectIdea={handleSelectIdea}
                  />
                )}

                {step === 'package' && productionPackage && (
                  <PackageView 
                    productionPackage={productionPackage}
                    copiedText={copiedText}
                    copyToClipboard={copyToClipboard}
                  />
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
