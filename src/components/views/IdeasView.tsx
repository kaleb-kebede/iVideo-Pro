import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { Idea } from '../../services/ai';

export interface IdeasViewProps {
  ideas: Idea[];
  handleSelectIdea: (idea: Idea) => void;
}

export default function IdeasView({ ideas, handleSelectIdea }: IdeasViewProps) {
  return (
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
  );
}
