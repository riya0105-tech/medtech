import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import loginImage from "@/assets/login-3d.jpg";
import { Activity } from "lucide-react";

const Login = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-accent to-background flex items-center justify-center px-6 py-12">
      <div className="w-full max-w-6xl grid lg:grid-cols-2 gap-12 items-center">
        {/* Left - Form */}
        <div className="glass-card p-8 lg:p-12 shadow-glass">
          <div className="flex items-center gap-2 mb-8">
            <Activity className="w-8 h-8 text-primary" />
            <span className="text-2xl font-bold font-poppins text-foreground">MediMate</span>
          </div>
          
          <h1 className="text-3xl lg:text-4xl font-bold font-poppins text-foreground mb-2">
            Welcome Back
          </h1>
          <p className="text-muted-foreground font-inter mb-8">
            Sign in to access your healthcare dashboard
          </p>

          <form className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input 
                id="email" 
                type="email" 
                placeholder="your@email.com"
                className="glass border-white/50"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input 
                id="password" 
                type="password" 
                placeholder="••••••••"
                className="glass border-white/50"
              />
            </div>

            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 text-sm">
                <input type="checkbox" className="rounded" />
                <span className="text-muted-foreground">Remember me</span>
              </label>
              <a href="#" className="text-sm text-primary hover:underline">
                Forgot password?
              </a>
            </div>

            <Button className="w-full gradient-primary text-lg py-6" size="lg" asChild>
              <a href="/patient-dashboard">Sign In</a>
            </Button>

            <p className="text-center text-sm text-muted-foreground">
              Don't have an account?{" "}
              <a href="#" className="text-primary hover:underline font-medium">
                Sign up
              </a>
            </p>
          </form>
        </div>

        {/* Right - Image */}
        <div className="hidden lg:block">
          <div className="glass-card p-8 shadow-soft">
            <img 
              src={loginImage} 
              alt="Secure healthcare login illustration" 
              className="w-full h-auto rounded-2xl"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
