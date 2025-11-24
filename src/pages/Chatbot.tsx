import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Activity, Send, Mic, Sparkles } from "lucide-react";
import { useState } from "react";
import chatbotImage from "@/assets/chatbot-3d.jpg";

const suggestedPrompts = [
  "What are the symptoms of flu?",
  "How to prevent dengue?",
  "When should I see a doctor?",
  "Tell me about COVID-19 vaccines",
];

const initialMessages = [
  {
    role: "assistant",
    content: "Hello! I'm your MediMate AI assistant. How can I help you with your health concerns today?",
  },
];

const Chatbot = () => {
  const [messages, setMessages] = useState(initialMessages);
  const [input, setInput] = useState("");

  const handleSend = () => {
    if (!input.trim()) return;
    
    setMessages([...messages, { role: "user", content: input }]);
    setInput("");
    
    // Simulate AI response
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: "I understand your concern. Based on your question, I recommend consulting with a healthcare professional for personalized advice. Would you like to book an appointment?",
        },
      ]);
    }, 1000);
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
              <a href="/patient-dashboard">Dashboard</a>
            </Button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-12">
        <div className="grid lg:grid-cols-3 gap-8 h-[calc(100vh-200px)]">
          {/* Chat Area */}
          <div className="lg:col-span-2 flex flex-col">
            <div className="glass-card shadow-glass border-0 flex-1 flex flex-col">
              {/* Chat Header */}
              <div className="p-6 border-b border-white/20">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full overflow-hidden glass-card">
                    <img src={chatbotImage} alt="AI Assistant" className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <h2 className="text-xl font-bold font-poppins text-foreground">AI Health Assistant</h2>
                    <p className="text-sm text-muted-foreground flex items-center gap-1">
                      <span className="w-2 h-2 rounded-full bg-green-500"></span>
                      Online
                    </p>
                  </div>
                </div>
              </div>

              {/* Messages */}
              <div className="flex-1 overflow-y-auto p-6 space-y-4">
                {messages.map((message, index) => (
                  <div
                    key={index}
                    className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}
                  >
                    <div
                      className={`max-w-[80%] p-4 rounded-2xl ${
                        message.role === "user"
                          ? "gradient-primary text-white"
                          : "glass-card shadow-glass"
                      }`}
                    >
                      <p className="font-inter">{message.content}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Input Area */}
              <div className="p-6 border-t border-white/20">
                <div className="flex gap-3">
                  <Input
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyPress={(e) => e.key === "Enter" && handleSend()}
                    placeholder="Type your health question..."
                    className="glass border-white/50 flex-1"
                  />
                  <Button variant="glass" size="icon">
                    <Mic className="w-5 h-5" />
                  </Button>
                  <Button className="gradient-primary" size="icon" onClick={handleSend}>
                    <Send className="w-5 h-5" />
                  </Button>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1 space-y-6">
            {/* AI Info */}
            <div className="glass-card shadow-glass border-0 p-6">
              <div className="flex items-center gap-2 mb-4">
                <Sparkles className="w-6 h-6 text-primary" />
                <h3 className="text-xl font-bold font-poppins text-foreground">AI Assistant</h3>
              </div>
              <p className="text-muted-foreground font-inter mb-4">
                Get instant answers to your health questions. Our AI is trained on verified medical information.
              </p>
              <div className="glass-card p-3 rounded-xl bg-primary/10 border-primary/20">
                <p className="text-xs font-inter text-foreground">
                  <strong>Note:</strong> AI responses are for informational purposes only and not a substitute for professional medical advice.
                </p>
              </div>
            </div>

            {/* Suggested Prompts */}
            <div className="glass-card shadow-glass border-0 p-6">
              <h3 className="text-lg font-bold font-poppins text-foreground mb-4">
                Suggested Questions
              </h3>
              <div className="space-y-2">
                {suggestedPrompts.map((prompt, index) => (
                  <Button
                    key={index}
                    variant="glass"
                    className="w-full justify-start text-left h-auto py-3 px-4"
                    onClick={() => setInput(prompt)}
                  >
                    {prompt}
                  </Button>
                ))}
              </div>
            </div>

            {/* Quick Action */}
            <div className="glass-card gradient-primary shadow-glass border-0 p-6">
              <h3 className="text-lg font-bold text-white font-poppins mb-2">
                Need Professional Help?
              </h3>
              <p className="text-white/90 font-inter mb-4 text-sm">
                Book an appointment with a verified healthcare professional
              </p>
              <Button variant="glass" className="w-full bg-white/30 hover:bg-white/40 text-white" asChild>
                <a href="/book-appointment">Book Appointment</a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Chatbot;
