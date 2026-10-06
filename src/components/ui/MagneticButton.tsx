"use client";

import { useRef } from "react";
import { motion } from "framer-motion";

interface Props {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  href?: string;
  variant?: "primary" | "outline" | "ghost";
  disabled?: boolean;
  "aria-label"?: string;
}

/**
 * A magnetic button that subtly follows the cursor on hover.
 * Falls back to a plain button/anchor on touch devices.
 * Dark theme: primary = lime bg + navy text; outline = border + white text.
 */
export default function MagneticButton({
  children,
  className = "",
  onClick,
  href,
  variant = "primary",
  disabled,
  "aria-label": ariaLabel,
}: Props) {
  const ref = useRef<HTMLDivElement>(null);

  const base =
    "relative inline-flex items-center justify-center gap-2 rounded-full text-sm font-medium tracking-wide transition-colors duration-200 select-none";

  const variantStyles = {
    primary:
      "px-7 py-3.5 hover:brightness-110",
    outline:
      "border border-[rgba(255,255,255,0.18)] text-white px-7 py-3.5 hover:bg-white/5",
    ghost:
      "text-white px-4 py-2 hover:bg-white/5 rounded-lg",
  };

  const variantInlineStyle = {
    primary: { background: "#C8F135", color: "#0A0F1E" },
    outline: { background: "transparent", color: "#ffffff" },
    ghost:   { background: "transparent", color: "#ffffff" },
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const cx = rect.left + rect.width  / 2;
    const cy = rect.top  + rect.height / 2;
    const dx = (e.clientX - cx) * 0.28;
    const dy = (e.clientY - cy) * 0.28;
    el.style.transform = `translate(${dx}px, ${dy}px)`;
  };

  const handleMouseLeave = () => {
    if (ref.current) ref.current.style.transform = "";
  };

  const commonProps = {
    className: `${base} ${variantStyles[variant]} ${className}`,
    style: variantInlineStyle[variant],
    onClick,
    disabled,
    "aria-label": ariaLabel,
    "aria-disabled": disabled,
  };

  const inner = (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ transition: "transform 0.35s cubic-bezier(0.23, 1, 0.32, 1)" }}
    >
      {href ? (
        <a {...commonProps} href={href} data-cursor-hover>
          {children}
        </a>
      ) : (
        <button {...commonProps} type="button" data-cursor-hover>
          {children}
        </button>
      )}
    </div>
  );

  return (
    <motion.div
      style={{ display: "inline-block" }}
      whileTap={{ scale: 0.97 }}
    >
      {inner}
    </motion.div>
  );
}
