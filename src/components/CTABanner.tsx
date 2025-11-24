import { Button } from "@/components/ui/button";

const CTABanner = () => {
  return (
    <section className="py-20 px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        <div className="glass-card gradient-primary p-12 lg:p-16 text-center shadow-soft border-0">
          <h2 className="text-3xl lg:text-4xl font-bold text-white font-poppins mb-6">
            Get trusted health guidance powered by AI
          </h2>
          <Button size="lg" variant="glass" className="bg-white/30 hover:bg-white/40 text-white text-lg px-8 py-6" asChild>
            <a href="/chatbot">Start Chatbot</a>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default CTABanner;
