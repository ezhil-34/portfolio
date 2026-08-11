import React, { useEffect, useRef } from "react";
import App from "./App.jsx";
import IDCardAbout from "./Skills.jsx";
import Projects from "./Projects.jsx";
import Connect from "./Connect.jsx";

/* ─── Whole-Page Interactive Hover Animation System ─── */
function GlobalInteractiveHover() {
  const followerRef = useRef(null);
  const glowRef = useRef(null);

  useEffect(() => {
    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let currentX = mouseX;
    let currentY = mouseY;
    let animId;

    const handleMouseMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;

      // Update global CSS variables for dynamic hover effects across all elements
      document.documentElement.style.setProperty("--mouse-x", `${e.clientX}px`);
      document.documentElement.style.setProperty("--mouse-y", `${e.clientY}px`);
      document.documentElement.style.setProperty(
        "--mouse-percent-x",
        `${(e.clientX / window.innerWidth) * 100}%`
      );
      document.documentElement.style.setProperty(
        "--mouse-percent-y",
        `${(e.clientY / window.innerHeight) * 100}%`
      );
    };

    // Smooth spring loop for magnetic glow & follower
    const render = () => {
      currentX += (mouseX - currentX) * 0.15;
      currentY += (mouseY - currentY) * 0.15;

      if (followerRef.current) {
        followerRef.current.style.transform = `translate3d(${currentX}px, ${currentY}px, 0) translate(-50%, -50%)`;
      }
      if (glowRef.current) {
        glowRef.current.style.transform = `translate3d(${currentX}px, ${currentY}px, 0) translate(-50%, -50%)`;
      }
      animId = requestAnimationFrame(render);
    };

    window.addEventListener("mousemove", handleMouseMove);
    animId = requestAnimationFrame(render);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      cancelAnimationFrame(animId);
    };
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-50 overflow-hidden">
      {/* Dynamic Cursor Spotlight Light */}
      <div
        ref={glowRef}
        className="fixed top-0 left-0 w-[500px] h-[500px] rounded-full blur-[100px] opacity-25 transition-opacity duration-300 hidden md:block"
        style={{
          background:
            "radial-gradient(circle, rgba(232, 96, 31, 0.3) 0%, rgba(139, 92, 246, 0.15) 50%, transparent 70%)",
          willChange: "transform",
        }}
      />

      {/* Interactive Magnetic Cursor Ring */}
      <div
        ref={followerRef}
        className="fixed top-0 left-0 w-8 h-8 rounded-full border border-[#e8601f]/70 shadow-[0_0_15px_rgba(232,96,31,0.6)] transition-transform duration-75 ease-out hidden md:flex items-center justify-center"
        style={{ willChange: "transform" }}
      >
        <div className="w-1.5 h-1.5 rounded-full bg-[#e8601f] animate-ping" />
      </div>
    </div>
  );
}

export default function MainPage() {
  return (
    <div className="bg-[#0c0705] overflow-x-hidden relative">
      <GlobalInteractiveHover />
      <App />
      <IDCardAbout />
      <Projects />
      <Connect />
    </div>
  );
}