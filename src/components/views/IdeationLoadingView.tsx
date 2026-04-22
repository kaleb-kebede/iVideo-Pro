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
          <div className="px-8 py-4 border-b border-zinc-800/50 flex items-center justify-between bg-zinc-950/80 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-brand-green/5 via-transparent to-transparent opacity-50" />
            <div className="flex items-center gap-3 relative z-10">
              <div className="flex items-center gap-2 text-[11px] font-bold text-zinc-400 font-mono">
                <span className="text-brand-green drop-shadow-[0_0_5px_rgba(0,209,160,0.5)]">iVideo AI Agent</span>
                <span className="w-1 h-1 bg-zinc-700 rounded-full" />
                <span>Running for {elapsedTime}s</span>
                <span className="w-1 h-1 bg-zinc-700 rounded-full hidden sm:block" />
                <span className="text-zinc-500 hidden sm:block">PID: 0x8F9A</span>
              </div>
            </div>
            <div className="flex items-center gap-2 relative z-10">
              <div className="w-2 h-2 bg-brand-green rounded-full shadow-[0_0_8px_rgba(0,209,160,0.8)] animate-pulse" />
              <span className="text-[10px] font-bold text-brand-green uppercase tracking-widest shadow-brand-green/20 drop-shadow-sm">Active</span>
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
                      <div className="flex-1 font-mono">
                        <div className={cn(
                          "text-[11px] md:text-xs transition-colors duration-500 flex items-center",
                          log.status === 'completed' ? "text-zinc-500" : 
                          log.status === 'loading' ? "text-brand-green font-bold shadow-brand-green/50 drop-shadow-[0_0_8px_rgba(0,209,160,0.8)]" : 
                          "text-zinc-700"
                        )}>
                          {log.status === 'loading' && <span className="mr-2 animate-pulse">{'>'}</span>}
                          {log.text}
                          {log.status === 'loading' && <span className="inline-block w-1.5 h-3 ml-1 bg-brand-green animate-pulse align-middle" />}
                        </div>
                        {log.status === 'loading' && (
                          <motion.div 
                            initial={{ width: 0 }}
                            animate={{ width: '100%' }}
                            className="h-[1px] bg-gradient-to-r from-brand-green/40 to-transparent mt-2"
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

        {/* Holographic Agent Core Visual */}
        <div className="lg:w-80 w-full shrink-0 bg-zinc-900/40 backdrop-blur-3xl border border-zinc-800/50 rounded-[2rem] p-8 flex flex-col items-center justify-center text-center shadow-2xl self-stretch relative overflow-hidden group">
          {/* Background Grid & Glow */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] opacity-20" />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-green/5 to-transparent opacity-50" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-brand-green/10 blur-[50px] rounded-full" />
          
          <div className="relative w-32 h-32 mb-8 mt-4">
            {/* Outer Rings */}
            <motion.div 
              animate={{ rotate: 360 }} 
              transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
              className="absolute inset-0 border-[1px] border-brand-green/20 rounded-full border-t-brand-green/80 border-r-brand-green/80 shadow-[0_0_15px_rgba(0,209,160,0.3)]" 
            />
            <motion.div 
              animate={{ rotate: -360 }} 
              transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
              className="absolute inset-2 border-[1px] border-brand-green/10 rounded-full border-b-brand-green/60 border-l-brand-green/60" 
            />
            <motion.div 
              animate={{ rotate: 360 }} 
              transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
              className="absolute inset-4 border border-dashed border-brand-green/30 rounded-full" 
            />
            
            {/* Core */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="relative">
                <div className="absolute inset-0 bg-brand-green/20 blur-md rounded-full animate-pulse" />
                <div className="w-16 h-16 bg-zinc-950 border border-brand-green/40 rounded-full flex items-center justify-center relative z-10 shadow-[0_0_20px_rgba(0,209,160,0.2)]">
                  {step === 'ideating' ? (
                    <Sparkles className="w-6 h-6 text-brand-green animate-pulse" />
                  ) : (
                    <Video className="w-6 h-6 text-brand-green animate-pulse" />
                  )}
                </div>
              </div>
            </div>
            
            {/* Radar Sweep */}
            <motion.div 
              animate={{ rotate: 360 }} 
              transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
              className="absolute inset-0 rounded-full origin-center"
              style={{
                background: 'conic-gradient(from 0deg, transparent 0deg, transparent 270deg, rgba(0, 209, 160, 0.2) 360deg)'
              }}
            />
          </div>

          <div className="relative z-10 w-full space-y-4">
            <div>
              <h3 className="text-white font-bold text-lg tracking-tight shadow-brand-green/20 drop-shadow-md">Agent Core Active</h3>
              <p className="text-brand-green/80 text-[10px] font-mono uppercase tracking-widest mt-1">Processing Vector Space</p>
            </div>
            
            <div className="bg-zinc-950/50 border border-zinc-800/50 rounded-xl p-3 text-left space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[9px] font-bold text-zinc-500 uppercase tracking-widest">Neural Sync</span>
                <span className="text-[9px] font-mono text-brand-green animate-pulse">98.4%</span>
              </div>
              <div className="w-full h-1 bg-zinc-900 rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }} 
                  animate={{ width: '98.4%' }} 
                  className="h-full bg-brand-green rounded-full shadow-[0_0_8px_rgba(0,209,160,0.6)]" 
                />
              </div>
              
              <div className="flex items-center justify-between pt-1">
                <span className="text-[9px] font-bold text-zinc-500 uppercase tracking-widest">Logic Engine</span>
                <span className="text-[9px] font-mono text-zinc-300">Evaluating...</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
