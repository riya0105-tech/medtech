import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import Login from "./pages/Login";
import PatientDashboard from "./pages/PatientDashboard";
import BookAppointment from "./pages/BookAppointment";
import AppointmentSummary from "./pages/AppointmentSummary";
import Chatbot from "./pages/Chatbot";
import CasePaper from "./pages/CasePaper";
import DoctorDashboard from "./pages/DoctorDashboard";
import AddPrescription from "./pages/AddPrescription";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/login" element={<Login />} />
          <Route path="/patient-dashboard" element={<PatientDashboard />} />
          <Route path="/book-appointment" element={<BookAppointment />} />
          <Route path="/appointment-summary" element={<AppointmentSummary />} />
          <Route path="/chatbot" element={<Chatbot />} />
          <Route path="/case-paper" element={<CasePaper />} />
          <Route path="/doctor-dashboard" element={<DoctorDashboard />} />
          <Route path="/add-prescription" element={<AddPrescription />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
