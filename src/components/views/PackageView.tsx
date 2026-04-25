import React from 'react';
import { motion } from 'motion/react';
import { FileText, CheckCircle2, Image as ImageIcon, ExternalLink, Copy, Check, Wand2, PlayCircle, Repeat } from 'lucide-react';
import { cn } from '../../lib/utils';
import { ProductionPackage } from '../../services/ai';
import { PSYCH_TRIGGERS } from '../TriggerSelector';

export interface PackageViewProps {
  productionPackage: ProductionPackage;
  copiedText: string | null;
  copyToClipboard: (text: string, id: string) => void;
}

export default function PackageView({
  productionPackage,
  copiedText,
  copyToClipboard
}: PackageViewProps) {
  return (
    <motion.div
      key="package"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="grid grid-cols-1 lg:grid-cols-12 gap-6 md:gap-10"
    >
      <div className="lg:col-span-7 space-y-6 md:space-y-10">
        {/* Metadata Section */}
        <section className="bg-brand-card border border-zinc-800/40 rounded-[1.5rem] md:rounded-[2.5rem] overflow-hidden shadow-2xl relative">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-brand-green/40 via-brand-green to-brand-green/40" />
          <div className="px-5 md:px-10 py-4 md:py-6 border-b border-zinc-800/40 bg-zinc-900/30 flex items-center justify-between">
            <div className="flex items-center gap-3 md:gap-4">
              <div className="w-7 h-7 md:w-8 md:h-8 rounded-lg bg-brand-green/10 flex items-center justify-center">
                <CheckCircle2 className="w-3.5 h-3.5 md:w-4 md:h-4 text-brand-green" />
              </div>
              <h2 className="text-sm md:text-lg font-bold text-white tracking-tight">Production Metadata</h2>
            </div>
            <div className="text-[8px] md:text-[10px] font-mono text-zinc-500 uppercase tracking-widest hidden xs:block">
              ID: {Math.random().toString(36).substring(7).toUpperCase()}
            </div>
          </div>
          
          <div className="p-5 md:p-10 space-y-6 md:space-y-10">
            <div>
              <div className="flex items-center justify-between mb-3 md:mb-5">
                <h3 className="text-[8px] md:text-[10px] font-bold text-zinc-500 uppercase tracking-[0.2em] flex items-center gap-2">
                  <FileText className="w-3.5 h-3.5" /> Title Variations
                </h3>
                <span className="text-[7px] md:text-[9px] font-bold text-zinc-700 bg-zinc-900/50 px-2 py-1 rounded border border-zinc-800/50 uppercase">A/B Optimized</span>
              </div>
              <div className="grid gap-2 md:gap-3">
                {productionPackage.titles.map((title, i) => (
                  <div key={i} className="group relative bg-zinc-950/50 border border-zinc-800/50 p-3.5 md:p-5 rounded-xl md:rounded-2xl text-[11px] md:text-sm font-medium text-zinc-300 hover:border-brand-green/30 hover:bg-zinc-900/50 transition-all cursor-default">
                    <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-4 bg-brand-green/0 group-hover:bg-brand-green transition-all rounded-r-full" />
                    {title}
                  </div>
                ))}
              </div>
              {productionPackage.title_rationale && (
                <div className="mt-4 p-4 bg-brand-green/5 border border-brand-green/20 rounded-xl">
                  <h4 className="text-[9px] font-bold text-brand-green uppercase tracking-widest mb-2">Why this works</h4>
                  <p className="text-xs text-zinc-300 font-medium leading-relaxed">{productionPackage.title_rationale}</p>
                </div>
              )}
            </div>

            {/* ── YouTube Description ── */}
            <div className="pt-6 md:pt-10 border-t border-zinc-800/40">
              <div className="flex items-center justify-between mb-3 md:mb-5">
                <h3 className="text-[8px] md:text-[10px] font-bold text-zinc-500 uppercase tracking-[0.2em] flex items-center gap-2">
                  <FileText className="w-3.5 h-3.5" /> YouTube Description
                </h3>
                <button
                  onClick={() => copyToClipboard(productionPackage.description, 'description')}
                  className="flex items-center gap-2 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 px-2.5 md:px-4 py-1 md:py-1.5 rounded-full transition-all text-[8px] md:text-[10px] font-bold text-zinc-400 hover:text-brand-green"
                >
                  {copiedText === 'description' ? <Check className="w-3 h-3 text-brand-green" /> : <Copy className="w-3 h-3" />}
                  {copiedText === 'description' ? 'Copied' : 'Copy'}
                </button>
              </div>
              <div className="bg-brand-dark/50 border border-zinc-800/80 p-4 md:p-6 rounded-xl md:rounded-2xl text-zinc-400 text-xs md:text-sm leading-relaxed relative group whitespace-pre-wrap">
                <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                  <ExternalLink className="w-4 h-4 text-brand-green/30" />
                </div>
                {productionPackage.description}
              </div>
            </div>

            {/* ── Thumbnail Prompt ── */}
            <div className="pt-6 md:pt-10 border-t border-zinc-800/40">
              <div className="flex items-center justify-between mb-3 md:mb-5">
                <h3 className="text-[8px] md:text-[10px] font-bold text-zinc-500 uppercase tracking-[0.2em] flex items-center gap-2">
                  <ImageIcon className="w-3.5 h-3.5" /> Thumbnail Prompt
                </h3>
                <button
                  onClick={() => copyToClipboard(productionPackage.thumbnailPrompt, 'thumbnail')}
                  className="flex items-center gap-2 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 px-2.5 md:px-4 py-1 md:py-1.5 rounded-full transition-all text-[8px] md:text-[10px] font-bold text-zinc-400 hover:text-brand-green"
                >
                  {copiedText === 'thumbnail' ? <Check className="w-3 h-3 text-brand-green" /> : <Copy className="w-3 h-3" />}
                  {copiedText === 'thumbnail' ? 'Copied' : 'Copy Prompt'}
                </button>
              </div>
              <div className="bg-zinc-950/60 border border-dashed border-zinc-800/80 p-4 md:p-6 rounded-xl md:rounded-2xl relative group">
                <div className="absolute top-3 right-3 text-[8px] font-bold text-zinc-700 uppercase tracking-widest px-2 py-1 bg-zinc-900 rounded-lg border border-zinc-800">AI Image Gen</div>
                <p className="text-zinc-400 text-[11px] md:text-sm leading-relaxed font-mono">{productionPackage.thumbnailPrompt}</p>
              </div>
            </div>

            {/* ── Global Style Anchor ── */}
            <div className="pt-6 md:pt-10 border-t border-zinc-800/40">
              <div className="flex items-center justify-between mb-3 md:mb-5">
                <h3 className="text-[8px] md:text-[10px] font-bold text-zinc-500 uppercase tracking-[0.2em] flex items-center gap-2">
                  <Wand2 className="w-3.5 h-3.5" /> Global Style Anchor
                </h3>
                <button 
                  onClick={() => copyToClipboard(productionPackage.baseStylePrompt, 'baseStyle')}
                  className="flex items-center gap-2 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 px-2.5 md:px-4 py-1 md:py-1.5 rounded-full transition-all text-[8px] md:text-[10px] font-bold text-zinc-400 hover:text-brand-green"
                >
                  {copiedText === 'baseStyle' ? <Check className="w-3 h-3 text-brand-green" /> : <Copy className="w-3 h-3" />}
                  {copiedText === 'baseStyle' ? 'Copied' : 'Copy Anchor'}
                </button>
              </div>
              <div className="bg-brand-dark/50 border border-zinc-800/80 p-4 md:p-6 rounded-xl md:rounded-2xl text-zinc-400 text-[11px] md:text-sm leading-relaxed font-mono relative group">
                <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                  <Wand2 className="w-4 h-4 text-brand-green/40" />
                </div>
                {productionPackage.baseStylePrompt}
              </div>
            </div>

            {/* ── Character Seeds ── */}
            {productionPackage.character_seeds && productionPackage.character_seeds.length > 0 && (
              <div className="pt-6 md:pt-10 border-t border-zinc-800/40">
                <div className="flex items-center justify-between mb-3 md:mb-5">
                  <h3 className="text-[8px] md:text-[10px] font-bold text-zinc-500 uppercase tracking-[0.2em] flex items-center gap-2">
                    <ImageIcon className="w-3.5 h-3.5" /> Character Seeds
                  </h3>
                </div>
                <div className="space-y-3">
                  {productionPackage.character_seeds.map(seed => (
                    <div key={seed.id} className="bg-brand-dark/50 border border-zinc-800/80 p-4 rounded-xl flex flex-col gap-2 relative group">
                      <div className="flex justify-between items-start">
                        <span className="text-[10px] font-bold text-brand-green uppercase bg-brand-green/10 px-2 py-0.5 rounded border border-brand-green/20">{seed.id}</span>
                        <button 
                          onClick={() => copyToClipboard(seed.seed_prompt, `seed-${seed.id}`)}
                          className="shrink-0 text-zinc-500 hover:text-brand-green transition-colors"
                        >
                          {copiedText === `seed-${seed.id}` ? <Check className="w-3.5 h-3.5 text-brand-green" /> : <Copy className="w-3.5 h-3.5" />}
                        </button>
                      </div>
                      <p className="text-zinc-400 text-[11px] leading-relaxed font-mono">{seed.seed_prompt}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>

        {/* Script Section */}
        <section className="bg-brand-card border border-zinc-800/40 rounded-[1.5rem] md:rounded-[2.5rem] overflow-hidden shadow-2xl">
          <div className="px-5 md:px-10 py-4 md:py-6 border-b border-zinc-800/40 bg-zinc-900/30 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3 md:gap-4">
              <div className="w-7 h-7 md:w-8 md:h-8 rounded-lg bg-brand-green/10 flex items-center justify-center">
                <FileText className="w-3.5 h-3.5 md:w-4 md:h-4 text-brand-green" />
              </div>
              <h2 className="text-sm md:text-lg font-bold text-white tracking-tight">Voiceover Narrative</h2>
            </div>
            <button 
              onClick={() => copyToClipboard(productionPackage.scenes.map(s => s.script_line).join(' '), 'fullScript')}
              className="flex items-center justify-center gap-2 bg-brand-green text-black px-4 md:px-5 py-2 md:py-2.5 rounded-full transition-all text-[9px] md:text-xs font-bold shadow-lg shadow-brand-green/20 hover:scale-105 active:scale-95 w-full sm:w-auto"
            >
              {copiedText === 'fullScript' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              Copy Full Script
            </button>
          </div>
          <div className="p-5 md:p-10">
            <div className="bg-zinc-950/40 border border-zinc-800/50 p-5 md:p-8 rounded-2xl md:rounded-3xl text-zinc-200 text-sm md:text-lg leading-relaxed font-serif italic relative">
              <div className="absolute -top-2 md:-top-3 -left-2 md:-left-3 text-2xl md:text-4xl text-brand-green/20 font-serif">"</div>
              {productionPackage.scenes.map(s => s.script_line).join(' ')}
              <div className="absolute -bottom-6 md:-bottom-8 -right-2 md:-right-3 text-2xl md:text-4xl text-brand-green/20 font-serif rotate-180">"</div>
            </div>
          </div>
        </section>
      </div>

      <div className="lg:col-span-5">
        <div className="lg:sticky lg:top-24 bg-brand-card border border-zinc-800/40 rounded-[1.5rem] md:rounded-[2.5rem] overflow-hidden shadow-2xl flex flex-col lg:max-h-[calc(100vh-10rem)]">
          <div className="px-6 md:px-10 py-5 md:py-6 border-b border-zinc-800/40 bg-zinc-900/30 flex items-center justify-between shrink-0">
            <div className="flex items-center gap-3 md:gap-4">
              <div className="w-7 h-7 md:w-8 md:h-8 rounded-lg bg-brand-green/10 flex items-center justify-center">
                <PlayCircle className="w-3.5 h-3.5 md:w-4 md:h-4 text-brand-green" />
              </div>
              <h2 className="text-base md:text-lg font-bold text-white tracking-tight">Storyboard</h2>
            </div>
            <div className="text-[9px] md:text-[10px] font-mono text-zinc-500 bg-zinc-950 px-2 md:px-3 py-1 md:py-1.5 rounded-full border border-zinc-800 uppercase tracking-widest">
              {productionPackage.scenes.length} Nodes
            </div>
          </div>
          
          <div className="p-6 md:p-10 space-y-8 md:space-y-10 overflow-y-auto custom-scrollbar flex-1">
            {productionPackage.scenes.map((scene, idx) => (
              <div key={idx} className="relative pl-8 md:pl-10 border-l border-zinc-800/80 pb-8 md:pb-10 last:pb-0 group">
                <div className={cn(
                  "absolute w-4 h-4 md:w-5 md:h-5 border-2 rounded-full -left-[9px] md:-left-[11px] top-0 flex items-center justify-center transition-all duration-500",
                  scene.isReused 
                    ? "bg-zinc-900 border-zinc-700" 
                    : "bg-brand-dark border-brand-green shadow-[0_0_15px_rgba(0,209,160,0.4)] group-hover:scale-125"
                )}>
                  {!scene.isReused && <div className="w-1 md:w-1.5 h-1 md:h-1.5 bg-brand-green rounded-full animate-pulse" />}
                </div>

                <div className="flex items-center justify-between mb-3 md:mb-4">
                  <div className="flex items-center gap-2 md:gap-3 flex-wrap">
                    <h3 className={cn(
                      "text-[9px] md:text-[10px] font-mono font-bold uppercase tracking-[0.2em]",
                      scene.isReused ? "text-zinc-600" : "text-brand-green"
                    )}>
                      Node_{String(idx + 1).padStart(2, '0')}
                    </h3>
                    <span className="text-[7px] md:text-[8px] font-bold uppercase tracking-widest px-1.5 py-0.5 rounded bg-zinc-800 text-zinc-400 border border-zinc-700">
                      {scene.character_id || 'N/A'}
                    </span>
                    {/* Scene phase label */}
                    {(() => {
                      const total = productionPackage.scenes.length;
                      const pct = idx / Math.max(total - 1, 1);
                      let label = 'Solution', color = '#00d1a0';
                      if (pct < 0.12)       { label = 'Hook';       color = '#ef4444'; }
                      else if (pct < 0.28)  { label = 'Problem';    color = '#f97316'; }
                      else if (pct > 0.88)  { label = 'Conclusion'; color = '#3b82f6'; }
                      else if (pct > 0.74)  { label = 'Aha';        color = '#a855f7'; }
                      return (
                        <span
                          className="text-[7px] md:text-[8px] font-bold uppercase tracking-widest px-1.5 py-0.5 rounded"
                          style={{ color, background: color + '18', borderColor: color + '30' }}
                        >
                          {label}
                        </span>
                      );
                    })()}
                    {scene.isReused && (
                      <span className="flex items-center gap-1 text-[7px] md:text-[8px] font-bold text-amber-500/80 bg-amber-500/5 px-1.5 md:px-2 py-0.5 rounded-full border border-amber-500/20 uppercase tracking-widest">
                        <Repeat className="w-2 md:w-2.5 h-2 md:h-2.5" /> Reused
                      </span>
                    )}
                    {/* ── Trigger Badge ── */}
                    {scene.triggerType && scene.triggerType !== '' && (() => {
                      const trigger = PSYCH_TRIGGERS.find(t => t.id === scene.triggerType);
                      if (!trigger) return null;
                      return (
                        <motion.span
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          className="flex items-center gap-1 text-[7px] md:text-[8px] font-bold px-1.5 md:px-2 py-0.5 rounded-full border uppercase tracking-widest"
                          style={{
                            color: trigger.color,
                            background: trigger.bgColor,
                            borderColor: trigger.borderColor,
                          }}
                          title={`${trigger.name} — ${trigger.description}`}
                        >
                          <span>{trigger.emoji}</span>
                          <span className="hidden sm:inline">{trigger.name}</span>
                          {scene.triggerMoment && (
                            <span className="opacity-60 font-normal">· {scene.triggerMoment}</span>
                          )}
                        </motion.span>
                      );
                    })()}
                  </div>
                </div>

                <div className="mb-4 md:mb-6">
                  {scene.timestamp && <div className="text-[10px] font-mono font-bold text-zinc-500 mb-1.5">{scene.timestamp}</div>}
                  <p className="text-sm md:text-base text-zinc-200 leading-relaxed font-serif">"{scene.script_line}"</p>
                  {scene.overlay_text && (
                    <div className="mt-3 bg-brand-green/10 border border-brand-green/20 rounded-lg p-2.5 inline-block">
                      <span className="text-[9px] font-bold text-brand-green uppercase tracking-widest block mb-1">Overlay Text</span>
                      <span className="text-xs font-bold text-white uppercase">{scene.overlay_text}</span>
                    </div>
                  )}
                  {scene.graphical_overlays && scene.graphical_overlays.toLowerCase() !== 'none' && (
                    <div className="mt-2 bg-red-500/5 border border-red-500/20 rounded-lg p-2.5 inline-block ml-2">
                      <span className="text-[9px] font-bold text-red-400 uppercase tracking-widest block mb-1">Graphic Overlay</span>
                      <span className="text-xs font-medium text-red-300">{scene.graphical_overlays}</span>
                    </div>
                  )}
                </div>

                <div className={cn(
                  "rounded-xl md:rounded-2xl p-4 md:p-5 border transition-all duration-500 relative overflow-hidden group/prompt",
                  scene.isReused 
                    ? "bg-zinc-950/20 border-zinc-800/30" 
                    : "bg-zinc-950/50 border-zinc-800 group-hover:border-brand-green/30 group-hover:bg-zinc-900/50"
                )}>
                  <div className="flex items-start justify-between gap-4 relative z-10">
                    <div className="flex-1">
                      <div className="text-[9px] font-bold text-zinc-600 uppercase tracking-widest mb-3 flex items-center gap-2">
                        <ImageIcon className="w-3 h-3" /> Visual Prompt
                      </div>
                      <p className={cn(
                        "text-xs font-mono leading-relaxed",
                        scene.isReused ? "text-zinc-600" : "text-zinc-400 group-hover/prompt:text-zinc-200 transition-colors"
                      )}>
                        {scene.image_prompt}
                      </p>
                    </div>
                    <button 
                      onClick={() => copyToClipboard(scene.image_prompt, `scene-${idx}`)}
                      className="shrink-0 text-zinc-500 hover:text-brand-green bg-zinc-900/80 hover:bg-zinc-800 p-2.5 rounded-xl transition-all border border-zinc-800 shadow-lg"
                    >
                      {copiedText === `scene-${idx}` ? <Check className="w-4 h-4 text-brand-green" /> : <Copy className="w-4 h-4" />}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
