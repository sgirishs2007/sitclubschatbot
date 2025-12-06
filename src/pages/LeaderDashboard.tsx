import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { LogOut, Save } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";
import nightSkyBg from "@/assets/night-sky-bg.jpg";

const LeaderDashboard = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [leader, setLeader] = useState<any>(null);
  const [club, setClub] = useState<any>(null);
  const [additionalInfo, setAdditionalInfo] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const session = localStorage.getItem("leaderSession");
    if (!session) { navigate("/leader-login"); return; }
    const leaderData = JSON.parse(session);
    setLeader(leaderData);
    supabase.from("clubs").select("*").eq("name", leaderData.club_name).single().then(({ data }) => {
      setClub(data);
      setAdditionalInfo(data?.additional_info || "");
    });
  }, [navigate]);

  const handleSave = async () => {
    setLoading(true);
    try {
      await supabase.from("clubs").update({ additional_info: additionalInfo }).eq("name", leader.club_name);
      toast({ title: "Saved!", description: "Club information updated" });
    } catch (err) {
      toast({ title: "Error", description: "Failed to save", variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  if (!leader) return null;

  return (
    <div className="min-h-screen" style={{ backgroundImage: `url(${nightSkyBg})`, backgroundSize: "cover" }}>
      <div className="absolute inset-0 bg-gradient-to-b from-background/80 to-background/95" />

      <div className="relative z-10 p-4 max-w-4xl mx-auto">
        <header className="flex justify-between items-center mb-6">
          <div>
            <h1 className="text-3xl font-bold gradient-text font-space">{leader.club_name}</h1>
            <p className="text-muted-foreground">Welcome, {leader.name}</p>
          </div>
          <Button variant="ghost" onClick={() => { localStorage.removeItem("leaderSession"); navigate("/"); }}>
            <LogOut className="w-4 h-4 mr-2" /> Logout
          </Button>
        </header>

        <div className="glass-card rounded-2xl p-6">
          <h2 className="text-xl font-semibold mb-4">Add Information About Your Club</h2>
          <p className="text-muted-foreground mb-4">This information will be used by the AI chatbot to answer questions about your club.</p>
          
          <Textarea
            value={additionalInfo}
            onChange={(e) => setAdditionalInfo(e.target.value)}
            placeholder="Add announcements, upcoming events, achievements, or any other information about your club..."
            className="min-h-[300px] input-glass border-0 mb-4"
          />

          <Button onClick={handleSave} className="bg-gradient-to-r from-fuchsia-600 to-pink-700 btn-glow" disabled={loading}>
            <Save className="w-4 h-4 mr-2" /> {loading ? "Saving..." : "Save Information"}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default LeaderDashboard;