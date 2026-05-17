import { Authority } from "@/components/landing/Authority";
import { ClosingCTA } from "@/components/landing/ClosingCTA";
import { DemoAnchor } from "@/components/landing/DemoAnchor";
import { FAQ } from "@/components/landing/FAQ";
import { Footer } from "@/components/landing/Footer";
import { Hero } from "@/components/landing/Hero";
import { HowItWorks } from "@/components/landing/HowItWorks";
import { Nav } from "@/components/landing/Nav";
import { Plans } from "@/components/landing/Plans";
import { Stack } from "@/components/landing/Stack";
import { WhyTrust } from "@/components/landing/WhyTrust";

export default function LandingPage() {
  return (
    <div className="landing-root">
      <a href="#main" className="skip-link">
        Saltar al contenido
      </a>
      <Nav />
      <main id="main">
        <Hero />
        <Authority />
        <HowItWorks />
        <DemoAnchor />
        <Plans />
        <WhyTrust />
        <Stack />
        <FAQ />
        <ClosingCTA />
      </main>
      <Footer />
    </div>
  );
}
