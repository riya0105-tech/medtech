import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Activity, Calendar, Clock, User, Search } from "lucide-react";
import { useState } from "react";

const doctors = [
  { id: 1, name: "Dr. Sarah Johnson", specialty: "Cardiologist", experience: "15 years", avatar: "👨‍⚕️" },
  { id: 2, name: "Dr. Michael Chen", specialty: "Pediatrician", experience: "12 years", avatar: "👩‍⚕️" },
  { id: 3, name: "Dr. Emily Brown", specialty: "Dermatologist", experience: "10 years", avatar: "👨‍⚕️" },
  { id: 4, name: "Dr. James Wilson", specialty: "General Physician", experience: "20 years", avatar: "👩‍⚕️" },
];

const timeSlots = [
  "09:00 AM", "10:00 AM", "11:00 AM", "12:00 PM",
  "02:00 PM", "03:00 PM", "04:00 PM", "05:00 PM"
];

const BookAppointment = () => {
  const [selectedDoctor, setSelectedDoctor] = useState<number | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [selectedDate, setSelectedDate] = useState("");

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

      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-12">
        <h1 className="text-4xl lg:text-5xl font-bold font-poppins text-foreground mb-4">
          Book an Appointment
        </h1>
        <p className="text-xl text-muted-foreground font-inter mb-12">
          Choose your preferred doctor and time slot
        </p>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Search Doctors */}
            <Card className="glass-card shadow-glass border-0">
              <CardContent className="p-6">
                <Label htmlFor="search">Search Doctors</Label>
                <div className="relative mt-2">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                  <Input 
                    id="search"
                    placeholder="Search by name or specialty..."
                    className="pl-10 glass border-white/50"
                  />
                </div>
              </CardContent>
            </Card>

            {/* Doctor List */}
            <div className="space-y-4">
              <h2 className="text-2xl font-bold font-poppins text-foreground">Available Doctors</h2>
              <div className="grid gap-4">
                {doctors.map((doctor) => (
                  <Card 
                    key={doctor.id}
                    className={`glass-card shadow-glass border-0 cursor-pointer transition-all hover:shadow-soft ${
                      selectedDoctor === doctor.id ? 'ring-2 ring-primary' : ''
                    }`}
                    onClick={() => setSelectedDoctor(doctor.id)}
                  >
                    <CardContent className="p-6 flex items-center gap-4">
                      <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center text-3xl">
                        {doctor.avatar}
                      </div>
                      <div className="flex-1">
                        <h3 className="text-xl font-bold font-poppins text-foreground">{doctor.name}</h3>
                        <p className="text-muted-foreground font-inter">{doctor.specialty}</p>
                        <p className="text-sm text-muted-foreground">{doctor.experience} experience</p>
                      </div>
                      {selectedDoctor === doctor.id && (
                        <div className="w-6 h-6 rounded-full bg-primary flex items-center justify-center">
                          <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            {/* Date Selection */}
            <Card className="glass-card shadow-glass border-0">
              <CardContent className="p-6 space-y-4">
                <h2 className="text-2xl font-bold font-poppins text-foreground flex items-center gap-2">
                  <Calendar className="w-6 h-6 text-primary" />
                  Select Date
                </h2>
                <Input 
                  type="date" 
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  className="glass border-white/50"
                />
              </CardContent>
            </Card>

            {/* Time Slots */}
            <Card className="glass-card shadow-glass border-0">
              <CardContent className="p-6 space-y-4">
                <h2 className="text-2xl font-bold font-poppins text-foreground flex items-center gap-2">
                  <Clock className="w-6 h-6 text-primary" />
                  Available Time Slots
                </h2>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {timeSlots.map((time) => (
                    <Button
                      key={time}
                      variant={selectedTime === time ? "default" : "glass"}
                      className={selectedTime === time ? "gradient-primary" : ""}
                      onClick={() => setSelectedTime(time)}
                    >
                      {time}
                    </Button>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Summary Sidebar */}
          <div className="lg:col-span-1">
            <Card className="glass-card shadow-glass border-0 sticky top-6">
              <CardContent className="p-6 space-y-6">
                <h2 className="text-2xl font-bold font-poppins text-foreground">
                  Appointment Summary
                </h2>

                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <User className="w-5 h-5 text-primary mt-1" />
                    <div>
                      <p className="text-sm text-muted-foreground">Doctor</p>
                      <p className="font-medium">
                        {selectedDoctor ? doctors.find(d => d.id === selectedDoctor)?.name : "Not selected"}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Calendar className="w-5 h-5 text-primary mt-1" />
                    <div>
                      <p className="text-sm text-muted-foreground">Date</p>
                      <p className="font-medium">{selectedDate || "Not selected"}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock className="w-5 h-5 text-primary mt-1" />
                    <div>
                      <p className="text-sm text-muted-foreground">Time</p>
                      <p className="font-medium">{selectedTime || "Not selected"}</p>
                    </div>
                  </div>
                </div>

                <Button 
                  className="w-full gradient-primary" 
                  size="lg"
                  disabled={!selectedDoctor || !selectedDate || !selectedTime}
                  asChild={!!(selectedDoctor && selectedDate && selectedTime)}
                >
                  {selectedDoctor && selectedDate && selectedTime ? (
                    <a href="/appointment-summary">Confirm Appointment</a>
                  ) : (
                    "Confirm Appointment"
                  )}
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookAppointment;
