import { motion } from "framer-motion";
import { fadeIn, defaultViewport } from "@/lib/motion";

interface Props {
  children: React.ReactNode;
  className?: string;
}

/**
 * Small eyebrow label used above section headings.
 */
export default function SectionLabel({ children, className = "" }: Props) {
  return (
    <motion.span
      className={`nx-eyebrow ${className}`}
      variants={fadeIn}
      initial="hidden"
      whileInView="visible"
      viewport={defaultViewport}
    >
      {children}
    </motion.span>
  );
}
