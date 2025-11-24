import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Activity, User, FileText, Plus, Trash2 } from "lucide-react";
import { useState } from "react";

const AddPrescription = () => {
  const [medicines, setMedicines] = useState([
    { name: "", dosage: "", duration: "", frequency: "" },
  ]);

  const addMedicine = () => {
    setMedicines([...medicines, { name: "", dosage: "", duration: "", frequency: "" }]);
  };

  const removeMedicine = (index: number) => {
    setMedicines(medicines.filter((_, i) => i !== index));
  };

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
              <a href="/doctor-dashboard">Dashboard</a>
            </Button>
          </div>
        </div>
      </header>

      <div className="max-w-5xl mx-auto px-6 lg:px-8 py-12">
        <h1 className="text-4xl lg:text-5xl font-bold font-poppins text-foreground mb-4">
          Add Prescription
        </h1>
        <p className="text-xl text-muted-foreground font-inter mb-12">
          Create a digital prescription for your patient
        </p>

        <div className="space-y-8">
          {/* Patient Information */}
          <Card className="glass-card shadow-glass border-0">
            <CardContent className="p-6 lg:p-8">
              <div className="flex items-center gap-3 mb-6">
                <User className="w-6 h-6 text-primary" />
                <h2 className="text-2xl font-bold font-poppins text-foreground">Patient Information</h2>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="patientName">Patient Name</Label>
                  <Input
                    id="patientName"
                    placeholder="Enter patient name"
                    className="glass border-white/50"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="patientId">Patient ID</Label>
                  <Input
                    id="patientId"
                    placeholder="MM-2024-XXX"
                    className="glass border-white/50"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="age">Age</Label>
                  <Input
                    id="age"
                    type="number"
                    placeholder="Enter age"
                    className="glass border-white/50"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="bloodGroup">Blood Group</Label>
                  <Input
                    id="bloodGroup"
                    placeholder="A+, B+, O+, etc."
                    className="glass border-white/50"
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Diagnosis */}
          <Card className="glass-card shadow-glass border-0">
            <CardContent className="p-6 lg:p-8">
              <div className="flex items-center gap-3 mb-6">
                <FileText className="w-6 h-6 text-primary" />
                <h2 className="text-2xl font-bold font-poppins text-foreground">Diagnosis & Notes</h2>
              </div>

              <div className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="complaint">Chief Complaint</Label>
                  <Textarea
                    id="complaint"
                    placeholder="Describe the main health concern..."
                    className="glass border-white/50 min-h-[80px]"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="diagnosis">Diagnosis</Label>
                  <Textarea
                    id="diagnosis"
                    placeholder="Enter your diagnosis..."
                    className="glass border-white/50 min-h-[100px]"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="instructions">Doctor's Instructions</Label>
                  <Textarea
                    id="instructions"
                    placeholder="Special instructions for the patient..."
                    className="glass border-white/50 min-h-[100px]"
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Medicines */}
          <Card className="glass-card shadow-glass border-0">
            <CardContent className="p-6 lg:p-8">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <FileText className="w-6 h-6 text-primary" />
                  <h2 className="text-2xl font-bold font-poppins text-foreground">Prescription</h2>
                </div>
                <Button variant="glass-primary" onClick={addMedicine}>
                  <Plus className="w-5 h-5 mr-2" />
                  Add Medicine
                </Button>
              </div>

              <div className="space-y-6">
                {medicines.map((medicine, index) => (
                  <div key={index} className="glass-card p-4 rounded-2xl bg-primary/5 border-primary/10">
                    <div className="flex items-start justify-between mb-4">
                      <h3 className="font-semibold text-foreground">Medicine {index + 1}</h3>
                      {medicines.length > 1 && (
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => removeMedicine(index)}
                        >
                          <Trash2 className="w-4 h-4 text-destructive" />
                        </Button>
                      )}
                    </div>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor={`medicineName${index}`}>Medicine Name</Label>
                        <Input
                          id={`medicineName${index}`}
                          placeholder="e.g., Paracetamol"
                          className="glass border-white/50"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor={`dosage${index}`}>Dosage</Label>
                        <Input
                          id={`dosage${index}`}
                          placeholder="e.g., 500mg"
                          className="glass border-white/50"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor={`frequency${index}`}>Frequency</Label>
                        <Input
                          id={`frequency${index}`}
                          placeholder="e.g., Twice daily"
                          className="glass border-white/50"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor={`duration${index}`}>Duration</Label>
                        <Input
                          id={`duration${index}`}
                          placeholder="e.g., 7 days"
                          className="glass border-white/50"
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4">
            <Button className="flex-1 gradient-primary" size="lg" asChild>
              <a href="/case-paper">Generate Case Paper</a>
            </Button>
            <Button variant="glass" size="lg" className="flex-1">
              Save as Draft
            </Button>
            <Button variant="outline" size="lg" className="flex-1" asChild>
              <a href="/doctor-dashboard">Cancel</a>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddPrescription;
