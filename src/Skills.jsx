"use client";

import React, { useState, useRef, useCallback, useEffect } from "react";
import { Upload, Play, SkipBack, SkipForward, Music2, Heart } from "lucide-react";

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

export default function IDCardAbout() {
  const [coverPhoto, setCoverPhoto] = useState(null);
  const [dragging, setDragging] = useState(false);
  const [cardHover, setCardHover] = useState(false);
  const [cardTilt, setCardTilt] = useState({ rotateX: 0, rotateY: 0 });
  const [liked, setLiked] = useState(false);

  const rigRef = useRef(null);
  const pivotRef = useRef(null);
  const cardInnerRef = useRef(null);

  // Set rest position (restTheta) to lean slightly left (-0.22 rad ≈ -12.6 deg)
  const restTheta = -0.22;
  const stateRef = useRef({
    theta: restTheta,
    omega: 0,
    dragging: false,
    lastAngle: 0,
    lastTime: 0,
    rafId: null,
  });

  /* Scroll reveal for panels */
  const { ref: leftPanelRef, revealed: leftRevealed } = useScrollReveal(0.1);
  const { ref: rightPanelRef, revealed: rightRevealed } = useScrollReveal(0.1);

  const reducedMotion =
    typeof window !== "undefined" &&
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const applyTransform = (theta) => {
    if (rigRef.current) {
      const deg = (theta * 180) / Math.PI;
      rigRef.current.style.transform = `rotate(${deg}deg)`;
    }
  };

  const getPivotCenter = () => {
    if (!pivotRef.current) return { x: 0, y: 0 };
    const rect = pivotRef.current.getBoundingClientRect();
    return { x: rect.left + rect.width / 2, y: rect.top };
  };

  const animate = useCallback(() => {
    const s = stateRef.current;
    if (reducedMotion) {
      s.theta = restTheta;
      s.omega = 0;
      applyTransform(restTheta);
      return;
    }

    const stiffness = 7.5;
    const damping = 0.89;
    let last = performance.now();

    const step = (now) => {
      const dt = Math.min((now - last) / 1000, 0.02);
      last = now;

      // Rest position physics toward restTheta
      const displacement = s.theta - restTheta;
      const angAccel = -stiffness * Math.sin(displacement) - damping * s.omega;
      s.omega += angAccel * dt;
      s.theta += s.omega * dt;
      applyTransform(s.theta);

      if (Math.abs(s.omega) > 0.001 || Math.abs(displacement) > 0.001) {
        s.rafId = requestAnimationFrame(step);
      } else {
        s.theta = restTheta;
        s.omega = 0;
        applyTransform(restTheta);
        s.rafId = null;
      }
    };
    s.rafId = requestAnimationFrame(step);
  }, [reducedMotion, restTheta]);

  const onPointerDown = (e) => {
    const s = stateRef.current;
    if (s.rafId) {
      cancelAnimationFrame(s.rafId);
      s.rafId = null;
    }
    s.dragging = true;
    s.lastAngle = s.theta;
    s.lastTime = performance.now();
    setDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e) => {
    const s = stateRef.current;
    if (!s.dragging) return;
    const pivot = getPivotCenter();
    const dx = e.clientX - pivot.x;
    const dy = e.clientY - pivot.y;
    let theta = Math.atan2(dx, dy);
    const max = (80 * Math.PI) / 180;
    theta = Math.max(-max, Math.min(max, theta));

    const now = performance.now();
    const dt = Math.max((now - s.lastTime) / 1000, 0.001);
    s.omega = (theta - s.lastAngle) / dt;
    s.lastAngle = theta;
    s.lastTime = now;

    s.theta = theta;
    applyTransform(theta);
  };

  const endDrag = () => {
    const s = stateRef.current;
    if (!s.dragging) return;
    s.dragging = false;
    setDragging(false);
    s.omega = Math.max(-14, Math.min(14, s.omega));
    animate();
  };

  /* 3D tilt for card hover */
  const handleCardMouseMove = (e) => {
    if (!cardInnerRef.current) return;
    const rect = cardInnerRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    setCardTilt({
      rotateX: (y - 0.5) * -10,
      rotateY: (x - 0.5) * 10,
    });
    setCardHover(true);
  };

  const handleCardMouseLeave = () => {
    setCardTilt({ rotateX: 0, rotateY: 0 });
    setCardHover(false);
  };

  const handlePhoto = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => setCoverPhoto(reader.result);
    reader.readAsDataURL(file);
  };

  useEffect(() => {
    applyTransform(stateRef.current.theta);
    animate();
    return () => {
      if (stateRef.current.rafId) cancelAnimationFrame(stateRef.current.rafId);
    };
  }, [animate]);

  /* Typewriter effect for heading */
  const [typewriterText, setTypewriterText] = useState("");
  const fullText = "Hi, I'm Ezhil.";
  const [typewriterDone, setTypewriterDone] = useState(false);

  useEffect(() => {
    if (!rightRevealed) return;
    let i = 0;
    const interval = setInterval(() => {
      if (i < fullText.length) {
        setTypewriterText(fullText.slice(0, i + 1));
        i++;
      } else {
        setTypewriterDone(true);
        clearInterval(interval);
      }
    }, 70);
    return () => clearInterval(interval);
  }, [rightRevealed]);

  const tags = [
    "Full-Stack Development",
    "Machine Learning",
    "React",
    "Node.js",
    "LLMs"
  ];

  return (
    <div id="about" className="min-h-screen w-full bg-[#090a09] flex flex-col md:flex-row overflow-hidden select-none relative">
      <style>{`
        .font-display { font-family: 'Space Grotesk', sans-serif; }
        .font-body { font-family: 'Inter', sans-serif; }
        .font-mono { font-family: 'JetBrains Mono', monospace; }
        @keyframes cursorBlink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0; }
        }
      `}</style>

      {/* Ambient background glow (Spotify Green) */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_30%_50%,rgba(29,185,84,0.12),transparent_60%)]" />

      {/* LEFT PANEL: Hanging Spotify Card */}
      <div
        ref={leftPanelRef}
        className={`relative w-full md:w-[45%] lg:w-[40%] h-[50vh] md:h-auto min-h-[500px] flex items-center justify-center bg-[#090a09] border-b md:border-b-0 md:border-r border-white/10 overflow-hidden reveal-on-scroll reveal-fade-left ${leftRevealed ? "revealed" : ""
          }`}
      >
        {/* Grid pattern background */}
        <div
          className="absolute inset-0 opacity-[0.03] pointer-events-none"
          style={{
            backgroundImage:
              "linear-gradient(#1db954 1px, transparent 1px), linear-gradient(90deg, #1db954 1px, transparent 1px)",
            backgroundSize: "32px 32px",
          }}
        />

        {/* Ambient glow behind card */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div
            className="w-80 h-80 rounded-full blur-[90px] transition-all duration-1000"
            style={{
              background: cardHover
                ? "radial-gradient(circle, rgba(29, 185, 84, 0.35), transparent)"
                : "radial-gradient(circle, rgba(29, 185, 84, 0.12), transparent)",
            }}
          />
        </div>

        {/* Top support rail */}
        <div className="absolute top-8 md:top-12 w-36 h-1.5 rounded-full bg-white/15 shadow-inner" />

        <div className="relative flex flex-col items-center pt-8 md:pt-12">
          {/* Fixed pivot point */}
          <div
            ref={pivotRef}
            className="w-4 h-4 rounded-full border-4 border-[#1db954] z-10 bg-[#090a09] shadow-md shadow-green-950/80"
          />

          {/* Rotating Rig */}
          <div
            ref={rigRef}
            className="flex flex-col items-center -mt-1 origin-top transition-shadow duration-300"
            style={{ willChange: "transform" }}
          >
            {/* Lanyard string */}
            <div className="w-[3px] h-14 md:h-16 bg-gradient-to-b from-[#1db954] via-[#1ed760] to-[#1db954]" />
            {/* Clip */}
            <div className="w-8 h-3.5 rounded-sm bg-[#1db954] -mb-1 shadow-lg border border-green-400/40" />
            <div className="w-2.5 h-3 bg-white/20 -mb-px" />

            {/* SPOTIFY PLAYLIST CARD */}
            <div
              ref={cardInnerRef}
              onPointerDown={onPointerDown}
              onPointerMove={onPointerMove}
              onPointerUp={endDrag}
              onPointerCancel={endDrag}
              onMouseMove={handleCardMouseMove}
              onMouseLeave={handleCardMouseLeave}
              className={`relative w-64 sm:w-72 rounded-2xl bg-[#121212]/90 border border-white/15 p-5 mt-1 touch-none transition-all duration-300 ease-out backdrop-blur-2xl ${dragging
                ? "cursor-grabbing shadow-2xl shadow-green-950/80 scale-[1.02]"
                : "cursor-grab shadow-xl shadow-black/80 hover:shadow-2xl hover:shadow-green-950/50 hover:border-white/25"
                }`}
              style={{
                transform: cardHover && !dragging
                  ? `perspective(800px) rotateX(${cardTilt.rotateX}deg) rotateY(${cardTilt.rotateY}deg)`
                  : "perspective(800px) rotateX(0) rotateY(0)",
                transition: dragging ? "none" : "transform 0.2s ease-out, box-shadow 0.3s",
                boxShadow: "0 20px 50px rgba(0,0,0,0.7), 0 0 0 1px rgba(29, 185, 84, 0.2) inset",
              }}
            >
              {/* Top Slot Hole */}
              <div className="absolute top-2.5 left-1/2 -translate-x-1/2 w-6 h-1.5 rounded-full bg-black/80 shadow-inner" />

              {/* Playlist Header Tag */}
              <div className="flex items-center justify-between text-white/50 text-[10px] font-mono mb-3 mt-1">
                <span className="flex items-center gap-1.5 text-[#1db954] font-semibold">
                  <Music2 size={12} /> SPOTIFY MIX
                </span>
                <span>Hall of &bull; Frame</span>
              </div>

              {/* Playlist Cover Art Image */}
              <label
                htmlFor="cover-upload"
                className="group relative mx-auto w-full aspect-square rounded-xl overflow-hidden bg-[#181818] border border-white/10 flex flex-col items-center justify-center cursor-pointer transition-transform duration-300 hover:scale-[1.01] shadow-lg"
              >
                {coverPhoto ? (
                  <img
                    src={coverPhoto}
                    alt="Playlist Cover"
                    className="w-full h-full object-cover"
                    draggable={false}
                  />
                ) : (
                  <div className="flex flex-col items-center gap-2 p-4 text-center">
                    <div className="w-12 h-12 rounded-full bg-[#1db954]/20 flex items-center justify-center text-[#1db954]">
                      <Music2 size={24} />
                    </div>
                    <span className="font-mono text-[10px] text-white/60 font-medium">
                      UPLOAD<br />COVER ART
                    </span>
                  </div>
                )}
                <div className="absolute inset-0 bg-[#1db954]/80 opacity-0 group-hover:opacity-100 transition-all duration-300 backdrop-blur-xs flex items-center justify-center">
                  <Upload size={24} className="text-black drop-shadow-sm" />
                </div>
              </label>
              <input
                id="cover-upload"
                type="file"
                accept="image/*"
                onChange={handlePhoto}
                className="hidden"
              />

              {/* Track / Playlist Title Info */}
              <div className="mt-4 flex items-center justify-between">
                <div className="overflow-hidden pr-2">
                  <h2 className="font-display font-bold text-base text-white truncate leading-tight">
                    Hall of Frame
                  </h2>
                  <p className="font-body text-xs text-white/60 truncate mt-0.5">
                    Designing &amp; Coding
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setLiked(!liked)}
                  className="text-white/60 hover:text-[#1db954] transition-colors p-1"
                >
                  <Heart size={18} fill={liked ? "#1db954" : "none"} className={liked ? "text-[#1db954]" : ""} />
                </button>
              </div>

              {/* Audio Wave / Progress bar */}
              <div className="mt-3">
                <div className="w-full bg-white/10 h-1 rounded-full overflow-hidden">
                  <div className="bg-[#1db954] h-full w-2/3 rounded-full" />
                </div>
                <div className="flex justify-between font-mono text-[9px] text-white/40 mt-1">
                  <span>02:14</span>
                  <span>03:45</span>
                </div>
              </div>

              {/* Player Controls */}
              <div className="mt-2 flex items-center justify-center gap-4 text-white/80">
                <SkipBack size={16} className="hover:text-white cursor-pointer transition-colors" />
                <div className="w-8 h-8 rounded-full bg-[#1db954] text-black flex items-center justify-center cursor-pointer hover:scale-105 transition-transform shadow-md">
                  <Play size={16} fill="black" className="ml-0.5" />
                </div>
                <SkipForward size={16} className="hover:text-white cursor-pointer transition-colors" />
              </div>

              {/* Holographic Shine overlay on hover */}
              <div
                className="pointer-events-none absolute inset-0 rounded-2xl transition-opacity duration-500"
                style={{
                  background: `linear-gradient(135deg, transparent 30%, rgba(255,255,255,0.08) 50%, transparent 70%)`,
                  opacity: cardHover ? 1 : 0,
                }}
              />
            </div>
          </div>
        </div>

        {/* Physics Drag Hint */}
        <p className="absolute bottom-4 left-1/2 -translate-x-1/2 font-mono text-[10px] text-[#1db954]/80 tracking-wider uppercase">
          drag playlist &amp; release
        </p>
      </div>

      {/* RIGHT PANEL: About Content */}
      <div
        ref={rightPanelRef}
        className={`w-full md:w-[55%] lg:w-[60%] h-[50vh] md:h-auto min-h-[500px] flex items-center justify-center px-6 sm:px-12 md:px-16 py-8 md:py-12 bg-[#090a09] overflow-y-auto reveal-on-scroll reveal-fade-right ${rightRevealed ? "revealed" : ""
          }`}
      >
        <div className="max-w-lg">
          <span
            className="inline-block font-mono text-xs font-semibold tracking-[0.2em] text-[#1db954] uppercase bg-[#1db954]/10 px-3 py-1.5 rounded-lg border border-[#1db954]/20"
            style={{
              opacity: rightRevealed ? 1 : 0,
              transform: rightRevealed ? "translateY(0)" : "translateY(10px)",
              transition: "all 0.5s cubic-bezier(0.16, 1, 0.3, 1) 0.2s",
            }}
          >
            About Me
          </span>

          {/* Typewriter heading */}
          <h1 className="font-display font-extrabold text-3xl sm:text-4xl md:text-5xl text-white mt-4 leading-[1.1] tracking-tight">
            {typewriterText}
            <span
              className="inline-block w-[3px] h-[1em] bg-[#1db954] ml-1.5 align-middle"
              style={{
                animation: typewriterDone
                  ? "cursorBlink 1s step-end infinite"
                  : "none",
                opacity: rightRevealed ? 1 : 0,
              }}
            />
          </h1>

          <p
            className="font-body text-white/70 mt-5 text-sm sm:text-base leading-relaxed"
            style={{
              opacity: rightRevealed ? 1 : 0,
              transform: rightRevealed ? "translateY(0)" : "translateY(20px)",
              transition: "all 0.7s cubic-bezier(0.16, 1, 0.3, 1) 0.6s",
            }}
          >
            I build reliable, data-driven applications that solve real problems &mdash;
            from full-stack web platforms to machine learning systems. Focused on
            clean architecture, high performance, and user experiences that feel seamless and intuitive.
          </p>
          <p
            className="font-body text-white/60 mt-3 text-sm sm:text-base leading-relaxed"
            style={{
              opacity: rightRevealed ? 1 : 0,
              transform: rightRevealed ? "translateY(0)" : "translateY(20px)",
              transition: "all 0.7s cubic-bezier(0.16, 1, 0.3, 1) 0.8s",
            }}
          >
            Outside of core development, I&apos;m constantly exploring emerging tech — experimenting with modern frontend graphics, intelligent backends, and building projects that challenge my technical boundaries.
          </p>

          {/* Tags */}
          <div className="mt-8 flex flex-wrap gap-2.5">
            {tags.map((tag, i) => (
              <span
                key={tag}
                className="font-mono text-[11px] font-medium uppercase tracking-wide px-3.5 py-1.5 rounded-full bg-[#1db954]/10 text-[#1db954] border border-[#1db954]/25 hover:bg-[#1db954]/20 hover:scale-105 transition-all duration-300 cursor-default shadow-sm"
                style={{
                  opacity: rightRevealed ? 1 : 0,
                  transform: rightRevealed ? "translateY(0) scale(1)" : "translateY(15px) scale(0.8)",
                  transition: `all 0.5s cubic-bezier(0.34, 1.56, 0.64, 1) ${1.0 + i * 0.1}s`,
                }}
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}