import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Activity, Calendar, Clock, User, MapPin, CheckCircle2 } from "lucide-react";

const AppointmentSummary = () => {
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
            <Button variant="glass" asChild>
              <a href="/patient-dashboard">Dashboard</a>
            </Button>
          </div>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-6 lg:px-8 py-12">
        {/* Success Icon */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-24 h-24 rounded-full glass-card shadow-glass mb-4">
            <CheckCircle2 className="w-12 h-12 text-primary" />
          </div>
          <h1 className="text-4xl lg:text-5xl font-bold font-poppins text-foreground mb-4">
            Appointment Confirmed!
          </h1>
          <p className="text-xl text-muted-foreground font-inter">
            Your appointment has been successfully booked
          </p>
        </div>

        {/* Appointment Details */}
        <Card className="glass-card shadow-glass border-0 mb-8">
          <CardContent className="p-8 space-y-6">
            <h2 className="text-2xl font-bold font-poppins text-foreground mb-6">
              Appointment Details
            </h2>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl backdrop-blur-sm bg-primary/20 flex items-center justify-center flex-shrink-0">
                  <User className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground font-inter mb-1">Doctor</p>
                  <p className="text-lg font-semibold text-foreground">Dr. Sarah Johnson</p>
                  <p className="text-sm text-muted-foreground">Cardiologist</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl backdrop-blur-sm bg-primary/20 flex items-center justify-center flex-shrink-0">
                  <Calendar className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground font-inter mb-1">Date</p>
                  <p className="text-lg font-semibold text-foreground">December 28, 2024</p>
                  <p className="text-sm text-muted-foreground">Thursday</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl backdrop-blur-sm bg-primary/20 flex items-center justify-center flex-shrink-0">
                  <Clock className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground font-inter mb-1">Time</p>
                  <p className="text-lg font-semibold text-foreground">10:00 AM</p>
                  <p className="text-sm text-muted-foreground">45 min duration</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl backdrop-blur-sm bg-primary/20 flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground font-inter mb-1">Location</p>
                  <p className="text-lg font-semibold text-foreground">MediMate Clinic</p>
                  <p className="text-sm text-muted-foreground">Block A, Floor 2</p>
                </div>
              </div>
            </div>

            <div className="glass-card p-4 rounded-2xl bg-primary/10 border-primary/20">
              <p className="text-sm font-inter text-foreground">
                <strong>Note:</strong> Please arrive 10 minutes before your scheduled appointment time.
                Bring your ID and any relevant medical records.
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4">
          <Button className="flex-1 gradient-primary" size="lg" asChild>
            <a href="/patient-dashboard">Go to Dashboard</a>
          </Button>
          <Button variant="glass" size="lg" className="flex-1">
            Reschedule
          </Button>
          <Button variant="outline" size="lg" className="flex-1">
            Cancel Appointment
          </Button>
        </div>

        {/* Additional Info */}
        <div className="mt-8 text-center">
          <p className="text-muted-foreground font-inter">
            A confirmation email has been sent to your registered email address.
          </p>
        </div>
      </div>
    </div>
  );
};

export default AppointmentSummary;
