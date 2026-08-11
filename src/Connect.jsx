import React, { useRef, useState, useEffect } from "react";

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

export default function Connect() {
  const { ref: headingRef, revealed: headingRevealed } = useScrollReveal(0.2);
  const { ref: formRef, revealed: formRevealed } = useScrollReveal(0.1);
  const [focusedField, setFocusedField] = useState(null);
  const [ripple, setRipple] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setRipple(true);
    setTimeout(() => setRipple(false), 600);
  };

  const fields = [
    { id: "name", label: "Name", type: "text", placeholder: "Your Name" },
    { id: "email", label: "Email", type: "email", placeholder: "your.email@example.com" },
  ];

  return (
    <section
      id="connect"
      className="relative min-h-screen w-full bg-[#0c0705] px-6 py-28 text-[#f3ece3] md:px-12 overflow-hidden"
    >
      {/* Background ambient */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_30%_70%,rgba(232,96,31,0.1),transparent_60%)]" />

      <div className="mx-auto max-w-7xl">
        {/* Section Heading */}
        <div
          ref={headingRef}
          className={`reveal-on-scroll reveal-fade-up ${headingRevealed ? "revealed" : ""} mb-16`}
        >
          <span className="inline-block font-mono text-xs font-semibold tracking-[0.2em] text-[#e8601f] uppercase bg-[#e8601f]/10 px-3 py-1.5 rounded-lg mb-4">
            Contact
          </span>
          <h2 className="text-3xl font-extrabold sm:text-5xl lg:text-6xl">
            Let's{" "}
            <span className="text-shimmer">Connect</span>
          </h2>
          <p className="mt-4 max-w-lg text-white/50">
            Have a project in mind, an opportunity, or just want to chat? Reach out!
          </p>

          {/* Animated underline */}
          <div className="relative mt-6 h-[2px] w-32">
            <div
              className="h-full bg-gradient-to-r from-[#e8601f] to-transparent rounded-full"
              style={{
                width: headingRevealed ? "100%" : "0%",
                transition: "width 1s cubic-bezier(0.16, 1, 0.3, 1) 0.3s",
              }}
            />
          </div>
        </div>

        {/* Form */}
        <form
          ref={formRef}
          className={`max-w-xl space-y-6 reveal-on-scroll reveal-fade-up ${formRevealed ? "revealed" : ""}`}
          style={{ transitionDelay: "0.2s" }}
          onSubmit={handleSubmit}
        >
          {fields.map((field, i) => (
            <div
              key={field.id}
              className="relative"
              style={{
                opacity: formRevealed ? 1 : 0,
                transform: formRevealed ? "translateY(0)" : "translateY(20px)",
                transition: `all 0.6s cubic-bezier(0.16, 1, 0.3, 1) ${0.3 + i * 0.15}s`,
              }}
            >
              <label className="block text-sm font-medium text-white/80 mb-2">
                {field.label}
              </label>
              <div className="relative">
                <input
                  type={field.type}
                  placeholder={field.placeholder}
                  onFocus={() => setFocusedField(field.id)}
                  onBlur={() => setFocusedField(null)}
                  className="w-full rounded-xl border bg-white/[0.03] px-4 py-3.5 text-white placeholder-white/25 focus:outline-none transition-all duration-300"
                  style={{
                    borderColor:
                      focusedField === field.id
                        ? "#e8601f"
                        : "rgba(255,255,255,0.08)",
                    boxShadow:
                      focusedField === field.id
                        ? "0 0 0 3px rgba(232, 96, 31, 0.15), 0 0 30px rgba(232, 96, 31, 0.08)"
                        : "none",
                  }}
                />
                {/* Glowing underline that spreads from center */}
                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 h-[2px] rounded-full bg-[#e8601f] transition-all duration-500"
                  style={{
                    width: focusedField === field.id ? "100%" : "0%",
                    opacity: focusedField === field.id ? 1 : 0,
                    boxShadow: "0 0 10px rgba(232, 96, 31, 0.4)",
                  }}
                />
              </div>
            </div>
          ))}

          {/* Message textarea */}
          <div
            style={{
              opacity: formRevealed ? 1 : 0,
              transform: formRevealed ? "translateY(0)" : "translateY(20px)",
              transition: "all 0.6s cubic-bezier(0.16, 1, 0.3, 1) 0.6s",
            }}
          >
            <label className="block text-sm font-medium text-white/80 mb-2">
              Message
            </label>
            <div className="relative">
              <textarea
                rows="4"
                placeholder="Your Message..."
                onFocus={() => setFocusedField("message")}
                onBlur={() => setFocusedField(null)}
                className="w-full rounded-xl border bg-white/[0.03] px-4 py-3.5 text-white placeholder-white/25 focus:outline-none transition-all duration-300 resize-none"
                style={{
                  borderColor:
                    focusedField === "message"
                      ? "#e8601f"
                      : "rgba(255,255,255,0.08)",
                  boxShadow:
                    focusedField === "message"
                      ? "0 0 0 3px rgba(232, 96, 31, 0.15), 0 0 30px rgba(232, 96, 31, 0.08)"
                      : "none",
                }}
              />
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 h-[2px] rounded-full bg-[#e8601f] transition-all duration-500"
                style={{
                  width: focusedField === "message" ? "100%" : "0%",
                  opacity: focusedField === "message" ? 1 : 0,
                  boxShadow: "0 0 10px rgba(232, 96, 31, 0.4)",
                }}
              />
            </div>
          </div>

          {/* Send button with ripple */}
          <div
            style={{
              opacity: formRevealed ? 1 : 0,
              transform: formRevealed ? "translateY(0)" : "translateY(20px)",
              transition: "all 0.6s cubic-bezier(0.16, 1, 0.3, 1) 0.75s",
            }}
          >
            <button
              type="submit"
              className="group relative rounded-full bg-gradient-to-r from-[#f2652e] to-[#d9451e] px-8 py-3.5 font-semibold text-white shadow-lg shadow-orange-900/40 transition-all duration-300 hover:scale-105 hover:shadow-orange-700/50 active:scale-95 overflow-hidden"
            >
              <span className="relative z-10 flex items-center gap-2">
                Send Message
                <svg
                  viewBox="0 0 24 24"
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="m22 2-7 20-4-9-9-4Z" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M22 2 11 13" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>

              {/* Ripple effect */}
              {ripple && (
                <span
                  className="absolute inset-0 flex items-center justify-center"
                  style={{ pointerEvents: "none" }}
                >
                  <span
                    className="w-4 h-4 rounded-full bg-white/30"
                    style={{ animation: "ripple 0.6s ease-out" }}
                  />
                </span>
              )}

              {/* Hover gradient shift */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-r from-[#d9451e] to-[#f2652e] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}