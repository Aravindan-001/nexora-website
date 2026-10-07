"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { staggerContainer, fadeUp, defaultViewport } from "@/lib/motion";
import { PROCESS_STEPS } from "@/lib/constants";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export default function Process() {
  const sectionRef = useRef<HTMLElement>(null);
  const reduced    = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const lineScaleX = useTransform(scrollYProgress, [0.05, 0.90], [0, 1]);

  return (
    <section
      ref={sectionRef}
      id="process"
      aria-label="How Nexora builds"
      className="nx-section relative"
      style={{ background: "#FFFFFF" }}
    >
      <div className="nx-container">
        {/* Header */}
        <motion.div
          className="flex flex-col gap-3 mb-16 max-w-xl"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
        >
          <motion.span variants={fadeUp} className="nx-eyebrow-lime">
            How We Build
          </motion.span>
          <motion.h2
            variants={fadeUp}
            style={{ fontSize: "clamp(1.9rem, 3.5vw, 3rem)", color: "#0A0F1E", fontWeight: 700 }}
          >
            An engineering pipeline,<br />not a black box.
          </motion.h2>
          <motion.p
            variants={fadeUp}
            className="text-base leading-relaxed"
            style={{ color: "#6B7280", maxWidth: "28rem" }}
          >
            Every product we ship follows a deliberate sequence. Each stage feeds the next.
          </motion.p>
        </motion.div>

        {/* Desktop: horizontal timeline */}
        <div className="hidden lg:block">
          <div className="relative mb-12">
            {/* Track */}
            <div
              className="absolute top-5 left-0 right-0 h-px"
              style={{ background: "rgba(10,15,30,0.1)" }}
              aria-hidden="true"
            />
            {/* Animated lime fill */}
            {!reduced && (
              <motion.div
                className="absolute top-5 left-0 h-px origin-left"
                style={{ background: "#C8F135", width: "100%", scaleX: lineScaleX }}
                aria-hidden="true"
              />
            )}

            {/* Step dots */}
            <div className="relative flex justify-between">
              {PROCESS_STEPS.map((step, i) => (
                <motion.div
                  key={step.index}
                  className="flex flex-col items-center gap-3"
                  style={{ width: `${100 / PROCESS_STEPS.length}%` }}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.09 }}
                >
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center text-[11px] font-bold z-10 relative"
                    style={{
                      background: "#FFFFFF",
                      border: "2px solid rgba(10,15,30,0.12)",
                      color: "#0A0F1E",
                      boxShadow: "0 1px 4px rgba(10,15,30,0.06)",
                    }}
                  >
                    {step.index}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Step content */}
          <div className="flex">
            {PROCESS_STEPS.map((step, i) => (
              <motion.div
                key={step.index}
                className="flex flex-col gap-2 pr-6"
                style={{ width: `${100 / PROCESS_STEPS.length}%` }}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.09 + 0.15 }}
              >
                <h3 className="text-base font-bold" style={{ color: "#0A0F1E" }}>
                  {step.title}
                </h3>
                <p className="text-xs leading-relaxed" style={{ color: "#6B7280" }}>
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Mobile: vertical timeline */}
        <div className="lg:hidden relative">
          <div
            className="absolute left-5 top-0 bottom-0 w-px"
            style={{ background: "rgba(10,15,30,0.1)" }}
            aria-hidden="true"
          />
          <div className="flex flex-col gap-0">
            {PROCESS_STEPS.map((step, i) => (
              <motion.div
                key={step.index}
                className="relative flex gap-6 pb-10 last:pb-0"
                initial={{ opacity: 0, x: -12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
              >
                <div
                  className="shrink-0 w-10 h-10 rounded-full flex items-center justify-center text-[11px] font-bold z-10"
                  style={{
                    background: "#FFFFFF",
                    border: "2px solid rgba(10,15,30,0.12)",
                    color: "#0A0F1E",
                    boxShadow: "0 1px 4px rgba(10,15,30,0.06)",
                  }}
                >
                  {step.index}
                </div>
                <div className="flex flex-col gap-1.5 pt-2">
                  <h3 className="text-base font-bold" style={{ color: "#0A0F1E" }}>
                    {step.title}
                  </h3>
                  <p className="text-sm leading-relaxed" style={{ color: "#6B7280" }}>
                    {step.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
