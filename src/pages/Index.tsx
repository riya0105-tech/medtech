import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AwarenessCards from "@/components/AwarenessCards";
import HowItHelps from "@/components/HowItHelps";
import CTABanner from "@/components/CTABanner";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <HeroSection />
      <AwarenessCards />
      <HowItHelps />
      <CTABanner />
      <Footer />
    </div>
  );
};

export default Index;
