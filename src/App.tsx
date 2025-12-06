import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import UserLogin from "./pages/UserLogin";
import UserRegister from "./pages/UserRegister";
import Chatbot from "./pages/Chatbot";
import DeveloperLogin from "./pages/DeveloperLogin";
import DeveloperDashboard from "./pages/DeveloperDashboard";
import LeaderLogin from "./pages/LeaderLogin";
import LeaderRegister from "./pages/LeaderRegister";
import LeaderDashboard from "./pages/LeaderDashboard";
import MemberLogin from "./pages/MemberLogin";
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
          <Route path="/user-login" element={<UserLogin />} />
          <Route path="/user-register" element={<UserRegister />} />
          <Route path="/chatbot" element={<Chatbot />} />
          <Route path="/developer-login" element={<DeveloperLogin />} />
          <Route path="/developer-dashboard" element={<DeveloperDashboard />} />
          <Route path="/leader-login" element={<LeaderLogin />} />
          <Route path="/leader-register" element={<LeaderRegister />} />
          <Route path="/leader-dashboard" element={<LeaderDashboard />} />
          <Route path="/member-login" element={<MemberLogin />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;