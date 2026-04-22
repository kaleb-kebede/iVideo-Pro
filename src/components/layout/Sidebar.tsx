import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Video, Plus, Clock, Library, Settings } from 'lucide-react';
import { cn } from '../../lib/utils';
import { ViewType } from '../../types';

export interface SidebarProps {
  currentView: ViewType;
  setCurrentView: (view: ViewType) => void;
  reset: () => void;
  isSidebarOpen: boolean;
  setIsSidebarOpen: (isOpen: boolean) => void;
  credits: number;
  isProcessing?: boolean;
}

export default function Sidebar({
  currentView,
  setCurrentView,
  reset,
  isSidebarOpen,
  setIsSidebarOpen,
  credits,
  isProcessing = false
}: SidebarProps) {
  return (
    <>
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
                  setCurrentView(item.id as ViewType);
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
          <div className="flex items-center justify-between mb-4 px-2">
            <div className="flex items-center gap-3">
              <div className={cn(
                "relative flex items-center justify-center w-3 h-3 transition-all duration-500",
              )}>
                <div className={cn(
                  "absolute inset-0 rounded-full blur-sm transition-all duration-500",
                  isProcessing ? "bg-brand-green/50 animate-pulse" : "bg-transparent"
                )} />
                <div className={cn(
                  "w-1.5 h-1.5 rounded-full transition-all duration-500 relative z-10",
                  isProcessing ? "bg-brand-green shadow-[0_0_8px_rgba(0,209,160,1)] animate-ping" : "bg-zinc-700"
                )} />
              </div>
              <span className={cn(
                "text-[10px] font-bold uppercase tracking-widest transition-colors duration-500",
                isProcessing ? "text-brand-green drop-shadow-[0_0_5px_rgba(0,209,160,0.5)]" : "text-zinc-500"
              )}>
                {isProcessing ? 'Agent Active' : 'System Ready'}
              </span>
            </div>
            
            {/* Animated CPU/Load Bars */}
            <div className="flex items-end gap-[2px] h-3">
              {[...Array(5)].map((_, i) => (
                <motion.div
                  key={i}
                  animate={isProcessing ? { height: ['20%', '100%', '30%', '80%', '20%'] } : { height: '20%' }}
                  transition={isProcessing ? { duration: 1.5, repeat: Infinity, ease: 'easeInOut', delay: i * 0.1 } : {}}
                  className={cn(
                    "w-1 rounded-sm transition-colors duration-500",
                    isProcessing ? "bg-brand-green/60" : "bg-zinc-800"
                  )}
                  style={{ height: '20%' }}
                />
              ))}
            </div>
          </div>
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
    </>
  );
}
