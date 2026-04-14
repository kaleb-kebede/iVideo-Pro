import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown, CheckCircle2, ArrowRight } from 'lucide-react';
import { cn } from '../../lib/utils';

export interface CustomDropdownProps {
  value: string;
  options: string[];
  onChange: (val: string) => void;
  label: string;
  allowCustom?: boolean;
  size?: 'sm' | 'md';
}

export default function CustomDropdown({ 
  value, 
  options, 
  onChange, 
  label,
  allowCustom = false,
  size = 'md'
}: CustomDropdownProps) {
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
}
