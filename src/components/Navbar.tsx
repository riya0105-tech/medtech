import { Button } from "@/components/ui/button";
import { Activity } from "lucide-react";

const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass shadow-glass">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <Activity className="w-8 h-8 text-primary" />
            <span className="text-2xl font-bold font-poppins text-foreground">MediMate</span>
          </div>

          {/* Navigation Menu */}
          <div className="hidden md:flex items-center gap-8">
            <a href="/#home" className="text-foreground hover:text-primary transition-colors font-medium">
              Home
            </a>
            <a href="/chatbot" className="text-foreground hover:text-primary transition-colors font-medium">
              Chatbot
            </a>
            <a href="/#awareness" className="text-foreground hover:text-primary transition-colors font-medium">
              Awareness
            </a>
            <a href="/#contact" className="text-foreground hover:text-primary transition-colors font-medium">
              Contact
            </a>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-4">
            <Button variant="glass" className="hidden sm:inline-flex" asChild>
              <a href="/login">Login</a>
            </Button>
            <Button className="gradient-primary" asChild>
              <a href="/book-appointment">Book Appointment</a>
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
