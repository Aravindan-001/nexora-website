import Image from "next/image";
import { NAV_ITEMS, WA_PROJECT_URL, WA_COLLAB_URL } from "@/lib/constants";

const SOCIAL_LINKS = [
  { label: "Instagram", href: "https://www.instagram.com/nexoralabs_tech/" },
];

const WORK_LINKS = [
  { label: "Start a Project",    href: WA_PROJECT_URL, ariaLabel: "Start a project with Nexora on WhatsApp"    },
  { label: "Partner with Nexora", href: WA_COLLAB_URL,  ariaLabel: "Partner with Nexora on WhatsApp" },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    /* Dark footer — intentional contrast anchor at the bottom of the light site */
    <footer
      role="contentinfo"
      aria-label="Site footer"
      style={{ backgroundColor: "#0A0F1E", borderTop: "1px solid rgba(255,255,255,0.06)" }}
    >
      <div className="nx-container py-16">
        <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_auto_auto] gap-12 md:gap-16">

          {/* Brand */}
          <div className="flex flex-col gap-4">
            <div
              className="inline-flex items-center rounded-xl overflow-hidden"
              style={{ backgroundColor: "rgba(255,255,255,0.07)", padding: "6px 10px" }}
            >
              <Image
                src="/brand/nexora-logo.svg"
                alt="Nexora Labs"
                width={0}
                height={0}
                className="h-[28px] w-auto"
              />
            </div>
            <p className="text-sm leading-relaxed max-w-xs" style={{ color: "rgba(255,255,255,0.5)" }}>
              Product Engineering Studio.<br />
              Dindigul, Tamil Nadu.
            </p>
            <p className="text-xs mt-1" style={{ color: "rgba(255,255,255,0.3)" }}>
              Web · Apps · SaaS · Agentic AI · Automation · Cloud
            </p>
          </div>

          {/* Nav links */}
          <nav aria-label="Footer navigation">
            <p className="nx-eyebrow mb-4" style={{ color: "rgba(255,255,255,0.3)" }}>
              Navigation
            </p>
            <ul className="flex flex-col gap-2.5" role="list">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-sm transition-colors duration-200 hover:text-[#C8F135] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8F135] rounded-sm"
                    style={{ color: "rgba(255,255,255,0.55)" }}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#contact"
                  className="text-sm transition-colors duration-200 hover:text-[#C8F135] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8F135] rounded-sm"
                  style={{ color: "rgba(255,255,255,0.55)" }}
                >
                  Contact
                </a>
              </li>
            </ul>
          </nav>

          {/* Connect */}
          <nav aria-label="Social media links">
            <p className="nx-eyebrow mb-4" style={{ color: "rgba(255,255,255,0.3)" }}>
              Connect
            </p>
            <ul className="flex flex-col gap-2.5" role="list">
              {SOCIAL_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8F135] rounded-sm inline-flex items-center gap-1.5 group"
                    style={{ color: "rgba(255,255,255,0.55)" }}
                  >
                    <span className="group-hover:text-[#C8F135] transition-colors duration-200">
                      {link.label}
                    </span>
                    <span style={{ color: "rgba(255,255,255,0.3)", fontSize: "0.75rem" }} aria-hidden="true">↗</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Work with us */}
          <nav aria-label="Work with Nexora">
            <p className="nx-eyebrow mb-4" style={{ color: "rgba(255,255,255,0.3)" }}>
              Work with us
            </p>
            <ul className="flex flex-col gap-2.5" role="list">
              {WORK_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8F135] rounded-sm inline-flex items-center gap-1.5 group"
                    style={{ color: "rgba(255,255,255,0.55)" }}
                    aria-label={link.ariaLabel}
                  >
                    <span className="group-hover:text-[#C8F135] transition-colors duration-200">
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
