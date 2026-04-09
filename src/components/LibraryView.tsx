import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Search, Filter, Plus, User, Palette, Box, MessageSquare, 
  ChevronRight, Copy, Check, Sparkles, Layout, Zap, 
  Target, Info, MoreHorizontal, Star
} from 'lucide-react';
import { cn } from '../lib/utils';

interface LibraryItem {
  id: string;
  type: 'character' | 'style' | 'asset' | 'prompt';
  title: string;
  description: string;
  content: string;
  tags: string[];
  isPremium?: boolean;
}

const STARTER_ASSETS: LibraryItem[] = [
  {
    id: 'char-1',
    type: 'character',
    title: 'The Minimalist Thinker',
    description: 'A clean, thin-line stick figure with expressive facial features and fluid movement.',
    content: 'minimalist stick figure, ultra-thin black lines, white background, expressive eyes, fluid joints, professional line art style',
    tags: ['character', 'minimalist', 'expressive']
  },
  {
    id: 'style-1',
    type: 'style',
    title: 'Blueprint Blueprint',
    description: 'Technical, architectural style with blue backgrounds and white grid lines.',
    content: 'blueprint style, technical drawing, white line art on deep blue background, architectural grid, precise measurements, clean aesthetic',
    tags: ['style', 'technical', 'blue']
  },
  {
    id: 'prompt-1',
    type: 'prompt',
    title: 'The "Pattern Interrupt" Hook',
    description: 'A high-retention script opening that challenges common wisdom.',
    content: 'Stop scrolling. Everything you know about [TOPIC] is a lie. Here is why 99% of people fail...',
    tags: ['script', 'hook', 'viral']
  },
  {
    id: 'asset-1',
    type: 'asset',
    title: 'Dynamic Motion Lines',
    description: 'Visual indicators for speed and impact in stick figure animations.',
    content: 'dynamic motion blur lines, speed streaks, impact sparks, minimalist vector style, high contrast',
    tags: ['visual', 'action', 'motion']
  },
  {
    id: 'char-2',
    type: 'character',
    title: 'The Corporate Stickman',
    description: 'Slightly more detailed stick figure with a tie and briefcase for business niche.',
    content: 'stick figure wearing a minimalist tie, holding a briefcase, professional posture, clean black lines, business automation style',
    tags: ['character', 'business', 'niche']
  },
  {
    id: 'style-2',
    type: 'style',
    title: 'Hand-Drawn Sketch',
    description: 'Rough, sketchy lines that feel personal and authentic.',
    content: 'hand-drawn charcoal sketch style, rough edges, organic lines, paper texture background, authentic artistic feel',
    tags: ['style', 'artistic', 'sketch']
  }
];

export default function LibraryView() {
  const [activeTab, setActiveTab] = useState<'all' | 'character' | 'style' | 'asset' | 'prompt'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const filteredItems = STARTER_ASSETS.filter(item => {
    const matchesTab = activeTab === 'all' || item.type === activeTab;
    const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         item.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesTab && matchesSearch;
  });

  const handleCopy = (content: string, id: string) => {
    navigator.clipboard.writeText(content);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const tabs = [
    { id: 'all', label: 'All Assets', icon: Layout },
    { id: 'character', label: 'Characters', icon: User },
    { id: 'style', label: 'Style Anchors', icon: Palette },
    { id: 'asset', label: 'Visual Props', icon: Box },
    { id: 'prompt', label: 'Power Prompts', icon: MessageSquare },
  ];

  return (
    <div className="max-w-6xl mx-auto space-y-10">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-green/10 border border-brand-green/20 text-brand-green text-[10px] font-bold uppercase tracking-widest mb-4">
            <Sparkles className="w-3 h-3" />
            Asset Management
          </div>
          <h1 className="text-4xl font-bold text-white tracking-tight mb-2">Production Library</h1>
          <p className="text-zinc-500 text-lg">Manage your style anchors, character profiles, and high-retention prompt snippets.</p>
        </div>
        <button className="flex items-center gap-2 bg-brand-green hover:bg-brand-green/90 text-black font-bold px-6 py-3 rounded-2xl transition-all shadow-lg shadow-brand-green/20 shrink-0">
          <Plus className="w-4 h-4" />
          Add New Asset
        </button>
      </div>

      {/* Controls Section */}
      <div className="flex flex-col lg:flex-row gap-6 items-center justify-between bg-zinc-900/20 border border-zinc-800/40 p-2 rounded-[2.5rem] backdrop-blur-xl">
        <div className="flex items-center gap-1 p-1 overflow-x-auto custom-scrollbar w-full lg:w-auto">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={cn(
                "flex items-center gap-2 px-5 py-2.5 rounded-2xl text-[11px] font-bold transition-all whitespace-nowrap uppercase tracking-widest",
                activeTab === tab.id 
                  ? "bg-zinc-800 text-brand-green shadow-lg" 
                  : "text-zinc-500 hover:text-zinc-300 hover:bg-zinc-800/30"
              )}
            >
              <tab.icon className="w-3.5 h-3.5" />
              {tab.label}
            </button>
          ))}
        </div>

        <div className="relative w-full lg:w-96 px-2">
          <Search className="absolute left-6 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-600" />
          <input 
            type="text"
            placeholder="Search assets or tags..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-zinc-950/50 border border-zinc-800/50 rounded-2xl py-3 pl-12 pr-4 text-xs text-zinc-400 focus:outline-none focus:border-brand-green/30 transition-all placeholder:text-zinc-700"
          />
        </div>
      </div>

      {/* Grid Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <AnimatePresence mode="popLayout">
          {filteredItems.map((item, idx) => (
            <motion.div
              key={item.id}
              layout
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ delay: idx * 0.05 }}
              className="group relative bg-brand-card border border-zinc-800/40 rounded-[2rem] p-8 hover:border-brand-green/30 transition-all flex flex-col h-full shadow-2xl"
            >
              <div className="flex items-start justify-between mb-8">
                <div className={cn(
                  "w-12 h-12 rounded-2xl flex items-center justify-center transition-all group-hover:scale-110 duration-500",
                  item.type === 'character' ? "bg-blue-500/10 text-blue-400" :
                  item.type === 'style' ? "bg-purple-500/10 text-purple-400" :
                  item.type === 'asset' ? "bg-amber-500/10 text-amber-400" :
                  "bg-brand-green/10 text-brand-green"
                )}>
                  {item.type === 'character' ? <User className="w-6 h-6" /> :
                   item.type === 'style' ? <Palette className="w-6 h-6" /> :
                   item.type === 'asset' ? <Box className="w-6 h-6" /> :
                   <MessageSquare className="w-6 h-6" />}
                </div>
                <div className="flex items-center gap-2">
                  <button className="p-2.5 text-zinc-700 hover:text-brand-green transition-colors bg-zinc-900/50 rounded-xl border border-zinc-800/50">
                    <Star className="w-4 h-4" />
                  </button>
                  <button className="p-2.5 text-zinc-700 hover:text-zinc-400 transition-colors">
                    <MoreHorizontal className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="flex-1 space-y-4">
                <h3 className="text-xl font-bold text-white group-hover:text-brand-green transition-colors tracking-tight">{item.title}</h3>
                <p className="text-zinc-500 text-sm leading-relaxed">{item.description}</p>
                
                <div className="flex flex-wrap gap-2 pt-2">
                  {item.tags.map(tag => (
                    <span key={tag} className="text-[9px] font-mono font-bold text-zinc-600 bg-zinc-950 px-2.5 py-1 rounded-lg border border-zinc-800/50 uppercase tracking-widest">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-10 pt-8 border-t border-zinc-800/40 flex items-center justify-between">
                <div className="flex items-center gap-2 text-[10px] font-mono font-bold text-zinc-600 uppercase tracking-widest">
                  <Zap className="w-3 h-3 text-brand-green/40" />
                  Ready
                </div>
                <button 
                  onClick={() => handleCopy(item.content, item.id)}
                  className={cn(
                    "flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold transition-all",
                    copiedId === item.id 
                      ? "bg-brand-green/20 text-brand-green" 
                      : "bg-zinc-900 text-zinc-400 hover:bg-zinc-800 hover:text-white border border-zinc-800"
                  )}
                >
                  {copiedId === item.id ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                  {copiedId === item.id ? 'Copied' : 'Copy Prompt'}
                </button>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Pro Tip Section */}
      <div className="bg-zinc-900/40 border border-zinc-800/40 rounded-[2.5rem] p-10 flex items-start gap-8 relative overflow-hidden group">
        <div className="absolute inset-0 bg-gradient-to-r from-brand-green/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
        <div className="w-14 h-14 rounded-2xl bg-brand-green/10 flex items-center justify-center shrink-0 relative z-10">
          <Info className="w-7 h-7 text-brand-green" />
        </div>
        <div className="relative z-10">
          <h4 className="text-xl font-bold text-white mb-3 tracking-tight">Pro Tip: Character Consistency</h4>
          <p className="text-zinc-500 leading-relaxed max-w-3xl">
            To maintain perfect character consistency across scenes, always include your character's unique identifier and base prompt in every visual prompt. Our AI agents automatically handle this when you select a character from your library.
          </p>
        </div>
      </div>
    </div>
  );
}
