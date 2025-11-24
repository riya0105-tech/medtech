import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Activity, Download, Share2, Calendar, User, FileText, Pill } from "lucide-react";

const CasePaper = () => {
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

      <div className="max-w-5xl mx-auto px-6 lg:px-8 py-12">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-4xl lg:text-5xl font-bold font-poppins text-foreground mb-2">
              Digital Case Paper
            </h1>
            <p className="text-xl text-muted-foreground font-inter">
              Your complete medical record
            </p>
          </div>
          <div className="flex gap-3">
            <Button variant="glass" size="lg">
              <Download className="w-5 h-5 mr-2" />
              Download PDF
            </Button>
            <Button variant="glass-primary" size="lg">
              <Share2 className="w-5 h-5 mr-2" />
              Share via WhatsApp
            </Button>
          </div>
        </div>

        {/* Case Paper Content */}
        <Card className="glass-card shadow-glass border-0">
          <CardContent className="p-8 lg:p-12 space-y-8">
            {/* Patient Info */}
            <div className="border-b border-white/20 pb-6">
              <div className="flex items-center gap-3 mb-6">
                <User className="w-6 h-6 text-primary" />
                <h2 className="text-2xl font-bold font-poppins text-foreground">Patient Information</h2>
              </div>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Full Name</p>
                  <p className="text-lg font-semibold text-foreground">John Doe</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Patient ID</p>
                  <p className="text-lg font-semibold text-foreground">MM-2024-001</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Date of Birth</p>
                  <p className="text-lg font-semibold text-foreground">January 15, 1990</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Blood Group</p>
                  <p className="text-lg font-semibold text-foreground">O+</p>
                </div>
              </div>
            </div>

            {/* Appointment Details */}
            <div className="border-b border-white/20 pb-6">
              <div className="flex items-center gap-3 mb-6">
                <Calendar className="w-6 h-6 text-primary" />
                <h2 className="text-2xl font-bold font-poppins text-foreground">Appointment Details</h2>
              </div>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Doctor</p>
                  <p className="text-lg font-semibold text-foreground">Dr. Sarah Johnson</p>
                  <p className="text-sm text-muted-foreground">Cardiologist</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Date & Time</p>
                  <p className="text-lg font-semibold text-foreground">December 28, 2024</p>
                  <p className="text-sm text-muted-foreground">10:00 AM</p>
                </div>
              </div>
            </div>

            {/* Diagnosis */}
            <div className="border-b border-white/20 pb-6">
              <div className="flex items-center gap-3 mb-6">
                <FileText className="w-6 h-6 text-primary" />
                <h2 className="text-2xl font-bold font-poppins text-foreground">Diagnosis & Notes</h2>
              </div>
              <div className="space-y-4">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Chief Complaint</p>
                  <p className="text-foreground font-inter">Regular health checkup and consultation for preventive care</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Clinical Findings</p>
                  <p className="text-foreground font-inter">
                    Blood pressure: 120/80 mmHg<br />
                    Heart rate: 72 bpm<br />
                    Temperature: 98.6°F<br />
                    All vitals within normal range
                  </p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Diagnosis</p>
                  <p className="text-foreground font-inter">Patient in good health. No immediate concerns.</p>
                </div>
              </div>
            </div>

            {/* Prescription */}
            <div>
              <div className="flex items-center gap-3 mb-6">
                <Pill className="w-6 h-6 text-primary" />
                <h2 className="text-2xl font-bold font-poppins text-foreground">Prescription</h2>
              </div>
              <div className="space-y-4">
                <div className="glass-card p-4 rounded-2xl bg-primary/5 border-primary/10">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="font-semibold text-foreground mb-1">Vitamin D3 Supplement</p>
                      <p className="text-sm text-muted-foreground">1000 IU - Once daily</p>
                      <p className="text-sm text-muted-foreground">Duration: 30 days</p>
                    </div>
                  </div>
                </div>
                <div className="glass-card p-4 rounded-2xl bg-primary/5 border-primary/10">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="font-semibold text-foreground mb-1">Multivitamin Complex</p>
                      <p className="text-sm text-muted-foreground">1 tablet - Once daily after breakfast</p>
                      <p className="text-sm text-muted-foreground">Duration: 30 days</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Doctor's Instructions */}
            <div className="glass-card p-6 rounded-2xl bg-secondary/10 border-secondary/20">
              <h3 className="font-bold text-foreground mb-2">Doctor's Instructions</h3>
              <ul className="space-y-2 text-foreground font-inter list-disc list-inside">
                <li>Maintain a balanced diet with adequate fruits and vegetables</li>
                <li>Regular exercise - at least 30 minutes daily</li>
                <li>Stay hydrated - drink 8 glasses of water daily</li>
                <li>Follow-up appointment after 3 months</li>
              </ul>
            </div>

            {/* Signature */}
            <div className="flex justify-between items-end pt-6">
              <div>
                <p className="text-sm text-muted-foreground">Generated on</p>
                <p className="font-semibold text-foreground">December 28, 2024</p>
              </div>
              <div className="text-right">
                <p className="text-sm text-muted-foreground mb-2">Digital Signature</p>
                <p className="font-bold text-2xl font-poppins text-primary">Dr. Sarah Johnson</p>
                <p className="text-sm text-muted-foreground">License No: MD-12345</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default CasePaper;
