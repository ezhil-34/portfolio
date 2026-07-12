import React, { useEffect, useState } from "react";

/**
 * Animated developer-portfolio hero section.
 * Pure React + Tailwind (no external animation libs) — all motion is done
 * with CSS keyframes injected via a <style> tag so this drops into any
 * Tailwind project with zero extra dependencies.
 */

function useMount() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    const id = requestAnimationFrame(() => setMounted(true));
    return () => cancelAnimationFrame(id);
  }, []);
  return mounted;
}

const NAV_LINKS = ["Home", "Skills", "Experience", "Connect"];

function Badge({ children, className = "", style = {} }) {
  return (
    <div
      className={`absolute flex items-center justify-center rounded-2xl shadow-lg animate-float ${className}`}
      style={style}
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
      <path
        d="M20 16h-6.2l.4 4.5H20v4l-5.7-1.6-.4-4.2h4V16zm0-7.3H11l.3 3.8H20V8.7z"
        fill="#EBEBEB"
      />
      <path
        d="M20 24.4v4.2l5.7-1.5.6-6.6H20v3.9h4.3l-.3 3z"
        fill="#fff"
      />
    </svg>
  );
}

function CssIcon() {
  return (
    <svg viewBox="0 0 40 40" className="w-6 h-6">
      <path d="M6 4h28l-2.5 27L20 35l-11.5-4L6 4z" fill="#264DE4" />
      <path d="M20 6.5V32.7l9.3-2.6L31.3 6.5H20z" fill="#2965F1" />
      <path
        d="M20 16.3h6.2l.3-3.8H20V8.7h10.6l-.1 1.4-1 11.6H20v-5.4z"
        fill="#EBEBEB"
      />
      <path
        d="M20 24.6l-4.7-1.3-.3-3.5h-3.8l.6 6.7 7.9 2.2.3-.1v-4z"
        fill="#EBEBEB"
      />
      <path d="M25.9 19.5l-.5 5.4-4.7 1.3v4l7.9-2.2.9-9.9H20v3.9z" fill="#fff" />
      <path d="M20 8.7v3.8h-9.6l-.3-3.8H20z" fill="#fff" />
    </svg>
  );
}

function JsIcon() {
  return (
    <svg viewBox="0 0 40 40" className="w-6 h-6">
      <rect x="4" y="4" width="32" height="32" rx="4" fill="#F0DB4F" />
      <path
        d="M21.6 26.6c.6 1 1.4 1.8 2.9 1.8 1.2 0 2-.6 2-1.4 0-1-.8-1.3-2.2-1.9l-.8-.3c-2.2-.9-3.6-2.1-3.6-4.6 0-2.3 1.7-4 4.4-4 1.9 0 3.3.7 4.3 2.4l-2.3 1.5c-.5-.9-1-1.3-1.9-1.3-.9 0-1.4.5-1.4 1.3 0 .9.5 1.2 1.8 1.8l.8.3c2.6 1.1 4 2.3 4 4.9 0 2.8-2.2 4.3-5.1 4.3-2.9 0-4.7-1.3-5.6-3l2.7-1.4z"
        fill="#323330"
      />
      <path
        d="M13.4 26.7c.5.8 1 1.5 2 1.5 1 0 1.6-.4 1.6-1.9v-10.6h2.9v10.7c0 2.9-1.7 4.3-4.2 4.3-2.2 0-3.6-1.1-4.2-2.5l1.9-1.5z"
        fill="#323330"
      />
    </svg>
  );
}

function NodeIcon() {
  return (
    <svg viewBox="0 0 40 40" className="w-6 h-6">
      <path
        d="M20 3.5 34.6 12v16L20 36.5 5.4 28V12L20 3.5z"
        fill="#333"
      />
      <path
        d="M20 3.5 34.6 12v16L20 36.5V3.5z"
        fill="#111"
        opacity=".25"
      />
      <path
        d="M23.7 15.6c-3.6-1.7-8-.9-8 2.6 0 2.4 2.3 3.1 4.5 3.4 2.3.3 3.1.6 3.1 1.5 0 1-1 1.6-2.5 1.6-1.9 0-2.7-.8-3.2-1.7l-2.5 1.4c.9 1.9 2.9 3.1 5.6 3.1 3 0 5.4-1.5 5.4-4.3 0-2.6-2.1-3.4-4.6-3.7-2.1-.3-3-.5-3-1.4 0-.8.8-1.3 2-1.3 1.4 0 2.1.5 2.6 1.4l2.6-1.6z"
        fill="#83CD29"
      />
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

function CharacterIllustration() {
  return (
    <svg
      viewBox="0 0 420 460"
      className="w-full h-full drop-shadow-[0_30px_60px_rgba(0,0,0,0.55)]"
    >
      <defs>
        <radialGradient id="glow" cx="50%" cy="45%" r="60%">
          <stop offset="0%" stopColor="#ff7a45" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#ff7a45" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="jacket" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#e8672c" />
          <stop offset="100%" stopColor="#b8481a" />
        </linearGradient>
        <linearGradient id="skin" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f2b892" />
          <stop offset="100%" stopColor="#e0a074" />
        </linearGradient>
      </defs>

      <ellipse cx="210" cy="230" rx="190" ry="190" fill="url(#glow)" />

      {/* body / jacket */}
      <path
        d="M90 460c0-90 30-150 60-175 20-17 40-25 60-25s40 8 60 25c30 25 60 85 60 175z"
        fill="url(#jacket)"
      />
      <path
        d="M150 300c15 40 90 40 105 0l8 30c-30 30-90 30-121 0z"
        fill="#3a2c26"
      />
      {/* neck */}
      <rect x="185" y="255" width="50" height="45" rx="12" fill="url(#skin)" />
      {/* head */}
      <ellipse cx="210" cy="205" rx="80" ry="85" fill="url(#skin)" />
      {/* ears */}
      <circle cx="130" cy="210" r="14" fill="url(#skin)" />
      <circle cx="290" cy="210" r="14" fill="url(#skin)" />
      {/* hair */}
      <path
        d="M132 175c-6-55 40-95 78-95s84 40 78 95c-10-25-35-15-40-35-10 20-35 12-45 0-8 20-30 12-40 0-6 18-25 20-31 35z"
        fill="#3a2c26"
      />
      {/* beard */}
      <path
        d="M140 205c0 55 30 95 70 95s70-40 70-95c0 35-25 45-70 45s-70-10-70-45z"
        fill="#4a372f"
      />
      {/* nose */}
      <ellipse cx="210" cy="205" rx="14" ry="16" fill="#e2724a" />
      {/* smile */}
      <path
        d="M178 232c10 18 44 18 54 0"
        stroke="#3a2c26"
        strokeWidth="6"
        strokeLinecap="round"
        fill="none"
      />
      {/* cheeks */}
      <circle cx="160" cy="222" r="10" fill="#f0805a" opacity="0.5" />
      <circle cx="260" cy="222" r="10" fill="#f0805a" opacity="0.5" />
      {/* eyes */}
      <ellipse cx="178" cy="188" rx="7" ry="9" fill="#2b201b" />
      <ellipse cx="242" cy="188" rx="7" ry="9" fill="#2b201b" />
      {/* brows */}
      <path d="M164 168c8-6 20-6 28 0" stroke="#3a2c26" strokeWidth="6" strokeLinecap="round" fill="none" />
      <path d="M228 168c8-6 20-6 28 0" stroke="#3a2c26" strokeWidth="6" strokeLinecap="round" fill="none" />

      {/* raised arm + thumbs up */}
      <path
        d="M300 340c25-10 45-35 48-60 2-14-8-24-20-22-10 2-14 12-16 22-4 18-16 32-30 40z"
        fill="url(#jacket)"
      />
      <circle cx="345" cy="262" r="16" fill="url(#skin)" />
      <path d="M336 250c2-8 12-10 16-3" stroke="#c98a5e" strokeWidth="3" fill="none" strokeLinecap="round" />

      {/* mug in other hand */}
      <g transform="translate(95 300)">
        <rect x="0" y="10" width="46" height="60" rx="8" fill="#d9451e" />
        <ellipse cx="23" cy="10" rx="23" ry="8" fill="#f2ede3" />
        <path d="M46 22c14 0 14 24 0 24" stroke="#d9451e" strokeWidth="8" fill="none" strokeLinecap="round" />
      </g>
      <ellipse cx="118" cy="330" rx="20" ry="16" fill="url(#skin)" />
    </svg>
  );
}

export default function App() {
  const mounted = useMount();
  const [active, setActive] = useState("Home");

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-[#0c0705] font-sans text-[#f3ece3] selection:bg-[#e8601f] selection:text-white">
      <style>{`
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
          0%, 100% { opacity: 0.35; transform: scale(1); }
          50% { opacity: 0.6; transform: scale(1.06); }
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
          from { opacity: 0; transform: scale(0.85); }
          to { opacity: 1; transform: scale(1); }
        }
        .animate-float { animation: floatY 4.5s ease-in-out infinite; }
        .animate-float-slow { animation: floatSlow 6s ease-in-out infinite; }
        .animate-spin-slow { animation: spinSlow 22s linear infinite; }
        .animate-spin-slow-rev { animation: spinSlowReverse 28s linear infinite; }
        .animate-pulse-glow { animation: pulseGlow 5s ease-in-out infinite; }
        .animate-flicker { animation: flicker 3.2s ease-in-out infinite; }
        .reveal {
          opacity: 0;
          animation: riseIn 0.8s cubic-bezier(0.16,1,0.3,1) forwards;
        }
        .reveal-pop {
          opacity: 0;
          animation: popIn 0.6s cubic-bezier(0.16,1,0.3,1) forwards;
        }
        @media (prefers-reduced-motion: reduce) {
          .animate-float, .animate-float-slow, .animate-spin-slow,
          .animate-spin-slow-rev, .animate-pulse-glow, .animate-flicker,
          .reveal, .reveal-pop {
            animation: none !important;
            opacity: 1 !important;
          }
        }
      `}</style>

      {/* ambient background glow */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_70%_35%,rgba(232,96,31,0.22),transparent_60%)]" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_10%_90%,rgba(232,96,31,0.12),transparent_55%)]" />

      {/* decorative lightning bolts */}
      <svg
        className="pointer-events-none absolute -right-6 top-0 h-[300px] w-[180px] animate-float-slow animate-flicker opacity-90"
        viewBox="0 0 180 300"
        fill="none"
      >
        <path
          d="M120 0 30 150h55L60 300 160 120h-55z"
          fill="url(#boltGrad1)"
          stroke="#ffb27a"
          strokeWidth="2"
        />
        <defs>
          <linearGradient id="boltGrad1" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#ff8a4c" />
            <stop offset="100%" stopColor="#7a1f05" />
          </linearGradient>
        </defs>
      </svg>
      <svg
        className="pointer-events-none absolute -left-10 bottom-0 h-[260px] w-[160px] animate-float-slow animate-flicker opacity-80"
        style={{ animationDelay: "1.2s" }}
        viewBox="0 0 180 300"
        fill="none"
      >
        <path
          d="M120 0 30 150h55L60 300 160 120h-55z"
          fill="url(#boltGrad2)"
          stroke="#ffb27a"
          strokeWidth="2"
        />
        <defs>
          <linearGradient id="boltGrad2" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#ff8a4c" />
            <stop offset="100%" stopColor="#7a1f05" />
          </linearGradient>
        </defs>
      </svg>

      <div className="relative z-10 mx-auto flex min-h-screen max-w-7xl flex-col px-6 py-6 md:px-12">
        {/* NAV */}
        <nav
          className={`flex items-center justify-between rounded-full border border-white/10 bg-white/5 px-6 py-3 backdrop-blur-sm ${
            mounted ? "reveal" : ""
          }`}
        >
          <span className="text-xl font-semibold tracking-tight">
            noah<span className="text-[#e8601f]">.</span>
          </span>

          <ul className="hidden gap-8 text-sm font-medium text-white/70 md:flex">
            {NAV_LINKS.map((link) => (
              <li key={link}>
                <button
                  onClick={() => setActive(link)}
                  className={`relative transition-colors duration-300 hover:text-[#e8601f] ${
                    active === link ? "text-[#e8601f]" : ""
                  }`}
                >
                  {link}
                  <span
                    className={`absolute -bottom-1 left-0 h-[2px] bg-[#e8601f] transition-all duration-300 ${
                      active === link ? "w-full" : "w-0"
                    }`}
                  />
                </button>
              </li>
            ))}
          </ul>

          <button className="group flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm font-medium transition-all duration-300 hover:border-[#e8601f]/60 hover:bg-[#e8601f]/10">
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
        </nav>

        {/* HERO */}
        <div className="relative mt-10 flex flex-1 flex-col-reverse items-center gap-10 md:mt-16 md:flex-row md:items-center">
          {/* LEFT: copy */}
          <div className="relative z-10 flex-1">
            <p
              className={`mb-4 text-lg text-white/70 ${mounted ? "reveal" : ""}`}
              style={{ animationDelay: "0.1s" }}
            >
              Hey, I am <span className="font-semibold text-[#e8601f]">Noah</span>
            </p>

            <h1
              className={`text-5xl font-extrabold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl ${
                mounted ? "reveal" : ""
              }`}
              style={{ animationDelay: "0.22s" }}
            >
              Web Developer
            </h1>

            <p
              className={`mt-6 max-w-md text-base leading-relaxed text-white/55 ${
                mounted ? "reveal" : ""
              }`}
              style={{ animationDelay: "0.34s" }}
            >
              Lorem ipsum dolor sit amet, consectetur adipiscing elit amet, sed do.
            </p>

            <div
              className={`mt-8 flex items-center gap-4 ${mounted ? "reveal" : ""}`}
              style={{ animationDelay: "0.46s" }}
            >
              <button className="rounded-full bg-gradient-to-r from-[#f2652e] to-[#d9451e] px-7 py-3 font-semibold text-white shadow-lg shadow-orange-900/40 transition-all duration-300 hover:scale-105 hover:shadow-orange-700/50 active:scale-95">
                Hire me
              </button>
              <button className="grid h-12 w-12 place-items-center rounded-full border border-white/20 text-white/80 transition-all duration-300 hover:border-[#e8601f] hover:text-[#e8601f] hover:rotate-6">
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M4 4h16v16H4z" opacity="0" />
                  <path d="M22 6 12 13 2 6" />
                  <path d="M2 6h20v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2z" />
                </svg>
              </button>
            </div>

            {/* testimonial card */}
            <div
              className={`relative mt-14 max-w-sm rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-sm ${
                mounted ? "reveal" : ""
              }`}
              style={{ animationDelay: "0.6s" }}
            >
              <span className="absolute -top-4 left-5 text-5xl font-serif text-[#e8601f]/70">
                &ldquo;
              </span>
              <p className="text-sm leading-relaxed text-white/60">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
                eimod tempor incididunt ut labore et dolore magna aliqua.
              </p>
              <div className="mt-4 flex items-center gap-3">
                <div className="grid h-9 w-9 place-items-center rounded-full bg-gradient-to-br from-[#f2652e] to-[#7a1f05] text-xs font-bold">
                  CA
                </div>
                <div>
                  <p className="text-sm font-semibold text-white">Carolina Abott</p>
                  <p className="text-xs text-white/45">Business Owner</p>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT: illustration + orbiting tech badges */}
          <div
            className={`relative flex flex-1 items-center justify-center ${
              mounted ? "reveal-pop" : ""
            }`}
            style={{ animationDelay: "0.3s" }}
          >
            <div className="relative aspect-square w-full max-w-md">
              {/* orbit rings */}
              <div className="absolute inset-0 rounded-full border border-dashed border-white/10 animate-spin-slow" />
              <div className="absolute inset-8 rounded-full border border-dashed border-white/10 animate-spin-slow-rev" />
              <div className="absolute inset-0 rounded-full bg-[#e8601f]/10 blur-3xl animate-pulse-glow" />

              {/* character */}
              <div className="absolute inset-0">
                <CharacterIllustration />
              </div>

              {/* floating tech badges */}
              <Badge
                className="left-2 top-10 h-12 w-12 bg-white/95"
                style={{ animationDelay: "0.2s" }}
              >
                <HtmlIcon />
              </Badge>
              <Badge
                className="-left-4 top-1/2 h-12 w-12 bg-white/95"
                style={{ animationDelay: "1.1s" }}
              >
                <CssIcon />
              </Badge>
              <Badge
                className="bottom-4 left-10 h-12 w-12 bg-white/95"
                style={{ animationDelay: "0.6s" }}
              >
                <NodeIcon />
              </Badge>
              <Badge
                className="right-0 top-16 h-12 w-12 bg-white/95"
                style={{ animationDelay: "1.6s" }}
              >
                <FigmaIcon />
              </Badge>
              <Badge
                className="right-2 bottom-16 h-11 w-11 bg-[#F0DB4F]"
                style={{ animationDelay: "0.9s" }}
              >
                <JsIcon />
              </Badge>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}