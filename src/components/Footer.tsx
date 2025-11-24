import { Activity } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-muted py-16 px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand Column */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Activity className="w-8 h-8 text-primary" />
              <span className="text-2xl font-bold font-poppins text-foreground">MediMate</span>
            </div>
            <p className="text-muted-foreground font-inter">
              Your trusted AI assistant for healthcare awareness and appointments.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold font-poppins text-foreground mb-4">Quick Links</h3>
            <ul className="space-y-3">
              <li>
                <a href="#home" className="text-muted-foreground hover:text-primary transition-colors font-inter">
                  Home
                </a>
              </li>
              <li>
                <a href="#chatbot" className="text-muted-foreground hover:text-primary transition-colors font-inter">
                  Chatbot
                </a>
              </li>
              <li>
                <a href="#awareness" className="text-muted-foreground hover:text-primary transition-colors font-inter">
                  Awareness
                </a>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="text-lg font-semibold font-poppins text-foreground mb-4">Support</h3>
            <ul className="space-y-3">
              <li>
                <a href="#help" className="text-muted-foreground hover:text-primary transition-colors font-inter">
                  Help Center
                </a>
              </li>
              <li>
                <a href="#contact" className="text-muted-foreground hover:text-primary transition-colors font-inter">
                  Contact
                </a>
              </li>
              <li>
                <a href="#terms" className="text-muted-foreground hover:text-primary transition-colors font-inter">
                  Terms
                </a>
              </li>
            </ul>
          </div>

          {/* Government */}
          <div>
            <h3 className="text-lg font-semibold font-poppins text-foreground mb-4">Govt. of Odisha</h3>
            <div className="space-y-4">
              <div className="w-16 h-16 rounded-lg bg-primary/10 flex items-center justify-center">
                <Activity className="w-10 h-10 text-primary" />
              </div>
              <p className="text-muted-foreground font-inter text-sm">
                An initiative by the Government of Odisha
              </p>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-border text-center text-muted-foreground font-inter">
          <p>&copy; 2024 MediMate. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
