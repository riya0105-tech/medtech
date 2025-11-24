import { MessageSquare, Calendar, FileText } from "lucide-react";

const steps = [
  {
    icon: MessageSquare,
    title: "AI Chatbot",
    description: "Get instant answers to health questions with our intelligent AI assistant.",
  },
  {
    icon: Calendar,
    title: "Book Appointment",
    description: "Schedule appointments with verified healthcare professionals easily.",
  },
  {
    icon: FileText,
    title: "Digital Case Paper",
    description: "Access and manage your medical records digitally, anytime, anywhere.",
  },
];

const HowItHelps = () => {
  return (
    <section className="py-20 px-6 lg:px-8 bg-gradient-to-b from-background to-accent">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold font-poppins text-foreground mb-4">
            How MediMate Helps You
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {steps.map((step, index) => (
            <div key={step.title} className="text-center space-y-6 glass-card p-8 shadow-glass">
              <div className="relative inline-flex items-center justify-center">
                <div className="w-24 h-24 rounded-full backdrop-blur-sm bg-primary/20 flex items-center justify-center">
                  <step.icon className="w-12 h-12 text-primary" />
                </div>
                <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full gradient-primary text-primary-foreground flex items-center justify-center font-bold font-poppins shadow-soft">
                  {index + 1}
                </div>
              </div>
              <h3 className="text-2xl font-semibold font-poppins text-foreground">
                {step.title}
              </h3>
              <p className="text-lg text-muted-foreground font-inter">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItHelps;
