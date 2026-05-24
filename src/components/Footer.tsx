import React from "react";
import { Github, Linkedin, Twitter, Download, ArrowUp, Code2 } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDownloadResume = () => {
    // Elegant formatted text Resume CV that downloads locally instantly and reliably
    const resumeText = `=====================================================
ALEX MERCER - FULL-STACK SYSTEMS ARCHITECT & DEVELOPER
=====================================================
Email: contact@alexmercer.io | Web: alexmercer.io
Location: San Francisco, CA (Available Remotely)

EXPERIENCE SUMMARY
------------------
Over 8 years of robust production experience architecture, building and delivering 
enterprise-level full-stack web applications, real-time telemetry observability platforms,
and secured AI agent gateways. Deep experience in high-throughput data visualizers.

TECHNICAL COMPETENCE GRID
---------------------------
* Frontend: React 19, TypeScript, Tailwind CSS v4, D3.js, Framer Motion, HTML5 Canvas API
* Backend: Node.js, Express, Server-Sent Events (SSE), API Protection, Sanitization Filter
* Infrastructure: Kubernetes, Docker Containerization, CI/CD Helm Chart generation, Redis

CORE SYSTEM CASE STUDIES DELIVERED
----------------------------------
1. PulseMetrics Observability Hub (Lead Full-Stack Observability Architect)
   - Architected browser canvas D3.js matrix aggregating over 120,000,000 events daily.
   - Refactored rendering memory leaks, securing stable 60 FPS under intensive payloads.
   - Reduced alert notifications propagation lag to under 15ms.

2. Intellecta Workspace Synthesis Block (Senior AI Engineer)
   - Developed express multi-modal indexing pipelines with Gemini 1.5 APIs.
   - Decreased enterprise intelligence reports production duration limits by over 85%.

3. NovaCloud Container topology designer (Infrastructure Platform Engineer)
   - Built interactive node topology interface generating synced Kubernetes schemas.
   - Reduced operational onboarding overhead inside junior devops layers by over 92%.

EDUCATION AND LICENSES
----------------------
* B.S. in Computer Science - University of California, Berkeley
* Certified Kubernetes Administrator (CKA, CNCF ID: 290-345-121)

=====================================================
Downloaded from Alex Mercer's Interactive Portfolio - 2026.
=====================================================`;

    const blob = new Blob([resumeText], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "Alex_Mercer_CV_Resume.txt";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleFooterLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    const element = document.getElementById(targetId);
    if (element) {
      window.scrollTo({
        top: element.offsetTop - 80,
        behavior: "smooth"
      });
    }
  };

  return (
    <footer id="footer" className="bg-slate-900 border-t border-slate-800 text-slate-400 py-16 transition-colors font-sans">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Upper footer bento block */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 pb-12 border-b border-slate-800">
          
          {/* Col 1: Brand Info */}
          <div className="col-span-1 md:col-span-1.5 space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center text-white font-mono font-bold text-xs tracking-wider">
                M
              </div>
              <span className="font-sans font-bold text-neutral-50 tracking-tight text-base">
                Alex Mercer
              </span>
            </div>
            <p className="text-sm text-slate-500 leading-relaxed max-w-xs">
              Full-Stack observability engineer setting standards, creating real-time visual grids, and crafting secure spam-resistant interfaces.
            </p>
          </div>

          {/* Col 2: Navigation Map */}
          <div>
            <h4 className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#94a3b8] mb-4">
              System Map
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a href="#home" onClick={(e) => handleFooterLinkClick(e, "home")} className="hover:text-neutral-100 transition-colors">Home Landing</a>
              </li>
              <li>
                <a href="#work" onClick={(e) => handleFooterLinkClick(e, "work")} className="hover:text-neutral-100 transition-colors">Case Studies</a>
              </li>
              <li>
                <a href="#skills" onClick={(e) => handleFooterLinkClick(e, "skills")} className="hover:text-neutral-100 transition-colors">Technical Stack</a>
              </li>
              <li>
                <a href="#testimonials" onClick={(e) => handleFooterLinkClick(e, "testimonials")} className="hover:text-neutral-100 transition-colors">Recommendations</a>
              </li>
            </ul>
          </div>

          {/* Col 3: Resource Documents */}
          <div>
            <h4 className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#94a3b8] mb-4">
              Resource Vault
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                {/* Downloadable Resume Footer link requested */}
                <button
                  onClick={handleDownloadResume}
                  className="hover:text-neutral-100 hover:underline transition-all flex items-center gap-1.5 text-left cursor-pointer text-indigo-400 font-semibold"
                >
                  <Download className="w-3.5 h-3.5" />
                  Download Curriculum Vitae (CV)
                </button>
              </li>
              <li>
                <span className="text-slate-500 text-xs">Formatted: Text CV (.txt)</span>
              </li>
              <li>
                <span className="text-slate-500 text-xs">Compatibility: Markdown parsed</span>
              </li>
            </ul>
          </div>

          {/* Col 4: Social Accounts Index */}
          <div>
            <h4 className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#94a3b8] mb-4">
              Dispersed Ports
            </h4>
            <div className="flex items-center gap-3">
              <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-slate-800 hover:bg-slate-705 flex items-center justify-center text-slate-300 hover:text-white transition-all">
                <Github className="w-4 h-4" />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-slate-800 hover:bg-slate-705 flex items-center justify-center text-slate-300 hover:text-white transition-all">
                <Linkedin className="w-4 h-4" />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-slate-800 hover:bg-slate-705 flex items-center justify-center text-slate-300 hover:text-white transition-all">
                <Twitter className="w-4 h-4" />
              </a>
            </div>
            <p className="text-[11px] text-slate-500 mt-4 leading-relaxed font-mono">
              Encryption Keys: SHA-256 Verified
            </p>
          </div>

        </div>

        {/* Lower footer copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-550 font-mono">
          <p>&copy; {currentYear} Alex Mercer. All licensing parameters active.</p>
          
          {/* Scroll block top navigation */}
          <button
            onClick={handleScrollToTop}
            className="flex items-center gap-1.5 hover:text-neutral-200 transition-colors uppercase font-bold tracking-widest cursor-pointer group"
          >
            <span>Retreat to Top</span>
            <ArrowUp className="w-4 h-4 transform group-hover:-translate-y-0.5 transition-transform" />
          </button>
        </div>

      </div>
    </footer>
  );
}
