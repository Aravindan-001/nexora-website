"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { staggerContainer, fadeUp } from "@/lib/motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { WA_PROJECT_URL, WA_COLLAB_URL } from "@/lib/constants";

/* ─── Terminal widget line data ──────────────────────────────────────────────── */
const TERMINAL_LINES: Array<{ content: string; type: "cmd" | "ok" | "info" | "comment" | "result" }> = [
  { content: "$ nexora build --production", type: "cmd" },
  { content: "✓ Product architecture ready", type: "ok" },
  { content: "✓ Web + mobile systems connected", type: "ok" },
  { content: "✓ AI agents configured", type: "ok" },
  { content: "✓ Cloud infrastructure provisioned", type: "ok" },
  { content: "→ Deployment ready", type: "result" },
];

/* ─── Floating system element data ──────────────────────────────────────────── */
const SYSTEM_NODES: Array<{
  label: string;
  icon: string;
  top: string;
  right?: string;
  left?: string;
  delay: number;
  floatY: number[];
}> = [
  { label: "AI Agent",  icon: "⬡", top: "12%", right: "-6%", delay: 0.6, floatY: [0, -6, 0] },
  { label: "Database",  icon: "◫", top: "52%", right: "-8%", delay: 1.0, floatY: [0, 5, 0]  },
  { label: "Cloud",     icon: "◈", top: "80%", left: "0%",   delay: 1.3, floatY: [0, -4, 0] },
];

/* ─── Terminal line colours — light console ──────────────────────────────────── */
function lineColor(type: (typeof TERMINAL_LINES)[number]["type"]): string {
  switch (type) {
    case "cmd":     return "#7aab00";          /* lime-dark for legibility */
    case "ok":      return "#16a34a";          /* green */
    case "result":  return "#7aab00";
    case "comment": return "#9CA3AF";
    default:        return "#374151";
  }
}

export default function Hero() {
  const reduced    = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const heroOpacity = useTransform(scrollYProgress, [0, 0.55], [1, 0]);
  const textY       = useTransform(scrollYProgress, [0, 1], ["0%", "8%"]);
  const visualY     = useTransform(scrollYProgress, [0, 1], ["0%", "-6%"]);

  return (
    <section
      ref={sectionRef}
      id="hero"
      aria-label="Nexora Labs — Product Engineering Studio"
      className="relative min-h-screen flex items-center overflow-hidden"
      style={{ background: "#FFFFFF" }}
    >
      {/* Subtle dot grid */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: "radial-gradient(circle, rgba(10,15,30,0.055) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
          maskImage: "radial-gradient(ellipse 80% 90% at 50% 50%, black 20%, transparent 100%)",
        }}
      />

      {/* Lime accent — very soft, top right */}
      <div
        aria-hidden="true"
        className="absolute pointer-events-none"
        style={{
          top: "-10%",
          right: "-5%",
          width: "45%",
          height: "55%",
          background: "radial-gradient(ellipse at top right, rgba(200,241,53,0.12) 0%, transparent 65%)",
        }}
      />

      {/* Bottom fade to next section */}
      <div
        aria-hidden="true"
        className="absolute bottom-0 left-0 right-0 h-24 pointer-events-none"
        style={{ background: "linear-gradient(to top, #F7F8FA, transparent)" }}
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
              <span style={{ color: "#C8F135", opacity: 0.6 }}>·</span>
              <span className="nx-eyebrow">Nexora Labs</span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              variants={fadeUp}
              className="tracking-tight"
              style={{
                fontSize: "clamp(2.6rem, 5vw, 5rem)",
                lineHeight: 1.06,
                color: "#0A0F1E",
                letterSpacing: "-0.03em",
                fontWeight: 800,
              }}
            >
              We engineer
              <br />
              digital products
              <br />
              <span style={{ color: "rgba(10,15,30,0.35)", fontWeight: 500 }}>
                that move businesses.
              </span>
            </motion.h1>

            {/* Service strip */}
            <motion.p
              variants={fadeUp}
              className="text-xs tracking-widest uppercase"
              style={{ color: "#9CA3AF", letterSpacing: "0.12em" }}
            >
              Web&nbsp;·&nbsp;Apps&nbsp;·&nbsp;SaaS&nbsp;·&nbsp;Agentic AI&nbsp;·&nbsp;Cloud
            </motion.p>

            {/* Body */}
            <motion.p
              variants={fadeUp}
              className="text-base leading-relaxed"
              style={{ color: "#6B7280", maxWidth: "28rem" }}
            >
              From idea to production — we design and engineer digital products
              built for real-world use.
            </motion.p>

            {/* CTAs */}
            <motion.div variants={fadeUp} className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href={WA_PROJECT_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-sm font-semibold tracking-wide transition-all duration-200 hover:brightness-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#C8F135] focus-visible:ring-offset-white"
                style={{ background: "#C8F135", color: "#0A0F1E" }}
                aria-label="Start a project with Nexora on WhatsApp"
              >
                Start a Project
                <span aria-hidden="true">→</span>
              </a>
              <a
                href={WA_COLLAB_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-sm font-semibold tracking-wide border transition-all duration-200 hover:bg-black/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8F135]"
                style={{ borderColor: "rgba(10,15,30,0.18)", color: "#0A0F1E" }}
                aria-label="Partner with Nexora on WhatsApp"
              >
                Partner with Nexora
              </a>
            </motion.div>

            {/* Trust strip */}
            <motion.div variants={fadeUp} className="flex items-center gap-3 pt-2">
              <div className="flex items-center gap-1.5">
                <span
                  className="inline-block w-1.5 h-1.5 rounded-full shrink-0"
                  style={{ backgroundColor: "#22c55e", boxShadow: "0 0 0 3px rgba(34,197,94,0.18)" }}
                  aria-hidden="true"
                />
                <span className="text-xs" style={{ color: "#6B7280" }}>
                  Currently accepting projects
                </span>
              </div>
              <span style={{ color: "rgba(10,15,30,0.2)" }}>·</span>
              <span className="text-xs" style={{ color: "#9CA3AF" }}>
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
            <div className="relative w-full" style={{ maxWidth: 420 }}>

              {/* Floating system nodes */}
              {SYSTEM_NODES.map((node) => (
                <motion.div
                  key={node.label}
                  className="absolute hidden lg:flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg pointer-events-none select-none"
                  style={{
                    top: node.top,
                    right: node.right,
                    left: node.left,
                    background: "rgba(255,255,255,0.92)",
                    border: "1px solid rgba(10,15,30,0.1)",
                    boxShadow: "0 2px 12px rgba(10,15,30,0.08)",
                    backdropFilter: "blur(8px)",
                    zIndex: 4,
                  }}
                  initial={{ opacity: 0, scale: 0.88 }}
                  animate={{ opacity: [0, 1], scale: [0.88, 1], y: node.floatY }}
                  transition={{
                    opacity: { duration: 0.5, delay: node.delay },
                    scale:   { duration: 0.5, delay: node.delay },
                    y: { duration: 3.2 + node.delay * 0.4, repeat: Infinity, ease: "easeInOut", delay: node.delay },
                  }}
                  aria-hidden="true"
                >
                  <span className="text-[11px] leading-none" style={{ color: "#7aab00" }}>
                    {node.icon}
                  </span>
                  <span className="text-[10px] font-medium tracking-wide" style={{ color: "#374151" }}>
                    {node.label}
                  </span>
                </motion.div>
              ))}

              {/* Terminal card — light engineering console */}
              <div
                className="w-full rounded-2xl overflow-hidden"
                style={{
                  background: "#FFFFFF",
                  border: "1px solid rgba(10,15,30,0.1)",
                  boxShadow: "0 8px 40px rgba(10,15,30,0.08), 0 1px 0 rgba(10,15,30,0.06)",
                }}
              >
                {/* Title bar */}
                <div
                  className="flex items-center justify-between px-4 py-3"
                  style={{ borderBottom: "1px solid rgba(10,15,30,0.07)", background: "#F7F8FA" }}
                >
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full" style={{ background: "#fca5a5" }} />
                    <span className="w-2.5 h-2.5 rounded-full" style={{ background: "#fde68a" }} />
                    <span className="w-2.5 h-2.5 rounded-full" style={{ background: "#C8F135" }} />
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-[11px] font-medium" style={{ color: "#9CA3AF" }}>
                      nexora — build
                    </span>
                    <motion.span
                      className="w-1.5 h-1.5 rounded-full"
                      style={{ background: "#22c55e" }}
                      animate={{ opacity: [1, 0.4, 1] }}
                      transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
                    />
                  </div>
                  <div style={{ width: 42 }} />
                </div>

                {/* Terminal lines */}
                <div className="px-5 py-5 flex flex-col gap-2.5" style={{ background: "#FAFAFA" }}>
                  {TERMINAL_LINES.map((line, i) => (
                    <motion.p
                      key={i}
                      className="font-mono text-xs leading-relaxed"
                      style={{ color: lineColor(line.type) }}
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.35, delay: 0.5 + i * 0.18, ease: "easeOut" }}
                    >
                      {line.content}
                    </motion.p>
                  ))}

                  {/* Blinking cursor */}
                  <motion.span
                    className="font-mono text-xs"
                    style={{ color: "#7aab00" }}
                    animate={{ opacity: [1, 0, 1] }}
                    transition={{ duration: 0.9, repeat: Infinity }}
                    aria-hidden="true"
                  >
                    ▋
                  </motion.span>
                </div>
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
        <span className="nx-eyebrow">Scroll</span>
        <motion.div
          className="w-px h-7"
          style={{ background: "linear-gradient(to bottom, #9CA3AF, transparent)", originY: "top" }}
          animate={reduced ? {} : { scaleY: [1, 0.3, 1] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
        />
      </motion.div>
    </section>
  );
}
