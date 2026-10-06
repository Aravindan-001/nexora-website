"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { staggerContainer, fadeUp, defaultViewport } from "@/lib/motion";
import { PROJECTS } from "@/lib/constants";

const PROJECT_META: Record<string, { num: string; category: string }> = {
  "svaraa-jewels": { num: "01", category: "E-Commerce" },
  "icore-ess":     { num: "02", category: "Enterprise" },
  "nora":          { num: "03", category: "Agentic AI" },
  "perceptioniq":  { num: "04", category: "AI Platform" },
};

export default function Work() {
  const [activeId, setActiveId] = useState<string | null>(null);

  return (
    <section
      id="work"
      aria-label="Selected work"
      className="nx-section"
      style={{ background: "#0D1528" }}
    >
      <div className="nx-container">
        {/* Header */}
        <motion.div
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-16"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
        >
          <div className="flex flex-col gap-3">
            <motion.span variants={fadeUp} className="nx-eyebrow-lime">
              Selected Work
            </motion.span>
            <motion.h2
              variants={fadeUp}
              style={{ fontSize: "clamp(1.9rem, 3.5vw, 3rem)", color: "#ffffff", fontWeight: 700 }}
            >
              Built for real-world use.
            </motion.h2>
          </div>
          <motion.p
            variants={fadeUp}
            className="text-sm leading-relaxed max-w-xs"
            style={{ color: "var(--nexora-muted)" }}
          >
            Production systems, not prototypes.
          </motion.p>
        </motion.div>

        {/* Project grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
        >
          {PROJECTS.map((project) => {
            const isActive = activeId === project.id;
            const meta = PROJECT_META[project.id] ?? { num: "01", category: project.category };
            return (
              <motion.article
                key={project.id}
                variants={fadeUp}
                className="group relative rounded-2xl overflow-hidden flex flex-col transition-all duration-300"
                style={{
                  border: "1px solid rgba(255,255,255,0.08)",
                  background: "#0D1528",
                  boxShadow: isActive
                    ? "0 0 0 1px rgba(200,241,53,0.3), 0 12px 40px rgba(0,0,0,0.4)"
                    : "0 2px 8px rgba(0,0,0,0.2)",
                }}
                onMouseEnter={() => setActiveId(project.id)}
                onMouseLeave={() => setActiveId(null)}
                onFocus={() => setActiveId(project.id)}
                onBlur={() => setActiveId(null)}
                aria-label={`${project.name} — ${project.category}`}
              >
                {/* Visual header area */}
                <div
                  className="relative h-40 flex items-end p-6 overflow-hidden"
                  style={{ background: "#111827" }}
                >
                  {/* Large number decoration */}
                  <span
                    className="absolute right-4 top-1/2 -translate-y-1/2 font-black leading-none select-none pointer-events-none"
                    style={{
                      fontSize: "5rem",
                      color: "#C8F135",
                      opacity: 0.12,
                    }}
                    aria-hidden="true"
                  >
                    {meta.num}
                  </span>

                  {/* Category label */}
                  <span
                    className="relative z-10 text-[10px] font-bold tracking-widest uppercase px-3 py-1 rounded-full"
                    style={{
                      background: "rgba(200,241,53,0.12)",
                      color: "#C8F135",
                      border: "1px solid rgba(200,241,53,0.2)",
                    }}
                  >
                    {meta.category}
                  </span>

                  {/* Hover overlay */}
                  <motion.div
                    className="absolute inset-0 flex items-center justify-center"
                    style={{ background: "rgba(10,15,30,0.88)" }}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: isActive ? 1 : 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <span className="text-sm font-semibold text-white tracking-wide">
                      View Case →
                    </span>
                  </motion.div>
                </div>

                {/* Content */}
                <div className="p-6 flex flex-col gap-3 flex-1">
                  <div className="flex items-start justify-between gap-3">
                    <h3
                      className="text-xl font-bold tracking-tight"
                      style={{ color: "#ffffff" }}
                    >
                      {project.name}
                    </h3>
                    <motion.span
                      className="text-lg shrink-0 mt-0.5"
                      style={{ color: "rgba(255,255,255,0.3)" }}
                      animate={{ rotate: isActive ? 45 : 0, x: isActive ? 2 : 0, y: isActive ? -2 : 0 }}
                      transition={{ duration: 0.2 }}
                      aria-hidden="true"
                    >
                      ↗
                    </motion.span>
                  </div>

                  <p className="text-sm leading-relaxed" style={{ color: "rgba(255,255,255,0.55)" }}>
                    {project.description}
                  </p>

                  {/* Tech tags */}
                  <div className="flex flex-wrap gap-1.5 mt-auto pt-2">
                    {project.technologies.map((t) => (
                      <span
                        key={t}
                        className="text-[10px] font-medium px-2.5 py-1 rounded-full"
                        style={{
                          background: "rgba(255,255,255,0.06)",
                          border: "1px solid rgba(255,255,255,0.1)",
                          color: "rgba(255,255,255,0.5)",
                        }}
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Accessible link */}
                <a
                  href={`/work/${project.slug}`}
                  className="absolute inset-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--nexora-lime)] focus-visible:ring-inset rounded-2xl"
                  aria-label={`View ${project.name} case study`}
                  tabIndex={0}
                />
              </motion.article>
            );
          })}
        </motion.div>

        {/* Bottom callout */}
        <motion.div
          className="mt-12 rounded-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 p-8"
          style={{
            background: "#0A0F1E",
            border: "1px solid rgba(255,255,255,0.08)",
          }}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={defaultViewport}
          transition={{ duration: 0.5 }}
        >
          <div>
            <p className="font-semibold text-lg" style={{ color: "#ffffff" }}>
              Building something new?
            </p>
            <p className="text-sm mt-0.5" style={{ color: "rgba(255,255,255,0.55)" }}>
              Every project starts with a conversation.
            </p>
          </div>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-bold tracking-wide shrink-0 transition-all duration-200 hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--nexora-lime)]"
            style={{ background: "#C8F135", color: "#0A0F1E" }}
          >
            Start a Project →
          </a>
        </motion.div>
      </div>
    </section>
  );
}
