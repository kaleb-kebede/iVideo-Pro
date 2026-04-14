import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Zap, Search, ArrowRight, Brain, X } from 'lucide-react';
import { cn } from '../../lib/utils';
import { VideoSettings, ResearchResult } from '../../services/ai';
import CustomDropdown from '../ui/CustomDropdown';
import TriggerSelector, { PSYCH_TRIGGERS } from '../TriggerSelector';

export interface BriefViewProps {
  settings: VideoSettings;
  setSettings: (settings: VideoSettings | ((prev: VideoSettings) => VideoSettings)) => void;
  handleGenerateIdeas: (e?: React.FormEvent) => void;
  handleDeepResearch: () => void;
  isResearching: boolean;
  showResearchModal: boolean;
  setShowResearchModal: (val: boolean) => void;
  researchResult: ResearchResult | null;
}

export default function BriefView({
  settings,
  setSettings,
  handleGenerateIdeas,
  handleDeepResearch,
  isResearching,
  showResearchModal,
  setShowResearchModal,
  researchResult
}: BriefViewProps) {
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
