"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { staggerContainer, fadeUp, defaultViewport } from "@/lib/motion";
import { PROJECTS, WA_PROJECT_URL } from "@/lib/constants";

/* ─── Per-project visual compositions (light palette) ───────────────────────── */

function SvaraaVisual() {
  return (
    <div className="w-full h-full flex flex-col gap-2 p-4 select-none" aria-hidden="true">
      <div className="flex items-center justify-between mb-1">
        <div className="flex gap-1.5 items-center">
          <div className="w-1.5 h-1.5 rounded-full" style={{ background: "#C8F135" }} />
          <div className="h-1.5 w-14 rounded-full" style={{ background: "rgba(10,15,30,0.1)" }} />
        </div>
        <div className="h-1.5 w-8 rounded-full" style={{ background: "rgba(200,241,53,0.5)" }} />
      </div>
      <div className="grid grid-cols-3 gap-1.5 flex-1">
        {[{ label: "Ring" }, { label: "Necklace" }, { label: "Earrings" }].map((item) => (
          <div
            key={item.label}
            className="rounded-lg flex flex-col gap-1 p-1.5 overflow-hidden"
            style={{ background: "rgba(10,15,30,0.04)", border: "1px solid rgba(10,15,30,0.07)" }}
          >
            <div className="rounded flex-1 w-full" style={{ background: "rgba(200,241,53,0.15)", minHeight: 28 }}>
              <div className="w-full h-full flex items-center justify-center">
                <div className="w-4 h-4 rounded-full" style={{ border: "1.5px solid rgba(120,171,0,0.4)" }} />
              </div>
            </div>
            <div className="h-1 w-3/4 rounded-full" style={{ background: "rgba(10,15,30,0.12)" }} />
            <div className="h-1 w-1/2 rounded-full" style={{ background: "rgba(200,241,53,0.5)" }} />
          </div>
        ))}
      </div>
      <div
        className="rounded-lg p-2 flex items-center justify-between gap-2"
        style={{ background: "rgba(10,15,30,0.03)", border: "1px solid rgba(10,15,30,0.06)" }}
      >
        <div className="flex flex-col gap-1">
          <div className="h-1 w-16 rounded-full" style={{ background: "rgba(10,15,30,0.15)" }} />
          <div className="h-1 w-10 rounded-full" style={{ background: "rgba(10,15,30,0.08)" }} />
        </div>
        <div className="px-2 py-0.5 rounded-full text-[8px] font-bold" style={{ background: "rgba(200,241,53,0.2)", color: "#4d7800", border: "1px solid rgba(200,241,53,0.4)" }}>
          Shipped
        </div>
      </div>
      <div className="flex gap-1.5">
        {["Docker", "Redis", "Nginx"].map((t) => (
          <div key={t} className="px-1.5 py-0.5 rounded text-[7px] font-medium" style={{ background: "rgba(10,15,30,0.05)", color: "#6B7280", border: "1px solid rgba(10,15,30,0.08)" }}>
            {t}
          </div>
        ))}
      </div>
    </div>
  );
}

function ICoreVisual() {
  return (
    <div className="w-full h-full flex gap-3 p-4 select-none" aria-hidden="true">
      <div
        className="flex-shrink-0 w-28 h-full rounded-2xl flex flex-col overflow-hidden"
        style={{ background: "#F7F8FA", border: "1.5px solid rgba(10,15,30,0.1)" }}
      >
        <div className="flex items-center justify-between px-3 py-1.5" style={{ background: "rgba(10,15,30,0.03)" }}>
          <div className="h-1 w-6 rounded-full" style={{ background: "rgba(10,15,30,0.15)" }} />
          <div className="w-1.5 h-1.5 rounded-full" style={{ background: "#C8F135" }} />
        </div>
        <div className="flex-1 p-2 flex flex-col gap-1.5">
          <div className="rounded-lg p-2 flex flex-col gap-1" style={{ background: "rgba(200,241,53,0.15)", border: "1px solid rgba(200,241,53,0.35)" }}>
            <div className="h-1 w-10 rounded-full" style={{ background: "rgba(120,171,0,0.4)" }} />
            <div className="text-[9px] font-bold" style={{ color: "#4d7800" }}>GPS ✓</div>
            <div className="h-1 w-8 rounded-full" style={{ background: "rgba(10,15,30,0.1)" }} />
          </div>
          <div className="grid grid-cols-2 gap-1">
            {["Leave", "Pay", "Req", "HR"].map((item) => (
              <div key={item} className="rounded p-1.5 flex flex-col items-center gap-0.5" style={{ background: "rgba(10,15,30,0.04)", border: "1px solid rgba(10,15,30,0.06)" }}>
                <div className="w-3 h-3 rounded-sm" style={{ background: "rgba(200,241,53,0.3)" }} />
                <div className="text-[6px]" style={{ color: "#9CA3AF" }}>{item}</div>
              </div>
            ))}
          </div>
          <div className="rounded p-1.5 flex items-center gap-1.5" style={{ background: "rgba(10,15,30,0.03)" }}>
            <div className="w-3 h-3 rounded-sm" style={{ background: "rgba(200,241,53,0.2)" }} />
            <div className="flex flex-col gap-0.5 flex-1">
              <div className="h-0.5 w-full rounded-full" style={{ background: "rgba(10,15,30,0.1)" }} />
              <div className="h-0.5 w-2/3 rounded-full" style={{ background: "rgba(10,15,30,0.06)" }} />
            </div>
          </div>
        </div>
      </div>
      <div className="flex-1 flex flex-col gap-2">
        <div className="rounded-lg p-2.5 flex flex-col gap-1.5" style={{ background: "rgba(10,15,30,0.03)", border: "1px solid rgba(10,15,30,0.07)" }}>
          <div className="flex items-center justify-between">
            <div className="h-1 w-12 rounded-full" style={{ background: "rgba(10,15,30,0.15)" }} />
            <div className="px-1.5 py-0.5 rounded-full text-[7px]" style={{ background: "rgba(200,241,53,0.2)", color: "#4d7800" }}>Live</div>
          </div>
          <div className="h-1 w-full rounded-full" style={{ background: "rgba(10,15,30,0.06)" }} />
          <div className="h-1 w-16 rounded-full" style={{ background: "rgba(200,241,53,0.4)" }} />
        </div>
        <div className="rounded-lg p-2.5 flex-1 flex flex-col gap-1.5" style={{ background: "rgba(10,15,30,0.03)", border: "1px solid rgba(10,15,30,0.07)" }}>
          <div className="h-1 w-10 rounded-full" style={{ background: "rgba(10,15,30,0.15)" }} />
          {[70, 45, 85, 55].map((w, i) => (
            <div key={i} className="flex items-center gap-1.5">
              <div className="h-1 w-3 rounded-full shrink-0" style={{ background: "rgba(10,15,30,0.08)" }} />
              <div className="h-1 rounded-full" style={{ width: `${w}%`, background: i === 0 ? "rgba(200,241,53,0.6)" : "rgba(10,15,30,0.08)" }} />
            </div>
          ))}
        </div>
        <div className="flex gap-1.5">
          {["Flutter", "Firebase"].map((t) => (
            <div key={t} className="px-1.5 py-0.5 rounded text-[7px] font-medium" style={{ background: "rgba(200,241,53,0.15)", color: "#4d7800", border: "1px solid rgba(200,241,53,0.3)" }}>
              {t}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function NoraVisual() {
  return (
    <div className="w-full h-full flex flex-col gap-2 p-4 select-none" aria-hidden="true">
      <div className="flex items-center gap-2 mb-0.5">
        <div className="w-2 h-2 rounded-full" style={{ background: "#C8F135", boxShadow: "0 0 6px rgba(200,241,53,0.5)" }} />
        <div className="h-1.5 w-12 rounded-full" style={{ background: "rgba(200,241,53,0.5)" }} />
        <div className="ml-auto h-1 w-8 rounded-full" style={{ background: "rgba(10,15,30,0.1)" }} />
      </div>
      <div className="flex flex-col gap-1.5 flex-1">
        {[
          { label: "Input",  sub: "Goal specified",          active: false },
          { label: "Agent",  sub: "LangGraph orchestration", active: true  },
          { label: "RAG",    sub: "Knowledge graph query",   active: false },
          { label: "Tools",  sub: "API · DB · Webhooks",     active: false },
          { label: "Output", sub: "Task completed",          active: false },
        ].map((step, i) => (
          <div
            key={step.label}
            className="flex items-center gap-2.5 px-2.5 py-1.5 rounded-lg"
            style={{
              background: step.active ? "rgba(200,241,53,0.15)" : "rgba(10,15,30,0.03)",
              border: `1px solid ${step.active ? "rgba(200,241,53,0.4)" : "rgba(10,15,30,0.07)"}`,
            }}
          >
            <div
              className="w-4 h-4 rounded-full flex items-center justify-center text-[7px] font-bold shrink-0"
              style={{
                background: step.active ? "#C8F135" : "rgba(10,15,30,0.06)",
                color: step.active ? "#0A0F1E" : "#9CA3AF",
              }}
            >
              {String(i + 1).padStart(2, "0")}
            </div>
            <div className="flex flex-col gap-0.5 min-w-0 flex-1">
              <div className="text-[8px] font-bold" style={{ color: step.active ? "#4d7800" : "#374151" }}>
                {step.label}
              </div>
              <div className="text-[7px] truncate" style={{ color: "#9CA3AF" }}>
                {step.sub}
              </div>
            </div>
            {step.active && <div className="w-1 h-1 rounded-full shrink-0" style={{ background: "#C8F135" }} />}
          </div>
        ))}
      </div>
      <div className="flex gap-1.5 flex-wrap">
        {["FastAPI", "PostgreSQL", "RAG"].map((t) => (
          <div key={t} className="px-1.5 py-0.5 rounded text-[7px] font-medium" style={{ background: "rgba(200,241,53,0.15)", color: "#4d7800", border: "1px solid rgba(200,241,53,0.3)" }}>
            {t}
          </div>
        ))}
      </div>
    </div>
  );
}

function PerceptionVisual() {
  const bars = [62, 78, 45, 91, 55, 83, 67];
  return (
    <div className="w-full h-full flex flex-col gap-2 p-4 select-none" aria-hidden="true">
      <div className="flex items-center justify-between">
        <div className="flex flex-col gap-0.5">
          <div className="h-1.5 w-20 rounded-full" style={{ background: "rgba(10,15,30,0.15)" }} />
          <div className="h-1 w-14 rounded-full" style={{ background: "rgba(10,15,30,0.07)" }} />
        </div>
        <div className="px-2 py-1 rounded-full text-[7px] font-bold" style={{ background: "rgba(200,241,53,0.2)", color: "#4d7800", border: "1px solid rgba(200,241,53,0.4)" }}>
          Live analysis
        </div>
      </div>
      {/* Sentiment label row — qualitative categories, no fabricated percentages */}
      <div className="flex gap-2">
        {[
          { label: "Positive", accent: "#7aab00",              border: "rgba(200,241,53,0.4)" },
          { label: "Neutral",  accent: "#6B7280",              border: "rgba(10,15,30,0.1)"  },
          { label: "Negative", accent: "rgba(220,80,80,0.8)",  border: "rgba(220,80,80,0.15)" },
        ].map((s) => (
          <div
            key={s.label}
            className="flex-1 rounded-lg p-2 flex items-center gap-1.5"
            style={{ background: "rgba(10,15,30,0.03)", border: `1px solid ${s.border}` }}
          >
            <div className="w-1.5 h-1.5 rounded-full shrink-0" style={{ background: s.accent }} />
            <div className="text-[8px] font-semibold" style={{ color: s.accent }}>{s.label}</div>
          </div>
        ))}
      </div>
      <div className="flex-1 flex flex-col gap-1">
        <div className="h-1 w-12 rounded-full mb-1" style={{ background: "rgba(10,15,30,0.08)" }} />
        <div className="flex items-end gap-1 h-12">
          {bars.map((h, i) => (
            <div
              key={i}
              className="flex-1 rounded-sm"
              style={{
                height: `${h}%`,
                background: i === 3 ? "#C8F135" : "rgba(200,241,53,0.3)",
              }}
            />
          ))}
        </div>
      </div>
      <div className="flex gap-1 flex-wrap">
        {["Sentiment", "Emotion", "Toxicity", "NLP"].map((t) => (
          <div key={t} className="px-1.5 py-0.5 rounded text-[7px] font-medium" style={{ background: "rgba(10,15,30,0.05)", color: "#6B7280", border: "1px solid rgba(10,15,30,0.08)" }}>
            {t}
          </div>
        ))}
      </div>
    </div>
  );
}

const VISUALS: Record<string, React.ReactNode> = {
  "svaraa-jewels": <SvaraaVisual />,
  "icore-ess":     <ICoreVisual />,
  "nora":          <NoraVisual />,
  "perceptioniq":  <PerceptionVisual />,
};

const PROJECT_META: Record<string, { num: string; category: string }> = {
  "svaraa-jewels": { num: "01", category: "E-Commerce" },
  "icore-ess":     { num: "02", category: "Enterprise Mobile" },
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
      style={{ background: "#FFFFFF" }}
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
              style={{ fontSize: "clamp(1.9rem, 3.5vw, 3rem)", color: "#0A0F1E", fontWeight: 700 }}
            >
              Built for real-world use.
            </motion.h2>
          </div>
          <motion.p
            variants={fadeUp}
            className="text-sm leading-relaxed max-w-xs"
            style={{ color: "#6B7280" }}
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
            const meta     = PROJECT_META[project.id] ?? { num: "01", category: project.category };
            const visual   = VISUALS[project.id];
            const linkHref = project.githubUrl ?? WA_PROJECT_URL;
            const linkLabel = project.githubUrl ? `View ${project.name} on GitHub` : `Discuss ${project.name} on WhatsApp`;
            const linkText  = project.githubUrl ? "View on GitHub ↗" : "Start a Conversation ↗";

            return (
              <motion.article
                key={project.id}
                variants={fadeUp}
                className="group relative rounded-2xl overflow-hidden flex flex-col"
                style={{
                  border: `1px solid ${isActive ? "rgba(200,241,53,0.6)" : "rgba(10,15,30,0.09)"}`,
                  background: "#FFFFFF",
                  boxShadow: isActive
                    ? "0 8px 32px rgba(10,15,30,0.1), 0 0 0 1px rgba(200,241,53,0.3)"
                    : "0 1px 4px rgba(10,15,30,0.06)",
                  transition: "border-color 0.3s, box-shadow 0.3s",
                }}
                onMouseEnter={() => setActiveId(project.id)}
                onMouseLeave={() => setActiveId(null)}
                onFocus={() => setActiveId(project.id)}
                onBlur={() => setActiveId(null)}
              >
                {/* ── Project Visual ── */}
                <div
                  className="relative overflow-hidden"
                  style={{
                    height: 200,
                    background: "#F7F8FA",
                    borderBottom: `1px solid ${isActive ? "rgba(200,241,53,0.4)" : "rgba(10,15,30,0.07)"}`,
                  }}
                >
                  {/* Category badge */}
                  <div
                    className="absolute top-3 left-3 z-10 text-[10px] font-bold tracking-widest uppercase px-2.5 py-1 rounded-full"
                    style={{
                      background: "rgba(200,241,53,0.2)",
                      color: "#4d7800",
                      border: "1px solid rgba(200,241,53,0.45)",
                    }}
                  >
                    {meta.category}
                  </div>

                  {/* Project number watermark */}
                  <div
                    className="absolute bottom-2 right-4 font-black leading-none pointer-events-none"
                    style={{ fontSize: "4rem", color: "#0A0F1E", opacity: 0.04 }}
                    aria-hidden="true"
                  >
                    {meta.num}
                  </div>

                  <div className="w-full h-full">{visual}</div>

                  {/* Hover overlay */}
                  <motion.div
                    className="absolute inset-0 flex items-center justify-center pointer-events-none"
                    style={{ background: "rgba(247,248,250,0.88)" }}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: isActive ? 1 : 0 }}
                    transition={{ duration: 0.2 }}
                    aria-hidden="true"
                  >
                    <span
                      className="text-sm font-semibold px-4 py-2 rounded-full"
                      style={{ background: "rgba(200,241,53,0.25)", color: "#4d7800", border: "1px solid rgba(200,241,53,0.5)" }}
                    >
                      {linkText}
                    </span>
                  </motion.div>
                </div>

                {/* ── Content ── */}
                <div className="p-6 flex flex-col gap-3 flex-1">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="text-xl font-bold tracking-tight" style={{ color: "#0A0F1E" }}>
                      {project.name}
                    </h3>
                    <motion.span
                      className="text-base shrink-0 mt-0.5"
                      style={{ color: "#9CA3AF" }}
                      animate={{
                        rotate: isActive ? 45 : 0,
                        x:      isActive ? 2 : 0,
                        y:      isActive ? -2 : 0,
                        color:  isActive ? "#7aab00" : "#9CA3AF",
                      }}
                      transition={{ duration: 0.2 }}
                      aria-hidden="true"
                    >
                      ↗
                    </motion.span>
                  </div>

                  <p className="text-sm leading-relaxed flex-1" style={{ color: "#6B7280" }}>
                    {project.description}
                  </p>

                  {/* Tech tags */}
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {project.technologies.map((t) => (
                      <span
                        key={t}
                        className="text-[10px] font-medium px-2.5 py-1 rounded-full"
                        style={{
                          background: "rgba(10,15,30,0.05)",
                          border: "1px solid rgba(10,15,30,0.08)",
                          color: "#6B7280",
                        }}
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  {/* CTA link */}
                  <a
                    href={linkHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold mt-1 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8F135] rounded-sm"
                    style={{ color: isActive ? "#4d7800" : "#9CA3AF" }}
                    aria-label={linkLabel}
                  >
                    {linkText}
                  </a>
                </div>
              </motion.article>
            );
          })}
        </motion.div>

        {/* Bottom callout */}
        <motion.div
          className="mt-12 rounded-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 p-8"
          style={{
            background: "#F7F8FA",
            border: "1px solid rgba(10,15,30,0.08)",
          }}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={defaultViewport}
          transition={{ duration: 0.5 }}
        >
          <div>
            <p className="font-semibold text-lg" style={{ color: "#0A0F1E" }}>
              Building something new?
            </p>
            <p className="text-sm mt-0.5" style={{ color: "#6B7280" }}>
              Every project starts with a conversation.
            </p>
          </div>
          <a
            href={WA_PROJECT_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-bold tracking-wide shrink-0 transition-all duration-200 hover:brightness-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8F135]"
            style={{ background: "#C8F135", color: "#0A0F1E" }}
          >
            Start a Project →
          </a>
        </motion.div>
      </div>
    </section>
  );
}
