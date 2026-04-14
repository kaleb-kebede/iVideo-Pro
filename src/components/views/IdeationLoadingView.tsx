import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Video, ChevronRight, CheckCircle2 } from 'lucide-react';
import { cn } from '../../lib/utils';
import { Step, AgentLog } from '../../types';

export interface IdeationLoadingViewProps {
  step: Step;
  elapsedTime: number;
  showAgentDetails: boolean;
  setShowAgentDetails: (val: boolean) => void;
  agentLogs: AgentLog[];
}

export default function IdeationLoadingView({
  step,
  elapsedTime,
  showAgentDetails,
  setShowAgentDetails,
  agentLogs
}: IdeationLoadingViewProps) {
  return (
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

        {/* Visual Placeholder / Spinner */}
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
            Please wait while the AI agent computes your request. This may take up to 30 seconds.
          </p>
        </div>
      </div>
    </motion.div>
  );
}
