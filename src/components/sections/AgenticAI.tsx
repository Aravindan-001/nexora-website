"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { staggerContainer, fadeUp, defaultViewport } from "@/lib/motion";

const PIPELINE: Array<{
  id: string;
  step: string;
  title: string;
  description: string;
  tags: string[];
}> = [
  {
    id: "input",
    step: "01",
    title: "Input",
    description: "The user provides a goal, question, or task. The system receives intent — not just a prompt.",
    tags: ["Natural Language", "Goal Specification"],
  },
  {
    id: "agent",
    step: "02",
    title: "Agent",
    description: "The orchestration layer decomposes the goal, manages context, and coordinates all downstream systems.",
    tags: ["LangGraph", "Orchestration", "State Management"],
  },
  {
    id: "tools",
    step: "03",
    title: "Tools & MCP",
    description: "The agent calls discrete, deterministic functions — web search, code execution, API calls, database queries.",
    tags: ["MCP", "Function Calling", "APIs"],
  },
  {
    id: "knowledge",
    step: "04",
    title: "Knowledge & RAG",
    description: "Retrieval-Augmented Generation grounds the agent in real data — documents, knowledge graphs, and vector stores.",
    tags: ["RAG", "PostgreSQL", "Knowledge Graphs"],
  },
  {
    id: "action",
    step: "05",
    title: "Action",
    description: "The agent executes against real systems: databases, APIs, automations, and cloud infrastructure.",
    tags: ["Automation", "Webhooks", "Cloud"],
  },
  {
    id: "result",
    step: "06",
    title: "Result",
    description: "A completed task, structured output, triggered automation, or persisted change. The agent acted, not just replied.",
    tags: ["Output", "Persistence"],
  },
];

export default function AgenticAI() {
  const [activeStep, setActiveStep] = useState("agent");
  const [autoPlay, setAutoPlay]     = useState(true);

  useEffect(() => {
    if (!autoPlay) return;
    const ids    = PIPELINE.map((p) => p.id);
    const idx    = ids.indexOf(activeStep);
    const timer  = setTimeout(() => {
      setActiveStep(ids[(idx + 1) % ids.length]);
    }, 2200);
    return () => clearTimeout(timer);
  }, [activeStep, autoPlay]);

  const active = PIPELINE.find((p) => p.id === activeStep) ?? PIPELINE[1];

  return (
    <section
      id="agentic-ai"
      aria-label="Agentic AI systems"
      className="nx-section"
      style={{ background: "#0A0F1E" }}
    >
      <div className="nx-container">
        {/* Header */}
        <motion.div
          className="flex flex-col gap-4 mb-14 max-w-2xl"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
        >
          <motion.span variants={fadeUp} className="nx-eyebrow-lime">
            Agentic AI
          </motion.span>
          <motion.h2
            variants={fadeUp}
            style={{
              fontSize: "clamp(1.9rem, 3.5vw, 3rem)",
              color: "#FFFFFF",
              fontWeight: 700,
              letterSpacing: "-0.025em",
            }}
          >
            AI that does more than answer.
          </motion.h2>
          <motion.p
            variants={fadeUp}
            className="text-base leading-relaxed"
            style={{ color: "rgba(255,255,255,0.55)", maxWidth: "30rem" }}
          >
            We build practical agentic systems — not chatbots. Systems that reason, call tools,
            integrate with real infrastructure, and complete multi-step tasks autonomously.
          </motion.p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-8 items-start">

          {/* Pipeline steps */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={defaultViewport}
            transition={{ duration: 0.5 }}
          >
            <div className="relative">
              {/* Vertical connector line */}
              <div
                className="hidden lg:block absolute left-[23px] top-6 bottom-6 w-px"
                style={{ background: "rgba(255,255,255,0.08)" }}
                aria-hidden="true"
              />

              <div className="flex flex-col gap-1">
                {PIPELINE.map((step, i) => {
                  const isActive = activeStep === step.id;
                  return (
                    <button
                      key={step.id}
                      className="relative flex items-start gap-4 px-3 py-4 rounded-xl text-left transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--nexora-lime)]"
                      style={{
                        background: isActive ? "rgba(255,255,255,0.06)" : "transparent",
                      }}
                      onClick={() => { setActiveStep(step.id); setAutoPlay(false); }}
                      aria-current={isActive ? "step" : undefined}
                    >
                      {/* Step indicator */}
                      <div
                        className="relative shrink-0 w-12 h-12 rounded-full flex items-center justify-center text-xs font-bold transition-all duration-300 z-10"
                        style={{
                          background: isActive ? "#C8F135" : "rgba(255,255,255,0.06)",
                          color: isActive ? "#0A0F1E" : "rgba(255,255,255,0.35)",
                          border: isActive ? "none" : "1px solid rgba(255,255,255,0.10)",
                        }}
                      >
                        {step.step}
                      </div>

                      {/* Content */}
                      <div className="flex-1 pt-2.5">
                        <p
                          className="text-sm font-semibold tracking-tight transition-colors duration-200"
                          style={{ color: isActive ? "#fff" : "rgba(255,255,255,0.5)" }}
                        >
                          {step.title}
                        </p>
                        {isActive && (
                          <motion.div
                            className="flex flex-wrap gap-1.5 mt-2"
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            transition={{ duration: 0.25 }}
                          >
                            {step.tags.map((tag) => (
                              <span
                                key={tag}
                                className="text-[9px] px-2 py-0.5 rounded-full font-medium"
                                style={{
                                  background: "rgba(200,241,53,0.12)",
                                  color: "#D4F55A",
                                  border: "1px solid rgba(200,241,53,0.2)",
                                }}
                              >
                                {tag}
                              </span>
                            ))}
                          </motion.div>
                        )}
                      </div>

                      {/* Arrow */}
                      {i < PIPELINE.length - 1 && (
                        <div
                          className="hidden lg:block absolute left-[39px] -bottom-2 text-[10px]"
                          style={{ color: "rgba(255,255,255,0.15)" }}
                          aria-hidden="true"
                        >
                          ↓
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          </motion.div>

          {/* Detail panel */}
          <motion.div
            className="lg:sticky lg:top-28"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={defaultViewport}
            transition={{ duration: 0.6 }}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.28 }}
                className="rounded-2xl p-6 flex flex-col gap-5"
                style={{
                  background: "rgba(255,255,255,0.05)",
                  border: "1px solid rgba(255,255,255,0.08)",
                }}
                role="region"
                aria-live="polite"
                aria-label={`${active.title} details`}
              >
                <div>
                  <span
                    className="text-xs font-bold tracking-widest uppercase"
                    style={{ color: "#C8F135" }}
                  >
                    Step {active.step}
                  </span>
                  <h3
                    className="text-2xl font-bold tracking-tight mt-1"
                    style={{ color: "#fff" }}
                  >
                    {active.title}
                  </h3>
                </div>
                <div style={{ height: 1, background: "rgba(255,255,255,0.08)" }} />
                <p className="text-sm leading-relaxed" style={{ color: "rgba(255,255,255,0.60)" }}>
                  {active.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {active.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[11px] px-3 py-1 rounded-full font-medium"
                      style={{
                        background: "rgba(200,241,53,0.10)",
                        color: "#D4F55A",
                        border: "1px solid rgba(200,241,53,0.18)",
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Feature bullets */}
            <div className="mt-6 flex flex-col gap-3">
              {[
                "Multi-step task execution",
                "RAG + knowledge graph memory",
                "Real API & tool integration",
                "MCP-compatible architecture",
                "LangGraph orchestration",
              ].map((point) => (
                <div key={point} className="flex items-center gap-3">
                  <div
                    className="w-1.5 h-1.5 rounded-full shrink-0"
                    style={{ background: "#C8F135" }}
                    aria-hidden="true"
                  />
                  <span className="text-sm" style={{ color: "rgba(255,255,255,0.50)" }}>
                    {point}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
