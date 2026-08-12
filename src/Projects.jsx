import React, { useRef, useEffect, useState, useCallback } from "react";

/* ─── Projects Data ─── */
const PROJECTS = [
  {
    id: "waste-to-wallet",
    title: "Waste-to-Wallet",
    category: "FullStack",
    tagline: "Smart waste management & reward tracking platform",
    description:
      "Full-stack waste management platform connecting users and waste collectors through secure authentication, waste submissions, and real-time reward tracking.",
    longDescription:
      "Waste-to-Wallet is a full-stack platform designed to encourage responsible waste disposal by connecting users with waste collectors. The system implements dual-role authentication and authorization, secure RESTful APIs, role-based access control, waste submission workflows, and reward tracking using a scalable client-server architecture.",
    features: [
      "Dual-role authentication for users and waste collectors",
      "Role-based access control (RBAC)",
      "Secure RESTful API architecture",
      "Waste submission and collection workflows",
      "Real-time reward and points tracking",
      "Scalable client-server architecture",
    ],
    tech: ["React.js", "Node.js", "Express.js", "MongoDB", "Tailwind CSS"],
    accent: "#10B981",
    accentGlow: "rgba(16, 185, 129, 0.45)",
    demoUrl: "YOUR_WASTE_TO_WALLET_LIVE_DEMO_URL",
    githubUrl: "https://github.com/ezhil-34/waste-to-wallet-react.js",
    icon: (
      <svg
        viewBox="0 0 24 24"
        className="w-6 h-6"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      >
        <path d="M4 7h16" strokeLinecap="round" />
        <path d="M9 7V4h6v3" strokeLinecap="round" />
        <path d="M6 7l1 13h10l1-13" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M10 11v5M14 11v5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: "enforcesmart",
    title: "EnforceSmart",
    category: "AI & Analytics",
    tagline: "AI-powered parking violation hotspot & congestion intelligence",
    description:
      "Full-stack parking intelligence platform that uses spatial clustering and geolocation analysis to detect violation hotspots and generate risk scores for proactive enforcement.",
    longDescription:
      "EnforceSmart is a full-stack parking-congestion intelligence platform built with React.js and FastAPI. It uses DBSCAN spatial clustering and Haversine-based geolocation analysis to identify parking violation hotspots and generate risk scores. REST APIs power live heatmaps and patrol dispatch recommendations, helping enable proactive enforcement instead of reactive patrolling.",
    features: [
      "DBSCAN-based spatial clustering for violation hotspot detection",
      "Haversine-based geolocation analysis",
      "Risk score generation for parking violation hotspots",
      "REST APIs for real-time intelligence and data delivery",
      "Live heatmap visualization of violation hotspots",
      "Patrol dispatch recommendations for proactive enforcement",
    ],
    tech: ["React.js", "FastAPI", "Python", "DBSCAN", "REST API"],
    accent: "#06B6D4",
    accentGlow: "rgba(6, 182, 212, 0.45)",
    demoUrl: "https://enforcesmart.netlify.app/",
    githubUrl: "https://github.com/ezhil-34/enforce_smart",
    icon: (
      <svg
        viewBox="0 0 24 24"
        className="w-6 h-6"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      >
        <path
          d="M12 21s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12z"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="12" cy="9" r="2.5" />
        <path d="M4 19h5M15 19h5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: "resolveiq",
    title: "ResolveIQ",
    category: "AI / Customer Support",
    tagline: "Emotion-Aware Autonomous Customer Support Engine",
    description:
      "AI-powered customer support platform that understands customer emotion, urgency, churn risk, and autonomously triggers resolution workflows.",
    longDescription:
      "ResolveIQ is an AI-powered autonomous customer support engine designed to move beyond traditional intent-based chatbots. It analyzes customer conversations using emotion, urgency, loyalty, and churn signals, then determines the appropriate resolution strategy. Based on the AI-driven triage decision, ResolveIQ can simulate business actions such as issuing refunds, creating replacement orders, escalating critical cases to senior agents, and generating emotionally calibrated customer responses. An explainability dashboard makes every AI decision transparent by showing detected signals, risk scores, reasoning, and actions taken.",
    features: [
      "AI-powered emotion detection and emotional intensity scoring",
      "Context-aware urgency and criticality assessment",
      "Customer churn and loyalty risk analysis",
      "AI-driven autonomous triage and resolution decisions",
      "Automated refund and compensation workflow simulation",
      "Replacement order and expedited shipping workflow",
      "Intelligent human escalation for high-risk cases",
      "Explainable AI dashboard showing signals, reasoning, and decisions",
      "Emotionally calibrated AI-generated customer responses",
      "Real-time support analytics and resolution activity tracking",
    ],
    tech: [
      "React",
      "TailwindCSS",
      "Claude API",
      "FastAPI",
      "REST APIs",
      "Recharts",
    ],
    accent: "#EF4444",
    accentGlow: "rgba(239, 68, 68, 0.45)",
    demoUrl: "https://flowzint-f45c7.web.app/",
    githubUrl: "https://github.com/ezhil-34/FlowZint",
    icon: (
      <svg
        viewBox="0 0 24 24"
        className="w-6 h-6"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      >
        <path d="M12 3l8 4v5c0 4.5-3.1 7.8-8 9-4.9-1.2-8-4.5-8-9V7l8-4z" />
        <path d="M8 12l2.5 2.5L16 9" />
      </svg>
    ),
  },
  {
    id: "Tekhora",
    title: "Tekhora",
    category: "FullStack",
    tagline: "Production-ready platform for a national-level AI & coding symposium",
    description:
      "Full-stack event management platform featuring user registration, payment integration, REST APIs, database-driven workflows, and responsive UI.",
    longDescription:
      "TEKHORA'26 is the official web platform developed for a national-level AI and coding symposium. The application provides secure user registration, payment integration, RESTful API workflows, database-driven operations, and a responsive frontend. Deployed on Firebase Hosting and used by 600+ people.",
    features: [
      "Secure user registration and event participation workflows",
      "Payment integration for symposium registrations",
      "RESTful API integration for application workflows",
      "Database-driven registration and event management",
      "Responsive UI built for desktop and mobile users",
      "Production deployment using Firebase Hosting",
    ],
    tech: ["React.js", "Node.js", "Express.js", "Tailwind CSS", "Firebase"],
    accent: "#10B981",
    accentGlow: "rgba(16, 185, 129, 0.45)",
    demoUrl: "https://tekhora26.live/",
    githubUrl: "https://github.com/Gojo-Satoru-git/TEKHORA26",
    icon: (
      <svg
        viewBox="0 0 24 24"
        className="w-6 h-6"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      >
        <path d="M4 5h16v14H4z" />
        <path d="M8 9h8M8 13h5" />
        <circle cx="17" cy="17" r="2" />
      </svg>
    ),
  },
  {
    id: "human-digital-twin",
    title: "Human Digital Twin",
    category: "Generative AI / Social Simulation",
    tagline: "High-fidelity AI agents for human behavior simulation",
    description:
      "AI-powered social laboratory that models individual personality, memories, values, and behavior from conversational interviews to simulate and test human responses.",
    longDescription:
      "Human Digital Twin creates participant-specific AI agents from voice interviews using Whisper, LLMs, and BFI-2 personality modeling. A multi-agent architecture combines psychologist, behavioral economist, and sociologist perspectives to build evidence-grounded behavioral profiles for realistic survey and social simulation experiments.",
    features: [
      "Voice-based adaptive interviews with Whisper speech-to-text",
      "BFI-2 personality modeling and behavioral trait inference",
      "Multi-agent expert reflection for psychological and social analysis",
      "Memory, values, relationships, and life-event extraction",
      "Evidence-grounded human behavior simulation and survey testing",
    ],
    tech: ["Python", "LLMs", "Whisper", "BFI-2", "Multi-Agent AI", "NLP"],
    accent: "#8B5CF6",
    accentGlow: "rgba(139, 92, 246, 0.45)",
    demoUrl: "",
    githubUrl: "",
    icon: (
      <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="12" cy="8" r="4" />
        <path d="M4 21c0-4.4 3.6-8 8-8s8 3.6 8 8" />
        <path d="M16 3.5a3 3 0 0 1 0 9" />
      </svg>
    ),
  },
];

/* ─── Scroll Reveal Hook ─── */
function useScrollReveal(threshold = 0.15) {
  const ref = useRef(null);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setRevealed(true);
          observer.unobserve(el);
        }
      },
      { threshold }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  return { ref, revealed };
}

/* ─── Animated Glass Project Detail Modal ─── */
function ProjectModal({ project, onClose }) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "unset";
    };
  }, [onClose]);

  if (!project) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/80 backdrop-blur-md transition-opacity duration-300 animate-fadeIn"
        onClick={onClose}
      />

      {/* Modal Dialog Glass Card */}
      <div
        className="relative z-10 w-full max-w-2xl rounded-3xl border border-white/25 bg-[#140b08]/90 p-6 sm:p-8 backdrop-blur-2xl shadow-2xl transition-all duration-300 transform scale-100 animate-scaleUp overflow-hidden"
        style={{
          boxShadow: `0 25px 70px -15px ${project.accentGlow}, 0 0 0 1px ${project.accent}40 inset`,
        }}
      >
        {/* Specular glass reflection line */}
        <div className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-white/10 to-transparent rounded-t-3xl" />

        {/* Ambient background glow inside modal */}
        <div
          className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full blur-3xl opacity-40"
          style={{ background: project.accent }}
        />

        {/* Header */}
        <div className="relative flex items-start justify-between gap-4 mb-6">
          <div className="flex items-center gap-4">

            <div>
              <span className="inline-block font-mono text-[11px] font-semibold tracking-widest text-white/60 uppercase bg-white/5 px-2.5 py-1 rounded-md border border-white/10 mb-1">
                {project.category}
              </span>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                {project.title}
              </h3>
            </div>
          </div>

          {/* Close button */}
          <button
            onClick={onClose}
            className="rounded-full p-2.5 border border-white/15 bg-white/5 text-white/60 hover:text-white hover:bg-white/15 hover:border-white/30 transition-all duration-200"
            aria-label="Close Modal"
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M18 6 6 18M6 6l12 12" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>

        {/* Tagline */}
        <p className="relative text-sm sm:text-base font-medium text-[#e8601f] mb-4">
          {project.tagline}
        </p>

        {/* Detailed Explanation */}
        <div className="relative mb-6">
          <h4 className="text-xs font-mono font-semibold uppercase tracking-wider text-white/40 mb-2">
            Overview & Architecture
          </h4>
          <p className="text-sm sm:text-base text-white/75 leading-relaxed bg-white/[0.03] p-4 rounded-xl border border-white/5">
            {project.longDescription}
          </p>
        </div>

        {/* Key Features */}
        <div className="relative mb-6">
          <h4 className="text-xs font-mono font-semibold uppercase tracking-wider text-white/40 mb-3">
            Key Features
          </h4>
          <div className="grid gap-2.5 sm:grid-cols-2">
            {project.features.map((feature, idx) => (
              <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-white/80">
                <span
                  className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full text-[10px] font-bold"
                  style={{ background: `${project.accent}30`, color: project.accent }}
                >
                  ✓
                </span>
                <span>{feature}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Tech Stack */}
        <div className="relative mb-8">
          <h4 className="text-xs font-mono font-semibold uppercase tracking-wider text-white/40 mb-3">
            Technologies Used
          </h4>
          <div className="flex flex-wrap gap-2">
            {project.tech.map((tech) => (
              <span
                key={tech}
                className="text-xs font-mono px-3 py-1.5 rounded-lg border border-white/10 bg-white/5 text-white/80"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Action Buttons: Demo & GitHub */}
        <div className="relative flex flex-col sm:flex-row gap-3 border-t border-white/10 pt-6">
          <a
            href={project.demoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 flex items-center justify-center gap-2 rounded-xl py-3 px-5 font-semibold text-sm text-white transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] shadow-lg group"
            style={{
              background: `linear-gradient(135deg, ${project.accent}, #e8601f)`,
              boxShadow: `0 8px 25px ${project.accentGlow}`,
            }}
          >
            <span>Demo</span>
            <svg className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M7 17 17 7M7 7h10v10" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>

          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 flex items-center justify-center gap-2 rounded-xl py-3 px-5 font-semibold text-sm text-white/90 bg-white/5 border border-white/15 backdrop-blur-md hover:bg-white/15 hover:border-white/30 transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] group"
          >
            <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
              <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
            </svg>
            <span>GitHub</span>
          </a>
        </div>
      </div>
    </div>
  );
}

/* ─── Main 3D Rotating Top-to-Bottom Glass Projects Section ─── */
export default function Projects() {
  const { ref: headingRef, revealed: headingRevealed } = useScrollReveal(0.2);
  const [selectedProject, setSelectedProject] = useState(null);

  // Rotation angle state (degrees)
  const [rotationAngle, setRotationAngle] = useState(0);
  const [isStageHovered, setIsStageHovered] = useState(false);
  const [isAutoRotateEnabled, setIsAutoRotateEnabled] = useState(true);
  const [dragOffset, setDragOffset] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  const rotationRef = useRef(0);
  const targetRotationRef = useRef(0);
  const isStageHoveredRef = useRef(false);
  const isAutoRotateEnabledRef = useRef(true);
  const isDraggingRef = useRef(false);
  const dragStartX = useRef(0);

  const totalCards = PROJECTS.length;
  const angleStep = 360 / totalCards;

  // Continuous 60 FPS Render & Lerp Loop for smooth card centering
  useEffect(() => {
    let animId;
    let lastTime = performance.now();

    const renderLoop = (now) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      if (
        isAutoRotateEnabledRef.current &&
        !isStageHoveredRef.current &&
        !isDraggingRef.current &&
        !selectedProject
      ) {
        // Increment target angle for continuous auto-rotation
        targetRotationRef.current += dt * 16;
      }

      // Smooth lerp interpolation towards target angle (snaps target card right to center)
      const diff = targetRotationRef.current - rotationRef.current;
      if (Math.abs(diff) > 0.01) {
        rotationRef.current += diff * 0.12;
      } else {
        rotationRef.current = targetRotationRef.current;
      }

      setRotationAngle(rotationRef.current);
      animId = requestAnimationFrame(renderLoop);
    };

    animId = requestAnimationFrame(renderLoop);
    return () => cancelAnimationFrame(animId);
  }, [selectedProject]);

  const toggleAutoRotate = () => {
    const nextState = !isAutoRotateEnabled;
    setIsAutoRotateEnabled(nextState);
    isAutoRotateEnabledRef.current = nextState;
    if (!nextState) {
      // Snap to nearest card center when switching to manual mode
      const nearestIndex = Math.round(-rotationRef.current / angleStep);
      targetRotationRef.current = -nearestIndex * angleStep;
    }
  };

  // Compute active card index based on target rotation angle
  const activeIndex =
    ((Math.round(-targetRotationRef.current / angleStep) % totalCards) + totalCards) % totalCards;

  // Navigation handlers — snap target card to front center
  const handlePrev = useCallback(() => {
    const currentIndex = Math.round(-targetRotationRef.current / angleStep);
    targetRotationRef.current = -(currentIndex - 1) * angleStep;
  }, [angleStep]);

  const handleNext = useCallback(() => {
    const currentIndex = Math.round(-targetRotationRef.current / angleStep);
    targetRotationRef.current = -(currentIndex + 1) * angleStep;
  }, [angleStep]);

  const jumpToIndex = (index) => {
    const currentRot = targetRotationRef.current;
    const currentIdx = Math.round(-currentRot / angleStep);

    // Find shortest rotational direction to target index
    let diff = (index - (currentIdx % totalCards) + totalCards) % totalCards;
    if (diff > totalCards / 2) diff -= totalCards;

    targetRotationRef.current = (currentIdx + diff) * -angleStep;
  };

  // Drag / Touch gestures
  const handleDragStart = (clientX) => {
    isDraggingRef.current = true;
    setIsDragging(true);
    dragStartX.current = clientX;
  };

  const handleDragMove = (clientX) => {
    if (!isDraggingRef.current) return;
    const diff = clientX - dragStartX.current;
    setDragOffset(diff);
  };

  const handleDragEnd = () => {
    if (!isDraggingRef.current) return;
    isDraggingRef.current = false;
    setIsDragging(false);

    if (dragOffset < -40) {
      handleNext();
    } else if (dragOffset > 40) {
      handlePrev();
    } else {
      // Snap back to current target center
      const nearestIndex = Math.round((-targetRotationRef.current - (dragOffset / 350) * angleStep) / angleStep);
      targetRotationRef.current = -nearestIndex * angleStep;
    }
    setDragOffset(0);
  };

  return (
    <section
      id="projects"
      className="relative min-h-screen w-full bg-[#0c0705] px-4 py-24 text-[#f3ece3] sm:px-8 md:px-12 overflow-hidden select-none"
    >
      {/* Background ambient lighting */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_30%_40%,rgba(232,96,31,0.1),transparent_60%)]" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_70%_70%,rgba(139,92,246,0.08),transparent_60%)]" />

      {/* Decorative code icons */}
      <div className="pointer-events-none absolute top-20 right-10 text-[#e8601f]/10 text-8xl font-mono font-bold animate-float-slow select-none">
        {"</>"}
      </div>
      <div className="pointer-events-none absolute bottom-24 left-10 text-[#e8601f]/8 text-6xl font-mono font-bold animate-float select-none" style={{ animationDelay: "2s" }}>
        {"{ 3D }"}
      </div>

      <div className="mx-auto max-w-7xl">
        {/* Section Heading */}
        <div
          ref={headingRef}
          className={`reveal-on-scroll reveal-fade-up ${headingRevealed ? "revealed" : ""} text-center mb-10 md:mb-14`}
        >
          <span className="inline-block font-mono text-xs font-semibold tracking-[0.2em] text-[#e8601f] uppercase bg-[#e8601f]/10 px-3.5 py-1.5 rounded-lg mb-4 border border-[#e8601f]/20">
            Interactive Portfolio
          </span>
          <h2 className="text-3xl font-extrabold sm:text-5xl lg:text-6xl tracking-tight">
            Featured <span className="text-shimmer">3D Projects</span>
          </h2>
          <p className="mt-4 max-w-xl mx-auto text-white/55 text-sm sm:text-base leading-relaxed">
            Cards continuously rotate in a top-to-bottom 3D cascading wave. Hover over the stage to pause rotation and explore specs.
          </p>

          {/* Centered animated underline */}
          <div className="relative mt-6 h-[2px] w-36 mx-auto">
            <div
              className="h-full bg-gradient-to-r from-transparent via-[#e8601f] to-transparent rounded-full"
              style={{
                width: headingRevealed ? "100%" : "0%",
                transition: "width 1s cubic-bezier(0.16, 1, 0.3, 1) 0.3s",
              }}
            />
          </div>
        </div>

        {/* ─── TOP-TO-BOTTOM 3D CASCADING GLASS CAROUSEL STAGE ─── */}
        <div
          className="relative w-full max-w-6xl mx-auto h-[440px] sm:h-[480px] flex items-center justify-center perspective-[1000px] overflow-visible"
          onMouseEnter={() => {
            isStageHoveredRef.current = true;
            setIsStageHovered(true);
          }}
          onMouseLeave={() => {
            isStageHoveredRef.current = false;
            setIsStageHovered(false);
            handleDragEnd();
          }}
          onMouseDown={(e) => handleDragStart(e.clientX)}
          onMouseMove={(e) => handleDragMove(e.clientX)}
          onMouseUp={handleDragEnd}
          onTouchStart={(e) => handleDragStart(e.touches[0].clientX)}
          onTouchMove={(e) => handleDragMove(e.touches[0].clientX)}
          onTouchEnd={handleDragEnd}
        >
          {/* Active spotlight backdrop glow */}
          <div
            className="pointer-events-none absolute h-64 w-96 rounded-full blur-[110px] transition-all duration-700 opacity-60 z-0"
            style={{
              background: PROJECTS[((activeIndex % totalCards) + totalCards) % totalCards].accentGlow,
              top: "50%",
              left: "50%",
              transform: "translate(-50%, -50%)",
            }}
          />

          {/* 3D Stage Container */}
          <div className="relative w-full h-full flex items-center justify-center preserve-3d">
            {PROJECTS.map((project, index) => {
              // Calculate card angle in 3D carousel
              const baseAngle = index * angleStep;
              const dragDeg = (dragOffset / 350) * angleStep;
              const currentCardAngle = (baseAngle + rotationAngle + dragDeg) % 360;

              // Normalize relative angle to [-180, 180]
              let relAngle = currentCardAngle;
              if (relAngle > 180) relAngle -= 360;
              if (relAngle < -180) relAngle += 360;

              const absAngle = Math.abs(relAngle);
              const rad = (relAngle * Math.PI) / 180;

              // Horizontal spread across screen width
              const horizontalSpread = typeof window !== "undefined" && window.innerWidth < 640 ? 260 : 400;
              const translateX = Math.sin(rad) * horizontalSpread;

              // TOP-TO-BOTTOM Vertical Cascading Wave Offset
              // Cards flow dynamically from top to bottom across the 3D arc!
              const translateY = Math.sin(rad * 0.8) * 70 + (relAngle / 180) * 50;

              // 3D Depth transform
              const translateZ = Math.cos(rad) * 200 - 200;
              const rotateY = relAngle * 0.5;
              const rotateX = -relAngle * 0.08; // Gentle 3D inclination

              // Front card identification
              const isFront = absAngle < 35;
              const scale = Math.max(0.72, 1 - absAngle / 300);
              const opacity = Math.max(0.45, 1 - absAngle / 220);
              const zIndex = Math.round(100 - absAngle);

              return (
                <div
                  key={project.id}
                  onClick={() => {
                    if (isFront) {
                      setSelectedProject(project);
                    } else {
                      jumpToIndex(index);
                    }
                  }}
                  className="absolute w-[310px] sm:w-[410px] md:w-[450px] h-[210px] sm:h-[230px] rounded-3xl p-1 cursor-pointer transition-all duration-300 preserve-3d"
                  style={{
                    transform: `translateX(${translateX}px) translateY(${translateY}px) translateZ(${translateZ}px) rotateY(${rotateY}deg) rotateX(${rotateX}deg) scale(${scale})`,
                    opacity: opacity,
                    zIndex: zIndex,
                    backfaceVisibility: "hidden",
                  }}
                >
                  {/* Transparent Glass Card Outer Container */}
                  <div
                    className={`relative w-full h-full rounded-3xl border p-5 flex flex-col justify-between overflow-hidden backdrop-blur-xl transition-all duration-500 ${isFront
                      ? "bg-[#1c100a]/50 border-white/40 shadow-2xl scale-[1.02]"
                      : "bg-[#180e0a]/25 border-white/15 hover:border-white/30"
                      }`}
                    style={{
                      boxShadow: isFront
                        ? `0 20px 50px -10px ${project.accentGlow}, 0 0 0 1px ${project.accent}50 inset`
                        : "0 10px 30px rgba(0,0,0,0.5)",
                    }}
                  >
                    {/* Glass Specular Reflection Line */}
                    <div className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-white/15 via-white/5 to-transparent rounded-t-3xl" />

                    {/* Top Row: Icon + Category + Arrow */}
                    <div className="flex items-center justify-between relative z-10">
                      <div className="flex items-center gap-3">
                        <div
                          className="w-10 h-10 rounded-xl flex items-center justify-center border border-white/20 shadow-md transition-transform duration-300"
                          style={{
                            background: `${project.accent}25`,
                            color: project.accent,
                            boxShadow: isFront ? `0 0 20px ${project.accentGlow}` : "none",
                          }}
                        >
                          {project.icon}
                        </div>
                        <div>
                          <span className="font-mono text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-md border border-white/10 bg-white/5 text-white/70">
                            {project.category}
                          </span>
                          <h3 className="text-base sm:text-lg font-extrabold text-white tracking-tight mt-0.5">
                            {project.title}
                          </h3>
                        </div>
                      </div>

                      <div className="w-8 h-8 rounded-full flex items-center justify-center border border-white/15 bg-white/5 text-white/60 hover:text-white transition-all">
                        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M7 17 17 7M7 7h10v10" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </div>
                    </div>

                    {/* Middle: Short Description */}
                    <div className="relative z-10 my-1">
                      <p
                        className="text-xs font-medium mb-1 line-clamp-1"
                        style={{ color: project.accent }}
                      >
                        {project.tagline}
                      </p>
                      <p className="text-xs text-white/65 line-clamp-2 leading-relaxed">
                        {project.description}
                      </p>
                    </div>

                    {/* Bottom Row: Tech Stack Pills + Action Hint */}
                    <div className="flex items-center justify-between relative z-10 pt-2 border-t border-white/10">
                      <div className="flex flex-wrap gap-1.5">
                        {project.tech.slice(0, 4).map((tech) => (
                          <span
                            key={tech}
                            className="text-[10px] font-mono px-2 py-0.5 rounded border border-white/10 bg-white/5 text-white/75"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      <span className="text-[11px] font-semibold text-[#e8601f] hover:underline flex items-center gap-1">
                        {isFront ? "Explore Specs ➔" : "Rotate ➔"}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* ─── CAROUSEL CONTROLS ─── */}
        <div className="mt-6 flex flex-col items-center gap-5">
          <div className="flex items-center gap-4">
            {/* Previous Button */}
            <button
              onClick={handlePrev}
              className="p-3 rounded-full border border-white/15 bg-white/5 text-white/80 hover:text-white hover:bg-white/15 hover:border-white/30 backdrop-blur-md transition-all duration-300 hover:scale-110 active:scale-95 shadow-lg"
              aria-label="Previous Project"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="m15 18-6-6 6-6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>

            {/* Pagination Indicators / Dots */}
            <div className="flex items-center gap-2.5 px-4 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-md">
              {PROJECTS.map((p, idx) => {
                const isSelected = ((activeIndex % totalCards) + totalCards) % totalCards === idx;
                return (
                  <button
                    key={p.id}
                    onClick={() => jumpToIndex(idx)}
                    className={`h-2.5 rounded-full transition-all duration-300 ${isSelected
                      ? "w-8 bg-[#e8601f] shadow-[0_0_12px_rgba(232,96,31,0.8)]"
                      : "w-2.5 bg-white/30 hover:bg-white/60"
                      }`}
                    aria-label={`Go to project ${idx + 1}`}
                  />
                );
              })}
            </div>

            {/* Next Button */}
            <button
              onClick={handleNext}
              className="p-3 rounded-full border border-white/15 bg-white/5 text-white/80 hover:text-white hover:bg-white/15 hover:border-white/30 backdrop-blur-md transition-all duration-300 hover:scale-110 active:scale-95 shadow-lg"
              aria-label="Next Project"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="m9 18 6-6-6-6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>

          {/* Stop / Resume Auto-Rotate Toggle Button for Manual Operation */}
          <button
            onClick={toggleAutoRotate}
            className={`flex items-center gap-2.5 text-xs font-mono px-4 py-2 rounded-full border transition-all duration-300 backdrop-blur-md shadow-md active:scale-95 cursor-pointer ${isAutoRotateEnabled
              ? "border-[#e8601f]/50 bg-[#e8601f]/15 text-[#e8601f] hover:bg-[#e8601f]/25 shadow-orange-950/40"
              : "border-white/20 bg-white/10 text-white hover:bg-white/20 hover:border-white/40 shadow-black/50"
              }`}
            title={isAutoRotateEnabled ? "Click to stop auto-rotate and operate manually" : "Click to resume 3D auto-rotate"}
          >
            <span
              className={`w-2 h-2 rounded-full ${!isAutoRotateEnabled
                ? "bg-white/40"
                : isStageHovered
                  ? "bg-amber-400"
                  : "bg-[#e8601f] animate-ping"
                }`}
            />
            <span>
              {!isAutoRotateEnabled
                ? "▶ Auto-Rotate"
                : isStageHovered
                  ? "⏸ Auto-Rotate "
                  : "⏸ Stop Auto-Rotate "}
            </span>
          </button>
        </div>
      </div>

      {/* ─── Animated Detail Modal ─── */}
      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </section>
  );
}
