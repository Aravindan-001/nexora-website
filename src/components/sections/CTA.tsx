"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { staggerContainer, fadeUp, defaultViewport } from "@/lib/motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { WA_PROJECT_URL, WA_COLLAB_URL } from "@/lib/constants";

export default function CTA() {
  const ref     = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const scale = useTransform(scrollYProgress, [0, 1], [0.94, 1.02]);

  return (
    /* Outer section — white background to give visual separation */
    <section
      ref={ref}
      id="contact"
      aria-label="Start a project"
      className="nx-section overflow-hidden relative"
      style={{ background: "#F7F8FA" }}
    >
      <div className="nx-container">
        {/* Dark navy inner block — intentional contrast on the light site */}
        <motion.div
          className="relative rounded-3xl overflow-hidden flex flex-col items-center text-center px-8 py-24 md:px-20 md:py-32"
          style={{
            background: "#0A0F1E",
            scale: reduced ? 1 : scale,
          }}
        >
          {/* Subtle dot grid */}
          <div
            aria-hidden="true"
            className="absolute inset-0 pointer-events-none"
            style={{
              backgroundImage: "radial-gradient(circle, rgba(200,241,53,0.04) 1px, transparent 1px)",
              backgroundSize: "24px 24px",
            }}
          />

          {/* Top-right lime accent */}
          <div
            aria-hidden="true"
            className="absolute top-0 right-0 pointer-events-none"
            style={{
              width: "35%",
              height: "45%",
              background: "radial-gradient(ellipse at top right, rgba(200,241,53,0.14) 0%, transparent 65%)",
            }}
          />

          {/* Lime dot decorations */}
          <div aria-hidden="true" className="absolute top-8 right-10 w-1.5 h-1.5 rounded-full" style={{ background: "#C8F135", opacity: 0.5 }} />
          <div aria-hidden="true" className="absolute bottom-10 left-8 w-2 h-2 rounded-full"   style={{ background: "#C8F135", opacity: 0.3 }} />

          {/* Content */}
          <motion.div
            className="relative z-10 flex flex-col items-center gap-7 max-w-2xl"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={defaultViewport}
          >
            <motion.span
              variants={fadeUp}
              className="text-[10px] font-bold tracking-[0.22em] uppercase"
              style={{ color: "rgba(200,241,53,0.65)" }}
            >
              Nexora Labs · Ready when you are
            </motion.span>

            <motion.h2
              variants={fadeUp}
              className="font-bold tracking-tight"
              style={{
                fontSize: "clamp(2.2rem, 5.5vw, 4.5rem)",
                color: "#FFFFFF",
                letterSpacing: "-0.03em",
                lineHeight: 1.06,
              }}
            >
              Have an idea<br />worth building?
            </motion.h2>

            <motion.p
              variants={fadeUp}
              className="text-base leading-relaxed"
              style={{ color: "rgba(255,255,255,0.55)", maxWidth: "24rem" }}
            >
              Let&apos;s turn it into a product. We&apos;ll understand the problem,
              design the system, and ship it.
            </motion.p>

            <motion.div
              variants={fadeUp}
              className="flex flex-wrap items-center justify-center gap-4"
            >
              {/* Primary — lime */}
              <a
                href={WA_PROJECT_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-full text-base font-bold tracking-wide transition-all duration-200 hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#C8F135] focus-visible:ring-offset-[#0A0F1E]"
                style={{ background: "#C8F135", color: "#0A0F1E" }}
                aria-label="Start a project with Nexora Labs on WhatsApp"
              >
                Start a Project →
              </a>

              {/* Secondary — collab */}
              <a
                href={WA_COLLAB_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-full text-base font-semibold tracking-wide border transition-all duration-200 hover:bg-white/8 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8F135]"
                style={{ borderColor: "rgba(255,255,255,0.2)", color: "rgba(255,255,255,0.75)" }}
                aria-label="Partner with Nexora Labs on WhatsApp"
              >
                Partner with Nexora →
              </a>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
