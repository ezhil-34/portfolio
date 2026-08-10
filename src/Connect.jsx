import React from "react";

export default function Connect() {
  return (
    <section id="connect" className="relative min-h-screen w-full bg-[#0c0705] px-6 py-24 text-[#f3ece3] md:px-12">
      <div className="mx-auto max-w-7xl">
        <h2 className="text-3xl font-extrabold sm:text-5xl">
          Let's <span className="text-[#e8601f]">Connect</span>
        </h2>
        <p className="mt-4 max-w-lg text-white/60">
          Have a project in mind, an opportunity, or just want to chat? Reach out!
        </p>

        <form className="mt-12 max-w-xl space-y-6" onSubmit={(e) => e.preventDefault()}>
          <div>
            <label className="block text-sm font-medium text-white/80">Name</label>
            <input
              type="text"
              placeholder="Your Name"
              className="mt-2 w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white placeholder-white/30 focus:border-[#e8601f] focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-white/80">Email</label>
            <input
              type="email"
              placeholder="your.email@example.com"
              className="mt-2 w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white placeholder-white/30 focus:border-[#e8601f] focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-white/80">Message</label>
            <textarea
              rows="4"
              placeholder="Your Message..."
              className="mt-2 w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white placeholder-white/30 focus:border-[#e8601f] focus:outline-none"
            ></textarea>
          </div>
          <button
            type="submit"
            className="rounded-full bg-gradient-to-r from-[#f2652e] to-[#d9451e] px-8 py-3 font-semibold text-white shadow-lg shadow-orange-900/40 transition-all duration-300 hover:scale-105"
          >
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
}