import { useNavigate } from "react-router-dom";
import { ArrowLeft, Clock } from "lucide-react";
import nightSkyBg from "@/assets/night-sky-bg.jpg";

const MemberLogin = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex items-center justify-center p-4" style={{ backgroundImage: `url(${nightSkyBg})`, backgroundSize: "cover" }}>
      <div className="absolute inset-0 bg-gradient-to-b from-background/50 to-background/80" />

      <div className="relative z-10 w-full max-w-md">
        <button onClick={() => navigate("/")} className="flex items-center gap-2 text-muted-foreground hover:text-foreground mb-6">
          <ArrowLeft className="w-4 h-4" /> Back to Home
        </button>

        <div className="glass-card rounded-3xl p-8 text-center">
          <div className="p-4 rounded-2xl bg-gradient-to-br from-indigo-600/20 to-blue-700/20 inline-block mb-4">
            <Clock className="w-12 h-12 text-indigo-400" />
          </div>
          <h2 className="text-3xl font-bold mb-2 gradient-text font-space">Coming Soon</h2>
          <p className="text-muted-foreground">This page will be updated soon with exclusive features for club members.</p>
        </div>
      </div>
    </div>
  );
};

export default MemberLogin;