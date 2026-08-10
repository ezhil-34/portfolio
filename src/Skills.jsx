"use client";

import React, { useState, useRef, useCallback, useEffect } from "react";
import { Upload } from "lucide-react";

export default function IDCardAbout() {
  const [photo, setPhoto] = useState(null);
  const [dragging, setDragging] = useState(false);

  const rigRef = useRef(null);
  const pivotRef = useRef(null);
  const stateRef = useRef({
    theta: 0.12, // radians initial offset for gentle entrance swing
    omega: 0,
    dragging: false,
    lastAngle: 0,
    lastTime: 0,
    rafId: null,
  });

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
      s.theta = 0;
      s.omega = 0;
      applyTransform(0);
      return;
    }

    // Tuned physics parameters for extra smooth pendulum decay
    const stiffness = 7.5;
    const damping = 0.89;
    let last = performance.now();

    const step = (now) => {
      const dt = Math.min((now - last) / 1000, 0.02); // capped step for consistency
      last = now;

      const angAccel = -stiffness * Math.sin(s.theta) - damping * s.omega;
      s.omega += angAccel * dt;
      s.theta += s.omega * dt;
      applyTransform(s.theta);

      if (Math.abs(s.omega) > 0.001 || Math.abs(s.theta) > 0.001) {
        s.rafId = requestAnimationFrame(step);
      } else {
        s.theta = 0;
        s.omega = 0;
        applyTransform(0);
        s.rafId = null;
      }
    };
    s.rafId = requestAnimationFrame(step);
  }, [reducedMotion]);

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

  const handlePhoto = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => setPhoto(reader.result);
    reader.readAsDataURL(file);
  };

  useEffect(() => {
    applyTransform(stateRef.current.theta);
    animate();
    return () => {
      if (stateRef.current.rafId) cancelAnimationFrame(stateRef.current.rafId);
    };
  }, [animate]);

  return (
    <div className="h-screen w-full bg-[#130E0A] flex flex-col md:flex-row overflow-hidden select-none">
      <style>{`
        .font-display { font-family: 'Space Grotesk', sans-serif; }
        .font-body { font-family: 'Inter', sans-serif; }
        .font-mono { font-family: 'JetBrains Mono', monospace; }
      `}</style>

      {/* LEFT PANEL: Hanging ID Card */}
      <div className="relative w-full md:w-[45%] lg:w-[40%] h-[50vh] md:h-full flex items-center justify-center bg-[#130E0A] border-b md:border-b-0 md:border-r border-[#2A1F17] overflow-hidden">
        {/* Subtle grid pattern background */}
        <div
          className="absolute inset-0 opacity-[0.05] pointer-events-none"
          style={{
            backgroundImage:
              "linear-gradient(#FAF4EE 1px, transparent 1px), linear-gradient(90deg, #FAF4EE 1px, transparent 1px)",
            backgroundSize: "28px 28px",
          }}
        />

        {/* Top support rail */}
        <div className="absolute top-8 md:top-12 w-36 h-1.5 rounded-full bg-[#2A1F17] shadow-inner" />

        <div className="relative flex flex-col items-center pt-8 md:pt-12">
          {/* Fixed pivot point */}
          <div
            ref={pivotRef}
            className="w-4 h-4 rounded-full border-4 border-[#3D2B20] z-10 bg-[#130E0A] shadow-md"
          />

          {/* Rotating Rig */}
          <div
            ref={rigRef}
            className="flex flex-col items-center -mt-1 origin-top transition-shadow duration-300"
            style={{ willChange: "transform" }}
          >
            {/* Lanyard string (Orange gradient) */}
            <div className="w-[3px] h-16 md:h-20 bg-gradient-to-b from-[#3D2B20] via-[#EA580C] to-[#F97316]" />
            {/* Metallic / Plastic clip */}
            <div className="w-8 h-3.5 rounded-sm bg-[#EA580C] -mb-1 shadow-lg border border-[#F97316]/30" />
            <div className="w-2.5 h-3 bg-[#3D2B20] -mb-px" />

            {/* CARD */}
            <div
              onPointerDown={onPointerDown}
              onPointerMove={onPointerMove}
              onPointerUp={endDrag}
              onPointerCancel={endDrag}
              className={`relative w-60 sm:w-68 md:w-72 rounded-2xl bg-[#FFFCF9] border border-[#FDBA74]/30 px-6 pt-7 pb-5 mt-1 touch-none transition-shadow duration-300 ease-out ${
                dragging
                  ? "cursor-grabbing shadow-2xl shadow-orange-950/70 scale-[1.01]"
                  : "cursor-grab shadow-xl shadow-black/60 hover:shadow-2xl hover:shadow-orange-950/40"
              }`}
            >
              {/* Badge Slot Cutout */}
              <div className="absolute top-3 left-1/2 -translate-x-1/2 w-6 h-2 rounded-full bg-[#130E0A]/80 shadow-inner" />
              {/* Top Color Stripe */}
              <div className="absolute top-0 left-0 right-0 h-2 rounded-t-2xl bg-gradient-to-r from-[#EA580C] to-[#F97316]" />

              {/* Photo Upload Avatar */}
              <label
                htmlFor="photo-upload"
                className="group relative mx-auto mt-3 mb-3 w-24 h-24 sm:w-28 sm:h-28 rounded-full overflow-hidden border-4 border-[#130E0A]/90 bg-[#F6ECE1] flex items-center justify-center cursor-pointer transition-transform duration-300 hover:scale-105"
              >
                {photo ? (
                  <img
                    src={photo}
                    alt="Profile"
                    className="w-full h-full object-cover"
                    draggable={false}
                  />
                ) : (
                  <span className="font-mono text-[10px] text-[#2A1F17]/60 text-center px-2 font-medium">
                    ADD<br />PHOTO
                  </span>
                )}
                <div className="absolute inset-0 bg-[#EA580C]/80 opacity-0 group-hover:opacity-100 transition-all duration-300 backdrop-blur-xs flex items-center justify-center">
                  <Upload size={22} className="text-white drop-shadow-sm" />
                </div>
              </label>
              <input
                id="photo-upload"
                type="file"
                accept="image/*"
                onChange={handlePhoto}
                className="hidden"
              />

              {/* ID Details */}
              <div className="text-center">
                <h2 className="font-display font-bold text-lg text-[#1C130E] leading-tight tracking-tight">
                  Alex Rivera
                </h2>
                <p className="font-mono text-[10px] tracking-widest text-[#EA580C] mt-1 font-semibold uppercase">
                  Product Designer
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-dashed border-[#1C130E]/15 flex items-center justify-between">
                <span className="font-mono text-[10px] text-[#1C130E]/60 font-medium">
                  ID&nbsp;NO.&nbsp;0417
                </span>
                <span className="font-mono text-[10px] text-[#1C130E]/60 font-medium">
                  EXP&nbsp;12/27
                </span>
              </div>

              {/* Decorative Barcode */}
              <div className="mt-3 h-5 flex items-end gap-[2px] overflow-hidden opacity-80">
                {[3, 1, 2, 4, 1, 3, 2, 1, 4, 2, 3, 1, 2, 4, 1, 3, 2, 1, 4, 2, 3, 1].map((h, i) => (
                  <div
                    key={i}
                    className="bg-[#1C130E] flex-1 rounded-xs"
                    style={{ height: `${h * 4}px` }}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Micro Hint */}
        <p className="absolute bottom-4 left-1/2 -translate-x-1/2 font-mono text-[10px] text-[#F97316]/70 tracking-wider uppercase">
          drag badge &amp; release
        </p>
      </div>

      {/* RIGHT PANEL: About Content */}
      <div className="w-full md:w-[55%] lg:w-[60%] h-[50vh] md:h-full flex items-center justify-center px-6 sm:px-12 md:px-16 py-8 md:py-0 bg-[#FAF4EE] overflow-y-auto">
        <div className="max-w-lg">
          <span className="inline-block font-mono text-xs font-semibold tracking-[0.2em] text-[#EA580C] uppercase bg-[#EA580C]/10 px-2.5 py-1 rounded-md">
            About
          </span>
          <h1 className="font-display font-bold text-3xl sm:text-4xl md:text-5xl text-[#1C130E] mt-3 leading-[1.08]">
            Hi, I'm Alex.
          </h1>
          <p className="font-body text-[#1C130E]/80 mt-5 text-sm sm:text-base leading-relaxed">
            I design interfaces for tools people rely on every day &mdash;
            translating messy workflows into calm, obvious screens. Currently
            focused on design systems and the small interactions that make a
            product feel considered.
          </p>
          <p className="font-body text-[#1C130E]/80 mt-3 text-sm sm:text-base leading-relaxed">
            Outside of work you'll find me sketching type specimens,
            restoring an old film camera, or arguing about the correct amount
            of border-radius.
          </p>

          {/* Tags */}
          <div className="mt-6 flex flex-wrap gap-2">
            {[
              "Product Design",
              "Design Systems",
              "Prototyping",
              "React",
              "Figma",
            ].map((tag) => (
              <span
                key={tag}
                className="font-mono text-[11px] font-medium uppercase tracking-wide px-3 py-1.5 rounded-full bg-[#EA580C]/10 text-[#EA580C] border border-[#EA580C]/20 hover:bg-[#EA580C]/20 hover:scale-105 transition-all duration-200 cursor-default"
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