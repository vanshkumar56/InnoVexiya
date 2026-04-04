import { useState, useEffect } from "react";
import { useUser } from "@/context/UserContext";
import AppHeader from "@/components/AppHeader";
import BottomNav from "@/components/BottomNav";
import Sidebar from "@/components/Sidebar";
import SOSScreen from "@/components/screens/SOSScreen";
import ProfileScreen from "@/components/screens/ProfileScreen";


const Index = () => {
  const { isLoggedIn, isOnboarded } = useUser();
  const [screen, setScreen] = useState("sos");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Initialize theme - light by default
  useEffect(() => {
    const saved = localStorage.getItem("theme");
    if (saved === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, []);



  const renderScreen = () => {
    switch (screen) {
      case "sos": return <SOSScreen />;
      case "profile": return <ProfileScreen />;

      default: return <SOSScreen />;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <AppHeader onMenuOpen={() => setSidebarOpen(true)} />
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} onNavigate={setScreen} />
      <main className="min-h-screen">{renderScreen()}</main>
      <BottomNav active={screen} onNavigate={setScreen} />
    </div>
  );
};

export default Index;
