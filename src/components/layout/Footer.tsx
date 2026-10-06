import Image from "next/image";
import { NAV_ITEMS } from "@/lib/constants";

const SOCIAL_LINKS = [
  { label: "Instagram", href: "https://instagram.com/nexora.studio" },
  { label: "LinkedIn",  href: "https://linkedin.com/company/nexora-studio" },
  { label: "GitHub",    href: "https://github.com/nexora-studio" },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      role="contentinfo"
      aria-label="Site footer"
      style={{ backgroundColor: "#0A0F1E", borderTop: "1px solid rgba(255,255,255,0.06)" }}
    >
      <div className="nx-container py-16">
        <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_auto] gap-12 md:gap-16">

          {/* Brand — logo on dark background */}
          <div className="flex flex-col gap-4">
            <div
              className="inline-flex items-center rounded-xl overflow-hidden"
              style={{ backgroundColor: "rgba(255,255,255,0.07)", padding: "6px 10px" }}
            >
              <Image
                src="/brand/nexora-logo.svg"
                alt="Nexora Labs"
                width={110}
                height={30}
                style={{ height: "28px", width: "auto" }}
              />
            </div>
            <p
              className="text-sm leading-relaxed max-w-xs"
              style={{ color: "rgba(255,255,255,0.5)" }}
            >
              Product Engineering Studio.<br />
              Dindigul, Tamil Nadu.
            </p>
            <p
              className="text-xs mt-1"
              style={{ color: "rgba(255,255,255,0.3)" }}
            >
              Web · Apps · SaaS · Agentic AI · Automation · Cloud
            </p>
          </div>

          {/* Nav links */}
          <nav aria-label="Footer navigation">
            <p
              className="nx-eyebrow mb-4"
              style={{ color: "rgba(255,255,255,0.3)" }}
            >
              Navigation
            </p>
            <ul className="flex flex-col gap-2.5" role="list">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-sm transition-colors duration-200 hover:text-[var(--nexora-lime)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--nexora-lime)] rounded-sm"
                    style={{ color: "rgba(255,255,255,0.55)" }}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#contact"
                  className="text-sm transition-colors duration-200 hover:text-[var(--nexora-lime)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--nexora-lime)] rounded-sm"
                  style={{ color: "rgba(255,255,255,0.55)" }}
                >
                  Contact
                </a>
              </li>
            </ul>
          </nav>

          {/* Social links */}
          <nav aria-label="Social media links">
            <p
              className="nx-eyebrow mb-4"
              style={{ color: "rgba(255,255,255,0.3)" }}
            >
              Connect
            </p>
            <ul className="flex flex-col gap-2.5" role="list">
              {SOCIAL_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--nexora-lime)] rounded-sm inline-flex items-center gap-1.5 group"
                    style={{ color: "rgba(255,255,255,0.55)" }}
                  >
                    <span className="group-hover:text-[var(--nexora-lime)] transition-colors duration-200">
                      {link.label}
                    </span>
                    <span style={{ color: "rgba(255,255,255,0.3)", fontSize: "0.75rem" }} aria-hidden="true">↗</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {/* Bottom bar */}
        <div
          className="mt-16 pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3"
          style={{ borderTop: "1px solid rgba(255,255,255,0.07)" }}
        >
          <p className="text-xs" style={{ color: "rgba(255,255,255,0.25)" }}>
            © {year} Nexora Labs. All rights reserved.
          </p>
          <p className="text-xs" style={{ color: "rgba(255,255,255,0.25)" }}>
            Engineered in Dindigul, TN.
          </p>
        </div>
      </div>
    </footer>
  );
}
