"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { staggerContainer, fadeUp, defaultViewport } from "@/lib/motion";
import { TECH_GROUPS } from "@/lib/constants";

export default function TechStack() {
  const [active, setActive] = useState<string>("Frontend");

  const activeGroup = TECH_GROUPS.find((g) => g.label === active) ?? TECH_GROUPS[0];

  return (
    <section
      id="tech"
      aria-label="Technology stack"
      className="nx-section"
      style={{ background: "#0D1528" }}
    >
      <div className="nx-container">
        {/* Header */}
        <motion.div
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-14"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
        >
          <div className="flex flex-col gap-3">
            <motion.span variants={fadeUp} className="nx-eyebrow-lime">
              Engineering Stack
            </motion.span>
            <motion.h2
              variants={fadeUp}
              style={{ fontSize: "clamp(1.9rem, 3.5vw, 3rem)", color: "#ffffff", fontWeight: 700 }}
            >
              Tools chosen<br />for the job.
            </motion.h2>
          </div>
          <motion.p
            variants={fadeUp}
            className="text-sm leading-relaxed max-w-xs"
            style={{ color: "var(--nexora-muted)" }}
          >
            We use proven, modern tooling — justified by the problem,
            not by trends.
          </motion.p>
        </motion.div>

        <div className="flex flex-col gap-8">
          {/* Category tabs */}
          <motion.div
            className="flex flex-wrap gap-2"
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={defaultViewport}
            transition={{ duration: 0.45 }}
            role="tablist"
            aria-label="Technology categories"
          >
            {TECH_GROUPS.map((g) => {
              const isActive = active === g.label;
              return (
                <button
                  key={g.label}
                  role="tab"
                  aria-selected={isActive}
                  aria-controls={`tech-panel-${g.label}`}
                  onClick={() => setActive(g.label)}
                  className="px-5 py-2.5 rounded-full text-sm font-semibold tracking-wide transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--nexora-lime)]"
                  style={{
                    background: isActive ? "#C8F135" : "rgba(255,255,255,0.06)",
                    color: isActive ? "#0A0F1E" : "rgba(255,255,255,0.5)",
                    border: isActive ? "none" : "1px solid rgba(255,255,255,0.1)",
                    fontWeight: isActive ? 700 : 600,
                  }}
                >
                  {g.label}
                </button>
              );
            })}
          </motion.div>

          {/* Tech chips */}
          <motion.div
            key={active}
            id={`tech-panel-${active}`}
            role="tabpanel"
            aria-label={`${active} technologies`}
            className="flex flex-wrap gap-3"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            {activeGroup.items.map((item, i) => (
              <motion.div
                key={item}
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.25, delay: i * 0.045 }}
                className="px-5 py-3 rounded-xl text-sm font-semibold tracking-wide transition-all duration-200 cursor-default"
                style={{
                  background: "rgba(255,255,255,0.05)",
                  border: "1px solid rgba(255,255,255,0.08)",
                  color: "rgba(255,255,255,0.8)",
                }}
              >
                {item}
              </motion.div>
            ))}
          </motion.div>

          {/* Bottom note */}
          <motion.div
            className="flex items-center gap-3 pt-2"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={defaultViewport}
            transition={{ duration: 0.4, delay: 0.15 }}
          >
            <div
              className="w-1.5 h-1.5 rounded-full"
              style={{ background: "#C8F135" }}
              aria-hidden="true"
            />
            <p className="text-sm" style={{ color: "rgba(255,255,255,0.4)" }}>
              Always production-ready — chosen for reliability, not for trends.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
