import { useState, useEffect, useRef } from "react";
import { TESTIMONIALS } from "../data";
import { ChevronLeft, ChevronRight, Play, Pause, Quote, Star, MessageSquare } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function TestimonialCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const autoplayTimer = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (isPlaying) {
      autoplayTimer.current = setInterval(() => {
        handleNext();
      }, 5000); // Shift slider every 5 seconds
    } else {
      if (autoplayTimer.current) {
        clearInterval(autoplayTimer.current);
      }
    }

    return () => {
      if (autoplayTimer.current) clearInterval(autoplayTimer.current);
    };
  }, [isPlaying, activeIndex]);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? TESTIMONIALS.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === TESTIMONIALS.length - 1 ? 0 : prev + 1));
  };

  const handleDotClick = (index: number) => {
    setActiveIndex(index);
  };

  const togglePlayPause = () => {
    setIsPlaying(!isPlaying);
  };

  const current = TESTIMONIALS[activeIndex];

  return (
    <section id="testimonials" className="py-24 bg-white dark:bg-slate-900 transition-colors duration-300 relative overflow-hidden">
      {/* Decorative vector background meshes */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-72 h-72 bg-indigo-500/5 dark:bg-violet-500/5 rounded-full blur-3xl -z-1" />
      <div className="absolute top-1/3 right-0 w-80 h-80 bg-violet-500/5 dark:bg-indigo-500/5 rounded-full blur-3xl -z-1" />

      <div className="max-w-5xl mx-auto px-6">
        
        {/* Header Titles */}
        <div className="text-center max-w-2xl mx-auto mb-16 relative">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-indigo-50 dark:bg-violet-950/50 border border-indigo-150 dark:border-violet-900/40 text-indigo-700 dark:text-violet-350 text-xs font-mono rounded-full mb-4">
            <MessageSquare className="w-3.5 h-3.5" />
            PARTNER TESTIMONIALS
          </div>
          <h2 className="font-sans font-bold text-3xl sm:text-4.25xl text-slate-900 dark:text-neutral-50 tracking-tight leading-tight">
            Endorsements & Legacy Feedback
          </h2>
          <p className="font-sans text-slate-600 dark:text-slate-400 mt-4 leading-relaxed">
            What directors, engineering leads, and technology product partners say about our technical deployment metrics and problem-solving framework.
          </p>
        </div>

        {/* Carousel Slide Container */}
        <div className="relative bg-slate-50 dark:bg-slate-950/50 border border-slate-200/50 dark:border-slate-800/50 rounded-2xl p-8 sm:p-12 shadow-md mb-8">
          
          {/* Quote decorative visual */}
          <div className="absolute top-6 right-8 text-indigo-200 dark:text-violet-950 pointer-events-none">
            <Quote className="w-16 h-16 sm:w-24 h-24 stroke-[1.5]" />
          </div>

          <div className="relative z-10">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.35 }}
                className="flex flex-col grid-cols-1 md:grid font-sans"
              >
                
                {/* Score Stars */}
                <div className="flex items-center gap-1 mb-6">
                  {Array.from({ length: current.rating }).map((_, idx) => (
                    <Star key={idx} className="w-5 h-5 fill-amber-400 text-amber-400 stroke-1" />
                  ))}
                </div>

                {/* Review Text */}
                <blockquote className="text-lg sm:text-xl text-slate-700 dark:text-slate-300 font-medium leading-relaxed italic mb-8">
                  &ldquo;{current.content}&rdquo;
                </blockquote>

                {/* Sender card details */}
                <div className="flex items-center gap-4 mt-auto">
                  <img
                    src={current.avatar}
                    alt={current.name}
                    referrerPolicy="no-referrer"
                    className="w-14 h-14 rounded-full object-cover border-2 border-slate-200 dark:border-slate-800"
                  />
                  <div>
                    <h4 className="font-sans font-bold text-base text-slate-900 dark:text-neutral-50 leading-tight">
                      {current.name}
                    </h4>
                    <p className="text-xs font-mono text-slate-500 dark:text-slate-400 mt-1">
                      {current.role} &mdash; <span className="text-indigo-650 dark:text-violet-400 font-semibold">{current.company}</span>
                    </p>
                  </div>
                </div>

              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Active controls & play/pause buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6 px-4">
          
          {/* Autoplay Play/Pause feedback label */}
          <div className="flex items-center gap-3">
            <button
              onClick={togglePlayPause}
              className="w-9 h-9 flex items-center justify-center rounded-lg bg-slate-100 dark:bg-slate-850 hover:bg-slate-200 dark:hover:bg-slate-800 border border-slate-200/40 dark:border-slate-800/40 text-slate-600 dark:text-slate-400 cursor-pointer"
              title={isPlaying ? "Pause Slideshow" : "Play Slideshow"}
            >
              {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 text-emerald-500 fill-emerald-500" />}
            </button>
            <span className="text-xs font-mono text-slate-400 dark:text-slate-550">
              {isPlaying ? "Autoplay Running (5s Loop)" : "Autoplay Halted"}
            </span>
          </div>

          {/* Central Dots Indicators */}
          <div className="flex items-center gap-2">
            {TESTIMONIALS.map((_, idx) => (
              <button
                key={idx}
                onClick={() => handleDotClick(idx)}
                className={`transition-all duration-300 h-2 rounded-full cursor-pointer ${
                  activeIndex === idx
                    ? "w-8 bg-indigo-600 dark:bg-violet-500"
                    : "w-2 bg-slate-205 dark:bg-slate-800 hover:bg-slate-300"
                }`}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>

          {/* Previous / Next Actions Buttons */}
          <div className="flex items-center gap-2">
            <button
              id="testimonial-prev-btn"
              onClick={handlePrev}
              className="w-10 h-10 flex items-center justify-center rounded-full bg-slate-50 dark:bg-slate-950 hover:bg-slate-100 dark:hover:bg-slate-850 border border-slate-200/80 dark:border-slate-800/80 text-slate-650 dark:text-slate-350 cursor-pointer hover:border-slate-300 dark:hover:border-slate-700 hover:scale-102 transition-all"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              id="testimonial-next-btn"
              onClick={handleNext}
              className="w-10 h-10 flex items-center justify-center rounded-full bg-slate-50 dark:bg-slate-950 hover:bg-slate-100 dark:hover:bg-slate-850 border border-slate-200/80 dark:border-slate-800/80 text-slate-655 dark:text-slate-350 cursor-pointer hover:border-slate-300 dark:hover:border-slate-700 hover:scale-102 transition-all"
              aria-label="Next testimonial"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

        </div>

      </div>
    </section>
  );
}
