import React, { useState, useEffect } from "react";
import { useTheme } from "./ThemeContext";
import { Sun, Moon, Menu, X, ArrowUpRight } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

const NAV_ITEMS = [
  { label: "Home", href: "#home" },
  { label: "Work", href: "#work" },
  { label: "Skills", href: "#skills" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Contact", href: "#contact" }
];

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("Home");

  useEffect(() => {
    const handleScroll = () => {
      // Background blur transition on scroll
      setScrolled(window.scrollY > 20);

      // Track active section for indicator line
      const scrollPos = window.scrollY + 120;
      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.href.slice(1));
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(item.label);
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string, label: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const targetId = href.slice(1);
    const element = document.getElementById(targetId);
    if (element) {
      const offset = 80; // Nav header space
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
      setActiveSection(label);
    }
  };

  return (
    <header
      id="navbar"
      className={`fixed top-0 left-0 w-full z-40 transition-all duration-300 ${
        scrolled
          ? "py-3 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md shadow-sm border-b border-slate-200/50 dark:border-slate-800/50"
          : "py-5 bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo / Brand Name */}
        <a
          href="#home"
          onClick={(e) => handleNavClick(e, "#home", "Home")}
          className="flex items-center gap-2 group cursor-pointer"
        >
          <div className="w-9 h-9 flex items-center justify-center bg-indigo-600 dark:bg-violet-600 text-white rounded-lg font-mono font-bold text-sm tracking-widest shadow-md shadow-indigo-500/10 group-hover:scale-105 transition-transform duration-200">
            P
          </div>
          <div>
            <span className="font-sans font-semibold text-base tracking-tight text-slate-900 dark:text-neutral-50">
              Professional Work
            </span>
            <span className="block text-[10px] font-mono leading-none text-slate-500 dark:text-slate-400 group-hover:text-indigo-600 dark:group-hover:text-violet-400 transition-colors">
              PORTFOLIO Website
            </span>
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-1">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={(e) => handleNavClick(e, item.href, item.label)}
              className={`relative px-4 py-2 font-sans font-medium text-sm transition-colors duration-200 cursor-pointer ${
                activeSection === item.label
                  ? "text-indigo-600 dark:text-violet-400"
                  : "text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-neutral-50"
              }`}
            >
              {item.label}
              {activeSection === item.label && (
                <motion.div
                  layoutId="activeNavIndicator"
                  className="absolute bottom-0 left-4 right-4 h-[2px] bg-indigo-600 dark:bg-violet-500 rounded-full"
                  transition={{ type: "spring", stiffness: 350, damping: 30 }}
                />
              )}
            </a>
          ))}
        </nav>

        {/* Action Controls: Theme toggle + Hire Button */}
        <div className="hidden md:flex items-center gap-4">
          {/* Dark Mode Toggle */}
          <button
            id="theme-toggle-btn"
            onClick={toggleTheme}
            className="w-10 h-10 flex items-center justify-center bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-full hover:bg-slate-200 dark:hover:bg-slate-700 hover:text-slate-900 dark:hover:text-white transition-all duration-200 cursor-pointer"
            aria-label="Toggle Mode"
          >
            {theme === "dark" ? (
              <motion.div initial={{ rotate: 90 }} animate={{ rotate: 0 }} key="sun">
                <Sun className="w-5 h-5 text-amber-500" />
              </motion.div>
            ) : (
              <motion.div initial={{ rotate: -90 }} animate={{ rotate: 0 }} key="moon">
                <Moon className="w-5 h-5 text-indigo-600" />
              </motion.div>
            )}
          </button>

          {/* Contact Fast-link CTA */}
          <a
            href="#contact"
            onClick={(e) => handleNavClick(e, "#contact", "Contact")}
            className="px-4 py-2 bg-indigo-600 dark:bg-violet-600 text-white font-sans font-medium text-xs rounded-full hover:bg-indigo-700 dark:hover:bg-violet-700 shadow-sm flex items-center gap-1.5 transition-all cursor-pointer"
          >
            Hire Project Expert
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Mobile menu trigger */}
        <div className="flex items-center gap-3 md:hidden">
          {/* Dark mode toggle icon mobile */}
          <button
            id="theme-toggle-mobile"
            onClick={toggleTheme}
            className="w-9 h-9 flex items-center justify-center bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-full hover:bg-slate-200 cursor-pointer"
          >
            {theme === "dark" ? <Sun className="w-4.5 h-4.5 text-amber-500" /> : <Moon className="w-4.5 h-4.5 text-indigo-600" />}
          </button>

          <button
            id="mobile-menu-trigger"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="w-9 h-9 flex items-center justify-center bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-lg hover:bg-slate-200 cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Panel */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            id="mobile-nav-panel"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="md:hidden border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900"
          >
            <div className="flex flex-col px-6 pt-2 pb-6 gap-2">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href, item.label)}
                  className={`py-3 font-sans font-medium text-sm border-b border-slate-100 dark:border-slate-800/50 cursor-pointer ${
                    activeSection === item.label ? "text-indigo-600 dark:text-violet-400 font-semibold" : "text-slate-600 dark:text-slate-400"
                  }`}
                >
                  {item.label}
                </a>
              ))}
              <a
                href="#contact"
                onClick={(e) => handleNavClick(e, "#contact", "Contact")}
                className="mt-3 w-full py-2.5 bg-indigo-600 dark:bg-violet-600 text-white font-sans text-center text-sm font-medium rounded-lg flex items-center justify-center gap-1 cursor-pointer"
              >
                Hire Project Expert
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
