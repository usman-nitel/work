import { Project, Testimonial } from "./types";

export const PROJECT_CATEGORIES = ["All", "Full-Stack", "AI Integrations", "Data Viz", "DevOps"];

export const PROJECTS: Project[] = [
  {
    id: "pulsemetrics",
    title: "PulseMetrics Engine",
    subtitle: "Real-time Distributed System Analytics Platform",
    category: "Data Viz",
    summary: "A high-throughput observability dashboard aggregating telemetry across multi-region Kubernetes nodes with millisecond accuracy.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800",
    tags: ["React 19", "D3.js", "Express", "SSE", "TypeScript"],
    caseStudy: {
      challenge: "Aggregating and rendering over 120 million telemetry points daily with near-zero UI delay. The previous system crashed browsers under heavy real-time WebSockets payloads, resulting in stalled charts and poor operational reaction speeds during infrastructure surges.",
      solution: "Engineered an in-browser canvas-rendering grid backed by buffered Server-Sent Events (SSE) and strict debounce intervals. Migrated from heavy SVG rendering elements to pure dynamic D3 downsampling algorithms that group logs before drawing them on the canvas.",
      results: [
        "Eliminated application-layer memory leaks, maintaining standard 60 FPS rendering under multi-megabyte payloads.",
        "Created custom interactive drag-and-zoom dashboards that allow engineers to focus instantly on single-second node surges.",
        "Refactored memory utilization patterns to save up to 70% in browser Heap size."
      ],
      metrics: [
        { label: "Rendering Performance", value: "60 FPS Stable" },
        { label: "Daily Log Events Aggregated", value: "120M+" },
        { label: "Alert Notification Lag", value: "<15ms" }
      ],
      timeline: "6 Months",
      role: "Lead Full-Stack Observability Architect"
    },
    demoUrl: "#",
    githubUrl: "#"
  },
  {
    id: "intellecta",
    title: "Intellecta Core Workspace",
    subtitle: "Enterprise Documents Synthesis Powered by Gemini API",
    category: "AI Integrations",
    summary: "A secure workspace dashboard combining Gemini intelligence to automate bulk reports processing and build interactive graph taxonomies.",
    image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=800",
    tags: ["Gemini 1.5", "React", "Tailwind 4", "Graph Vis", "Node.js"],
    caseStudy: {
      challenge: "Processing disjointed, multi-format PDFs, slides, and spreadsheet sheets containing domain-specific terminology. Standard word processors failed to correlate concepts seamlessly, leaving intelligence teams with highly fragmented overviews.",
      solution: "Designed a multi-modal Express pipeline processing raw files through Gemini 1.5 Flash. Transformed model JSON outputs into an interactive graph visual cluster (built with custom React canvas systems), enabling researchers to explore connections visually.",
      results: [
        "Allowed analysts to synthesize quarterly reports in 10 minutes rather than 4-5 working days.",
        "Built intelligent citation-mapping nodes linking graph claims directly back to page numbers in original source files.",
        "Saved 85% in operational synthesis delays across pilot enterprise integration."
      ],
      metrics: [
        { label: "Time-to-Report Savings", value: "85%" },
        { label: "Accuracy Evaluation Core", value: "98.4%" },
        { label: "Total Files Processed", value: "50k+" }
      ],
      timeline: "4 Months",
      role: "Senior AI Engineer"
    },
    demoUrl: "#",
    githubUrl: "#"
  },
  {
    id: "novacloud",
    title: "NovaCloud Fabric",
    subtitle: "Canvas-Driven Container Deployment Designer",
    category: "DevOps",
    summary: "Visual node-based topology designer allowing engineers to drag, connect, and deploy Kubernetes clusters with direct schema syncing.",
    image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&q=80&w=800",
    tags: ["React-Flow", "TypeScript", "Docker CPL", "REST", "Tailwind"],
    caseStudy: {
      challenge: "Complex infrastructure templates (YAML configuration files spanning 10,000+ lines) led to high deployment failure rates and configuration drift across developers unfamiliar with deep Kubernetes structures.",
      solution: "Developed an interactive web workspace mapping Kubernetes nodes (pods, services, ingress) into a clear visual canvas network. Changes on the node graph are automatically synced back into secure, linted Helm charts server-side.",
      results: [
        "Completely eliminated syntax-related deployment failures across junior developer teams.",
        "Reduced cloud-architecture exploration and training onboarding overhead from 4 weeks to 2 days.",
        "Enabled multi-user visual reviews of cloud topology within the active browser window."
      ],
      metrics: [
        { label: "Deployment Error Rate", value: "0.0%" },
        { label: "Onboarding Efficiency", value: "+92%" },
        { label: "Average Setup Speed", value: "<3 mins" }
      ],
      timeline: "5 Months",
      role: "Infrastructure Platform Engineer"
    },
    demoUrl: "#",
    githubUrl: "#"
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "t1",
    name: "Dr. Sarah Jenkins",
    role: "Director of Platform Infrastructure",
    company: "Symantec Corp",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150",
    content: "The PulseMetrics platform changed our incident management overnight. We had persistent screen-freezing issues during surges, but the canvas render engine he built handles million-row event buffers like they are absolutely nothing. Standard-setting frontend expertise.",
    rating: 5
  },
  {
    id: "t2",
    name: "Michael Chen",
    role: "VP of Product Development",
    company: "Omni Intelligence",
    avatar: "https://images.unsplash.com/photo-1547038573-ac804c30adaf?auto=format&fit=crop&q=80&w=150",
    content: "The Gemini-powered graph system designed for our research workflow is a true game-changer. Concept links that used to take our analysts days to cluster manually are now mapped in seconds with a high-fidelity visual interface. A truly outstanding full-stack AI implementation.",
    rating: 5
  },
  {
    id: "t3",
    name: "Elena Rostova",
    role: "Core Infrastructure Architect",
    company: "ScaleGrid.io",
    avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=150",
    content: "NovaCloud has fully resolved our team's Kubernetes configuration fatigue. By shifting container configurations to standard visual schemas, deployments have dropped in complexity from painful command-line sprints to visual layout reviews. Spotless architecture.",
    rating: 5
  }
];

export const TECHNICAL_SKILLS = [
  { category: "Frontend", items: ["React 19", "TypeScript", "Tailwind CSS v4", "D3.js / Visualization", "Framer Motion", "Canvas API"] },
  { category: "Backend & Systems", items: ["Node.js / Express", "Server-Sent Events", "REST & GraphQL", "Secure Sanitization", "Kubernetes / Docker", "Redis Caching"] },
  { category: "AI & Optimization", items: ["Gemini API Integration", "Structured Output Formats", "Observability Pipelines", "Large-scale Telemetry", "SEO & Web Vitals"] }
];
