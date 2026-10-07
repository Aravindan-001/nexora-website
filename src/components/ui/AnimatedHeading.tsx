"use client";

import { motion } from "framer-motion";
import { defaultViewport } from "@/lib/motion";

interface Props {
  children: React.ReactNode;
  as?: "h1" | "h2" | "h3" | "h4";
  className?: string;
  delay?: number;
}

/**
 * Scroll-triggered fade-up heading.
 */
export default function AnimatedHeading({
  children,
  as: Tag = "h2",
  className = "",
  delay = 0,
}: Props) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 28 },
        visible: {
          opacity: 1,
          y: 0,
          transition: {
            duration: 0.7,
            ease: [0.22, 1, 0.36, 1],
            delay,
          },
        },
      }}
      initial="hidden"
      whileInView="visible"
      viewport={defaultViewport}
    >
      <Tag className={className}>{children}</Tag>
    </motion.div>
  );
}
