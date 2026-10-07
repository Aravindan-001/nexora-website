"use client";

import { motion } from "framer-motion";
import { staggerContainer, fadeUp, defaultViewport } from "@/lib/motion";
import { WA_PROJECT_URL } from "@/lib/constants";

const PRINCIPLES = [
  { num: "01", title: "Engineering-led", body: "We think in systems. Every architecture decision is deliberate and documented before we write code." },
  { num: "02", title: "Product-minded",  body: "We build products users can actually use. Functionality without usability is unfinished work." },
  { num: "03", title: "Rapid iteration", body: "We ship, learn, and improve. Small focused teams move fast when the architecture is clean." },
  { num: "04", title: "Practical AI",    body: "We apply AI where it solves real problems — not to follow trends, but to build systems that work." },
  { num: "05", title: "Cloud-native",    body: "Every product is containerised and deployment-ready from the first sprint — not bolted on at the end." },
  { num: "06", title: "No overhead",     body: "Student-led means we operate without the overhead of a traditional agency, with the rigour of a senior team." },
];

const STAT_CHIPS = [
  { value: "Full-stack",   label: "Web · Mobile · SaaS" },
  { value: "AI-native",    label: "Agentic systems"      },
  { value: "Student-led",  label: "Studio"               },
];

export default function About() {
  return (
    <section
      id="about"
      aria-label="About Nexora Labs"
      className="nx-section"
      style={{ background: "#FFFFFF" }}
    >
      <div className="nx-container">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1fr] gap-16 lg:gap-24">

          {/* Left */}
          <motion.div
            className="flex flex-col gap-8"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={defaultViewport}
          >
            <motion.span variants={fadeUp} className="nx-eyebrow-lime">
              About Nexora
            </motion.span>

            <motion.h2
              variants={fadeUp}
              style={{ fontSize: "clamp(1.9rem, 3.5vw, 3rem)", color: "#0A0F1E", fontWeight: 700 }}
            >
              Engineering-led.<br />Product-minded.
            </motion.h2>

            {/* Descriptor chips */}
            <motion.div variants={fadeUp} className="flex flex-wrap gap-3">
              {STAT_CHIPS.map((chip) => (
                <div
                  key={chip.label}
                  className="flex items-center gap-2 px-4 py-2 rounded-full"
                  style={{
                    background: "#F7F8FA",
                    border: "1px solid rgba(10,15,30,0.1)",
                  }}
                >
                  <span className="text-sm font-bold" style={{ color: "#7aab00" }}>
                    {chip.value}
                  </span>
                  <span className="text-sm" style={{ color: "#6B7280" }}>
                    {chip.label}
                  </span>
                </div>
              ))}
            </motion.div>

            <motion.div variants={fadeUp} className="flex flex-col gap-5">
              <p className="text-base leading-relaxed" style={{ color: "#6B7280" }}>
                Nexora Labs is a student-led product engineering studio based in Dindigul, Tamil Nadu.
                We build real products — web applications, mobile apps, SaaS platforms, agentic AI systems,
                and cloud infrastructure.
              </p>
              <p className="text-base leading-relaxed" style={{ color: "#6B7280" }}>
                Being student-led isn&apos;t a limitation — it&apos;s our position. We operate without
                agency overhead, move with startup speed, and take engineering quality as seriously
                as any senior team.
              </p>
              <p className="text-base leading-relaxed" style={{ color: "#6B7280" }}>
                We build systems that work in production, not just in demos.
              </p>
            </motion.div>

            {/* Location */}
            <motion.div variants={fadeUp}>
              <div
                className="px-4 py-2 rounded-full inline-flex items-center gap-2"
                style={{ background: "#F7F8FA", border: "1px solid rgba(10,15,30,0.1)" }}
              >
                <span aria-hidden="true" className="text-xs">📍</span>
                <span className="text-sm font-medium" style={{ color: "#374151" }}>
                  Dindigul, Tamil Nadu, India
                </span>
              </div>
            </motion.div>

            {/* Contact */}
            <motion.div variants={fadeUp}>
              <p className="text-xs mb-2 nx-eyebrow">Get in touch</p>
              <a
                href={WA_PROJECT_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-base font-semibold transition-colors duration-200 hover:text-[#7aab00] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8F135]"
                style={{ color: "#0A0F1E" }}
                aria-label="Message Nexora Labs on WhatsApp"
              >
                Message us on WhatsApp ↗
              </a>
            </motion.div>
          </motion.div>

          {/* Right: principles */}
          <motion.div
            className="grid grid-cols-1 sm:grid-cols-2 gap-4 content-start"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={defaultViewport}
          >
            {PRINCIPLES.map((p) => (
              <motion.div
                key={p.num}
                variants={fadeUp}
                className="flex flex-col gap-2 p-5 rounded-xl transition-all duration-200"
                style={{
                  background: "#F7F8FA",
                  border: "1px solid rgba(10,15,30,0.08)",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLDivElement).style.borderColor = "rgba(200,241,53,0.5)";
                  (e.currentTarget as HTMLDivElement).style.background   = "#FFFFFF";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLDivElement).style.borderColor = "rgba(10,15,30,0.08)";
                  (e.currentTarget as HTMLDivElement).style.background   = "#F7F8FA";
                }}
              >
                <span className="text-xs font-bold" style={{ color: "#7aab00" }}>
                  {p.num}
                </span>
                <h3 className="text-sm font-bold" style={{ color: "#0A0F1E" }}>
                  {p.title}
                </h3>
                <p className="text-xs leading-relaxed" style={{ color: "#6B7280" }}>
                  {p.body}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
