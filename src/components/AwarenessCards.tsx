import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { AlertCircle, Wind, Bug, Activity } from "lucide-react";

const diseases = [
  {
    icon: Bug,
    title: "Dengue",
    description: "Learn about prevention, symptoms, and treatment of dengue fever.",
    color: "text-orange-500",
  },
  {
    icon: Wind,
    title: "Flu",
    description: "Stay updated on flu symptoms, vaccination, and seasonal care tips.",
    color: "text-blue-500",
  },
  {
    icon: AlertCircle,
    title: "Malaria",
    description: "Understand malaria risks, prevention methods, and early detection.",
    color: "text-green-500",
  },
  {
    icon: Activity,
    title: "COVID-19",
    description: "Get the latest information on COVID-19 safety and guidelines.",
    color: "text-red-500",
  },
];

const AwarenessCards = () => {
  return (
    <section id="awareness" className="py-20 px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold font-poppins text-foreground mb-4">
            Stay Informed. Stay Safe.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {diseases.map((disease) => (
            <Card key={disease.title} className="glass-card shadow-glass hover:shadow-soft transition-all duration-300 border-0">
              <CardContent className="p-6 space-y-4">
                <div className={`w-16 h-16 rounded-2xl backdrop-blur-sm bg-white/50 flex items-center justify-center ${disease.color}`}>
                  <disease.icon className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-semibold font-poppins text-foreground">
                  {disease.title}
                </h3>
                <p className="text-muted-foreground font-inter">
                  {disease.description}
                </p>
                <Button variant="glass-primary" className="w-full">
                  Learn More
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AwarenessCards;
