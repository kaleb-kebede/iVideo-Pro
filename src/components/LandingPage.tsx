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
  ChevronDown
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
        <div className="max-w-7xl mx-auto px-8 h-24 flex items-center justify-between">
          <div className="flex items-center gap-4 group cursor-pointer">
            <div className="w-12 h-12 rounded-2xl bg-brand-green flex items-center justify-center shadow-xl shadow-brand-green/20 group-hover:shadow-brand-green/40 transition-all duration-500">
              <Video className="w-7 h-7 text-black" />
            </div>
            <span className="font-bold text-2xl tracking-tighter text-white">
              iVideo Pro
            </span>
          </div>

          <nav className="hidden lg:flex items-center gap-10">
            {['Workflow', 'Features', 'Pricing', 'Showcase'].map((item) => (
              <a key={item} href="#" className="text-[11px] font-bold uppercase tracking-[0.2em] text-zinc-500 hover:text-brand-green transition-colors">
                {item}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-8">
            <button 
              onClick={onSignIn}
              className="text-xs font-bold uppercase tracking-widest text-zinc-500 hover:text-white transition-colors"
            >
              Sign In
            </button>
            <button 
              onClick={onLaunch}
              className="bg-brand-green hover:bg-brand-green/90 text-black font-bold px-8 py-3.5 rounded-2xl text-xs transition-all shadow-xl shadow-brand-green/20 hover:scale-105 active:scale-95"
            >
              Launch App
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative pt-56 pb-32 px-8">
        <div className="max-w-7xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-green/10 border border-brand-green/20 text-brand-green text-[10px] font-bold uppercase tracking-[0.2em] mb-10">
              <Sparkles className="w-3.5 h-3.5" />
              Agentic Production Suite
            </div>
            
            <h1 className="text-7xl md:text-[10rem] font-bold mb-10 tracking-tighter leading-[0.9] text-white">
              Viral <span className="text-brand-green">Line-Art</span> <br />
              <span className="text-zinc-800">Autonomous.</span>
            </h1>
            
            <p className="text-zinc-500 text-xl md:text-2xl leading-relaxed max-w-3xl mx-auto mb-16 font-medium">
              Deploy a specialized agentic pipeline that architects high-retention scripts and consistent visual prompts with superhuman precision.
            </p>

            <div className="flex flex-wrap justify-center gap-6 mb-24">
              <button 
                onClick={onLaunch}
                className="bg-brand-green hover:bg-brand-green/90 text-black font-bold px-12 py-5 rounded-[2rem] flex items-center gap-3 transition-all shadow-2xl shadow-brand-green/30 group text-lg"
              >
                Start Production
                <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="bg-zinc-900/40 hover:bg-zinc-800 border border-zinc-800/50 px-12 py-5 rounded-[2rem] font-bold flex items-center gap-3 transition-all group text-lg text-zinc-400">
                Watch System Demo
                <Play className="w-6 h-6 text-zinc-600 group-hover:text-white transition-colors" />
              </button>
            </div>
          </motion.div>

          {/* Dashboard Visual */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="relative max-w-6xl mx-auto"
          >
            <div className="absolute inset-0 bg-brand-green/10 blur-[160px] rounded-full pointer-events-none" />
            <div className="relative bg-brand-card/80 backdrop-blur-3xl border border-zinc-800/40 rounded-[3rem] p-12 shadow-2xl overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-brand-green/20 to-transparent" />
              
              {/* Mockup Content */}
              <div className="flex items-center justify-between mb-16 border-b border-zinc-800/40 pb-8">
                <div className="flex items-center gap-8">
                  <div className="flex items-center gap-3 text-brand-green font-bold text-xs uppercase tracking-widest">
                    <div className="w-8 h-8 rounded-xl bg-brand-green/10 border border-brand-green/20 flex items-center justify-center text-[11px]">01</div>
                    Brief
                  </div>
                  <div className="w-12 h-[1px] bg-zinc-800" />
                  <div className="flex items-center gap-3 text-zinc-600 font-bold text-xs uppercase tracking-widest">
                    <div className="w-8 h-8 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center justify-center text-[11px]">02</div>
                    Ideation
                  </div>
                  <div className="w-12 h-[1px] bg-zinc-800" />
                  <div className="flex items-center gap-3 text-zinc-600 font-bold text-xs uppercase tracking-widest">
                    <div className="w-8 h-8 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center justify-center text-[11px]">03</div>
                    Production
                  </div>
                </div>
                <div className="flex items-center gap-6 text-zinc-500 text-[11px] font-bold uppercase tracking-widest">
                  <div className="flex items-center gap-2 bg-zinc-950 px-5 py-2.5 rounded-xl border border-zinc-800/50">
                    <Clock className="w-4 h-4 text-zinc-700" />
                    History
                  </div>
                  <span className="text-zinc-800">|</span>
                  <span className="text-zinc-600">System Online</span>
                </div>
              </div>

              <div className="space-y-12 text-left">
                <div className="flex items-center gap-4 text-white font-bold text-xl tracking-tight">
                  <div className="w-10 h-10 rounded-xl bg-brand-green/10 flex items-center justify-center">
                    <Target className="w-5 h-5 text-brand-green" />
                  </div>
                  Core Production Brief
                </div>
                <div className="bg-zinc-950/50 border border-zinc-800/50 rounded-[2rem] p-10 flex items-center gap-6">
                  <div className="w-12 h-12 rounded-xl bg-zinc-900 flex items-center justify-center">
                    <Clapperboard className="w-6 h-6 text-zinc-700" />
                  </div>
                  <span className="text-zinc-500 text-2xl font-medium">Why 99% of people fail to build habits...</span>
                </div>

                <div className="grid md:grid-cols-2 gap-10">
                  <div className="space-y-5">
                    <div className="flex items-center gap-4 text-white font-bold text-lg tracking-tight">
                      <div className="w-10 h-10 rounded-xl bg-brand-green/10 flex items-center justify-center">
                        <Clock className="w-5 h-5 text-brand-green" />
                      </div>
                      Target Duration
                    </div>
                    <div className="bg-zinc-950/50 border border-zinc-800/50 rounded-2xl p-6 flex items-center justify-between">
                      <span className="text-zinc-400 font-medium">10 minutes</span>
                      <ChevronDown className="w-5 h-5 text-zinc-700" />
                    </div>
                  </div>
                  <div className="space-y-5">
                    <div className="flex items-center gap-4 text-white font-bold text-lg tracking-tight">
                      <div className="w-10 h-10 rounded-xl bg-brand-green/10 flex items-center justify-center">
                        <Zap className="w-5 h-5 text-brand-green" />
                      </div>
                      Aesthetic Anchor
                    </div>
                    <div className="bg-zinc-950/50 border border-zinc-800/50 rounded-2xl p-6 flex items-center justify-between">
                      <span className="text-zinc-400 font-medium">cinematic</span>
                      <ChevronDown className="w-5 h-5 text-zinc-700" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Feature Section */}
      <section className="py-48 px-8 relative">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-32">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-900 border border-zinc-800 text-zinc-600 text-[10px] font-bold uppercase tracking-[0.2em] mb-8">
              The Architecture
            </div>
            <h2 className="text-6xl md:text-8xl font-bold mb-10 tracking-tighter text-white leading-tight">
              Autonomous from <br />
              <span className="text-brand-green">Input to Export.</span>
            </h2>
            <p className="text-zinc-500 text-2xl max-w-3xl mx-auto leading-relaxed font-medium">
              Stop managing freelancers. Deploy an agentic system that understands your channel's DNA and executes with superhuman precision.
            </p>
          </div>

          <div className="grid md:grid-cols-12 gap-10">
            {/* Logic-Driven Scripting */}
            <div className="md:col-span-7 bg-brand-card border border-zinc-800/40 rounded-[3rem] p-12 group hover:border-brand-green/30 transition-all duration-500 shadow-2xl">
              <div className="w-16 h-16 rounded-2xl bg-brand-green/10 border border-brand-green/20 flex items-center justify-center mb-10 group-hover:scale-110 transition-transform duration-500">
                <Terminal className="w-8 h-8 text-brand-green" />
              </div>
              <h3 className="text-4xl font-bold mb-8 text-white tracking-tight">Logic-Driven Scripting</h3>
              <p className="text-zinc-500 text-xl leading-relaxed mb-12 font-medium">
                Our agent analyzes viral retention patterns to construct scripts that hook viewers instantly. It doesn't just write—it architects engagement.
              </p>
              <div className="grid grid-cols-2 gap-8">
                <div className="bg-zinc-950/50 border border-zinc-800/50 rounded-3xl p-8">
                  <div className="text-[10px] font-bold text-brand-green uppercase tracking-[0.2em] mb-6">Retention Node A</div>
                  <div className="space-y-3">
                    <div className="h-2 bg-zinc-900 rounded-full w-full" />
                    <div className="h-2 bg-zinc-900 rounded-full w-[80%]" />
                    <div className="h-2 bg-zinc-900 rounded-full w-[60%]" />
                  </div>
                </div>
                <div className="bg-zinc-950/50 border border-zinc-800/50 rounded-3xl p-8 opacity-40">
                  <div className="text-[10px] font-bold text-zinc-700 uppercase tracking-[0.2em] mb-6">Retention Node B</div>
                  <div className="space-y-3">
                    <div className="h-2 bg-zinc-900 rounded-full w-full" />
                    <div className="h-2 bg-zinc-900 rounded-full w-[40%]" />
                  </div>
                </div>
              </div>
            </div>

            {/* Visual Integrity */}
            <div className="md:col-span-5 bg-brand-card border border-zinc-800/40 rounded-[3rem] p-12 group hover:border-brand-green/30 transition-all duration-500 shadow-2xl">
              <div className="w-16 h-16 rounded-2xl bg-brand-green/10 border border-brand-green/20 flex items-center justify-center mb-10 group-hover:scale-110 transition-transform duration-500">
                <Layout className="w-8 h-8 text-brand-green" />
              </div>
              <h3 className="text-4xl font-bold mb-8 text-white tracking-tight">Visual Integrity</h3>
              <p className="text-zinc-500 text-xl leading-relaxed mb-12 font-medium">
                Zero style drift. The agent maintains rigid consistency for characters and environments across every generated frame.
              </p>
              <div className="flex gap-6">
                <div className="flex-1 aspect-square bg-zinc-950 rounded-3xl overflow-hidden border border-zinc-800/50">
                  <img 
                    src="https://picsum.photos/seed/face1/400/400" 
                    alt="Character" 
                    className="w-full h-full object-cover grayscale opacity-40 group-hover:opacity-80 transition-opacity duration-700"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="flex-1 aspect-square bg-zinc-950 rounded-3xl overflow-hidden border border-zinc-800/50 flex items-center justify-center">
                  <div className="w-16 h-16 border-2 border-zinc-900 rounded-full border-t-brand-green animate-spin" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-56 px-8 text-center relative">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] bg-brand-green/10 blur-[200px] rounded-full pointer-events-none" />
        <div className="max-w-5xl mx-auto relative z-10">
          <h2 className="text-7xl md:text-[10rem] font-bold mb-12 tracking-tighter text-white leading-[0.9]">
            Scale your vision to <br />
            <span className="text-brand-green">infinity.</span>
          </h2>
          <p className="text-zinc-500 text-2xl mb-20 max-w-3xl mx-auto leading-relaxed font-medium">
            Join the world's most innovative channels utilizing agentic production to dominate their niche.
          </p>
          <div className="flex flex-wrap justify-center gap-8 mb-16">
            <button 
              onClick={onLaunch}
              className="bg-brand-green hover:bg-brand-green/90 text-black font-bold px-14 py-6 rounded-[2.5rem] transition-all shadow-2xl shadow-brand-green/30 text-xl hover:scale-105 active:scale-95"
            >
              Start Production
            </button>
            <button className="bg-zinc-900/40 hover:bg-zinc-800 border border-zinc-800/50 px-14 py-6 rounded-[2.5rem] font-bold transition-all text-xl text-zinc-400">
              View Pricing
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-32 px-8 border-t border-zinc-900/50 bg-brand-dark">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-16">
            <div className="space-y-8 max-w-md">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-brand-green flex items-center justify-center">
                  <Video className="w-6 h-6 text-black" />
                </div>
                <span className="font-bold text-2xl tracking-tighter text-white">
                  iVideo Pro
                </span>
              </div>
              <p className="text-lg text-zinc-600 leading-relaxed font-medium">
                Empowering the next generation of storytellers with autonomous AI systems.
              </p>
            </div>
            
            <div className="flex flex-wrap gap-16">
              {['Engine', 'Privacy', 'Terms', 'Socials'].map((item) => (
                <a key={item} href="#" className="text-[11px] font-bold uppercase tracking-[0.3em] text-zinc-700 hover:text-white transition-colors">
                  {item}
                </a>
              ))}
            </div>
          </div>
          <div className="mt-32 pt-10 border-t border-zinc-900/50 flex justify-between items-center text-[11px] font-mono font-bold text-zinc-800 uppercase tracking-[0.4em]">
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
