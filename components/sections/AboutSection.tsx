import { Reveal } from "@/components/ui/Reveal";
import { AboutConstellation } from "@/components/sections/AboutConstellation";

export function AboutSection() {
  return (
    <section id="about" className="border-t border-gold/20">
      <Reveal className="relative left-1/2 w-[100vw] max-w-[100vw] -translate-x-1/2">
        <AboutConstellation />
      </Reveal>
    </section>
  );
}