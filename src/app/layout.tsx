import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import SmoothScrollProvider from "@/components/layout/SmoothScrollProvider";
import Navigation from "@/components/layout/Navigation";
import CustomCursor from "@/components/ui/CustomCursor";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Nexora Labs — Product Engineering Studio",
  description:
    "Nexora Labs is a product engineering studio. We build web applications, mobile apps, SaaS platforms, agentic AI systems, automation pipelines, and cloud infrastructure.",
  keywords: [
    "product engineering",
    "web development",
    "mobile apps",
    "SaaS",
    "agentic AI",
    "automation",
    "cloud devops",
    "Dindigul",
    "Tamil Nadu",
  ],
  authors: [{ name: "Nexora Labs" }],
  openGraph: {
    title: "Nexora Labs — Product Engineering Studio",
    description:
      "We design and engineer production-ready digital products — web, mobile, AI, and cloud.",
    type: "website",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0A0F1E",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable}`}
    >
      <body>
        <SmoothScrollProvider>
          <CustomCursor />
          <Navigation />
          {children}
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
