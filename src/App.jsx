import React, { useEffect, useState } from "react";

function useMount() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    const id = requestAnimationFrame(() => setMounted(true));
    return () => cancelAnimationFrame(id);
  }, []);
  return mounted;
}

const NAV_ITEMS = [
  {
    id: "Home",
    label: "Home",
    icon: (
      <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
        <polyline points="9 22 9 12 15 12 15 22" />
      </svg>
    ),
  },
  {
    id: "About",
    label: "About",
    icon: (
      <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
        <circle cx="12" cy="7" r="4" />
      </svg>
    ),
  },
  {
    id: "Experience",
    label: "Experience",
    icon: (
      <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="m22 2-7 20-4-9-9-4Z" />
        <path d="M22 2 11 13" />
      </svg>
    ),
  },
  {
    id: "Connect",
    label: "Connect",
    icon: (
      <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.38a2 2 0 0 0-.73-2.73l-.15-.1a2 2 0 0 1-1-1.72v-.51a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z" />
        <circle cx="12" cy="12" r="3" />
      </svg>
    ),
  },
];

function Badge({ children, className = "", style = {} }) {
  return (
    <div
      className={`absolute flex items-center justify-center rounded-xl shadow-lg bg-white/90 p-2.5 animate-float ${className}`}
      style={{
        ...style,
        left: "50%",
        top: "50%",
        marginLeft: "-24px",
        marginTop: "-24px",
      }}
    >
      {children}
    </div>
  );
}

function HtmlIcon() {
  return (
    <svg viewBox="0 0 40 40" className="w-6 h-6">
      <path d="M6 4h28l-2.5 27L20 35l-11.5-4L6 4z" fill="#E44D26" />
      <path d="M20 6.5V32.7l9.3-2.6L31.3 6.5H20z" fill="#F16529" />
      <path d="M20 16h-6.2l.4 4.5H20v4l-5.7-1.6-.4-4.2h4V16zm0-7.3H11l.3 3.8H20V8.7z" fill="#EBEBEB" />
      <path d="M20 24.4v4.2l5.7-1.5.6-6.6H20v3.9h4.3l-.3 3z" fill="#fff" />
    </svg>
  );
}

function CssIcon() {
  return (
    <svg viewBox="0 0 40 40" className="w-6 h-6">
      <path d="M6 4h28l-2.5 27L20 35l-11.5-4L6 4z" fill="#264DE4" />
      <path d="M20 6.5V32.7l9.3-2.6L31.3 6.5H20z" fill="#2965F1" />
      <path d="M20 16.3h6.2l.3-3.8H20V8.7h10.6l-.1 1.4-1 11.6H20v-5.4z" fill="#EBEBEB" />
      <path d="M20 24.6l-4.7-1.3-.3-3.5h-3.8l.6 6.7 7.9 2.2.3-.1v-4z" fill="#EBEBEB" />
      <path d="M25.9 19.5l-.5 5.4-4.7 1.3v4l7.9-2.2.9-9.9H20v3.9z" fill="#fff" />
      <path d="M20 8.7v3.8h-9.6l-.3-3.8H20z" fill="#fff" />
    </svg>
  );
}

function JsIcon() {
  return (
    <svg viewBox="0 0 40 40" className="w-6 h-6">
      <rect x="4" y="4" width="32" height="32" rx="4" fill="#F0DB4F" />
      <path d="M21.6 26.6c.6 1 1.4 1.8 2.9 1.8 1.2 0 2-.6 2-1.4 0-1-.8-1.3-2.2-1.9l-.8-.3c-2.2-.9-3.6-2.1-3.6-4.6 0-2.3 1.7-4 4.4-4 1.9 0 3.3.7 4.3 2.4l-2.3 1.5c-.5-.9-1-1.3-1.9-1.3-.9 0-1.4.5-1.4 1.3 0 .9.5 1.2 1.8 1.8l.8.3c2.6 1.1 4 2.3 4 4.9 0 2.8-2.2 4.3-5.1 4.3-2.9 0-4.7-1.3-5.6-3l2.7-1.4z" fill="#323330" />
      <path d="M13.4 26.7c.5.8 1 1.5 2 1.5 1 0 1.6-.4 1.6-1.9v-10.6h2.9v10.7c0 2.9-1.7 4.3-4.2 4.3-2.2 0-3.6-1.1-4.2-2.5l1.9-1.5z" fill="#323330" />
    </svg>
  );
}

function NodeIcon() {
  return (
    <svg viewBox="0 0 40 40" className="w-6 h-6">
      <path d="M20 3.5 34.6 12v16L20 36.5 5.4 28V12L20 3.5z" fill="#333" />
      <path d="M20 3.5 34.6 12v16L20 36.5V3.5z" fill="#111" opacity=".25" />
      <path d="M23.7 15.6c-3.6-1.7-8-.9-8 2.6 0 2.4 2.3 3.1 4.5 3.4 2.3.3 3.1.6 3.1 1.5 0 1-1 1.6-2.5 1.6-1.9 0-2.7-.8-3.2-1.7l-2.5 1.4c.9 1.9 2.9 3.1 5.6 3.1 3 0 5.4-1.5 5.4-4.3 0-2.6-2.1-3.4-4.6-3.7-2.1-.3-3-.5-3-1.4 0-.8.8-1.3 2-1.3 1.4 0 2.1.5 2.6 1.4l2.6-1.6z" fill="#83CD29" />
    </svg>
  );
}

function FigmaIcon() {
  return (
    <svg viewBox="0 0 40 40" className="w-6 h-6">
      <path d="M15 4h5v8h-5a4 4 0 1 1 0-8z" fill="#F24E1E" />
      <path d="M20 4h5a4 4 0 1 1 0 8h-5V4z" fill="#FF7262" />
      <path d="M20 12h5a4 4 0 1 1 0 8h-5v-8z" fill="#A259FF" />
      <path d="M15 12h5v8h-5a4 4 0 1 1 0-8z" fill="#1ABCFE" />
      <path d="M15 20a4 4 0 1 0 5 4v-4h-5z" fill="#0ACF83" />
    </svg>
  );
}

export default function App() {
  const mounted = useMount();
  const [active, setActive] = useState("Home");

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) =>
      document.getElementById(item.id.toLowerCase())
    );

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const capitalized =
              entry.target.id.charAt(0).toUpperCase() +
              entry.target.id.slice(1);
            setActive(capitalized);
          }
        });
      },
      { threshold: 0.3 }
    );

    sections.forEach((sec) => sec && observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  const scrollToSection = (id) => {
    setActive(id);
    const element = document.getElementById(id.toLowerCase());
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div
      id="home"
      className="relative min-h-screen w-full bg-[#0c0705] font-sans text-[#f3ece3] selection:bg-[#e8601f] selection:text-white pb-32"
    >
      <style>{`
        html {
          scroll-behavior: smooth;
        }
        @keyframes floatY {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-14px); }
        }
        @keyframes floatSlow {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-10px) rotate(3deg); }
        }
        @keyframes spinSlow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes spinSlowReverse {
          from { transform: rotate(360deg); }
          to { transform: rotate(0deg); }
        }
        @keyframes pulseGlow {
          0%, 100% { opacity: 0.45; transform: scale(1); }
          50% { opacity: 0.75; transform: scale(1.05); }
        }
        @keyframes flicker {
          0%, 100% { opacity: 1; }
          45% { opacity: 0.55; }
          50% { opacity: 1; }
          78% { opacity: 0.7; }
        }
        @keyframes riseIn {
          from { opacity: 0; transform: translateY(24px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes popIn {
          from { opacity: 0; transform: scale(2); }
          to { opacity: 1; transform: scale(1); }
        }
        @keyframes slideUp {
          from { opacity: 0; transform: translateY(60px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-float { animation: floatY 4.5s ease-in-out infinite; }
        .animate-float-slow { animation: floatSlow 6s ease-in-out infinite; }
        .animate-spin-slow { animation: spinSlow 32s linear infinite; }
        .animate-spin-slow-rev { animation: spinSlowReverse 32s linear infinite; }
        .animate-pulse-glow { animation: pulseGlow 5s ease-in-out infinite; }
        .animate-flicker { animation: flicker 3.2s ease-in-out infinite; }
        .animate-slide-up {
          opacity: 0;
          animation: slideUp 10s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        .reveal {
          opacity: 0;
          animation: riseIn 2s cubic-bezier(0.16,1,0.3,1) forwards;
        }
        .reveal-pop {
          opacity: 0;
          animation: popIn 2s cubic-bezier(0.16,1,0.3,1) forwards;
        }
        @media (prefers-reduced-motion: reduce) {
          .animate-float, .animate-float-slow, .animate-spin-slow,
          .animate-spin-slow-rev, .animate-pulse-glow, .animate-flicker,
          .animate-slide-up, .reveal, .reveal-pop {
            animation: none !important;
            opacity: 1 !important;
          }
        }
      `}</style>

      {/* Floating Logo Top-Left */}
      <div className="fixed top-6 left-6 z-50">
        <span className="text-xl font-semibold tracking-tight">
          Ezhil<span className="text-[#e8601f]">.</span>
        </span>
      </div>

      {/* Floating Resume Button Top-Right */}
      <div className="fixed top-6 right-6 z-50">
        <button className="group flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm font-medium backdrop-blur-md transition-all duration-300 hover:border-[#e8601f]/60 hover:bg-[#e8601f]/10">
          <svg
            className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
            <path d="M14 2v6h6" />
          </svg>
          Download Resume
        </button>
      </div>

      {/* FIXED BOTTOM FLOATING DOCK NAVBAR */}
      <div className="fixed bottom-6 left-0 right-0 z-50 flex justify-center px-4">
        <nav
          className={`flex items-center gap-2 rounded-full border border-white/10 bg-[#120a07]/80 p-2 shadow-2xl backdrop-blur-xl transition-all duration-300 ${
            mounted ? "reveal" : ""
          }`}
        >
          {NAV_ITEMS.map((item) => {
            const isActive = active === item.id;
            return (
              <div key={item.id} className="group relative flex flex-col items-center">
                {/* Tooltip Label on Hover */}
                <span className="pointer-events-none absolute -top-10 opacity-0 translate-y-2 transition-all duration-200 group-hover:opacity-100 group-hover:translate-y-0 bg-[#1e130e] text-white text-xs font-medium px-3 py-1 rounded-lg border border-white/10 shadow-lg whitespace-nowrap">
                  {item.label}
                </span>

                {/* Dock Icon Button with Lift & Scale Effect */}
                <button
                  onClick={() => scrollToSection(item.id)}
                  className={`relative flex h-14 w-14 items-center justify-center rounded-full border transition-all duration-300 ease-out group-hover:-translate-y-3 group-hover:scale-125 ${
                    isActive
                      ? "border-[#e8601f] bg-[#e8601f]/20 text-[#e8601f] shadow-lg shadow-[#e8601f]/30"
                      : "border-white/10 bg-white/5 text-white/70 hover:border-white/30 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  {item.icon}
                </button>

                {/* Active Indicator Dot */}
                <span
                  className={`mt-1 h-1 w-1 rounded-full bg-[#e8601f] transition-all duration-300 ${
                    isActive ? "opacity-100 scale-100" : "opacity-0 scale-0"
                  }`}
                />
              </div>
            );
          })}
        </nav>
      </div>

      {/* Ambient background glows */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_70%_35%,rgba(232,96,31,0.22),transparent_60%)]" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_10%_90%,rgba(232,96,31,0.12),transparent_55%)]" />

      {/* TOP-RIGHT LIGHTNING */}
      <img
        src="../assets/light.png"
        alt=""
        className="pointer-events-none absolute right-2 top-2 h-[260px] w-[180px] object-contain rotate-[12deg] animate-float-slow animate-flicker opacity-90 z-0"
      />

      {/* BOTTOM-LEFT LIGHTNING */}
      <img
        src="../assets/light.png"
        alt=""
        className="pointer-events-none absolute left-4 bottom-10 h-[280px] w-[180px] object-contain rotate-[12deg] animate-float-slow animate-flicker opacity-80 z-0"
        style={{ animationDelay: "1.2s" }}
      />

      <div className="relative z-10 mx-auto flex min-h-screen max-w-7xl flex-col px-6 pt-24 py-6 md:px-12">
        {/* HERO */}
        <div className="relative mt-10 flex flex-1 flex-col-reverse items-center gap-10 md:mt-16 md:flex-row md:items-stretch">
          {/* LEFT: copy */}
          <div className="relative z-10 flex-1 pb-10 md:pb-0 flex flex-col justify-center">
            <p
              className={`mb-4 text-lg text-white/70 ${mounted ? "reveal" : ""}`}
              style={{ animationDelay: "0.1s" }}
            >
              Hey, I am{" "}
              <a
                href="https://linkedin.com/in/ezhil-mayil-vaganan-s"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#e8601f] underline-offset-4 hover:underline transition-all duration-300"
              >
                Ezhil Mayil Vaganan S
              </a>
            </p>

            <h1
              className={`whitespace-nowrap -pb-4 text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl ${
                mounted ? "reveal" : ""
              }`}
              style={{ animationDelay: "0.22s" }}
            >
              Software Developer
            </h1>

            <p
              className={`mt-6 max-w-md text-base leading-relaxed text-white/55 ${
                mounted ? "reveal" : ""
              }`}
              style={{ animationDelay: "0.34s" }}
            >
              I enjoy building reliable, data-driven applications that solve real-world problems — from full-stack web platforms to machine learning and intelligent systems.
            </p>

            <div
              className={`mt-8 flex items-center gap-4 ${mounted ? "reveal" : ""}`}
              style={{ animationDelay: "0.46s" }}
            >
              <button
                onClick={() => scrollToSection("Experience")}
                className="rounded-full bg-gradient-to-r from-[#f2652e] to-[#d9451e] px-7 py-3 font-semibold text-white shadow-lg shadow-orange-900/40 transition-all duration-300 hover:scale-105 hover:shadow-orange-700/50 active:scale-95"
              >
                Work
              </button>
              <button
                onClick={() => scrollToSection("Connect")}
                className="grid h-12 w-12 place-items-center rounded-full border border-white/20 text-white/80 transition-all duration-300 hover:border-[#e8601f] hover:text-[#e8601f] hover:rotate-6"
              >
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M4 4h16v16H4z" opacity="0" />
                  <path d="M22 6 12 13 2 6" />
                  <path d="M2 6h20v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2z" />
                </svg>
              </button>
            </div>

            {/* Testimonial card */}
            <div
              className={`relative z-10 mt-14 max-w-sm rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-md ${
                mounted ? "reveal" : ""
              }`}
              style={{ animationDelay: "0.6s" }}
            >
              <span className="absolute -top-4 left-5 text-5xl font-serif text-[#e8601f]/70">
                &ldquo;
              </span>
              <p className="text-sm leading-relaxed text-white/60">
                Donʼt worry about outcomes in life we are not playing a T20 match, we are playing a test match just hang in there is always a second innings
              </p>
            </div>
          </div>

          {/* RIGHT: Orbit */}
          <div
            className={`relative flex flex-1 items-end justify-end min-h-[500px] overflow-visible ${
              mounted ? "reveal-pop" : ""
            }`}
            style={{ animationDelay: "0.3s" }}
          >
            <div className="absolute right-[-100px] bottom-[-100px] z-10 h-[550px] w-[550px] pointer-events-none">
              <div className="absolute inset-0 rounded-full bg-[#e8601f]/15 blur-[100px] animate-pulse-glow" />
              <div className="absolute inset-0 rounded-full border-2 border-dashed border-[#e8601f]/30" />
              <div className="absolute inset-16 rounded-full border border-dashed border-white/15" />

              <div className="absolute inset-0 rounded-full animate-spin-slow">
                <div className="absolute inset-0" style={{ transform: "rotate(0deg)" }}>
                  <div className="absolute top-0 left-1/2">
                    <div className="animate-spin-slow-rev">
                      <Badge className="h-12 w-12">
                        <HtmlIcon />
                      </Badge>
                    </div>
                  </div>
                </div>

                <div className="absolute inset-0" style={{ transform: "rotate(72deg)" }}>
                  <div className="absolute top-0 left-1/2">
                    <div className="animate-spin-slow-rev">
                      <Badge className="h-12 w-12" style={{ transform: "rotate(-72deg)" }}>
                        <CssIcon />
                      </Badge>
                    </div>
                  </div>
                </div>

                <div className="absolute inset-0" style={{ transform: "rotate(144deg)" }}>
                  <div className="absolute top-0 left-1/2">
                    <div className="animate-spin-slow-rev">
                      <Badge className="h-12 w-12" style={{ transform: "rotate(-144deg)" }}>
                        <NodeIcon />
                      </Badge>
                    </div>
                  </div>
                </div>

                <div className="absolute inset-0" style={{ transform: "rotate(216deg)" }}>
                  <div className="absolute top-0 left-1/2">
                    <div className="animate-spin-slow-rev">
                      <Badge className="h-12 w-12" style={{ transform: "rotate(-216deg)" }}>
                        <FigmaIcon />
                      </Badge>
                    </div>
                  </div>
                </div>

                <div className="absolute inset-0" style={{ transform: "rotate(288deg)" }}>
                  <div className="absolute top-0 left-1/2">
                    <div className="animate-spin-slow-rev">
                      <Badge className="h-12 w-12 !bg-[#F0DB4F]" style={{ transform: "rotate(-288deg)" }}>
                        <JsIcon />
                      </Badge>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <img
              src="../assets/heros.png"
              alt="Noah Hero Character"
              className={`relative z-20 w-full max-w-[320px] object-contain drop-shadow-[0_30px_60px_rgba(0,0,0,0.55)] sm:max-w-[380px] md:max-w-[420px] ${
                mounted ? "animate-slide-up" : "opacity-0"
              }`}
              style={{ animationDelay: "1s" }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}