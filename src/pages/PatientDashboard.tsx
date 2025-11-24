import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Activity, Calendar, MessageSquare, FileText, Bell, User } from "lucide-react";

const stats = [
  { title: "Next Appointment", value: "Dec 28, 2024", icon: Calendar, color: "text-primary" },
  { title: "Active Chats", value: "3", icon: MessageSquare, color: "text-secondary" },
  { title: "Case Papers", value: "12", icon: FileText, color: "text-purple-500" },
];

const PatientDashboard = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-accent to-background">
      {/* Header */}
      <header className="glass shadow-glass">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Activity className="w-8 h-8 text-primary" />
              <span className="text-2xl font-bold font-poppins text-foreground">MediMate</span>
            </div>
            <div className="flex items-center gap-4">
              <Button variant="ghost" size="icon">
                <Bell className="w-5 h-5" />
              </Button>
              <Button variant="glass" size="icon" asChild>
                <a href="/login">
                  <User className="w-5 h-5" />
                </a>
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-12">
        {/* Welcome Section */}
        <div className="mb-12">
          <h1 className="text-4xl lg:text-5xl font-bold font-poppins text-foreground mb-4">
            Welcome back, John!
          </h1>
          <p className="text-xl text-muted-foreground font-inter">
            Your health dashboard is ready
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {stats.map((stat) => (
            <Card key={stat.title} className="glass-card shadow-glass border-0">
              <CardContent className="p-6">
                <div className="flex items-center gap-4">
                  <div className={`w-12 h-12 rounded-2xl backdrop-blur-sm bg-white/50 flex items-center justify-center ${stat.color}`}>
                    <stat.icon className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground font-inter">{stat.title}</p>
                    <p className="text-2xl font-bold font-poppins text-foreground">{stat.value}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Health Alert Banner */}
        <div className="glass-card gradient-primary p-6 mb-12 shadow-soft border-0">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-full bg-white/30 flex items-center justify-center flex-shrink-0">
              <Bell className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-white font-poppins mb-2">
                Health Alert: Flu Season Advisory
              </h3>
              <p className="text-white/90 font-inter mb-4">
                Get your flu vaccination today. Book an appointment with our verified healthcare professionals.
              </p>
              <Button variant="glass" className="bg-white/30 hover:bg-white/40 text-white" asChild>
                <a href="/book-appointment">Book Now</a>
              </Button>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="glass-card shadow-glass border-0 hover:shadow-soft transition-all">
            <CardHeader>
              <CardTitle className="flex items-center gap-3">
                <Calendar className="w-6 h-6 text-primary" />
                Book Appointment
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground font-inter mb-4">
                Schedule appointments with verified healthcare professionals
              </p>
              <Button className="w-full gradient-primary" asChild>
                <a href="/book-appointment">Book Now</a>
              </Button>
            </CardContent>
          </Card>

          <Card className="glass-card shadow-glass border-0 hover:shadow-soft transition-all">
            <CardHeader>
              <CardTitle className="flex items-center gap-3">
                <MessageSquare className="w-6 h-6 text-secondary" />
                AI Chatbot
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground font-inter mb-4">
                Get instant answers to your health questions with our AI assistant
              </p>
              <Button className="w-full bg-secondary hover:bg-secondary/80" asChild>
                <a href="/chatbot">Start Chat</a>
              </Button>
            </CardContent>
          </Card>

          <Card className="glass-card shadow-glass border-0 hover:shadow-soft transition-all">
            <CardHeader>
              <CardTitle className="flex items-center gap-3">
                <FileText className="w-6 h-6 text-purple-500" />
                Case Papers
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground font-inter mb-4">
                Access and manage your digital medical records
              </p>
              <Button className="w-full" variant="glass-primary" asChild>
                <a href="/case-paper">View Papers</a>
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default PatientDashboard;
