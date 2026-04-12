import React from 'react';
import { motion } from 'motion/react';
import { 
  Video, 
  ArrowRight, 
  Play, 
  Cpu, 
  Zap, 
  Shield, 
  Layout, 
  Terminal, 
  CheckCircle2, 
  Users,
  Sparkles,
  ChevronRight,
  Globe,
  Lock,
  Clock,
  Target,
  Clapperboard,
  ChevronDown,
  Search,
  Activity,
  PenTool,
  Database,
  History
} from 'lucide-react';

interface LandingPageProps {
  onLaunch: () => void;
  onSignIn: () => void;
}

export default function LandingPage({ onLaunch, onSignIn }: LandingPageProps) {
  return (
    <div className="min-h-screen bg-brand-dark text-zinc-100 font-sans selection:bg-brand-green/30 overflow-x-hidden">
      {/* Grid Background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:60px_60px] pointer-events-none" />
      
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 border-b border-zinc-800/40 bg-brand-dark/60 backdrop-blur-2xl">
        <div className="max-w-7xl mx-auto px-4 md:px-8 h-20 md:h-24 flex items-center justify-between">
          <div className="flex items-center gap-3 md:gap-4 group cursor-pointer">
            <div className="w-10 h-10 md:w-12 md:h-12 rounded-xl md:rounded-2xl bg-brand-green flex items-center justify-center shadow-xl shadow-brand-green/20 group-hover:shadow-brand-green/40 transition-all duration-500">
              <Video className="w-6 h-6 md:w-7 md:h-7 text-black" />
            </div>
            <span className="font-bold text-xl md:text-2xl tracking-tighter text-white">
              iVideo Pro
            </span>
          </div>

          <nav className="hidden lg:flex items-center gap-10">
            {[
              { name: 'Workflow', href: '#features' },
              { name: 'Features', href: '#features' },
              { name: 'Pricing', href: '#pricing' },
              { name: 'Showcase', href: '#' }
            ].map((item) => (
              <a 
                key={item.name} 
                href={item.href} 
                className="text-[11px] font-bold uppercase tracking-[0.2em] text-zinc-500 hover:text-brand-green transition-colors"
                onClick={(e) => {
                  if (item.href.startsWith('#')) {
                    e.preventDefault();
                    document.querySelector(item.href)?.scrollIntoView({ behavior: 'smooth' });
                  }
                }}
              >
                {item.name}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-4 md:gap-8">
            <button 
              onClick={onSignIn}
              className="text-[10px] md:text-xs font-bold uppercase tracking-widest text-zinc-500 hover:text-white transition-colors"
            >
              Sign In
            </button>
            <button 
              onClick={onLaunch}
              className="bg-brand-green hover:bg-brand-green/90 text-black font-bold px-4 md:px-8 py-2.5 md:py-3.5 rounded-xl md:rounded-2xl text-[10px] md:text-xs transition-all shadow-xl shadow-brand-green/20 hover:scale-105 active:scale-95"
            >
              Launch App
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative pt-40 md:pt-56 pb-20 md:pb-32 px-4 md:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="inline-flex items-center gap-2 px-3 md:px-4 py-1 md:py-1.5 rounded-full bg-brand-green/10 border border-brand-green/20 text-brand-green text-[9px] md:text-[10px] font-bold uppercase tracking-[0.2em] mb-8 md:mb-10">
              <Sparkles className="w-3 h-3 md:w-3.5 md:h-3.5" />
              Agentic Production Suite
            </div>
            
            <h1 className="text-5xl md:text-7xl lg:text-[10rem] font-bold mb-8 md:mb-10 tracking-tighter leading-[0.9] text-white">
              Viral <span className="text-brand-green">Architect</span> <br />
              <span className="text-zinc-800">Autonomous.</span>
            </h1>
            
            <p className="text-zinc-500 text-lg md:text-xl lg:text-2xl leading-relaxed max-w-3xl mx-auto mb-12 md:text-16 font-medium">
              Deploy a specialized AI agent pipeline that researches market trends, architects high-retention scripts, and designs consistent visual storyboards with superhuman precision.
            </p>

            <div className="flex flex-col sm:flex-row flex-wrap justify-center gap-4 md:gap-6 mb-16 md:mb-24">
              <button 
                onClick={onLaunch}
                className="bg-brand-green hover:bg-brand-green/90 text-black font-bold px-8 md:px-12 py-4 md:py-5 rounded-2xl md:rounded-[2rem] flex items-center justify-center gap-3 transition-all shadow-2xl shadow-brand-green/30 group text-base md:text-lg"
              >
                Start Production
                <ArrowRight className="w-5 h-5 md:w-6 md:h-6 group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="bg-zinc-900/40 hover:bg-zinc-800 border border-zinc-800/50 px-8 md:px-12 py-4 md:py-5 rounded-2xl md:rounded-[2rem] font-bold flex items-center justify-center gap-3 transition-all group text-base md:text-lg text-zinc-400">
                Watch System Demo
                <Play className="w-5 h-5 md:w-6 md:h-6 text-zinc-600 group-hover:text-white transition-colors" />
              </button>
            </div>
          </motion.div>

          {/* Dashboard Visual */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="relative max-w-6xl mx-auto overflow-x-auto lg:overflow-visible custom-scrollbar"
          >
            <div className="absolute inset-0 bg-brand-green/10 blur-[160px] rounded-full pointer-events-none" />
            <div className="relative bg-brand-card/80 backdrop-blur-3xl border border-zinc-800/40 rounded-[2rem] md:rounded-[3rem] p-6 md:p-12 shadow-2xl overflow-hidden min-w-[800px] lg:min-w-0">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-brand-green/20 to-transparent" />
              
              {/* Mockup Content */}
              <div className="flex items-center justify-between mb-12 md:mb-16 border-b border-zinc-800/40 pb-8">
                <div className="flex items-center gap-4 md:gap-8">
                  <div className="flex items-center gap-2 md:gap-3 text-brand-green font-bold text-[10px] md:text-xs uppercase tracking-widest">
                    <div className="w-6 h-6 md:w-8 md:h-8 rounded-lg md:rounded-xl bg-brand-green/10 border border-brand-green/20 flex items-center justify-center text-[9px] md:text-[11px]">01</div>
                    Research
                  </div>
                  <div className="w-8 md:w-12 h-[1px] bg-zinc-800" />
                  <div className="flex items-center gap-2 md:gap-3 text-zinc-600 font-bold text-[10px] md:text-xs uppercase tracking-widest">
                    <div className="w-6 h-6 md:w-8 md:h-8 rounded-lg md:rounded-xl bg-zinc-900 border border-zinc-800 flex items-center justify-center text-[9px] md:text-[11px]">02</div>
                    Ideation
                  </div>
                  <div className="w-8 md:w-12 h-[1px] bg-zinc-800" />
                  <div className="flex items-center gap-2 md:gap-3 text-zinc-600 font-bold text-[10px] md:text-xs uppercase tracking-widest">
                    <div className="w-6 h-6 md:w-8 md:h-8 rounded-lg md:rounded-xl bg-zinc-900 border border-zinc-800 flex items-center justify-center text-[9px] md:text-[11px]">03</div>
                    Production
                  </div>
                </div>
                <div className="flex items-center gap-4 md:gap-6 text-zinc-500 text-[9px] md:text-[11px] font-bold uppercase tracking-widest">
                  <div className="flex items-center gap-2 bg-zinc-950 px-3 md:px-5 py-2 md:py-2.5 rounded-lg md:rounded-xl border border-zinc-800/50">
                    <Activity className="w-3.5 h-3.5 md:w-4 md:h-4 text-brand-green" />
                    Agent Active
                  </div>
                  <span className="text-zinc-800">|</span>
                  <span className="text-zinc-600 hidden sm:inline">System Online</span>
                </div>
              </div>

              <div className="space-y-12 text-left">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4 text-white font-bold text-xl tracking-tight">
                    <div className="w-10 h-10 rounded-xl bg-brand-green/10 flex items-center justify-center">
                      <Search className="w-5 h-5 text-brand-green" />
                    </div>
                    Deep Research Insights
                  </div>
                  <div className="flex items-center gap-2 px-4 py-1.5 rounded-full bg-zinc-900 border border-zinc-800 text-[10px] font-bold text-zinc-500 uppercase tracking-widest">
                    <Globe className="w-3 h-3" /> YouTube Trends Live
                  </div>
                </div>
                
                <div className="grid grid-cols-3 gap-6">
                  {['Psychology of Habits', 'Dopamine Detox', 'Productivity Hacks'].map((keyword, i) => (
                    <div key={i} className="bg-zinc-950/50 border border-zinc-800/50 rounded-2xl p-6 flex items-center justify-between group hover:border-brand-green/30 transition-all">
                      <span className="text-zinc-400 font-medium text-sm">{keyword}</span>
                      <Zap className="w-4 h-4 text-zinc-700 group-hover:text-brand-green" />
                    </div>
                  ))}
                </div>

                <div className="bg-zinc-950/50 border border-zinc-800/50 rounded-[2rem] p-8">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-8 h-8 rounded-lg bg-brand-green/10 flex items-center justify-center">
                      <PenTool className="w-4 h-4 text-brand-green" />
                    </div>
                    <span className="text-white font-bold text-sm tracking-tight">Agentic Script Draft</span>
                  </div>
                  <div className="space-y-3">
                    <div className="h-2 bg-zinc-900 rounded-full w-full" />
                    <div className="h-2 bg-zinc-900 rounded-full w-[90%]" />
                    <div className="h-2 bg-zinc-900 rounded-full w-[95%]" />
                    <div className="h-2 bg-zinc-800/50 rounded-full w-[40%]" />
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Feature Section */}
      <section id="features" className="py-24 md:py-48 px-4 md:px-8 relative">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20 md:mb-32">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-900 border border-zinc-800 text-zinc-600 text-[9px] md:text-[10px] font-bold uppercase tracking-[0.2em] mb-6 md:mb-8">
              The Engine
            </div>
            <h2 className="text-4xl md:text-6xl lg:text-8xl font-bold mb-8 md:mb-10 tracking-tighter text-white leading-tight">
              Autonomous from <br />
              <span className="text-brand-green">Research to Package.</span>
            </h2>
            <p className="text-zinc-500 text-lg md:text-xl lg:text-2xl max-w-3xl mx-auto leading-relaxed font-medium">
              Stop guessing what works. Deploy an agentic system that analyzes market DNA and executes with superhuman precision.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-10">
            {/* Deep Market Research */}
            <div className="md:col-span-12 lg:col-span-7 bg-brand-card border border-zinc-800/40 rounded-[2rem] md:rounded-[3rem] p-8 md:p-12 group hover:border-brand-green/30 transition-all duration-500 shadow-2xl">
              <div className="w-12 h-12 md:w-16 md:h-16 rounded-xl md:rounded-2xl bg-brand-green/10 border border-brand-green/20 flex items-center justify-center mb-8 md:mb-10 group-hover:scale-110 transition-transform duration-500">
                <Search className="w-6 h-6 md:w-8 md:h-8 text-brand-green" />
              </div>
              <h3 className="text-2xl md:text-4xl font-bold mb-6 md:mb-8 text-white tracking-tight">Deep Market Research</h3>
              <p className="text-zinc-500 text-lg md:text-xl leading-relaxed mb-8 md:mb-12 font-medium">
                Our agent cross-references YouTube trends and Google Analytics to identify high-CTR keywords, audience psychological triggers, and viral hooks for your specific niche.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 md:gap-8">
                <div className="bg-zinc-950/50 border border-zinc-800/50 rounded-2xl md:rounded-3xl p-6 md:p-8">
                  <div className="text-[9px] md:text-[10px] font-bold text-brand-green uppercase tracking-[0.2em] mb-4 md:mb-6">Trending Keywords</div>
                  <div className="space-y-3">
                    <div className="h-2 bg-brand-green/20 rounded-full w-full" />
                    <div className="h-2 bg-zinc-900 rounded-full w-[80%]" />
                    <div className="h-2 bg-zinc-900 rounded-full w-[60%]" />
                  </div>
                </div>
                <div className="bg-zinc-950/50 border border-zinc-800/50 rounded-2xl md:rounded-3xl p-6 md:p-8">
                  <div className="text-[9px] md:text-[10px] font-bold text-zinc-700 uppercase tracking-[0.2em] mb-4 md:mb-6">Audience Logic</div>
                  <div className="space-y-3">
                    <div className="h-2 bg-zinc-900 rounded-full w-full" />
                    <div className="h-2 bg-zinc-900 rounded-full w-[40%]" />
                  </div>
                </div>
              </div>
            </div>

            {/* Real-Time Workflow */}
            <div className="md:col-span-12 lg:col-span-5 bg-brand-card border border-zinc-800/40 rounded-[2rem] md:rounded-[3rem] p-8 md:p-12 group hover:border-brand-green/30 transition-all duration-500 shadow-2xl">
              <div className="w-12 h-12 md:w-16 md:h-16 rounded-xl md:rounded-2xl bg-brand-green/10 border border-brand-green/20 flex items-center justify-center mb-8 md:mb-10 group-hover:scale-110 transition-transform duration-500">
                <Activity className="w-6 h-6 md:w-8 md:h-8 text-brand-green" />
              </div>
              <h3 className="text-2xl md:text-4xl font-bold mb-6 md:mb-8 text-white tracking-tight">Agent Transparency</h3>
              <p className="text-zinc-500 text-lg md:text-xl leading-relaxed mb-8 md:mb-12 font-medium">
                Watch our AI agents architect your production in real-time with a detailed activity feed inspired by professional developer environments.
              </p>
              <div className="bg-zinc-950/50 border border-zinc-800/50 rounded-2xl md:rounded-3xl p-6 space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-1.5 h-1.5 bg-brand-green rounded-full animate-pulse" />
                  <div className="h-1.5 bg-zinc-900 rounded-full w-24" />
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-3 h-3 text-brand-green" />
                  <div className="h-1.5 bg-zinc-800 rounded-full w-32" />
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-3 h-3 text-brand-green" />
                  <div className="h-1.5 bg-zinc-800 rounded-full w-20" />
                </div>
              </div>
            </div>

            {/* Full Production Package */}
            <div className="md:col-span-6 bg-brand-card border border-zinc-800/40 rounded-[2rem] md:rounded-[3rem] p-8 md:p-12 group hover:border-brand-green/30 transition-all duration-500 shadow-2xl">
              <div className="w-12 h-12 md:w-16 md:h-16 rounded-xl md:rounded-2xl bg-brand-green/10 border border-brand-green/20 flex items-center justify-center mb-8 md:mb-10 group-hover:scale-110 transition-transform duration-500">
                <Database className="w-6 h-6 md:w-8 md:h-8 text-brand-green" />
              </div>
              <h3 className="text-2xl md:text-4xl font-bold mb-6 md:mb-8 text-white tracking-tight">Complete Asset Suite</h3>
              <p className="text-zinc-500 text-lg md:text-xl leading-relaxed font-medium">
                Receive a full production package including optimized titles, descriptions, thumbnail prompts, and a high-retention script with visual storyboards.
              </p>
            </div>

            {/* Production History */}
            <div className="md:col-span-6 bg-brand-card border border-zinc-800/40 rounded-[2rem] md:rounded-[3rem] p-8 md:p-12 group hover:border-brand-green/30 transition-all duration-500 shadow-2xl">
              <div className="w-12 h-12 md:w-16 md:h-16 rounded-xl md:rounded-2xl bg-brand-green/10 border border-brand-green/20 flex items-center justify-center mb-8 md:mb-10 group-hover:scale-110 transition-transform duration-500">
                <History className="w-6 h-6 md:w-8 md:h-8 text-brand-green" />
              </div>
              <h3 className="text-2xl md:text-4xl font-bold mb-6 md:mb-8 text-white tracking-tight">Production History</h3>
              <p className="text-zinc-500 text-lg md:text-xl leading-relaxed font-medium">
                Manage and revisit all your AI-architected video packages in one place. Scale your channel by iterating on your most successful concepts.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-24 md:py-48 px-4 md:px-8 relative bg-zinc-950/30">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 md:mb-24">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-900 border border-zinc-800 text-zinc-600 text-[9px] md:text-[10px] font-bold uppercase tracking-[0.2em] mb-6 md:mb-8">
              Pricing Strategy
            </div>
            <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 md:mb-8 tracking-tighter text-white">
              Agentic <span className="text-brand-green">Production Credits.</span>
            </h2>
            <p className="text-zinc-500 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed font-medium">
              Choose the scale of your autonomous production pipeline. Transparent, usage-based pricing for creators.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Starter Plan */}
            <div className="bg-brand-card border border-zinc-800/40 rounded-[2rem] md:rounded-[2.5rem] p-8 md:p-10 flex flex-col hover:border-zinc-700 transition-all">
              <div className="mb-6 md:mb-8">
                <h3 className="text-lg md:text-xl font-bold text-white mb-2">Starter</h3>
                <p className="text-zinc-500 text-xs md:text-sm">For emerging creators.</p>
              </div>
              <div className="mb-8 md:mb-10">
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl md:text-5xl font-bold text-white">$0</span>
                  <span className="text-zinc-500 font-medium">/mo</span>
                </div>
              </div>
              <div className="space-y-4 md:space-y-5 mb-10 md:mb-12 flex-1">
                {[
                  '3 Agent Production Runs / mo',
                  'Basic Market Research',
                  'Standard Script Generation',
                  'Community Support'
                ].map((feature, i) => (
                  <div key={i} className="flex items-center gap-3 text-xs md:text-sm text-zinc-400">
                    <CheckCircle2 className="w-3.5 h-3.5 md:w-4 md:h-4 text-brand-green/40" />
                    {feature}
                  </div>
                ))}
              </div>
              <button 
                onClick={onLaunch}
                className="w-full bg-zinc-900 hover:bg-zinc-800 text-white font-bold py-3.5 md:py-4 rounded-xl md:rounded-2xl transition-all border border-zinc-800 text-xs md:text-sm"
              >
                Get Started
              </button>
            </div>

            {/* Pro Plan */}
            <div className="bg-brand-card border-2 border-brand-green rounded-[2rem] md:rounded-[2.5rem] p-8 md:p-10 flex flex-col relative shadow-2xl shadow-brand-green/10 md:scale-105 z-10">
              <div className="absolute -top-4 md:-top-5 left-1/2 -translate-x-1/2 bg-brand-green text-black text-[9px] md:text-[10px] font-bold uppercase tracking-widest px-4 md:px-6 py-1.5 md:py-2 rounded-full">
                Most Popular
              </div>
              <div className="mb-6 md:mb-8">
                <h3 className="text-lg md:text-xl font-bold text-white mb-2">Pro</h3>
                <p className="text-zinc-500 text-xs md:text-sm">For professional architects.</p>
              </div>
              <div className="mb-8 md:mb-10">
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl md:text-5xl font-bold text-white">$49</span>
                  <span className="text-zinc-500 font-medium">/mo</span>
                </div>
              </div>
              <div className="space-y-4 md:space-y-5 mb-10 md:mb-12 flex-1">
                {[
                  '50 Agent Production Runs / mo',
                  'Deep Research (YT + Trends)',
                  'High-Precision Reasoning',
                  'Visual Storyboard Anchor',
                  'Priority Production Queue',
                  'Email Support'
                ].map((feature, i) => (
                  <div key={i} className="flex items-center gap-3 text-xs md:text-sm text-zinc-200 font-medium">
                    <CheckCircle2 className="w-3.5 h-3.5 md:w-4 md:h-4 text-brand-green" />
                    {feature}
                  </div>
                ))}
              </div>
              <button 
                onClick={onLaunch}
                className="w-full bg-brand-green hover:bg-brand-green/90 text-black font-bold py-3.5 md:py-4 rounded-xl md:rounded-2xl transition-all shadow-xl shadow-brand-green/20 text-xs md:text-sm"
              >
                Go Pro
              </button>
            </div>

            {/* Enterprise Plan */}
            <div className="bg-brand-card border border-zinc-800/40 rounded-[2rem] md:rounded-[2.5rem] p-8 md:p-10 flex flex-col hover:border-zinc-700 transition-all">
              <div className="mb-6 md:mb-8">
                <h3 className="text-lg md:text-xl font-bold text-white mb-2">Enterprise</h3>
                <p className="text-zinc-500 text-xs md:text-sm">For production studios.</p>
              </div>
              <div className="mb-8 md:mb-10">
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl md:text-5xl font-bold text-white">$199</span>
                  <span className="text-zinc-500 font-medium">/mo</span>
                </div>
              </div>
              <div className="space-y-4 md:space-y-5 mb-10 md:mb-12 flex-1">
                {[
                  'Unlimited Agent Runs',
                  'Custom Agent Personalities',
                  'API Access for Automation',
                  'Team Collaboration (5 Seats)',
                  'Dedicated Account Manager',
                  '24/7 Priority Support'
                ].map((feature, i) => (
                  <div key={i} className="flex items-center gap-3 text-xs md:text-sm text-zinc-400">
                    <CheckCircle2 className="w-3.5 h-3.5 md:w-4 md:h-4 text-brand-green/40" />
                    {feature}
                  </div>
                ))}
              </div>
              <button 
                onClick={onLaunch}
                className="w-full bg-zinc-900 hover:bg-zinc-800 text-white font-bold py-3.5 md:py-4 rounded-xl md:rounded-2xl transition-all border border-zinc-800 text-xs md:text-sm"
              >
                Contact Sales
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 md:py-56 px-4 md:px-8 text-center relative">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] md:w-[1000px] h-[300px] md:h-[1000px] bg-brand-green/10 blur-[100px] md:blur-[200px] rounded-full pointer-events-none" />
        <div className="max-w-5xl mx-auto relative z-10">
          <h2 className="text-4xl md:text-7xl lg:text-[10rem] font-bold mb-8 md:mb-12 tracking-tighter text-white leading-[0.9]">
            Scale your vision to <br />
            <span className="text-brand-green">infinity.</span>
          </h2>
          <p className="text-zinc-500 text-lg md:text-2xl mb-12 md:mb-20 max-w-3xl mx-auto leading-relaxed font-medium">
            Join the world's most innovative channels utilizing agentic production to dominate their niche.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4 md:gap-8 mb-16">
            <button 
              onClick={onLaunch}
              className="bg-brand-green hover:bg-brand-green/90 text-black font-bold px-10 md:px-14 py-4 md:py-6 rounded-2xl md:rounded-[2.5rem] transition-all shadow-2xl shadow-brand-green/30 text-lg md:text-xl hover:scale-105 active:scale-95"
            >
              Start Production
            </button>
            <button 
              onClick={() => document.querySelector('#pricing')?.scrollIntoView({ behavior: 'smooth' })}
              className="bg-zinc-900/40 hover:bg-zinc-800 border border-zinc-800/50 px-10 md:px-14 py-4 md:py-6 rounded-2xl md:rounded-[2.5rem] font-bold transition-all text-lg md:text-xl text-zinc-400"
            >
              View Pricing
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 md:py-32 px-4 md:px-8 border-t border-zinc-900/50 bg-brand-dark">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-12 md:gap-16">
            <div className="space-y-6 md:space-y-8 max-w-md">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-brand-green flex items-center justify-center">
                  <Video className="w-6 h-6 text-black" />
                </div>
                <span className="font-bold text-2xl tracking-tighter text-white">
                  iVideo Pro
                </span>
              </div>
              <p className="text-base md:text-lg text-zinc-600 leading-relaxed font-medium">
                Empowering the next generation of storytellers with autonomous AI systems.
              </p>
            </div>
            
            <div className="flex flex-wrap gap-8 md:gap-16">
              {[
                { name: 'Engine', href: '#features' },
                { name: 'Pricing', href: '#pricing' },
                { name: 'Privacy', href: '#' },
                { name: 'Terms', href: '#' }
              ].map((item) => (
                <a 
                  key={item.name} 
                  href={item.href} 
                  className="text-[10px] md:text-[11px] font-bold uppercase tracking-[0.3em] text-zinc-700 hover:text-white transition-colors"
                  onClick={(e) => {
                    if (item.href.startsWith('#')) {
                      e.preventDefault();
                      document.querySelector(item.href)?.scrollIntoView({ behavior: 'smooth' });
                    }
                  }}
                >
                  {item.name}
                </a>
              ))}
            </div>
          </div>
          <div className="mt-20 md:mt-32 pt-10 border-t border-zinc-900/50 flex flex-col md:flex-row justify-between items-center gap-6 text-[9px] md:text-[11px] font-mono font-bold text-zinc-800 uppercase tracking-[0.4em] text-center md:text-left">
            <div>© 2024 IVIDEO_PRO_SYSTEM // ALL_RIGHTS_RESERVED</div>
            <div className="flex items-center gap-4">
              <div className="w-2 h-2 bg-brand-green rounded-full animate-pulse" />
              System Online
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
