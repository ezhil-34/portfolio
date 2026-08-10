import React from "react";

export default function Experience() {
  const experiences = [
    {
      role: "Software Developer",
      company: "Tech Company",
      period: "2023 - Present",
      description: "Developing responsive web apps and scalable full-stack features using React, Node.js, and modern APIs.",
    },
    {
      role: "Junior Web Developer",
      company: "Digital Agency",
      period: "2022 - 2023",
      description: "Built pixel-perfect UI designs, integrated client backend endpoints, and optimized performance metrics.",
    },
  ];

  return (
    <section id="experience" className="relative min-h-screen w-full bg-[#0c0705] px-6 py-24 text-[#f3ece3] md:px-12">
      <div className="mx-auto max-w-7xl">
        <h2 className="text-3xl font-extrabold sm:text-5xl">
          Work <span className="text-[#e8601f]">Experience</span>
        </h2>
        <p className="mt-4 max-w-lg text-white/60">
          A summary of my professional background and engineering contributions.
        </p>

        <div className="mt-12 flex flex-col gap-8">
          {experiences.map((exp, index) => (
            <div
              key={index}
              className="relative rounded-2xl border border-white/10 bg-white/5 p-8 backdrop-blur-md transition-all duration-300 hover:border-[#e8601f]/50"
            >
              <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                <h3 className="text-2xl font-bold text-white">{exp.role}</h3>
                <span className="text-sm font-medium text-[#e8601f]">{exp.period}</span>
              </div>
              <p className="mt-1 text-lg font-medium text-white/80">{exp.company}</p>
              <p className="mt-4 text-base leading-relaxed text-white/60">{exp.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}