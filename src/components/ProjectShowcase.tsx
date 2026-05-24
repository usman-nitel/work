import { useState } from "react";
import { PROJECTS, PROJECT_CATEGORIES } from "../data";
import { Project } from "../types";
import { Calendar, User, ArrowRight, X, Clock, Award, ShieldCheck, Cpu } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function ProjectShowcase() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [activeCaseStudy, setActiveCaseStudy] = useState<Project | null>(null);

  const filteredProjects = PROJECTS.filter((project) =>
    selectedCategory === "All" ? true : project.category === selectedCategory
  );

  return (
    <section id="work" className="py-24 bg-slate-50 dark:bg-slate-950 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Title */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-indigo-50 dark:bg-violet-950/50 border border-indigo-150 dark:border-violet-900/40 text-indigo-700 dark:text-violet-350 text-xs font-mono rounded-full mb-4">
            <Cpu className="w-3.5 h-3.5" />
            VETTED SYSTEM IMPLEMENTATIONS
          </div>
          <h2 className="font-sans font-bold text-3xl sm:text-4.5xl text-slate-900 dark:text-neutral-50 tracking-tight leading-tight">
            Case Studies & Project Archives
          </h2>
          <p className="font-sans text-slate-600 dark:text-slate-400 mt-4 leading-relaxed">
            Explorations of real-world corporate systems addressing production bottlenecks, telemetry aggregation delays, and modern AI pipelines.
          </p>
        </div>

        {/* Category Filters Toggle */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {PROJECT_CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 font-sans font-semibold text-xs rounded-full transition-all cursor-pointer ${
                selectedCategory === cat
                  ? "bg-indigo-600 dark:bg-violet-600 text-white shadow-md shadow-indigo-600/10 dark:shadow-violet-600/10"
                  : "bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-850"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Projects Cards Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                layout
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                key={project.id}
                className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200/60 dark:border-slate-850/60 overflow-hidden shadow-sm hover:shadow-lg hover:border-slate-300 dark:hover:border-slate-800 transition-all group flex flex-col h-full"
              >
                {/* Project Card Image */}
                <div className="relative aspect-[16/10] overflow-hidden bg-slate-100 dark:bg-slate-950 border-b border-slate-100 dark:border-slate-800/80">
                  <img
                    src={project.image}
                    alt={project.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3 px-2 py-1 bg-slate-950/80 text-white font-mono text-[10px] rounded backdrop-blur-xs flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-indigo-505" />
                    {project.category}
                  </div>
                </div>

                {/* Card description details */}
                <div className="p-6 flex flex-col flex-grow">
                  <h3 className="font-sans font-bold text-xl text-slate-900 dark:text-neutral-50 mb-1 leading-tight group-hover:text-indigo-600 dark:group-hover:text-violet-400 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-xs font-sans text-slate-505 dark:text-slate-450 mb-4 font-medium italic animate-pulse">
                    {project.subtitle}
                  </p>
                  
                  <p className="font-sans text-slate-660 dark:text-slate-350 text-sm leading-relaxed mb-6 flex-grow">
                    {project.summary}
                  </p>

                  {/* Skills lists on card footer */}
                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {project.tags.slice(0, 3).map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 bg-slate-150 dark:bg-slate-950 text-slate-600 dark:text-slate-400 font-mono text-[10px] rounded-md font-semibold"
                      >
                        {tag}
                      </span>
                    ))}
                    {project.tags.length > 3 && (
                      <span className="px-2.5 py-1 bg-slate-150 dark:bg-slate-950 text-slate-500 dark:text-slate-500 font-mono text-[10px] rounded-md">
                        +{project.tags.length - 3} more
                      </span>
                    )}
                  </div>

                  {/* View case study CTA */}
                  <button
                    onClick={() => setActiveCaseStudy(project)}
                    className="w-full py-3 bg-slate-50 dark:bg-slate-950 text-slate-950 dark:text-neutral-50 font-sans font-bold text-xs rounded-lg group-hover:bg-indigo-600 group-hover:text-white dark:group-hover:bg-violet-600 transition-all flex items-center justify-center gap-2 cursor-pointer shadow-inner"
                  >
                    View Interactive Case Study
                    <ArrowRight className="w-3.5 h-3.5 transform group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Detailed Case Study Overlay Modal Dialog Container */}
        <AnimatePresence>
          {activeCaseStudy && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
              {/* Dark backdrop element */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setActiveCaseStudy(null)}
                className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm"
              />

              {/* Modal Box Container */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 30 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 30 }}
                transition={{ type: "spring", duration: 0.5 }}
                className="w-full max-w-4xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-2xl relative overflow-hidden flex flex-col max-h-[90vh]"
              >
                {/* Modal Header */}
                <div className="px-6 py-5 border-b border-slate-200/60 dark:border-slate-800/60 flex items-center justify-between bg-slate-50/40 dark:bg-slate-950/30">
                  <div>
                    <span className="text-[10px] font-mono font-bold tracking-widest text-indigo-600 dark:text-violet-400 uppercase">
                      SYSTEM CASE STUDY
                    </span>
                    <h3 className="font-sans font-bold text-xl sm:text-2xl text-slate-900 dark:text-neutral-50 leading-tight">
                      {activeCaseStudy.title}
                    </h3>
                  </div>
                  <button
                    onClick={() => setActiveCaseStudy(null)}
                    className="w-9 h-9 flex items-center justify-center rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-neutral-50 transition-colors cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Scrollable Content Pane */}
                <div className="p-6 sm:p-8 overflow-y-auto flex-grow space-y-8">
                  {/* Hero Image Showcase in Case Study */}
                  <div className="w-full h-64 overflow-hidden rounded-xl bg-slate-100 dark:bg-slate-950 relative border border-slate-200 dark:border-slate-800">
                    <img
                      src={activeCaseStudy.image}
                      alt={activeCaseStudy.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover animate-fade-in"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 to-transparent" />
                    <div className="absolute bottom-5 left-6 text-white max-w-xl">
                      <p className="text-xs font-mono text-indigo-400 font-semibold mb-1">
                        {activeCaseStudy.subtitle}
                      </p>
                      <h4 className="font-sans font-bold text-lg sm:text-xl">
                        Technical Execution & Core Infrastructure
                      </h4>
                    </div>
                  </div>

                  {/* High-Impact Stat Metrics Cards Grid */}
                  <motion.div 
                    variants={{
                      hidden: { opacity: 0 },
                      show: {
                        opacity: 1,
                        transition: {
                          staggerChildren: 0.1,
                          delayChildren: 0.2
                        }
                      }
                    }}
                    initial="hidden"
                    animate="show"
                    className="grid grid-cols-1 sm:grid-cols-3 gap-4"
                  >
                    {activeCaseStudy.caseStudy.metrics.map((metric, idx) => (
                      <motion.div
                        key={idx}
                        variants={{
                          hidden: { opacity: 0, y: 15, scale: 0.9 },
                          show: { 
                            opacity: 1, 
                            y: 0, 
                            scale: 1,
                            transition: { type: "spring", stiffness: 180, damping: 15 } 
                          }
                        }}
                        className="p-4 bg-indigo-50/30 dark:bg-violet-950/20 border border-indigo-100/50 dark:border-violet-900/20 rounded-xl hover:scale-[1.02] hover:shadow-md transition-transform duration-300"
                      >
                        <span className="block text-2xl font-bold text-indigo-600 dark:text-violet-400">
                          {metric.value}
                        </span>
                        <span className="block text-xs font-mono text-slate-500 dark:text-slate-400 mt-1 uppercase font-semibold">
                          {metric.label}
                        </span>
                      </motion.div>
                    ))}
                  </motion.div>

                  {/* Metadata Specs Bar (Role, Timeline, Tech stack) */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 py-4 border-y border-slate-200/50 dark:border-slate-800/50 text-sm font-sans">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full bg-slate-100 dark:bg-slate-950 flex items-center justify-center text-slate-500">
                        <User className="w-4.5 h-4.5 text-indigo-500" />
                      </div>
                      <div>
                        <span className="block text-slate-400 text-xs text-slate-500">My Role</span>
                        <span className="font-semibold text-slate-900 dark:text-slate-200">{activeCaseStudy.caseStudy.role}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full bg-slate-100 dark:bg-slate-950 flex items-center justify-center text-slate-500">
                        <Clock className="w-4.5 h-4.5 text-indigo-500" />
                      </div>
                      <div>
                        <span className="block text-slate-400 text-xs text-slate-500">Timeline Duration</span>
                        <span className="font-semibold text-slate-900 dark:text-slate-200">{activeCaseStudy.caseStudy.timeline}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full bg-slate-100 dark:bg-slate-950 flex items-center justify-center text-slate-500">
                        <Award className="w-4.5 h-4.5 text-indigo-500" />
                      </div>
                      <div>
                        <span className="block text-slate-400 text-xs text-slate-500">Tech Stack Used</span>
                        <span className="font-semibold text-xs text-indigo-600 dark:text-violet-400 truncate max-w-xs block">
                          {activeCaseStudy.tags.join(" • ")}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Technical Breakdown: Challenge, Solution, Deliverables */}
                  <div className="space-y-6 font-sans">
                    <div>
                      <h4 className="flex items-center gap-2 text-base font-bold text-slate-900 dark:text-neutral-50 mb-2">
                        <span className="w-1.5 h-4.5 bg-red-500 rounded-sm" />
                        The Technical Challenge
                      </h4>
                      <p className="text-slate-600 dark:text-slate-350 text-sm leading-relaxed whitespace-pre-line pl-3.5">
                        {activeCaseStudy.caseStudy.challenge}
                      </p>
                    </div>

                    <div>
                      <h4 className="flex items-center gap-2 text-base font-bold text-slate-900 dark:text-neutral-50 mb-2">
                        <span className="w-1.5 h-4.5 bg-indigo-500 rounded-sm" />
                        Our Solution Engineering
                      </h4>
                      <p className="text-slate-600 dark:text-slate-350 text-sm leading-relaxed whitespace-pre-line pl-3.5">
                        {activeCaseStudy.caseStudy.solution}
                      </p>
                    </div>

                    <div>
                      <h4 className="flex items-center gap-2 text-base font-bold text-slate-900 dark:text-neutral-50 mb-2">
                        <span className="w-1.5 h-4.5 bg-emerald-500 rounded-sm" />
                        Key Accomplishments & Quantified Results
                      </h4>
                      <ul className="space-y-2.5 pl-3.5 mt-3">
                        {activeCaseStudy.caseStudy.results.map((benefit, idx) => (
                          <li key={idx} className="flex gap-2.5 text-sm text-slate-600 dark:text-slate-350">
                            <ShieldCheck className="w-4.5 h-4.5 text-emerald-500 shrink-0 mt-0.5" />
                            <span>{benefit}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                {/* Modal Footer Controls */}
                <div className="px-6 py-4 border-t border-slate-200/50 dark:border-slate-800/50 bg-slate-50 dark:bg-slate-950/30 flex items-center justify-end gap-3">
                  <button
                    onClick={() => setActiveCaseStudy(null)}
                    className="px-4 py-2 bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-semibold text-xs rounded-lg hover:bg-slate-300 dark:hover:bg-slate-700 transition-colors cursor-pointer"
                  >
                    Close Case Study Catalog
                  </button>
                  <a
                    href="#contact"
                    onClick={(e) => {
                      e.preventDefault();
                      setActiveCaseStudy(null);
                      const contactSection = document.getElementById("contact");
                      if (contactSection) {
                        window.scrollTo({
                          top: contactSection.offsetTop - 80,
                          behavior: "smooth"
                        });
                      }
                    }}
                    className="px-4 py-2 bg-indigo-600 dark:bg-violet-600 text-white font-semibold text-xs rounded-lg hover:bg-indigo-700 dark:hover:bg-violet-700 transition-colors flex items-center gap-1 cursor-pointer"
                  >
                    Consult Integration
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
