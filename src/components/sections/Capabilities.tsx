"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { staggerContainer, fadeUp, defaultViewport } from "@/lib/motion";
import { CAPABILITIES } from "@/lib/constants";

export default function Capabilities() {
  const [hovered, setHovered] = useState<string | null>(null);

  return (
    <section
      id="capabilities"
      aria-label="Nexora capabilities"
      className="nx-section"
      style={{ background: "#F7F8FA" }}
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
              What We Build
            </motion.span>
            <motion.h2
              variants={fadeUp}
              style={{ fontSize: "clamp(1.9rem, 3.5vw, 3rem)", color: "#0A0F1E", fontWeight: 700 }}
            >
              From idea to production.
            </motion.h2>
          </div>
          <motion.p
            variants={fadeUp}
            className="text-sm leading-relaxed max-w-xs"
            style={{ color: "#6B7280" }}
          >
            Six engineering layers that cover every dimension of a modern digital product.
          </motion.p>
        </motion.div>

        {/* Cards grid */}
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
          style={{
            background: "rgba(10,15,30,0.07)",
            borderRadius: "16px",
            overflow: "hidden",
          }}
        >
          {CAPABILITIES.map((cap) => {
            const isHovered = hovered === cap.id;
            return (
              <motion.div
                key={cap.id}
                variants={fadeUp}
                className="group relative flex flex-col gap-4 p-7 transition-colors duration-300 cursor-default"
                style={{
                  background: isHovered ? "#FFFFFF" : "#FAFAFA",
                  border: isHovered ? "1px solid rgba(200,241,53,0.5)" : "1px solid transparent",
                }}
                onMouseEnter={() => setHovered(cap.id)}
                onMouseLeave={() => setHovered(null)}
              >
                {/* Number */}
                <span
                  className="text-xs font-bold tracking-widest transition-colors duration-300"
                  style={{ color: isHovered ? "#7aab00" : "rgba(10,15,30,0.22)" }}
                >
                  {cap.index}
                </span>

                {/* Title */}
                <h3
                  className="text-xl font-semibold tracking-tight"
                  style={{ color: "#0A0F1E" }}
                >
                  {cap.label}
                </h3>

                {/* Description */}
                <p className="text-sm leading-relaxed" style={{ color: "#6B7280" }}>
                  {cap.details}
                </p>

                {/* Tech chips */}
                <div className="flex flex-wrap gap-1.5 mt-auto pt-2">
                  {cap.technologies.map((t) => (
                    <span
                      key={t}
                      className="text-[10px] font-medium px-2 py-0.5 rounded-full transition-colors duration-200"
                      style={{
                        background: isHovered ? "rgba(200,241,53,0.15)" : "rgba(10,15,30,0.06)",
                        color: isHovered ? "#4d7800" : "#6B7280",
                        border: isHovered ? "1px solid rgba(200,241,53,0.4)" : "1px solid rgba(10,15,30,0.08)",
                      }}
                    >
                      {t}
                    </span>
                  ))}
                </div>

                {/* Hover lime bar — bottom edge */}
                <div
                  className="absolute bottom-0 left-0 right-0 h-0.5 transition-opacity duration-300"
                  style={{ background: "#C8F135", opacity: isHovered ? 1 : 0 }}
                />
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
