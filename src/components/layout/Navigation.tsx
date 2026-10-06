"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { NAV_ITEMS } from "@/lib/constants";
import MagneticButton from "@/components/ui/MagneticButton";

export default function Navigation() {
  const [scrolled, setScrolled]     = useState(false);
  const [menuOpen, setMenuOpen]     = useState(false);
  const [activeHash, setActiveHash] = useState("");
  const navRef = useRef<HTMLElement>(null);

  // Scroll detection
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Active section tracking
  useEffect(() => {
    const ids = NAV_ITEMS.map((n) => n.href.replace("#", ""));
    const observers: IntersectionObserver[] = [];

    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActiveHash(`#${id}`);
        },
        { rootMargin: "-40% 0px -55% 0px" }
      );
      obs.observe(el);
      observers.push(obs);
    });

    return () => observers.forEach((o) => o.disconnect());
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  const handleNavClick = useCallback(
    (href: string) => {
      setMenuOpen(false);
      const id = href.replace("#", "");
      const el = document.getElementById(id);
      if (el) {
        const lenis = (window as typeof window & { lenis?: { scrollTo: (el: Element, opts: object) => void } }).lenis;
        if (lenis) {
          lenis.scrollTo(el, { offset: -80, duration: 1.4 });
        } else {
          el.scrollIntoView({ behavior: "smooth" });
        }
      }
    },
    []
  );

  return (
    <>
      <motion.header
        ref={navRef}
        role="banner"
        className="fixed top-0 left-0 right-0 z-50"
        initial={{ y: -8, opacity: 0 }}
        animate={{ y: 0,  opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
      >
        {/* Glass bar */}
        <div
          className="mx-4 mt-4 rounded-2xl transition-all duration-500"
          style={{
            backgroundColor: scrolled
              ? "rgba(10,15,30,0.92)"
              : "transparent",
            backdropFilter: scrolled ? "blur(16px) saturate(160%)" : "none",
            WebkitBackdropFilter: scrolled
              ? "blur(16px) saturate(160%)"
              : "none",
            boxShadow: scrolled
              ? "0 1px 0 0 rgba(255,255,255,0.04), 0 4px 24px -8px rgba(0,0,0,0.4)"
              : "none",
            border: scrolled
              ? "1px solid rgba(255,255,255,0.08)"
              : "1px solid transparent",
          }}
        >
          <nav
            className="flex items-center justify-between h-14 px-5"
            aria-label="Main navigation"
          >
            {/* Logo */}
            <a
              href="#"
              className="flex items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--nexora-lime)] rounded-sm"
              aria-label="Nexora Labs — home"
              onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); }}
            >
              <Image
                src="/brand/nexora-logo.svg"
                alt="Nexora Labs"
                width={140}
                height={44}
                priority
                style={{ height: "44px", width: "auto" }}
              />
            </a>

            {/* Desktop nav links */}
            <ul className="hidden md:flex items-center gap-1" role="list">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <button
                    onClick={() => handleNavClick(item.href)}
                    className={`
                      relative px-4 py-2 text-sm rounded-lg transition-colors duration-200
                      focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--nexora-lime)]
                      ${activeHash === item.href
                        ? "text-white font-medium"
                        : "hover:text-white"
                      }
                    `}
                    style={{
                      color: activeHash === item.href ? "#ffffff" : "rgba(255,255,255,0.6)",
                    }}
                    aria-current={activeHash === item.href ? "page" : undefined}
                  >
                    {item.label}
                    {activeHash === item.href && (
                      <motion.span
                        layoutId="nav-active-dot"
                        className="absolute bottom-1.5 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full"
                        style={{ backgroundColor: "var(--nexora-lime)" }}
                        transition={{ type: "spring", stiffness: 400, damping: 30 }}
                      />
                    )}
                  </button>
                </li>
              ))}
            </ul>

            {/* Desktop CTA */}
            <div className="hidden md:flex items-center gap-3">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-semibold tracking-wide transition-all duration-200 hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--nexora-lime)]"
                style={{ background: "var(--nexora-lime)", color: "var(--nexora-navy)" }}
                aria-label="Start a project with Nexora"
              >
                Start a project ↗
              </a>
            </div>

            {/* Mobile hamburger */}
            <button
              className="md:hidden flex flex-col justify-center items-center w-9 h-9 gap-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--nexora-lime)] rounded-lg"
              aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              onClick={() => setMenuOpen((v) => !v)}
            >
              <motion.span
                className="block w-5 h-px origin-center"
                style={{ backgroundColor: "#ffffff" }}
                animate={menuOpen ? { rotate: 45, y: 3 } : { rotate: 0, y: 0 }}
                transition={{ duration: 0.25 }}
              />
              <motion.span
                className="block w-5 h-px origin-center"
                style={{ backgroundColor: "#ffffff" }}
                animate={menuOpen ? { rotate: -45, y: -3 } : { rotate: 0, y: 0 }}
                transition={{ duration: 0.25 }}
              />
            </button>
          </nav>
        </div>
      </motion.header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Navigation menu"
            className="fixed inset-0 z-40 md:hidden flex flex-col"
            style={{ backgroundColor: "#0A0F1E" }}
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* Top bar spacer */}
            <div className="h-20" />

            <div className="flex-1 flex flex-col justify-between nx-container py-12">
              {/* Nav links */}
              <ul className="flex flex-col gap-0" role="list">
                {NAV_ITEMS.map((item, i) => (
                  <motion.li
                    key={item.href}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      duration: 0.4,
                      ease: [0.22, 1, 0.36, 1],
                      delay: 0.06 * i,
                    }}
                  >
                    <button
                      className="w-full text-left py-5 flex items-center justify-between group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--nexora-lime)]"
                      style={{ borderBottom: "1px solid rgba(255,255,255,0.08)" }}
                      onClick={() => handleNavClick(item.href)}
                    >
                      <span
                        className="text-3xl font-medium tracking-tight group-hover:translate-x-1 transition-transform duration-300"
                        style={{ color: "#ffffff" }}
                      >
                        {item.label}
                      </span>
                      <span style={{ color: "rgba(255,255,255,0.4)", fontSize: "0.875rem" }}>
                        {String(i + 1).padStart(2, "0")}
                      </span>
                    </button>
                  </motion.li>
                ))}
              </ul>

              {/* Bottom CTA */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.28 }}
                className="flex flex-col gap-3 pt-8"
              >
                <a
                  href="#contact"
                  className="w-full inline-flex items-center justify-center gap-2 py-4 rounded-full text-base font-bold tracking-wide transition-all duration-200 hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--nexora-lime)]"
                  style={{ background: "var(--nexora-lime)", color: "var(--nexora-navy)" }}
                  onClick={() => handleNavClick("#contact")}
                  aria-label="Start a project with Nexora"
                >
                  Start a project ↗
                </a>
                <p className="nx-eyebrow text-center" style={{ color: "rgba(255,255,255,0.4)" }}>
                  Product Engineering Studio · Dindigul, TN
                </p>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
