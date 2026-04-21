import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Clock, 
  Trash2, 
  PlayCircle, 
  ChevronRight, 
  Calendar, 
  Video, 
  Search, 
  Sparkles, 
  HelpCircle, 
  FileText,
  BarChart3,
  Filter,
  MoreVertical,
  ExternalLink,
  History,
  LayoutGrid,
  List,
  ChevronDown,
  Database,
  Coins,
  Heart
} from 'lucide-react';
import { getHistories, deleteHistory, VideoHistory } from '../lib/history';
import { cn } from '../lib/utils';

interface HistoryViewProps {
  userId: string;
  onSelectHistory: (history: VideoHistory) => void;
}

export default function HistoryView({ userId, onSelectHistory }: HistoryViewProps) {
  const [histories, setHistories] = useState<VideoHistory[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [filter, setFilter] = useState<'all' | 'short' | 'long'>('all');
  const [nicheFilter, setNicheFilter] = useState<'all' | 'self-improvement' | 'finance'>('all');
  const [viewMode, setViewMode] = useState<'list' | 'grid'>('list');
  const [sortBy, setSortBy] = useState<'newest' | 'oldest' | 'title' | 'scenes'>('newest');
  const [isSortOpen, setIsSortOpen] = useState(false);

  useEffect(() => {
    setHistories(getHistories(userId));
  }, [userId]);

  const handleDelete = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    deleteHistory(userId, id);
    setHistories(getHistories(userId));
  };

  const filteredAndSortedHistories = histories
    .filter(h => {
      const matchesSearch = (h.productionPackage?.titles?.[0] || h.topic).toLowerCase().includes(searchQuery.toLowerCase());
      const matchesNiche = nicheFilter === 'all' || (h.settings.niche || 'self-improvement') === nicheFilter;
      
      let matchesLength = true;
      if (filter === 'short') matchesLength = h.settings.length.includes('Short');
      if (filter === 'long') matchesLength = !h.settings.length.includes('Short');
      
      return matchesSearch && matchesNiche && matchesLength;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case 'newest':
          return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
        case 'oldest':
          return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
        case 'title':
          return (a.productionPackage?.titles?.[0] || a.topic).localeCompare(b.productionPackage?.titles?.[0] || b.topic);
        case 'scenes':
          return (b.productionPackage.scenes?.length || 0) - (a.productionPackage.scenes?.length || 0);
        default:
          return 0;
      }
    });

  if (histories.length === 0) {
    return (
      <div className="max-w-6xl mx-auto">
        <div className="mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-green/10 border border-brand-green/20 text-brand-green text-[10px] font-bold uppercase tracking-widest mb-4">
            <History className="w-3 h-3" />
            Archive
          </div>
          <h1 className="text-4xl font-bold text-white tracking-tight mb-2">Production History</h1>
        </div>

        <div className="bg-zinc-900/20 border border-zinc-800/30 rounded-[2rem] md:rounded-[3rem] p-12 md:p-32 flex flex-col items-center justify-center text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none" />
          <div className="relative mb-8">
            <div className="absolute inset-0 bg-brand-green/10 blur-3xl rounded-full" />
            <div className="w-24 h-24 rounded-[2rem] bg-zinc-950 border border-zinc-800 flex items-center justify-center relative z-10 shadow-2xl">
              <Database className="w-10 h-10 text-zinc-800" />
            </div>
          </div>
          <h3 className="text-2xl font-bold text-zinc-400 mb-4 tracking-tight">No Productions Found</h3>
          <button 
            onClick={() => window.location.reload()}
            className="bg-brand-green text-black font-bold px-8 py-3.5 rounded-2xl text-xs transition-all shadow-xl shadow-brand-green/20 hover:scale-105 active:scale-95"
          >
            Start New Production
          </button>
        </div>
      </div>
    );
  }

  const sortOptions = [
    { value: 'newest', label: 'Newest First' },
    { value: 'oldest', label: 'Oldest First' },
    { value: 'title', label: 'Title A-Z' },
    { value: 'scenes', label: 'Most Scenes' },
  ] as const;

  const currentSortLabel = sortOptions.find(o => o.value === sortBy)?.label;

  return (
    <div className="max-w-6xl mx-auto space-y-8 md:space-y-12 pb-20 px-4 md:px-0">
      {/* Header & Stats */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 md:gap-10">
        <div className="space-y-3 md:space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-green/10 border border-brand-green/20 text-brand-green text-[10px] font-bold uppercase tracking-widest">
            <History className="w-3 h-3" />
            Archive
          </div>
          <h1 className="text-3xl md:text-5xl font-bold text-white tracking-tighter">Production History</h1>
        </div>
        
        <div className="flex flex-wrap items-center gap-3 md:gap-4">
          <div className="bg-zinc-900/40 border border-zinc-800/50 rounded-2xl p-3 md:p-4 flex items-center gap-3 md:gap-4 flex-1 sm:flex-none min-w-[120px] md:min-w-[140px]">
            <div className="w-8 h-8 md:w-10 md:h-10 rounded-xl bg-brand-green/10 flex items-center justify-center">
              <BarChart3 className="w-4 h-4 md:w-5 md:h-5 text-brand-green" />
            </div>
            <div>
              <div className="text-[8px] md:text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Total</div>
              <div className="text-lg md:text-xl font-bold text-white">{histories.length}</div>
            </div>
          </div>
          <div className="bg-zinc-900/40 border border-zinc-800/50 rounded-2xl p-3 md:p-4 flex items-center gap-3 md:gap-4 flex-1 sm:flex-none min-w-[120px] md:min-w-[140px]">
            <div className="w-8 h-8 md:w-10 md:h-10 rounded-xl bg-brand-green/10 flex items-center justify-center">
              <Clock className="w-4 h-4 md:w-5 md:h-5 text-brand-green" />
            </div>
            <div>
              <div className="text-[8px] md:text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Last Run</div>
              <div className="text-lg md:text-xl font-bold text-white">
                {new Date(histories[0]?.createdAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="flex flex-col xl:flex-row items-center justify-between gap-4 md:gap-6 bg-zinc-900/20 border border-zinc-800/40 p-3 md:p-4 rounded-2xl md:rounded-3xl backdrop-blur-xl relative z-20">
        <div className="flex flex-col sm:flex-row items-center gap-3 md:gap-4 flex-1 w-full">
          <div className="relative flex-1 w-full">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-600" />
            <input 
              type="text"
              placeholder="Search productions..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-zinc-950/50 border border-zinc-800/50 rounded-xl md:rounded-2xl py-3 md:py-3.5 pl-12 pr-4 text-sm text-zinc-400 focus:outline-none focus:border-brand-green/30 transition-all placeholder:text-zinc-700"
            />
          </div>
          
          <div className="flex items-center gap-1 bg-zinc-950/50 border border-zinc-800/50 p-1 rounded-xl md:rounded-2xl shrink-0">
            <button
              onClick={() => setViewMode('list')}
              className={cn(
                "p-2 md:p-2.5 rounded-lg md:rounded-xl transition-all",
                viewMode === 'list' ? "bg-brand-green text-black" : "text-zinc-600 hover:text-zinc-400"
              )}
            >
              <List className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewMode('grid')}
              className={cn(
                "p-2 md:p-2.5 rounded-lg md:rounded-xl transition-all",
                viewMode === 'grid' ? "bg-brand-green text-black" : "text-zinc-600 hover:text-zinc-400"
              )}
            >
              <LayoutGrid className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-center sm:justify-end gap-3 md:gap-4 w-full xl:w-auto">
          {/* Custom Sort Dropdown */}
          <div className="relative flex-1 sm:flex-none">
            <button 
              onClick={() => setIsSortOpen(!isSortOpen)}
              className="w-full flex items-center justify-between sm:justify-start gap-2 bg-zinc-950/50 border border-zinc-800/50 px-4 py-2.5 rounded-xl md:rounded-2xl text-[9px] md:text-[10px] font-bold uppercase tracking-widest text-zinc-400 hover:text-zinc-200 transition-all"
            >
              <span className="truncate">{currentSortLabel}</span>
              <ChevronDown className={cn("w-3 h-3 shrink-0 transition-transform", isSortOpen ? "rotate-180" : "")} />
            </button>

            <AnimatePresence>
              {isSortOpen && (
                <>
                  <div 
                    className="fixed inset-0 z-40" 
                    onClick={() => setIsSortOpen(false)} 
                  />
                  <motion.div 
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    className="absolute right-0 mt-2 w-48 bg-zinc-900 border border-zinc-800 rounded-2xl shadow-2xl z-50 overflow-hidden backdrop-blur-xl"
                  >
                    <div className="p-1.5">
                      {sortOptions.map((option) => (
                        <button
                          key={option.value}
                          onClick={() => {
                            setSortBy(option.value);
                            setIsSortOpen(false);
                          }}
                          className={cn(
                            "w-full text-left px-4 py-2.5 rounded-xl text-[10px] font-bold uppercase tracking-widest transition-all",
                            sortBy === option.value 
                              ? "bg-brand-green text-black" 
                              : "text-zinc-500 hover:text-zinc-300 hover:bg-zinc-800/50"
                          )}
                        >
                          {option.label}
                        </button>
                      ))}
                    </div>
                  </motion.div>
                </>
              )}
            </AnimatePresence>
          </div>

          <div className="flex items-center gap-2 bg-zinc-950/50 border border-zinc-800/50 p-1 md:p-1.5 rounded-xl md:rounded-2xl flex-1 sm:flex-none">
            {(['all', 'self-improvement', 'finance'] as const).map((n) => (
              <button
                key={n}
                onClick={() => setNicheFilter(n)}
                className={cn(
                  "flex-1 sm:flex-none px-3 md:px-6 py-2 rounded-lg md:rounded-xl text-[8px] md:text-[10px] font-bold uppercase tracking-widest transition-all",
                  nicheFilter === n 
                    ? "bg-brand-green text-black shadow-lg shadow-brand-green/20" 
                    : "text-zinc-500 hover:text-zinc-300"
                )}
              >
                {n === 'all' ? 'All' : n.split('-')[0]}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2 bg-zinc-950/50 border border-zinc-800/50 p-1 md:p-1.5 rounded-xl md:rounded-2xl flex-1 sm:flex-none">
            {(['all', 'short', 'long'] as const).map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={cn(
                  "flex-1 sm:flex-none px-3 md:px-6 py-2 rounded-lg md:rounded-xl text-[8px] md:text-[10px] font-bold uppercase tracking-widest transition-all",
                  filter === f 
                    ? "bg-brand-green text-black shadow-lg shadow-brand-green/20" 
                    : "text-zinc-500 hover:text-zinc-300"
                )}
              >
                {f}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* History List/Grid */}
      <div className={cn(
        "grid gap-6",
        viewMode === 'grid' ? "grid-cols-1 md:grid-cols-2 lg:grid-cols-3" : "grid-cols-1"
      )}>
        <AnimatePresence mode="popLayout">
          {filteredAndSortedHistories.map((history, idx) => (
            <motion.div
              layout
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              key={`${history.id}-${idx}`}
              onClick={() => onSelectHistory(history)}
              className={cn(
                "group relative bg-brand-card border border-zinc-800/40 cursor-pointer transition-all hover:border-brand-green/30 hover:bg-zinc-900/40 overflow-hidden shadow-xl",
                viewMode === 'list' ? "p-4 md:p-6 rounded-2xl md:rounded-[2rem]" : "p-4 md:p-5 rounded-xl md:rounded-[1.5rem] flex flex-col"
              )}
            >
              <div className="absolute inset-0 bg-gradient-to-r from-brand-green/0 via-brand-green/0 to-brand-green/5 opacity-0 group-hover:opacity-100 transition-opacity" />
              
              <div className={cn(
                "relative flex gap-4",
                viewMode === 'list' ? "flex-col lg:flex-row lg:items-center justify-between gap-4 md:gap-6" : "flex-col h-full"
              )}>
                <div className={cn("flex-1", viewMode === 'list' ? "space-y-3 md:space-y-4" : "space-y-3")}>
                  <div className="flex items-start gap-3 md:gap-4">
                    <div className={cn(
                      "rounded-lg md:rounded-xl bg-zinc-950 border border-zinc-800 flex items-center justify-center shrink-0 group-hover:border-brand-green/30 transition-colors shadow-2xl",
                      viewMode === 'list' ? "w-10 h-10 md:w-12 md:h-12" : "w-9 h-9 md:w-10 md:h-10"
                    )}>
                      <Video className={cn("text-zinc-700 group-hover:text-brand-green transition-colors", viewMode === 'list' ? "w-5 h-5 md:w-6 md:h-6" : "w-4 h-4 md:w-5 md:h-5")} />
                    </div>
                    <div>
                      <h3 className={cn(
                        "font-bold text-white group-hover:text-brand-green transition-colors leading-tight tracking-tight mb-1",
                        viewMode === 'list' ? "text-base md:text-xl" : "text-sm md:text-base line-clamp-1"
                      )}>
                        {history.productionPackage?.titles?.[0] || history.topic}
                      </h3>
                      {viewMode === 'list' && (
                        <p className="text-zinc-500 text-[10px] md:text-xs line-clamp-1 max-w-2xl font-medium italic">
                          {history.productionPackage?.title_rationale || history.topic}
                        </p>
                      )}
                    </div>
                  </div>
                  
                  <div className={cn(
                    "flex flex-wrap items-center gap-1.5 md:gap-2",
                    viewMode === 'grid' && "mb-1"
                  )}>
                    <div className="flex items-center gap-1.5 bg-zinc-950/80 px-2 md:px-2.5 py-1 rounded-lg border border-zinc-800/50 text-[7px] md:text-[8px] font-mono font-bold text-zinc-400 uppercase tracking-widest">
                      <Calendar className="w-2 md:w-2.5 h-2 md:h-2.5 text-brand-green/40" />
                      {new Date(history.createdAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
                    </div>
                    <div className="flex items-center gap-1.5 bg-zinc-950/80 px-2 md:px-2.5 py-1 rounded-lg border border-zinc-800/50 text-[7px] md:text-[8px] font-mono font-bold text-zinc-400 uppercase tracking-widest">
                      <Clock className="w-2 md:w-2.5 h-2 md:h-2.5 text-brand-green/40" />
                      {history.settings.length}
                    </div>
                    <div className="flex items-center gap-1.5 bg-zinc-950/80 px-2 md:px-2.5 py-1 rounded-lg border border-zinc-800/50 text-[7px] md:text-[8px] font-mono font-bold text-zinc-400 uppercase tracking-widest">
                      <PlayCircle className="w-2 md:w-2.5 h-2 md:h-2.5 text-brand-green/40" />
                      {history.productionPackage.scenes?.length || 0} Scenes
                    </div>
                  </div>

                  {/* Script Preview */}
                  <div className={cn(
                    "bg-zinc-950/30 border border-zinc-800/30 rounded-xl p-3 relative overflow-hidden group-hover:border-brand-green/10 transition-colors",
                    viewMode === 'grid' ? "flex-1" : "hidden sm:block"
                  )}>
                    <div className="text-[7px] font-bold text-zinc-700 uppercase tracking-[0.2em] mb-2 flex items-center gap-1.5">
                      <FileText className="w-2 h-2" />
                      Script Preview
                    </div>
                    <p className={cn(
                      "text-zinc-500 leading-relaxed font-medium italic",
                      viewMode === 'grid' ? "text-[9px] md:text-[10px] line-clamp-2" : "text-[10px] md:text-[11px] line-clamp-1"
                    )}>
                      "{history.productionPackage.scenes?.slice(0, 3).map(s => s.script_line).join(' ')}..."
                    </p>
                    <div className="absolute bottom-0 left-0 right-0 h-4 bg-gradient-to-t from-brand-card to-transparent pointer-events-none opacity-50" />
                  </div>
                </div>
                
                <div className={cn(
                  "flex items-center gap-3 shrink-0",
                  viewMode === 'grid' ? "justify-between mt-3 pt-3 border-t border-zinc-800/50" : "justify-end sm:justify-start"
                )}>
                  <button 
                    onClick={(e) => handleDelete(e, history.id)}
                    className="w-8 h-8 md:w-9 md:h-9 rounded-lg bg-zinc-950 border border-zinc-800 text-zinc-700 hover:text-red-400 hover:border-red-500/30 hover:bg-red-500/5 transition-all flex items-center justify-center group/btn"
                    title="Delete"
                  >
                    <Trash2 className="w-3 md:w-3.5 h-3 md:h-3.5 group-hover/btn:scale-110 transition-transform" />
                  </button>
                  <div className={cn(
                    "rounded-lg bg-zinc-950 border border-zinc-800 flex items-center justify-center group-hover:bg-brand-green group-hover:border-brand-green transition-all shadow-2xl group-hover:scale-105 relative",
                    viewMode === 'list' ? "w-10 h-10 md:w-12 md:h-12 rounded-lg md:rounded-xl" : "w-8 h-8 md:w-9 md:h-9"
                  )}>
                    <ChevronRight className={cn("text-zinc-800 group-hover:text-black transition-colors", viewMode === 'list' ? "w-5 h-5 md:w-6 md:h-6" : "w-3.5 h-3.5 md:w-4 md:h-4")} />
                    <div className="absolute inset-0 rounded-lg bg-brand-green/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
