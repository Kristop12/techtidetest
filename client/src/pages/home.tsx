import HeroSection from "@/components/hero-section";
import ServicesHighlight from "@/components/services-highlight";
import Testimonials from "@/components/testimonials";
import CTAFooter from "@/components/cta-footer";

export default function Home() {
  return (
    <div>
      <HeroSection />
      <ServicesHighlight />
      <Testimonials />
      <CTAFooter />
    </div>
  );
}
