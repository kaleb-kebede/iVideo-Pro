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
              className="absolute top-full mt-3 left-0 z-50 w-[580px] max-w-[calc(100vw-2rem)] bg-[#111113] border border-zinc-800/70 rounded-2xl shadow-2xl overflow-hidden backdrop-blur-xl"
            >
              {/* Panel Header */}
              <div className="px-5 py-4 border-b border-zinc-800/60 flex items-center justify-between">
                <div>
                  <div className="flex items-center gap-2 mb-0.5">
                    <Brain className="w-3.5 h-3.5 text-brand-green" />
                    <span className="text-[11px] font-bold text-white uppercase tracking-widest">
                      Psychological Trigger Engine
                    </span>
                  </div>
                  <p className="text-[9px] text-zinc-600 font-medium">
                    Select up to {MAX_TRIGGERS} triggers — they are injected at optimal moments in the script
                  </p>
                </div>
                <div className="flex items-center gap-1.5 text-[9px] font-bold text-zinc-600 uppercase">
                  <Zap className="w-3 h-3" />
                  {selected.length}/{MAX_TRIGGERS}
                </div>
              </div>

              {/* Trigger Grid */}
              <div className="grid grid-cols-2 gap-px bg-zinc-800/30 max-h-[360px] overflow-y-auto custom-scrollbar">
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
                        'relative text-left p-4 transition-all duration-200 bg-[#111113]',
                        isSelected ? 'opacity-100' : isDisabled ? 'opacity-30 cursor-not-allowed' : 'hover:bg-zinc-900/60 cursor-pointer'
                      )}
                      style={
                        isSelected
                          ? { background: trigger.bgColor }
                          : undefined
                      }
                    >
                      {/* Selected indicator */}
                      {isSelected && (
                        <motion.div
                          layoutId={`trigger-border-${trigger.id}`}
                          className="absolute inset-0 rounded-none pointer-events-none"
                          style={{ boxShadow: `inset 0 0 0 1.5px ${trigger.borderColor}` }}
                        />
                      )}

                      <div className="flex items-start gap-3">
                        <span className="text-xl shrink-0 mt-0.5">{trigger.emoji}</span>
                        <div className="flex-1 min-w-0">
                          <div
                            className="text-[11px] font-bold mb-1 uppercase tracking-wide"
                            style={{ color: isSelected ? trigger.color : '#a1a1aa' }}
                          >
                            {trigger.name}
                          </div>
                          <p className="text-[9px] text-zinc-600 leading-relaxed mb-2">
                            {trigger.description}
                          </p>
                          <div className="text-[9px] font-mono text-zinc-700 italic leading-snug border-l-2 pl-2"
                            style={{ borderColor: isSelected ? trigger.color + '40' : '#3f3f4640' }}>
                            {trigger.example}
                          </div>
                          <div className="mt-2">
                            <span
                              className="text-[8px] font-bold uppercase tracking-widest px-1.5 py-0.5 rounded"
                              style={{
                                background: isSelected ? trigger.bgColor : 'rgba(63,63,70,0.3)',
                                color: isSelected ? trigger.color : '#52525b',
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
              <div className="px-5 py-3 border-t border-zinc-800/60 min-h-[44px] flex items-center">
                <AnimatePresence mode="wait">
                  {hoveredTrigger ? (
                    <motion.p
                      key={hoveredTrigger.id}
                      initial={{ opacity: 0, x: -4 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 4 }}
                      className="text-[10px] font-medium"
                      style={{ color: hoveredTrigger.color }}
                    >
                      <span className="mr-1">{hoveredTrigger.emoji}</span>
                      <span className="font-bold">{hoveredTrigger.name}</span>
                      <span className="text-zinc-600 ml-1.5">→ Injected at: {hoveredTrigger.placement}</span>
                    </motion.p>
                  ) : (
                    <motion.p
                      key="default"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="text-[9px] text-zinc-700 font-medium"
                    >
                      Hover a trigger to preview its placement logic in the script
                    </motion.p>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
