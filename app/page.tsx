import Navbar from "@/components/Navbar";
import Hero from "@/components/sections/Hero";
import Highlights from "@/components/sections/Highlights";
import Features from "@/components/sections/Features";
import Pricing from "@/components/sections/Pricing";
import HowItWorks from "@/components/sections/HowItWorks";
import FAQ from "@/components/sections/FAQ";
import CTA from "@/components/sections/CTA";
import Footer from "@/components/sections/Footer";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Highlights />
      <Features />
      <Pricing />
      <HowItWorks />
      <FAQ />
      <CTA />
      <Footer />
    </main>
  );
}
