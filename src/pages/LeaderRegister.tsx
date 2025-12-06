import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { ArrowLeft, User, Mail, Crown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";
import nightSkyBg from "@/assets/night-sky-bg.jpg";

const LeaderRegister = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [step, setStep] = useState(1);
  const [clubs, setClubs] = useState<any[]>([]);
  const [clubName, setClubName] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    supabase.from("clubs").select("name").then(({ data }) => setClubs(data || []));
  }, []);

  const handleSubmit = async () => {
    setLoading(true);
    try {
      const { error } = await supabase.from("club_leaders").insert({ email, name, club_name: clubName, status: "pending" });
      if (error) throw error;
      toast({ title: "Request Submitted!", description: "Your request has been sent to the developer for approval." });
      navigate("/leader-login");
    } catch (err) {
      toast({ title: "Error", description: "Failed to submit request", variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4" style={{ backgroundImage: `url(${nightSkyBg})`, backgroundSize: "cover" }}>
      <div className="absolute inset-0 bg-gradient-to-b from-background/50 to-background/80" />

      <div className="relative z-10 w-full max-w-md">
        <button onClick={() => step > 1 ? setStep(step - 1) : navigate("/leader-login")} className="flex items-center gap-2 text-muted-foreground hover:text-foreground mb-6">
          <ArrowLeft className="w-4 h-4" /> {step > 1 ? "Back" : "Back to Login"}
        </button>

        <div className="glass-card rounded-3xl p-8">
          <h2 className="text-3xl font-bold text-center mb-2 gradient-text font-space">Register as Leader</h2>
          <p className="text-center text-muted-foreground mb-6">Step {step} of 3</p>

          {step === 1 && (
            <div className="space-y-4">
              <Select value={clubName} onValueChange={setClubName}>
                <SelectTrigger className="h-12 input-glass rounded-xl border-0">
                  <Crown className="w-5 h-5 mr-2 text-muted-foreground" />
                  <SelectValue placeholder="Select Your Club" />
                </SelectTrigger>
                <SelectContent>
                  {clubs.map((c) => <SelectItem key={c.name} value={c.name}>{c.name}</SelectItem>)}
                </SelectContent>
              </Select>
              <Button onClick={() => clubName && setStep(2)} className="w-full h-12 rounded-xl bg-gradient-to-r from-fuchsia-600 to-pink-700 btn-glow" disabled={!clubName}>
                Continue
              </Button>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-4">
              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <Input placeholder="Your Full Name" value={name} onChange={(e) => setName(e.target.value)} className="pl-12 h-12 input-glass rounded-xl border-0" />
              </div>
              <Button onClick={() => name && setStep(3)} className="w-full h-12 rounded-xl bg-gradient-to-r from-fuchsia-600 to-pink-700 btn-glow" disabled={!name}>
                Continue
              </Button>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-4">
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <Input type="email" placeholder="Your Email Address" value={email} onChange={(e) => setEmail(e.target.value)} className="pl-12 h-12 input-glass rounded-xl border-0" />
              </div>
              <Button onClick={handleSubmit} className="w-full h-12 rounded-xl bg-gradient-to-r from-fuchsia-600 to-pink-700 btn-glow" disabled={loading || !email}>
                {loading ? "Submitting..." : "Submit Request"}
              </Button>
              <p className="text-center text-sm text-muted-foreground">Your request will be reviewed by the developer</p>
            </div>
          )}

          <p className="text-center text-muted-foreground mt-6">
            Already have an account? <Link to="/leader-login" className="text-primary hover:underline">Login</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default LeaderRegister;