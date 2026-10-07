import Hero        from "@/components/sections/Hero";
import Capabilities from "@/components/sections/Capabilities";
import Work         from "@/components/sections/Work";
import AgenticAI    from "@/components/sections/AgenticAI";
import Process      from "@/components/sections/Process";
import TechStack    from "@/components/sections/TechStack";
import About        from "@/components/sections/About";
import CTA          from "@/components/sections/CTA";
import Footer       from "@/components/layout/Footer";

export default function Home() {
  return (
    <main>
      <Hero />
      <Capabilities />
      <Work />
      <AgenticAI />
      <Process />
      <TechStack />
      <About />
      <CTA />
      <Footer />
    </main>
  );
}
