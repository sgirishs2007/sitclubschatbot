import { useNavigate } from "react-router-dom";
import { Users, Crown, Code, UserCheck } from "lucide-react";
import nightSkyBg from "@/assets/night-sky-bg.jpg";

const loginOptions = [
  {
    title: "Students / Users",
    description: "Ask anything about SIT clubs, events, and activities",
    icon: Users,
    path: "/user-login",
    gradient: "from-violet-600 to-purple-700",
  },
  {
    title: "Club Members",
    description: "Access member-exclusive features and updates",
    icon: UserCheck,
    path: "/member-login",
    gradient: "from-indigo-600 to-blue-700",
  },
  {
    title: "Club Leaders",
    description: "Manage your club information and announcements",
    icon: Crown,
    path: "/leader-login",
    gradient: "from-fuchsia-600 to-pink-700",
  },
  {
    title: "Developer",
    description: "System administration and management portal",
    icon: Code,
    path: "/developer-login",
    gradient: "from-purple-600 to-violet-800",
  },
];

const Index = () => {
  const navigate = useNavigate();

  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center p-4 relative overflow-hidden"
      style={{
        backgroundImage: `url(${nightSkyBg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/60 to-background/80" />

      {/* Stars effect */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(50)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-white rounded-full star"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              opacity: Math.random() * 0.7 + 0.3,
            }}
          />
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10 w-full max-w-5xl mx-auto">
        {/* Header */}
        <h1 className="text-4xl md:text-6xl font-bold text-center mb-2 font-space">
          <span className="gradient-text">SIT's Club Connection</span>
        </h1>
        <p className="text-center text-muted-foreground text-lg mb-8 animate-fade-in">
          Your AI-powered gateway to explore all 30+ clubs at Siddaganga Institute of Technology
        </p>

        {/* Login Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
          {loginOptions.map((option, index) => (
            <button
              key={option.title}
              onClick={() => navigate(option.path)}
              className="glass-card rounded-2xl p-6 text-left transition-all duration-300 hover:scale-[1.02] hover:border-primary/40 group animate-slide-in-bottom"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="flex items-start gap-4">
                <div
                  className={`p-3 rounded-xl bg-gradient-to-br ${option.gradient} shadow-lg group-hover:shadow-primary/30 transition-shadow`}
                >
                  <option.icon className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-foreground mb-1 group-hover:text-primary transition-colors">
                    {option.title}
                  </h3>
                  <p className="text-muted-foreground text-sm">{option.description}</p>
                </div>
              </div>
            </button>
          ))}
        </div>

        {/* Footer */}
        <p className="text-center text-muted-foreground/60 text-sm mt-8">
          Powered by AI • Built for SIT Students
        </p>
      </div>
    </div>
  );
};

export default Index;