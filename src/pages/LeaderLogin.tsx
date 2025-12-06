import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { ArrowLeft, Mail, Lock, Eye, EyeOff } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";
import nightSkyBg from "@/assets/night-sky-bg.jpg";

const LeaderLogin = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const { data, error } = await supabase
        .from("club_leaders")
        .select("*")
        .eq("email", email)
        .eq("password_hash", password)
        .eq("status", "approved")
        .single();

      if (error || !data) {
        toast({ title: "Login Failed", description: "Invalid credentials or account not approved", variant: "destructive" });
        return;
      }

      localStorage.setItem("leaderSession", JSON.stringify(data));
      toast({ title: "Welcome!", description: `Logged in as ${data.club_name} leader` });
      navigate("/leader-dashboard");
    } catch (err) {
      toast({ title: "Error", description: "Something went wrong", variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4" style={{ backgroundImage: `url(${nightSkyBg})`, backgroundSize: "cover" }}>
      <div className="absolute inset-0 bg-gradient-to-b from-background/50 to-background/80" />

      <div className="relative z-10 w-full max-w-md">
        <button onClick={() => navigate("/")} className="flex items-center gap-2 text-muted-foreground hover:text-foreground mb-6">
          <ArrowLeft className="w-4 h-4" /> Back to Home
        </button>

        <div className="glass-card rounded-3xl p-8">
          <h2 className="text-3xl font-bold text-center mb-2 gradient-text font-space">Club Leader Login</h2>
          <p className="text-center text-muted-foreground mb-6">Manage your club information</p>

          <form onSubmit={handleLogin} className="space-y-4">
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} className="pl-12 h-12 input-glass rounded-xl border-0" required />
            </div>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input type={showPassword ? "text" : "password"} placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} className="pl-12 pr-12 h-12 input-glass rounded-xl border-0" required />
              <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground">
                {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>
            <Button type="submit" className="w-full h-12 rounded-xl bg-gradient-to-r from-fuchsia-600 to-pink-700 btn-glow" disabled={loading}>
              {loading ? "Logging in..." : "Login"}
            </Button>
          </form>

          <p className="text-center text-muted-foreground mt-6">
            Don't have an account? <Link to="/leader-register" className="text-primary hover:underline">Register</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default LeaderLogin;