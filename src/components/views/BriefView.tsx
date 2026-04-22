import React, { useState } from 'react';
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from 'motion/react';
import { Zap, Search, ArrowRight, Brain, X, Library, PlayCircle } from 'lucide-react';
import { cn } from '../../lib/utils';
import { VideoSettings, ResearchResult } from '../../services/ai';
import { VideoHistory } from '../../lib/history';
import CustomDropdown from '../ui/CustomDropdown';
import TriggerSelector, { PSYCH_TRIGGERS } from '../TriggerSelector';

export interface BriefViewProps {
  settings: VideoSettings;
  setSettings: (settings: VideoSettings | ((prev: VideoSettings) => VideoSettings)) => void;
  handleGenerateProduction: (e?: React.FormEvent) => void;
  handleDeepResearch: () => void;
  isResearching: boolean;
  showResearchModal: boolean;
  setShowResearchModal: (val: boolean) => void;
  researchResult: ResearchResult | null;
  histories: VideoHistory[];
  onSelectHistory: (history: VideoHistory) => void;
}

const HolographicCard = ({ history, index, onClick }: { history: VideoHistory, index: number, onClick: () => void }) => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["7deg", "-7deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-7deg", "7deg"]);

  const glareX = useTransform(mouseXSpring, [-0.5, 0.5], ["0%", "100%"]);
  const glareY = useTransform(mouseYSpring, [-0.5, 0.5], ["0%", "100%"]);

  const glareBackground = useTransform(
    [glareX, glareY],
    ([gx, gy]) => `radial-gradient(circle at ${gx} ${gy}, rgba(0, 209, 160, 0.15) 0%, transparent 80%)`
  );

  function handleMouseMove(event: React.MouseEvent<HTMLDivElement>) {
    const rect = event.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = event.clientX - rect.left;
    const mouseY = event.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    x.set(xPct);
    y.set(yPct);
  }

  function handleMouseLeave() {
    x.set(0);
    y.set(0);
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      className="group relative bg-brand-card border border-zinc-800/40 p-5 rounded-[1.5rem] cursor-pointer transition-all hover:border-brand-green/30 hover:bg-zinc-900/40 overflow-hidden shadow-xl"
    >
      {/* Holographic Glare Overlay */}
      <motion.div 
        style={{ background: glareBackground }}
        className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity"
      />
      
      <div className="relative flex flex-col h-full gap-4" style={{ transform: "translateZ(20px)" }}>
        <div className="flex items-start gap-4">
          <div className="w-10 h-10 rounded-xl bg-zinc-950 border border-zinc-800 flex items-center justify-center shrink-0 group-hover:border-brand-green/30 transition-colors">
            <PlayCircle className="w-5 h-5 text-zinc-700 group-hover:text-brand-green transition-colors" />
          </div>
          <div className="flex-1">
            <h3 className="font-bold text-white group-hover:text-brand-green transition-colors leading-tight line-clamp-1 mb-1">
              {history.productionPackage?.titles?.[0] || history.topic}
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
            "{history.productionPackage.scenes?.[0]?.script_line}..."
          </p>
        </div>

        <div className="flex items-center justify-between pt-2">
          <div className="flex items-center gap-1.5">
            <div className="w-1 h-1 rounded-full bg-brand-green" />
            <span className="text-[8px] font-bold text-zinc-500 uppercase tracking-widest">Ready</span>
          </div>
          <ArrowRight className="w-4 h-4 text-zinc-700 group-hover:text-brand-green group-hover:translate-x-1 transition-all" />
        </div>
      </div>
    </motion.div>
  );
};

export default function BriefView({
  settings,
  setSettings,
  handleGenerateProduction,
  handleDeepResearch,
  isResearching,
  showResearchModal,
  setShowResearchModal,
  researchResult,
  histories,
  onSelectHistory
}: BriefViewProps) {
  const [historySearch, setHistorySearch] = useState('');

  return (
    <>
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
            {(['finance', 'self-improvement'] as const).map((n) => (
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

        <div className="relative z-20 group max-w-4xl mx-auto">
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
                    if (settings.topic) handleGenerateProduction();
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

                <CustomDropdown 
                  label="Model"
                  value={settings.model || 'gemini-2.5-flash'}
                  options={['gemini-3-flash-preview', 'gemini-3-pro-preview', 'gemini-3-flash', 'gemini-2.5-flash', 'gemini-2.0-flash', 'gemini-2.0-flash-exp', 'gemini-1.5-flash', 'gemini-1.5-pro']}
                  onChange={(val) => setSettings({...settings, model: val})}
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
                  onClick={handleGenerateProduction}
                  disabled={!settings.topic}
                  className="w-full sm:w-10 h-10 bg-brand-green hover:bg-brand-green/90 text-black rounded-xl flex items-center justify-center transition-all shadow-lg shadow-brand-green/20 disabled:opacity-10 disabled:grayscale disabled:cursor-not-allowed group/btn"
                >
                  <span className="sm:hidden mr-2 font-bold uppercase tracking-widest text-[10px]">Start Production</span>
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-0.5 transition-transform" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* ── Recent Productions Grid (Restored) ── */}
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
                .filter(h => h.topic.toLowerCase().includes(historySearch.toLowerCase()) || h.productionPackage?.titles?.[0]?.toLowerCase().includes(historySearch.toLowerCase()))
                .slice(0, 3)
                .map((hist, idx) => (
                  <HolographicCard 
                    key={`${hist.id}-${idx}`}
                    history={hist}
                    index={idx}
                    onClick={() => onSelectHistory(hist)}
                  />
                ))}
            </div>
          ) : (
            <div className="bg-zinc-950/20 border border-zinc-800/30 rounded-[3rem] p-24 flex flex-col items-center justify-center text-center relative overflow-hidden group/empty">
              {/* Grid Background */}
              <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:24px_24px]" />
              
              {/* Agentic Scanning Line */}
              <motion.div 
                animate={{ top: ['-10%', '110%'] }}
                transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                className="absolute left-0 right-0 h-[2px] bg-brand-green/20 blur-[1px] hidden group-hover/empty:block"
                style={{ boxShadow: '0 0 15px 2px rgba(0,209,160,0.3)' }}
              />

              <div className="absolute inset-0 bg-gradient-to-b from-brand-green/5 to-transparent opacity-0 group-hover/empty:opacity-100 transition-opacity duration-1000" />
              <div className="relative mb-8">
                <div className="absolute inset-0 bg-brand-green/10 blur-3xl rounded-full animate-pulse" />
                <div className="w-24 h-24 rounded-3xl bg-zinc-900/50 border border-zinc-800/50 flex items-center justify-center relative z-10 shadow-2xl group-hover/empty:scale-110 transition-transform duration-700 overflow-hidden">
                  <motion.div 
                    animate={{ rotate: 360 }}
                    transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                    className="absolute inset-0 border-[1px] border-dashed border-brand-green/20 rounded-3xl opacity-0 group-hover/empty:opacity-100"
                  />
                  <Library className="w-10 h-10 text-zinc-700 group-hover/empty:text-brand-green/60 transition-colors relative z-10" />
                </div>
              </div>
              <h3 className="text-2xl font-bold text-zinc-600 mb-3 tracking-tight group-hover/empty:text-zinc-300 transition-colors relative z-10">Awaiting Architecture</h3>
              <p className="text-zinc-700 max-w-xs mx-auto text-sm font-medium group-hover/empty:text-zinc-500 transition-colors relative z-10">The agent is on standby. Your creative history will appear here once you start architecting your vision.</p>
            </div>
          )}
        </div>

      </motion.div>

      <AnimatePresence>
        {showResearchModal && researchResult && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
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
              className="relative w-full max-w-3xl bg-brand-dark/95 border border-zinc-800/80 rounded-[2rem] shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
            >
              <div className="p-5 md:p-8 overflow-y-auto flex-1 custom-scrollbar">
                <div className="flex items-center justify-between mb-6 md:mb-8">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-brand-green/10 flex items-center justify-center">
                      <Brain className="w-5 h-5 text-brand-green animate-pulse" />
                    </div>
                    <div>
                      <h2 className="text-xl md:text-2xl font-bold text-white tracking-tight">Market Intelligence</h2>
                      <div className="text-[10px] md:text-xs text-zinc-500 font-mono">Deep Research Agent Active</div>
                    </div>
                  </div>
                  <button 
                    onClick={() => setShowResearchModal(false)}
                    className="p-2 hover:bg-zinc-800/50 rounded-full transition-colors"
                  >
                    <X className="w-5 h-5 text-zinc-500" />
                  </button>
                </div>

                <div className="space-y-6 md:space-y-8">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                    <div className="bg-zinc-900/50 rounded-2xl p-4 md:p-5 border border-zinc-800/50">
                      <div className="text-[9px] md:text-[10px] font-bold text-zinc-500 uppercase tracking-widest mb-3 md:mb-4">Trending Keywords</div>
                      <div className="flex flex-wrap gap-2">
                        {researchResult.keywords.map((kw, i) => (
                          <span key={i} className="text-xs text-zinc-300 bg-zinc-800/50 px-2.5 py-1 rounded-lg border border-zinc-700/50">
                            {kw}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div className="bg-zinc-900/50 rounded-2xl p-4 md:p-5 border border-zinc-800/50">
                      <div className="text-[9px] md:text-[10px] font-bold text-zinc-500 uppercase tracking-widest mb-3 md:mb-4">Current Tropes</div>
                      <ul className="space-y-2">
                        {researchResult.trendingTopics.map((topic, i) => (
                          <li key={i} className="text-xs text-zinc-400 flex items-start gap-2">
                            <span className="text-brand-green mt-0.5">✦</span> {topic}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div>
                    <div className="text-[9px] md:text-[10px] font-bold text-zinc-500 uppercase tracking-widest mb-2 md:mb-3 ml-1">Audience Psychology</div>
                    <div className="bg-zinc-900/30 rounded-2xl p-4 md:p-5 border border-zinc-800/30 text-sm text-zinc-300 leading-relaxed">
                      {researchResult.audienceInsights}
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

                <div className="mt-8 p-5 md:p-6 bg-zinc-900/30 border-t border-zinc-800/50 flex flex-col sm:flex-row gap-3">
                  <button 
                    onClick={() => {
                      setSettings(prev => ({
                        ...prev,
                        topic: `${prev.topic}\n\nUse this hook: ${researchResult.suggestedHook}`
                      }));
                      setShowResearchModal(false);
                    }}
                    className="flex-1 bg-brand-green text-black font-bold py-3 px-6 rounded-xl hover:bg-brand-green/90 transition-colors text-sm"
                  >
                    Apply Hook to Brief
                  </button>
                  <button 
                    onClick={() => setShowResearchModal(false)}
                    className="flex-1 bg-zinc-900 text-white font-bold py-3 px-6 rounded-xl hover:bg-zinc-800 transition-colors border border-zinc-700/50 text-sm"
                  >
                    Close
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
