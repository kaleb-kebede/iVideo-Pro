import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Brain, ChevronDown, X, Zap } from 'lucide-react';
import { cn } from '../lib/utils';

export interface PsychTrigger {
  id: string;
  name: string;
  emoji: string;
  color: string;        // Tailwind-compatible hex for inline styles
  bgColor: string;
  borderColor: string;
  description: string;
  example: string;
  placement: string;
}

export const PSYCH_TRIGGERS: PsychTrigger[] = [
  {
    id: 'loss_aversion',
    name: 'Loss Aversion',
    emoji: '⚠️',
    color: '#f97316',
    bgColor: 'rgba(249,115,22,0.08)',
    borderColor: 'rgba(249,115,22,0.25)',
    description: "Make viewers feel the cost of inaction. Nothing motivates like fear of losing.",
    example: '"You\'re bleeding $X every day you don\'t fix this."',
    placement: 'Hook + Problem',
  },
  {
    id: 'social_proof',
    name: 'Social Proof',
    emoji: '👥',
    color: '#3b82f6',
    bgColor: 'rgba(59,130,246,0.08)',
    borderColor: 'rgba(59,130,246,0.25)',
    description: "Leverage the crowd. People follow what the majority already do.",
    example: '"Top 1% earners quietly do this every morning."',
    placement: 'Hook + Solution',
  },
  {
    id: 'curiosity_gap',
    name: 'Curiosity Gap',
    emoji: '🔍',
    color: '#a855f7',
    bgColor: 'rgba(168,85,247,0.08)',
    borderColor: 'rgba(168,85,247,0.25)',
    description: "Open a loop the viewer can't close until they finish watching.",
    example: '"The answer isn\'t what you think — I\'ll show you at the end."',
    placement: 'Hook + Throughout',
  },
  {
    id: 'identity_threat',
    name: 'Identity Threat',
    emoji: '🎯',
    color: '#ef4444',
    bgColor: 'rgba(239,68,68,0.08)',
    borderColor: 'rgba(239,68,68,0.25)',
    description: "Challenge who they think they are. Identity disruption drives action.",
    example: '"If you\'re still doing this, you\'re already 3 years behind."',
    placement: 'Hook + Problem',
  },
  {
    id: 'dopamine_loop',
    name: 'Dopamine Loop',
    emoji: '🔄',
    color: '#00d1a0',
    bgColor: 'rgba(0,209,160,0.08)',
    borderColor: 'rgba(0,209,160,0.25)',
    description: "End every scene with a mini-cliffhanger. Keeps retention at 80%+.",
    example: '"But that\'s not even the interesting part. Keep watching."',
    placement: 'Throughout',
  },
  {
    id: 'authority_bias',
    name: 'Authority Bias',
    emoji: '🏆',
    color: '#eab308',
    bgColor: 'rgba(234,179,8,0.08)',
    borderColor: 'rgba(234,179,8,0.25)',
    description: "Back claims with science, experts, or elite results. Instant credibility.",
    example: '"Harvard researchers discovered this changes everything."',
    placement: 'Solution',
  },
  {
    id: 'scarcity',
    name: 'Scarcity',
    emoji: '⏰',
    color: '#ec4899',
    bgColor: 'rgba(236,72,153,0.08)',
    borderColor: 'rgba(236,72,153,0.25)',
    description: "Time is running out. The opportunity window is closing on passive viewers.",
    example: '"Most people will ignore this and stay stuck for years."',
    placement: 'Conclusion',
  },
  {
    id: 'pattern_interrupt',
    name: 'Pattern Interrupt',
    emoji: '⚡',
    color: '#06b6d4',
    bgColor: 'rgba(6,182,212,0.08)',
    borderColor: 'rgba(6,182,212,0.25)',
    description: "Shock them out of passive watching with a sudden tonal shift.",
    example: '"Stop. Everything you\'ve been told about this is wrong."',
    placement: 'Hook',
  },
];

export const MAX_TRIGGERS = 3;

interface TriggerSelectorProps {
  selected: string[];
  onChange: (ids: string[]) => void;
}

export default function TriggerSelector({ selected, onChange }: TriggerSelectorProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const toggle = (id: string) => {
    if (selected.includes(id)) {
      onChange(selected.filter((s) => s !== id));
    } else {
      if (selected.length >= MAX_TRIGGERS) return;
      onChange([...selected, id]);
    }
  };

  const selectedTriggers = PSYCH_TRIGGERS.filter((t) => selected.includes(t.id));
  const hoveredTrigger = PSYCH_TRIGGERS.find((t) => t.id === hoveredId);

  return (
    <div className="relative">
      {/* Trigger Chip Row */}
      <div className="flex flex-wrap items-center gap-2">
        {/* Open Button */}
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className={cn(
            'flex items-center gap-2 px-4 py-2 rounded-xl border text-[10px] font-bold uppercase tracking-widest transition-all',
            isOpen
              ? 'bg-brand-green/10 border-brand-green/40 text-brand-green'
              : 'bg-zinc-900/80 border-zinc-800/50 text-zinc-400 hover:border-zinc-700 hover:text-zinc-200'
          )}
        >
          <Brain className="w-3.5 h-3.5" />
          Psych Triggers
          <span
            className={cn(
              'w-4 h-4 rounded-full text-[9px] flex items-center justify-center font-mono',
              selected.length > 0 ? 'bg-brand-green text-black' : 'bg-zinc-800 text-zinc-500'
            )}
          >
            {selected.length}
          </span>
          <ChevronDown
            className={cn('w-3 h-3 text-zinc-600 transition-transform duration-300', isOpen && 'rotate-180')}
          />
        </button>

        {/* Selected Trigger Pills */}
        <AnimatePresence>
          {selectedTriggers.map((t) => (
            <motion.button
              key={t.id}
              type="button"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              onClick={() => toggle(t.id)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-[10px] font-bold uppercase tracking-widest transition-all group"
              style={{
                background: t.bgColor,
                borderColor: t.borderColor,
                color: t.color,
              }}
            >
              <span>{t.emoji}</span>
              <span>{t.name}</span>
              <X className="w-2.5 h-2.5 opacity-50 group-hover:opacity-100 transition-opacity" />
            </motion.button>
          ))}
        </AnimatePresence>

        {selected.length >= MAX_TRIGGERS && (
          <span className="text-[9px] font-bold text-zinc-600 uppercase tracking-widest">
            Max {MAX_TRIGGERS} selected
          </span>
        )}
      </div>

      {/* Dropdown Panel */}
      <AnimatePresence>
        {isOpen && (
          <>
            <div className="fixed inset-0 z-40" onClick={() => setIsOpen(false)} />
            <motion.div
              initial={{ opacity: 0, y: -8, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.97 }}
              transition={{ duration: 0.18 }}
              className="absolute top-full mt-3 left-0 z-50 w-[580px] md:w-[680px] max-w-[calc(100vw-2rem)] bg-zinc-950/95 border border-zinc-800/80 rounded-2xl md:rounded-[2rem] shadow-2xl overflow-hidden backdrop-blur-3xl"
            >
              {/* Panel Header */}
              <div className="px-5 md:px-8 py-5 md:py-6 border-b border-zinc-800/60 bg-gradient-to-r from-zinc-900/50 to-transparent flex items-center justify-between">
                <div>
                  <div className="flex items-center gap-3 mb-1.5">
                    <div className="w-8 h-8 rounded-xl bg-brand-green/10 flex items-center justify-center">
                      <Brain className="w-4 h-4 text-brand-green" />
                    </div>
                    <span className="text-sm md:text-base font-bold text-white tracking-tight">
                      Psychological Engine
                    </span>
                  </div>
                  <p className="text-[10px] md:text-[11px] text-zinc-400 font-medium max-w-sm">
                    Inject proven behavioral hooks into generated scripts. Select up to {MAX_TRIGGERS}.
                  </p>
                </div>
                <div className="flex flex-col items-end gap-1">
                  <div className={cn(
                    "flex items-center gap-1.5 text-[10px] md:text-xs font-bold uppercase tracking-widest px-3 py-1.5 rounded-full border transition-colors",
                    selected.length > 0 ? "text-brand-green bg-brand-green/10 border-brand-green/20" : "text-zinc-500 bg-zinc-900/50 border-zinc-800"
                  )}>
                    <Zap className="w-3.5 h-3.5" />
                    {selected.length} / {MAX_TRIGGERS}
                  </div>
                </div>
              </div>

              {/* Trigger Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-4 p-4 md:p-6 bg-zinc-950/50 max-h-[460px] overflow-y-auto custom-scrollbar">
                {PSYCH_TRIGGERS.map((trigger) => {
                  const isSelected = selected.includes(trigger.id);
                  const isDisabled = !isSelected && selected.length >= MAX_TRIGGERS;

                  return (
                    <button
                      key={trigger.id}
                      type="button"
                      onClick={() => !isDisabled && toggle(trigger.id)}
                      onMouseEnter={() => setHoveredId(trigger.id)}
                      onMouseLeave={() => setHoveredId(null)}
                      className={cn(
                        'relative text-left p-4 md:p-5 rounded-2xl transition-all duration-300 border group overflow-hidden',
                        isSelected 
                          ? 'border-transparent shadow-lg' 
                          : isDisabled 
                            ? 'opacity-40 cursor-not-allowed border-zinc-800/40 bg-[#0a0a0a]' 
                            : 'border-zinc-800/40 bg-zinc-900/40 hover:bg-zinc-800/60 hover:border-zinc-700 cursor-pointer'
                      )}
                      style={
                        isSelected
                          ? { background: `linear-gradient(to bottom right, ${trigger.bgColor}, rgba(0,0,0,0.5))`, borderColor: trigger.borderColor }
                          : undefined
                      }
                    >
                      {/* Selected indicator */}
                      {isSelected && (
                        <motion.div
                          layoutId={`trigger-border-${trigger.id}`}
                          className="absolute inset-0 rounded-2xl pointer-events-none"
                          style={{ boxShadow: `inset 0 0 0 1.5px ${trigger.borderColor}` }}
                        />
                      )}

                      <div className="flex items-start gap-4 md:gap-5 relative z-10">
                        <div className="w-10 h-10 md:w-12 md:h-12 rounded-xl flex items-center justify-center shrink-0 bg-zinc-950 border border-zinc-800/80 shadow-inner group-hover:scale-[1.03] transition-transform duration-300"
                             style={{ borderColor: isSelected ? trigger.borderColor : undefined }}>
                           <span className="text-xl md:text-2xl">{trigger.emoji}</span>
                        </div>
                        <div className="flex-1 min-w-0">
                          <div
                            className="text-xs md:text-sm font-bold mb-1.5 uppercase tracking-wide transition-colors"
                            style={{ color: isSelected ? trigger.color : '#f4f4f5' }}
                          >
                            {trigger.name}
                          </div>
                          <p className="text-[10px] md:text-[11px] text-zinc-400 leading-relaxed min-h-[30px] md:min-h-[36px] mb-3 md:mb-4">
                            {trigger.description}
                          </p>
                          <div className={cn(
                            "text-[9px] md:text-[10px] font-mono italic leading-snug p-2.5 md:p-3 rounded-xl mb-3 md:mb-4 border",
                            isSelected ? "bg-black/30" : "bg-black/40 border-zinc-900"
                           )}
                           style={isSelected ? { borderColor: trigger.borderColor, color: trigger.color } : { color: '#8a8f98' }}>
                            "{trigger.example}"
                          </div>
                          <div>
                            <span
                              className="text-[8px] md:text-[9px] font-bold uppercase tracking-widest px-2.5 py-1.5 rounded-lg inline-flex"
                              style={{
                                background: isSelected ? trigger.bgColor : 'rgba(39,39,42,0.4)',
                                color: isSelected ? trigger.color : '#a1a1aa',
                                border: `1px solid ${isSelected ? trigger.borderColor : 'rgba(63,63,70,0.5)'}`
                              }}
                            >
                              {trigger.placement}
                            </span>
                          </div>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Panel Footer — live preview of hovered trigger */}
              <div className="px-5 md:px-8 py-4 border-t border-zinc-800/60 bg-zinc-950/80 min-h-[64px] flex items-center justify-between">
                <AnimatePresence mode="wait">
                  {hoveredTrigger ? (
                    <motion.div
                      key={hoveredTrigger.id}
                      initial={{ opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      className="flex flex-wrap items-center gap-2"
                    >
                      <div className="flex items-center gap-1.5 text-[10px] md:text-[11px] font-bold uppercase tracking-widest" style={{ color: hoveredTrigger.color }}>
                        <span>{hoveredTrigger.emoji}</span>
                        <span>{hoveredTrigger.name}</span>
                      </div>
                      <span className="text-zinc-600 hidden sm:inline">→</span>
                      <span className="text-[9px] md:text-[10px] font-medium text-zinc-500">
                        Injected at: <span className="text-zinc-300 font-bold">{hoveredTrigger.placement}</span>
                      </span>
                    </motion.div>
                  ) : (
                    <motion.p
                      key="default"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="text-[9px] md:text-[10px] text-zinc-500 font-medium"
                    >
                      Hover a trigger to preview its placement logic in the script timeline
                    </motion.p>
                  )}
                </AnimatePresence>
                
                {selected.length === MAX_TRIGGERS && (
                   <motion.span 
                     initial={{ opacity: 0, scale: 0.9 }}
                     animate={{ opacity: 1, scale: 1 }}
                     className="text-[8px] md:text-[9px] font-bold text-brand-green uppercase tracking-widest bg-brand-green/10 px-2.5 py-1.5 rounded-lg ml-4 shrink-0"
                   >
                     Max Capacity
                   </motion.span>
                )}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
