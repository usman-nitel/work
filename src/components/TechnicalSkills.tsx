import { TECHNICAL_SKILLS } from "../data";
import { Terminal, Shield, Sparkles, BookOpen } from "lucide-react";

export default function TechnicalSkills() {
  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "Frontend":
        return <Terminal className="w-5 h-5 text-indigo-500" />;
      case "Backend & Systems":
        return <Shield className="w-5 h-5 text-indigo-505" />;
      case "AI & Optimization":
        return <Sparkles className="w-5 h-5 text-violet-500" />;
      default:
        return <BookOpen className="w-5 h-5 text-indigo-500" />;
    }
  };

  return (
    <section id="skills" className="py-24 bg-slate-100 dark:bg-slate-950/60 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header Title */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-indigo-50 dark:bg-violet-950/50 border border-indigo-150 dark:border-violet-900/40 text-indigo-700 dark:text-violet-350 text-xs font-mono rounded-full mb-4">
            <Terminal className="w-3.5 h-3.5" />
            CORE STACK ARCHITECTURE
          </div>
          <h2 className="font-sans font-bold text-3xl sm:text-4.25xl text-slate-900 dark:text-neutral-50 tracking-tight leading-tight">
            Engineering & Strategy Competencies
          </h2>
          <p className="font-sans text-slate-605 dark:text-slate-400 mt-4 leading-relaxed">
            High-fidelity technical competencies centered on strict clean-code principles, runtime performance, and secure, spam-resistant data pipelines.
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TECHNICAL_SKILLS.map((set, idx) => (
            <div
              key={idx}
              className="bg-white dark:bg-slate-900 border border-slate-205/60 dark:border-slate-800/60 rounded-2xl p-8 shadow-xs hover:shadow-md hover:border-slate-300 dark:hover:border-slate-750 transition-all group relative flex flex-col justify-between"
            >
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-indigo-500 to-violet-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-t-2xl" />

              <div>
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-xl bg-slate-50 dark:bg-slate-950 flex items-center justify-center border border-slate-200/50 dark:border-slate-800/60 group-hover:scale-105 transition-transform">
                    {getCategoryIcon(set.category)}
                  </div>
                  <h3 className="font-sans font-bold text-lg text-slate-900 dark:text-neutral-50">
                    {set.category}
                  </h3>
                </div>

                <ul className="space-y-3.5">
                  {set.items.map((skill, sIdx) => (
                    <li key={sIdx} className="flex items-center gap-3 text-slate-655 dark:text-slate-350 text-sm font-sans font-medium">
                      <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 dark:bg-violet-500 group-hover:scale-125 transition-transform" />
                      <span>{skill}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Status Indicator at the bottom */}
              <div className="mt-8 pt-4 border-t border-slate-100 dark:border-slate-850 flex items-center justify-between text-[11px] font-mono text-slate-400 dark:text-slate-500">
                <span>VERIFIED PRODUCTION EXP</span>
                <span className="text-indigo-600 dark:text-violet-400">100%</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
