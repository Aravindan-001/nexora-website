"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { staggerContainer, fadeUp } from "@/lib/motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";

/* ─── Terminal widget line data ──────────────────────────────────────────────── */
const TERMINAL_LINES: Array<{ content: string; type: "cmd" | "ok" | "info" | "comment" | "result" }> = [
  { content: "$ nexora build --prod", type: "cmd" },
  { content: "✓ TypeScript compiled", type: "ok" },
  { content: "✓ 48 routes optimised", type: "ok" },
  { content: "✓ AI agent NORA deployed", type: "ok" },
  { content: "✓ CDN invalidated", type: "ok" },
  { content: "→ Ready in 2.4s", type: "result" },
];

const STATS = [
  { number: "50+", label: "Projects" },
  { number: "8",   label: "Years exp." },
  { number: "100%", label: "Production-ready" },
];

/* ─── Terminal line colours ──────────────────────────────────────────────────── */
function lineColor(type: (typeof TERMINAL_LINES)[number]["type"]): string {
  switch (type) {
    case "cmd":     return "#C8F135";
    case "ok":      return "#86EFAC";
    case "result":  return "#C8F135";
    case "comment": return "#718096";
    default:        return "rgba(255,255,255,0.75)";
  }
}

/* ─── Hero component ─────────────────────────────────────────────────────────── */
export default function Hero() {
  const reduced    = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const heroOpacity = useTransform(scrollYProgress, [0, 0.55], [1, 0]);
  const textY       = useTransform(scrollYProgress, [0, 1], ["0%",  "8%"]);
  const visualY     = useTransform(scrollYProgress, [0, 1], ["0%", "-6%"]);

  return (
    <section
      ref={sectionRef}
      id="hero"
      aria-label="Nexora Labs — Product Engineering Studio"
      className="relative min-h-screen flex items-center overflow-hidden"
      style={{ background: "#0A0F1E" }}
    >
      {/* Dot grid background */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: "radial-gradient(circle, rgba(200,241,53,0.06) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
          maskImage: "radial-gradient(ellipse 80% 90% at 50% 50%, black 20%, transparent 100%)",
        }}
      />

      {/* Lime accent glow — top right */}
      <div
        aria-hidden="true"
        className="absolute pointer-events-none"
        style={{
          top: "-10%",
          right: "-5%",
          width: "45%",
          height: "55%",
          background: "radial-gradient(ellipse at top right, rgba(200,241,53,0.07) 0%, transparent 65%)",
        }}
      />

      {/* Bottom fade */}
      <div
        aria-hidden="true"
        className="absolute bottom-0 left-0 right-0 h-24 pointer-events-none"
        style={{ background: "linear-gradient(to top, #0A0F1E, transparent)" }}
      />

      <div className="nx-container relative z-10 w-full">
        <div
          className="flex flex-col lg:flex-row items-center gap-12 lg:gap-8"
          style={{ minHeight: "100vh", paddingTop: "6rem", paddingBottom: "4rem" }}
        >
          {/* ── LEFT: Copy ───────────────────────────────────────────── */}
          <motion.div
            className="w-full lg:w-[55%] flex flex-col gap-6 lg:pr-8"
            style={{ y: reduced ? 0 : textY }}
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
          >
            {/* Eyebrow */}
            <motion.div variants={fadeUp} className="flex items-center gap-2">
              <span className="nx-eyebrow-lime">Product Engineering Studio</span>
              <span style={{ color: "var(--nexora-lime)", opacity: 0.4 }}>·</span>
              <span className="nx-eyebrow">Nexora Labs</span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              variants={fadeUp}
              className="tracking-tight"
              style={{
                fontSize: "clamp(2.6rem, 5vw, 5rem)",
                lineHeight: 1.06,
                color: "#ffffff",
                letterSpacing: "-0.03em",
                fontWeight: 800,
              }}
            >
              We engineer
              <br />
              digital products
              <br />
              <span style={{ color: "rgba(255,255,255,0.45)", fontWeight: 500 }}>
                that move businesses.
              </span>
            </motion.h1>

            {/* Service strip */}
            <motion.p
              variants={fadeUp}
              className="text-xs tracking-widest uppercase"
              style={{ color: "var(--nexora-muted)", letterSpacing: "0.12em" }}
            >
              Web&nbsp;·&nbsp;Apps&nbsp;·&nbsp;SaaS&nbsp;·&nbsp;Agentic AI&nbsp;·&nbsp;Cloud
            </motion.p>

            {/* Body */}
            <motion.p
              variants={fadeUp}
              className="text-base leading-relaxed"
              style={{ color: "rgba(255,255,255,0.55)", maxWidth: "28rem" }}
            >
              From first commit to production — we architect and ship
              digital products that hold up under real-world load.
            </motion.p>

            {/* CTAs */}
            <motion.div variants={fadeUp} className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-sm font-semibold tracking-wide transition-all duration-200 hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[var(--nexora-lime)] focus-visible:ring-offset-[#0A0F1E]"
                style={{ background: "#C8F135", color: "#0A0F1E" }}
                aria-label="Start a project with Nexora"
              >
                Start a Project
                <span aria-hidden="true">→</span>
              </a>
              <a
                href="#work"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-sm font-semibold tracking-wide border transition-all duration-200 hover:bg-white/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--nexora-lime)]"
                style={{ borderColor: "rgba(255,255,255,0.18)", color: "#ffffff" }}
                aria-label="View Nexora's work"
              >
                View Our Work
              </a>
            </motion.div>

            {/* Trust strip */}
            <motion.div
              variants={fadeUp}
              className="flex items-center gap-3 pt-2"
            >
              <div className="flex items-center gap-1.5">
                <span
                  className="inline-block w-1.5 h-1.5 rounded-full shrink-0"
                  style={{ backgroundColor: "#4ADE80", boxShadow: "0 0 0 2px rgba(74,222,128,0.22)" }}
                  aria-hidden="true"
                />
                <span className="text-xs" style={{ color: "var(--nexora-muted)" }}>
                  Actively taking projects
                </span>
              </div>
              <span style={{ color: "rgba(255,255,255,0.2)" }}>·</span>
              <span className="text-xs" style={{ color: "var(--nexora-muted)" }}>
                Dindigul, TN
              </span>
            </motion.div>
          </motion.div>

          {/* ── RIGHT: Terminal Widget ────────────────────────────────── */}
          <motion.div
            className="w-full lg:w-[45%] flex items-center justify-center lg:justify-end"
            style={{ y: reduced ? 0 : visualY }}
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
          >
            <div
              className="w-full rounded-2xl overflow-hidden"
              style={{
                maxWidth: 420,
                background: "#0D1528",
                border: "1px solid rgba(255,255,255,0.1)",
                boxShadow: "0 24px 64px rgba(0,0,0,0.5), 0 0 0 1px rgba(255,255,255,0.04)",
              }}
            >
              {/* Title bar */}
              <div
                className="flex items-center justify-between px-4 py-3"
                style={{ borderBottom: "1px solid rgba(255,255,255,0.07)", background: "#111827" }}
              >
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-red-500/70" />
                  <span className="w-2.5 h-2.5 rounded-full bg-yellow-400/70" />
                  <span className="w-2.5 h-2.5 rounded-full" style={{ background: "#C8F135", opacity: 0.8 }} />
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[11px] font-medium" style={{ color: "rgba(255,255,255,0.4)" }}>
                    nexora — build
                  </span>
                  <motion.span
                    className="w-1.5 h-1.5 rounded-full"
                    style={{ background: "#4ADE80" }}
                    animate={{ opacity: [1, 0.4, 1] }}
                    transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
                  />
                </div>
                <div style={{ width: 42 }} />
              </div>

              {/* Terminal lines */}
              <div className="px-5 py-5 flex flex-col gap-2.5">
                {TERMINAL_LINES.map((line, i) => (
                  <motion.p
                    key={i}
                    className="font-mono text-xs leading-relaxed"
                    style={{ color: lineColor(line.type) }}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      duration: 0.35,
                      delay: 0.5 + i * 0.18,
                      ease: "easeOut",
                    }}
                  >
                    {line.content}
                  </motion.p>
                ))}

                {/* Blinking cursor */}
                <motion.span
                  className="font-mono text-xs"
                  style={{ color: "#C8F135" }}
                  animate={{ opacity: [1, 0, 1] }}
                  transition={{ duration: 0.9, repeat: Infinity }}
                  aria-hidden="true"
                >
                  ▋
                </motion.span>
              </div>

              {/* Stat chips */}
              <div
                className="grid grid-cols-3 gap-px"
                style={{ borderTop: "1px solid rgba(255,255,255,0.07)", background: "rgba(255,255,255,0.06)" }}
              >
                {STATS.map((stat) => (
                  <div
                    key={stat.label}
                    className="flex flex-col items-center py-4 gap-0.5"
                    style={{ background: "#0D1528" }}
                  >
                    <span
                      className="text-lg font-black leading-none"
                      style={{ color: "#C8F135" }}
                    >
                      {stat.number}
                    </span>
                    <span
                      className="text-[10px] font-medium tracking-wide text-center"
                      style={{ color: "rgba(255,255,255,0.45)" }}
                    >
                      {stat.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll cue */}
      <motion.div
        className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        style={{ opacity: heroOpacity, zIndex: 5 }}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 1.8 }}
        aria-hidden="true"
      >
        <span className="nx-eyebrow" style={{ color: "var(--nexora-subtle)" }}>Scroll</span>
        <motion.div
          className="w-px h-7"
          style={{ background: "linear-gradient(to bottom, var(--nexora-subtle), transparent)", originY: "top" }}
          animate={reduced ? {} : { scaleY: [1, 0.3, 1] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
        />
      </motion.div>
    </section>
  );
}
