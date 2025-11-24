import { Button } from "@/components/ui/button";
import heroImage from "@/assets/hero-3d-doctor.jpg";

const HeroSection = () => {
  return (
    <section id="home" className="pt-32 pb-20 px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <h1 className="text-5xl lg:text-6xl font-bold font-poppins text-foreground leading-tight">
              Smart Healthcare + AI Awareness Platform
            </h1>
            <p className="text-xl text-muted-foreground font-inter leading-relaxed">
              Your trusted AI assistant for disease awareness, appointments, and digital case papers.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button size="lg" className="gradient-primary text-lg px-8 py-6" asChild>
                <a href="/chatbot">Start Chatbot</a>
              </Button>
              <Button size="lg" variant="glass" className="text-lg px-8 py-6" asChild>
                <a href="/book-appointment">Book Appointment</a>
              </Button>
            </div>
          </div>

          {/* Right Image */}
          <div className="relative">
            <div className="rounded-3xl overflow-hidden shadow-soft glass-card p-4">
              <img 
                src={heroImage} 
                alt="3D medical professional with AI healthcare technology" 
                className="w-full h-auto object-cover rounded-2xl"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
