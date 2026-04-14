import { Hero } from "@/components/Hero";
import { Benefits } from "@/components/Benefits";
import { HowItWorks } from "@/components/HowItWorks";
import { Ingredients } from "@/components/Ingredients";
import { Testimonials } from "@/components/Testimonials";
import { TrustBadges } from "@/components/TrustBadges";
import { Pricing } from "@/components/Pricing";
import { FAQ } from "@/components/FAQ";
import { Footer } from "@/components/Footer";
import { StickyMobileCTA } from "@/components/StickyMobileCTA";
import { GA4Script } from "@/lib/analytics";

export default function Home() {
  return (
    <main className="flex-1">
      <GA4Script />
      <Hero />
      <Benefits />
      <HowItWorks />
      <Ingredients />
      <Testimonials />
      <TrustBadges />
      <Pricing />
      <FAQ />
      <Footer />
      <StickyMobileCTA />
    </main>
  );
}
