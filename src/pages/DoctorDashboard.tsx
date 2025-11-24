import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Activity, Calendar, Users, FileText, Bell, User } from "lucide-react";

const stats = [
  { title: "Today's Appointments", value: "12", icon: Calendar, color: "text-primary" },
  { title: "Total Patients", value: "248", icon: Users, color: "text-secondary" },
  { title: "Prescriptions", value: "35", icon: FileText, color: "text-purple-500" },
];

const appointments = [
  { id: 1, patient: "John Doe", time: "09:00 AM", type: "Checkup", status: "Confirmed" },
  { id: 2, patient: "Jane Smith", time: "10:00 AM", type: "Follow-up", status: "Confirmed" },
  { id: 3, patient: "Mike Johnson", time: "11:00 AM", type: "Consultation", status: "Pending" },
  { id: 4, patient: "Sarah Williams", time: "02:00 PM", type: "Checkup", status: "Confirmed" },
];

const DoctorDashboard = () => {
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
            Welcome, Dr. Johnson!
          </h1>
          <p className="text-xl text-muted-foreground font-inter">
            Here's your schedule for today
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

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Appointments Table */}
          <div className="lg:col-span-2">
            <Card className="glass-card shadow-glass border-0">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calendar className="w-6 h-6 text-primary" />
                  Today's Appointments
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {appointments.map((appointment) => (
                    <div
                      key={appointment.id}
                      className="glass-card p-4 rounded-2xl hover:shadow-soft transition-all"
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                          <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold">
                            {appointment.patient.split(' ').map(n => n[0]).join('')}
                          </div>
                          <div>
                            <p className="font-semibold text-foreground">{appointment.patient}</p>
                            <p className="text-sm text-muted-foreground">{appointment.type}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="font-medium text-foreground">{appointment.time}</p>
                          <span
                            className={`text-xs px-2 py-1 rounded-full ${
                              appointment.status === "Confirmed"
                                ? "bg-green-500/20 text-green-700"
                                : "bg-yellow-500/20 text-yellow-700"
                            }`}
                          >
                            {appointment.status}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Quick Actions */}
          <div className="lg:col-span-1 space-y-6">
            <Card className="glass-card shadow-glass border-0">
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button className="w-full gradient-primary" size="lg" asChild>
                  <a href="/add-prescription">
                    <FileText className="w-5 h-5 mr-2" />
                    Add Prescription
                  </a>
                </Button>
                <Button className="w-full" variant="glass-primary" size="lg">
                  <Users className="w-5 h-5 mr-2" />
                  View Patients
                </Button>
                <Button className="w-full" variant="glass" size="lg">
                  <Calendar className="w-5 h-5 mr-2" />
                  Manage Schedule
                </Button>
              </CardContent>
            </Card>

            {/* Today's Summary */}
            <Card className="glass-card gradient-primary shadow-glass border-0">
              <CardContent className="p-6 text-white">
                <h3 className="text-xl font-bold font-poppins mb-4">Today's Summary</h3>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-white/80">Completed</span>
                    <span className="font-bold">8</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-white/80">Remaining</span>
                    <span className="font-bold">4</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-white/80">Cancelled</span>
                    <span className="font-bold">0</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DoctorDashboard;
