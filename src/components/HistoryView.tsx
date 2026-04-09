import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Clock, Trash2, PlayCircle, ChevronRight, Calendar, Video, Search, Sparkles, HelpCircle, FileText } from 'lucide-react';
import { getHistories, deleteHistory, VideoHistory } from '../lib/history';
import { cn } from '../lib/utils';

interface HistoryViewProps {
  userId: string;
  onSelectHistory: (history: VideoHistory) => void;
}

export default function HistoryView({ userId, onSelectHistory }: HistoryViewProps) {
  const [histories, setHistories] = useState<VideoHistory[]>([]);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    setHistories(getHistories(userId));
  }, [userId]);

  const handleDelete = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    deleteHistory(userId, id);
    setHistories(getHistories(userId));
  };

  const filteredHistories = histories.filter(h => 
    h.chosenIdea.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (histories.length === 0) {
    return (
      <div className="max-w-5xl mx-auto">
        <div className="mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-green/10 border border-brand-green/20 text-brand-green text-[10px] font-bold uppercase tracking-widest mb-4">
            <Clock className="w-3 h-3" />
            Time Machine
          </div>
          <h1 className="text-4xl font-bold text-white tracking-tight mb-2">Production History</h1>
          <p className="text-zinc-500 text-lg">Access and manage your previously architected concepts.</p>
        </div>

        <div className="bg-zinc-950/20 border border-zinc-800/30 rounded-[2.5rem] p-24 flex flex-col items-center justify-center text-center">
          <div className="relative mb-8">
            <div className="absolute inset-0 bg-brand-green/5 blur-2xl rounded-full" />
            <FileText className="w-20 h-20 text-zinc-900 relative z-10" />
            <div className="absolute -bottom-2 -right-2 w-10 h-10 bg-zinc-900 border border-zinc-800 rounded-xl flex items-center justify-center shadow-2xl z-20">
              <HelpCircle className="w-5 h-5 text-zinc-700" />
            </div>
          </div>
          <h3 className="text-2xl font-bold text-zinc-700 mb-3 tracking-tight">No History Found</h3>
          <p className="text-zinc-600 max-w-xs mx-auto">Your creative history will appear here once you start architecting productions.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto space-y-10">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-green/10 border border-brand-green/20 text-brand-green text-[10px] font-bold uppercase tracking-widest mb-4">
            <Clock className="w-3 h-3" />
            Time Machine
          </div>
          <h1 className="text-4xl font-bold text-white tracking-tight mb-2">Production History</h1>
          <p className="text-zinc-500 text-lg">Access and manage your previously architected concepts.</p>
        </div>
        
        <div className="relative w-full md:w-72">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-600" />
          <input 
            type="text"
            placeholder="Search history..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-zinc-950/50 border border-zinc-800/50 rounded-2xl py-3 pl-12 pr-4 text-xs text-zinc-400 focus:outline-none focus:border-brand-green/30 transition-all placeholder:text-zinc-700"
          />
        </div>
      </div>

      <div className="grid gap-6">
        {filteredHistories.map((history, idx) => (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.05 }}
            key={history.id}
            onClick={() => onSelectHistory(history)}
            className="group relative bg-brand-card border border-zinc-800/40 p-8 rounded-[2rem] cursor-pointer transition-all hover:border-brand-green/30 hover:bg-zinc-900/40 overflow-hidden shadow-xl"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-brand-green/0 via-brand-green/0 to-brand-green/5 opacity-0 group-hover:opacity-100 transition-opacity" />
            
            <div className="relative flex flex-col lg:flex-row lg:items-center justify-between gap-8">
              <div className="flex-1 space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center justify-center shrink-0">
                    <Video className="w-5 h-5 text-zinc-600 group-hover:text-brand-green transition-colors" />
                  </div>
                  <h3 className="text-xl font-bold text-white group-hover:text-brand-green transition-colors leading-tight tracking-tight">
                    {history.chosenIdea.title}
                  </h3>
                </div>
                
                <div className="flex flex-wrap items-center gap-3">
                  <span className="flex items-center gap-2 bg-zinc-950 px-3 py-1.5 rounded-xl border border-zinc-800/50 text-[10px] font-mono font-bold text-zinc-500 uppercase tracking-widest">
                    <Calendar className="w-3 h-3" />
                    {new Date(history.createdAt).toLocaleDateString(undefined, { 
                      month: 'short', day: 'numeric', year: 'numeric' 
                    })}
                  </span>
                  <span className="flex items-center gap-2 bg-zinc-950 px-3 py-1.5 rounded-xl border border-zinc-800/50 text-[10px] font-mono font-bold text-zinc-500 uppercase tracking-widest">
                    <Sparkles className="w-3 h-3" />
                    {history.settings.length}
                  </span>
                  <span className="flex items-center gap-2 bg-zinc-950 px-3 py-1.5 rounded-xl border border-zinc-800/50 text-[10px] font-mono font-bold text-zinc-500 uppercase tracking-widest">
                    <PlayCircle className="w-3 h-3" />
                    {history.productionPackage.script.length} Nodes
                  </span>
                </div>
              </div>
              
              <div className="flex items-center gap-4 shrink-0">
                <button 
                  onClick={(e) => handleDelete(e, history.id)}
                  className="p-3.5 rounded-2xl bg-zinc-900 border border-zinc-800 text-zinc-600 hover:text-red-400 hover:border-red-500/30 hover:bg-red-500/5 transition-all"
                  title="Delete History"
                >
                  <Trash2 className="w-5 h-5" />
                </button>
                <div className="w-14 h-14 rounded-2xl bg-zinc-900 border border-zinc-800 flex items-center justify-center group-hover:bg-brand-green group-hover:border-brand-green transition-all shadow-2xl group-hover:scale-105">
                  <ChevronRight className="w-6 h-6 text-zinc-600 group-hover:text-black transition-colors" />
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
