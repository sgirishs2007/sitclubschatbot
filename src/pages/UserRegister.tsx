import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { ArrowLeft, User, Mail, Lock, GraduationCap, BookOpen } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";
import nightSkyBg from "@/assets/night-sky-bg.jpg";

const years = ["I Year", "II Year", "III Year", "IV Year"];
const branches = ["CSE", "ISE", "ECE", "EEE", "Mechanical", "Civil", "AIML", "AI&DS", "Mechatronics"];

const UserRegister = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [step, setStep] = useState(1);
  const [name, setName] = useState("");
  const [year, setYear] = useState("");
  const [branch, setBranch] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [otp, setOtp] = useState("");
  const [sentOtp, setSentOtp] = useState("");
  const [loading, setLoading] = useState(false);
  const [otpSent, setOtpSent] = useState(false);
  const [canResend, setCanResend] = useState(false);
  const [countdown, setCountdown] = useState(60);

  const generateOtp = () => Math.floor(100000 + Math.random() * 900000).toString();

  const handleSendOtp = async () => {
    if (!email) {
      toast({ title: "Error", description: "Please enter your email", variant: "destructive" });
      return;
    }

    // Check if email already exists
    const { data: existing } = await supabase.from("users").select("id").eq("email", email).single();
    if (existing) {
      toast({ title: "Error", description: "Email already registered", variant: "destructive" });
      return;
    }

    setLoading(true);
    const generatedOtp = generateOtp();
    setSentOtp(generatedOtp);

    // Store OTP in database
    const expiresAt = new Date(Date.now() + 3 * 60 * 1000); // 3 minutes
    await supabase.from("otp_codes").insert({ email, otp_code: generatedOtp, expires_at: expiresAt.toISOString() });

    // Since email sending might not work, show OTP directly (demo mode)
    toast({
      title: "Demo Mode - OTP Generated",
      description: `Your OTP is: ${generatedOtp} (valid for 3 minutes)`,
    });

    setOtpSent(true);
    setLoading(false);
    setCanResend(false);
    setCountdown(60);

    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          setCanResend(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  const handleVerifyOtp = async () => {
    if (otp !== sentOtp) {
      toast({ title: "Error", description: "Invalid OTP", variant: "destructive" });
      return;
    }
    setStep(3);
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      toast({ title: "Error", description: "Passwords don't match", variant: "destructive" });
      return;
    }

    if (password.length < 6) {
      toast({ title: "Error", description: "Password must be at least 6 characters", variant: "destructive" });
      return;
    }

    setLoading(true);
    try {
      const { error } = await supabase.from("users").insert({
        email,
        password_hash: password,
        name,
        year,
        branch,
      });

      if (error) throw error;

      toast({ title: "Success!", description: "Account created successfully" });
      navigate("/user-login");
    } catch (err) {
      toast({ title: "Error", description: "Failed to create account", variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center p-4"
      style={{ backgroundImage: `url(${nightSkyBg})`, backgroundSize: "cover", backgroundPosition: "center" }}
    >
      <div className="absolute inset-0 bg-gradient-to-b from-background/50 to-background/80" />

      <div className="relative z-10 w-full max-w-md">
        <button
          onClick={() => (step > 1 ? setStep(step - 1) : navigate("/user-login"))}
          className="flex items-center gap-2 text-muted-foreground hover:text-foreground mb-6 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          {step > 1 ? "Back" : "Back to Login"}
        </button>

        <div className="glass-card rounded-3xl p-8">
          <h2 className="text-3xl font-bold text-center mb-2 gradient-text font-space">Register</h2>
          <p className="text-center text-muted-foreground mb-6">Step {step} of 3</p>

          {step === 1 && (
            <div className="space-y-4">
              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <Input
                  placeholder="Full Name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="pl-12 h-12 input-glass rounded-xl border-0"
                  required
                />
              </div>

              <Select value={year} onValueChange={setYear}>
                <SelectTrigger className="h-12 input-glass rounded-xl border-0">
                  <GraduationCap className="w-5 h-5 mr-2 text-muted-foreground" />
                  <SelectValue placeholder="Select Year" />
                </SelectTrigger>
                <SelectContent>
                  {years.map((y) => (
                    <SelectItem key={y} value={y}>{y}</SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select value={branch} onValueChange={setBranch}>
                <SelectTrigger className="h-12 input-glass rounded-xl border-0">
                  <BookOpen className="w-5 h-5 mr-2 text-muted-foreground" />
                  <SelectValue placeholder="Select Branch" />
                </SelectTrigger>
                <SelectContent>
                  {branches.map((b) => (
                    <SelectItem key={b} value={b}>{b}</SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Button
                onClick={() => name && year && branch && setStep(2)}
                className="w-full h-12 rounded-xl bg-gradient-to-r from-primary to-accent btn-glow"
                disabled={!name || !year || !branch}
              >
                Continue
              </Button>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-4">
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <Input
                  type="email"
                  placeholder="Email Address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="pl-12 h-12 input-glass rounded-xl border-0"
                  required
                />
              </div>

              {!otpSent ? (
                <Button
                  onClick={handleSendOtp}
                  className="w-full h-12 rounded-xl bg-gradient-to-r from-primary to-accent btn-glow"
                  disabled={loading || !email}
                >
                  {loading ? "Sending..." : "Send OTP"}
                </Button>
              ) : (
                <>
                  <Input
                    placeholder="Enter 6-digit OTP"
                    value={otp}
                    onChange={(e) => setOtp(e.target.value)}
                    className="h-12 input-glass rounded-xl border-0 text-center text-xl tracking-widest"
                    maxLength={6}
                  />
                  <Button
                    onClick={handleVerifyOtp}
                    className="w-full h-12 rounded-xl bg-gradient-to-r from-primary to-accent btn-glow"
                    disabled={otp.length !== 6}
                  >
                    Verify OTP
                  </Button>
                  <button
                    onClick={handleSendOtp}
                    disabled={!canResend}
                    className="w-full text-center text-sm text-muted-foreground hover:text-primary disabled:opacity-50"
                  >
                    {canResend ? "Resend OTP" : `Resend in ${countdown}s`}
                  </button>
                </>
              )}
            </div>
          )}

          {step === 3 && (
            <form onSubmit={handleRegister} className="space-y-4">
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <Input
                  type="password"
                  placeholder="Create Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="pl-12 h-12 input-glass rounded-xl border-0"
                  required
                />
              </div>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <Input
                  type="password"
                  placeholder="Confirm Password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="pl-12 h-12 input-glass rounded-xl border-0"
                  required
                />
              </div>
              <Button
                type="submit"
                className="w-full h-12 rounded-xl bg-gradient-to-r from-primary to-accent btn-glow"
                disabled={loading}
              >
                {loading ? "Creating Account..." : "Create Account"}
              </Button>
            </form>
          )}

          <p className="text-center text-muted-foreground mt-6">
            Already have an account?{" "}
            <Link to="/user-login" className="text-primary hover:underline font-medium">
              Login
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default UserRegister;