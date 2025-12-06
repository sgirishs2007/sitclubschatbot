import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { LogOut, Users, Crown, MessageSquare, Plus, Trash2, Check, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";
import nightSkyBg from "@/assets/night-sky-bg.jpg";

const DeveloperDashboard = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [users, setUsers] = useState<any[]>([]);
  const [clubLeaders, setClubLeaders] = useState<any[]>([]);
  const [feedback, setFeedback] = useState<any[]>([]);
  const [clubs, setClubs] = useState<any[]>([]);
  const [newClubName, setNewClubName] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [selectedLeader, setSelectedLeader] = useState<string | null>(null);

  useEffect(() => {
    const dev = localStorage.getItem("developerSession");
    if (!dev) navigate("/developer-login");
    fetchData();
  }, [navigate]);

  const fetchData = async () => {
    const [usersRes, leadersRes, feedbackRes, clubsRes] = await Promise.all([
      supabase.from("users").select("*").order("created_at", { ascending: false }),
      supabase.from("club_leaders").select("*").order("created_at", { ascending: false }),
      supabase.from("feedback").select("*").order("created_at", { ascending: false }),
      supabase.from("clubs").select("*").order("name"),
    ]);
    setUsers(usersRes.data || []);
    setClubLeaders(leadersRes.data || []);
    setFeedback(feedbackRes.data || []);
    setClubs(clubsRes.data || []);
  };

  const handleApproveLeader = async (leaderId: string) => {
    if (!newPassword) {
      toast({ title: "Error", description: "Please enter a password", variant: "destructive" });
      return;
    }
    await supabase.from("club_leaders").update({ status: "approved", password_hash: newPassword }).eq("id", leaderId);
    toast({ title: "Success", description: "Club leader approved" });
    setSelectedLeader(null);
    setNewPassword("");
    fetchData();
  };

  const handleRejectLeader = async (leaderId: string) => {
    await supabase.from("club_leaders").update({ status: "rejected" }).eq("id", leaderId);
    toast({ title: "Rejected", description: "Club leader request rejected" });
    fetchData();
  };

  const handleAddClub = async () => {
    if (!newClubName.trim()) return;
    await supabase.from("clubs").insert({ name: newClubName });
    toast({ title: "Success", description: "Club added successfully" });
    setNewClubName("");
    fetchData();
  };

  const handleDeleteClub = async (clubId: string) => {
    await supabase.from("clubs").delete().eq("id", clubId);
    toast({ title: "Deleted", description: "Club removed" });
    fetchData();
  };

  return (
    <div className="min-h-screen" style={{ backgroundImage: `url(${nightSkyBg})`, backgroundSize: "cover" }}>
      <div className="absolute inset-0 bg-gradient-to-b from-background/80 to-background/95" />

      <div className="relative z-10 p-4 max-w-6xl mx-auto">
        <header className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold gradient-text font-space">Developer Dashboard</h1>
          <Button variant="ghost" onClick={() => { localStorage.removeItem("developerSession"); navigate("/"); }}>
            <LogOut className="w-4 h-4 mr-2" /> Logout
          </Button>
        </header>

        <Tabs defaultValue="users" className="space-y-4">
          <TabsList className="glass-card">
            <TabsTrigger value="users"><Users className="w-4 h-4 mr-2" /> Users</TabsTrigger>
            <TabsTrigger value="leaders"><Crown className="w-4 h-4 mr-2" /> Club Leaders</TabsTrigger>
            <TabsTrigger value="feedback"><MessageSquare className="w-4 h-4 mr-2" /> Feedback</TabsTrigger>
            <TabsTrigger value="clubs"><Plus className="w-4 h-4 mr-2" /> Manage Clubs</TabsTrigger>
          </TabsList>

          <TabsContent value="users" className="glass-card rounded-2xl p-6">
            <h2 className="text-xl font-semibold mb-4">Registered Users ({users.length})</h2>
            <div className="space-y-2 max-h-96 overflow-y-auto">
              {users.map((user) => (
                <div key={user.id} className="flex justify-between items-center p-3 bg-muted/30 rounded-lg">
                  <div>
                    <p className="font-medium">{user.name}</p>
                    <p className="text-sm text-muted-foreground">{user.email} • {user.year} • {user.branch}</p>
                  </div>
                  <p className="text-sm text-muted-foreground">Usage: {Math.round(user.usage_time_seconds / 60)}min</p>
                </div>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="leaders" className="glass-card rounded-2xl p-6">
            <h2 className="text-xl font-semibold mb-4">Club Leader Requests</h2>
            <div className="space-y-2 max-h-96 overflow-y-auto">
              {clubLeaders.filter(l => l.status === "pending").map((leader) => (
                <div key={leader.id} className="flex justify-between items-center p-3 bg-muted/30 rounded-lg">
                  <div>
                    <p className="font-medium">{leader.name}</p>
                    <p className="text-sm text-muted-foreground">{leader.email} • {leader.club_name}</p>
                  </div>
                  <div className="flex gap-2">
                    {selectedLeader === leader.id ? (
                      <div className="flex gap-2">
                        <Input placeholder="Set password" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} className="w-32" />
                        <Button size="sm" onClick={() => handleApproveLeader(leader.id)}><Check className="w-4 h-4" /></Button>
                      </div>
                    ) : (
                      <>
                        <Button size="sm" variant="outline" onClick={() => setSelectedLeader(leader.id)}><Check className="w-4 h-4" /></Button>
                        <Button size="sm" variant="destructive" onClick={() => handleRejectLeader(leader.id)}><X className="w-4 h-4" /></Button>
                      </>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="feedback" className="glass-card rounded-2xl p-6">
            <h2 className="text-xl font-semibold mb-4">User Feedback ({feedback.length})</h2>
            <div className="space-y-2 max-h-96 overflow-y-auto">
              {feedback.map((fb) => (
                <div key={fb.id} className="p-3 bg-muted/30 rounded-lg">
                  <div className="flex justify-between">
                    <p className="text-sm text-muted-foreground">{fb.user_email}</p>
                    <p className="text-yellow-400">{"★".repeat(fb.rating || 0)}</p>
                  </div>
                  <p className="mt-1">{fb.message}</p>
                </div>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="clubs" className="glass-card rounded-2xl p-6">
            <h2 className="text-xl font-semibold mb-4">Manage Clubs ({clubs.length})</h2>
            <div className="flex gap-2 mb-4">
              <Input placeholder="New club name" value={newClubName} onChange={(e) => setNewClubName(e.target.value)} />
              <Button onClick={handleAddClub}><Plus className="w-4 h-4 mr-2" /> Add</Button>
            </div>
            <div className="space-y-2 max-h-96 overflow-y-auto">
              {clubs.map((club) => (
                <div key={club.id} className="flex justify-between items-center p-3 bg-muted/30 rounded-lg">
                  <p className="font-medium">{club.name}</p>
                  <Button size="sm" variant="ghost" onClick={() => handleDeleteClub(club.id)}><Trash2 className="w-4 h-4 text-destructive" /></Button>
                </div>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default DeveloperDashboard;