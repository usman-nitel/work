import { useTheme } from "./ThemeContext";
import { ArrowDown, Code2, Globe, Sparkles, Terminal } from "lucide-react";
import { motion } from "motion/react";

export default function HeroSection() {
  const { theme } = useTheme();

  const handleScrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = el.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      window.scrollTo({
        top: elementPosition - offset,
        behavior: "smooth"
      });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center pt-24 overflow-hidden"
    >
      {/* Background Image with double gradient blend for flawless transition to solid theme color */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center brightness-90 saturate-[0.85] dark:brightness-50 dark:saturate-[0.7]"
        style={{
          backgroundImage: "url('/src/assets/images/portfolio_hero_bg_1779652382240.png')",
        }}
      />
      
      {/* Linear Gradient overlays (fades the photo into solid light background or solid dark background) */}
      <div className="absolute inset-0 bg-gradient-to-b from-slate-100/50 via-slate-50/80 to-slate-50 dark:from-slate-950/30 dark:via-slate-950/80 dark:to-slate-950 z-1 pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-r from-slate-50/90 via-slate-50/60 to-transparent dark:from-slate-950/90 dark:via-slate-950/40 dark:to-transparent z-1 pointer-events-none hidden lg:block" />

      {/* Main Content wrapper */}
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10 w-full py-12">
        
        {/* Left Column: Heading, intro paragraph, list highlights, CTAs */}
        <div className="lg:col-span-7 flex flex-col justify-center">
          {/* Status micro-chip */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex items-center gap-2 px-3 py-1 bg-indigo-50 dark:bg-violet-950/60 border border-indigo-100 dark:border-violet-900/40 text-indigo-700 dark:text-violet-350 rounded-full w-fit mb-6 text-xs font-mono font-medium"
          >
            <Sparkles className="w-3.5 h-3.5 animate-pulse" />
            Available for Senior Technical Roles & Consulting
          </motion.div>

          {/* Core Taglines with premium font weights */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-sans font-bold text-4xl sm:text-5xl lg:text-6.5xl tracking-tight text-slate-900 dark:text-neutral-50 leading-tight mb-6"
          >
            Crafting High-Performance{" "}
            <span className="text-indigo-600 dark:text-violet-400 bg-gradient-to-r from-indigo-600 to-violet-500 dark:from-violet-400 dark:to-indigo-300 bg-clip-text text-transparent">
              Distributed Systems
            </span>{" "}
            & AI Interfaces
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="font-sans text-lg text-slate-600 dark:text-slate-300 mb-8 max-w-xl leading-relaxed"
          >
            I am a full-stack architect specializing in high-throughput observability dashboards, container networking tools, and secure Gemini integrations that optimize enterprise operations.
          </motion.p>

          {/* Bullet points of capabilities with nice status grids */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10 text-sm font-sans"
          >
            <div className="flex items-center gap-3 text-slate-700 dark:text-slate-350">
              <div className="w-8 h-8 rounded-lg bg-indigo-500/10 flex items-center justify-center text-indigo-600 dark:text-violet-400">
                <Terminal className="w-4.5 h-4.5" />
              </div>
              <span>Robust Full-Stack Express Architecture</span>
            </div>
            <div className="flex items-center gap-3 text-slate-700 dark:text-slate-350">
              <div className="w-8 h-8 rounded-lg bg-indigo-500/10 flex items-center justify-center text-indigo-600 dark:text-violet-400">
                <Code2 className="w-4.5 h-4.5" />
              </div>
              <span>D3 Telemetry & Real-Time Canvas</span>
            </div>
            <div className="flex items-center gap-3 text-slate-700 dark:text-slate-350">
              <div className="w-8 h-8 rounded-lg bg-indigo-500/10 flex items-center justify-center text-indigo-600 dark:text-violet-400">
                <Sparkles className="w-4.5 h-4.5" />
              </div>
              <span>Secured Multi-Modal AI Agents</span>
            </div>
            <div className="flex items-center gap-3 text-slate-700 dark:text-slate-350">
              <div className="w-8 h-8 rounded-lg bg-indigo-500/10 flex items-center justify-center text-indigo-600 dark:text-violet-400">
                <Globe className="w-4.5 h-4.5" />
              </div>
              <span>Strict Performance & Spam Prevention</span>
            </div>
          </motion.div>

          {/* Call to Actions */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-wrap items-center gap-4"
          >
            <button
              onClick={() => handleScrollTo("work")}
              className="px-6 py-3.5 bg-indigo-600 dark:bg-violet-600 text-white font-sans font-semibold text-sm rounded-lg hover:bg-indigo-700 dark:hover:bg-violet-700 shadow-lg shadow-indigo-600/10 dark:shadow-violet-600/10 flex items-center gap-2 cursor-pointer group"
            >
              Explore Project Case Studies
              <span className="group-hover:translate-y-0.5 transition-transform duration-250">↓</span>
            </button>
            <button
              onClick={() => handleScrollTo("contact")}
              className="px-6 py-3.5 bg-transparent border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-neutral-50 font-sans font-semibold text-sm rounded-lg hover:bg-slate-100 dark:hover:bg-slate-900 transition-all cursor-pointer"
            >
              Request Consultation
            </button>
          </motion.div>
        </div>

        {/* Right Column: Hero Visual Metrics Card (Bento style grid component) */}
        <div className="lg:col-span-5 flex justify-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="w-full max-w-md bg-white/70 dark:bg-slate-900/60 backdrop-blur-md rounded-2xl border border-slate-200/50 dark:border-slate-800/50 p-6 shadow-xl relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/10 rounded-full blur-3xl -z-10" />
            <div className="absolute bottom-0 left-0 w-32 h-32 bg-violet-500/10 rounded-full blur-3xl -z-10" />

            <div className="flex items-center gap-4 mb-6 pb-6 border-b border-slate-100 dark:border-slate-800">
              <div className="relative">
                <img
                  src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200"
                  alt="Professional Architect Profile"
                  className="w-16 h-16 rounded-full object-cover border-2 border-indigo-600 dark:border-violet-400"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute bottom-0 right-0 w-4 h-4 bg-emerald-500 rounded-full border-2 border-white dark:border-slate-900 flex items-center justify-center animate-pulse" />
              </div>
              <div>
                <h3 className="font-sans font-bold text-lg text-slate-900 dark:text-neutral-50 leading-tight">
                  Alex Mercer
                </h3>
                <p className="text-xs font-mono text-slate-500 dark:text-slate-400 mt-0.5">
                  Full-Stack Systems Engineer
                </p>
                <p className="text-[10px] font-mono text-indigo-600 dark:text-violet-400 mt-0.5">
                  San Francisco, CA / Remotely Active
                </p>
              </div>
            </div>

            {/* Micro Stats Grid */}
            <div className="grid grid-cols-2 gap-4 font-sans mb-6">
              <div className="p-4 bg-slate-50 dark:bg-slate-950/40 rounded-xl border border-slate-100/50 dark:border-slate-800/40">
                <p className="text-2xl font-bold text-indigo-600 dark:text-violet-400">8+ Years</p>
                <p className="text-[10px] text-slate-500 dark:text-slate-400 uppercase tracking-widest font-semibold mt-1">Professional Exp</p>
              </div>
              <div className="p-4 bg-slate-50 dark:bg-slate-950/40 rounded-xl border border-slate-100/50 dark:border-slate-800/40">
                <p className="text-2xl font-bold text-slate-900 dark:text-neutral-50">15+</p>
                <p className="text-[10px] text-slate-500 dark:text-slate-400 uppercase tracking-widest font-semibold mt-1">SaaS Launchpads</p>
              </div>
            </div>

            {/* Quick terminal block */}
            <div className="bg-slate-950 text-slate-300 font-mono text-xs p-4 rounded-xl border border-slate-800 leading-relaxed shadow-inner">
              <p className="text-emerald-400">$ yarn global status</p>
              <p className="text-slate-400 mt-1">● system_uptime: 99.982%</p>
              <p className="text-slate-400 mt-0.5">● sandbox_compilation: complete</p>
              <p className="text-violet-400 mt-1">&gt; ready for deployments</p>
            </div>
          </motion.div>
        </div>

      </div>

      {/* Bounce-down floating visual cue */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 hidden md:block group cursor-pointer" onClick={() => handleScrollTo("work")}>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
          className="flex flex-col items-center gap-1.5 text-xs font-mono text-slate-400 dark:text-slate-500 hover:text-slate-950 dark:hover:text-neutral-50 transition-colors"
        >
          <span>LEARN MORE & WORK</span>
          <ArrowDown className="w-4 h-4" />
        </motion.div>
      </div>
    </section>
  );
}
