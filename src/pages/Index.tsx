import { useState, useEffect } from "react";
import { useUser } from "@/context/UserContext";
import AppHeader from "@/components/AppHeader";
import BottomNav from "@/components/BottomNav";
import LoginScreen from "@/components/screens/LoginScreen";
import Sidebar from "@/components/Sidebar";
import SOSScreen from "@/components/screens/SOSScreen";
import ProfileScreen from "@/components/screens/ProfileScreen";
import OnboardingScreen from "@/components/screens/OnboardingScreen";
import DocumentsScreen from "@/components/screens/DocumentsScreen";
import HospitalsScreen from "@/components/screens/HospitalsScreen";
import RemindersScreen from "@/components/screens/RemindersScreen";
const Index = () => {
  const { isLoggedIn, isOnboarded } = useUser();
  const [screen, setScreen] = useState("sos");
  const [sidebarOpen, setSidebarOpen] = useState(false);


  useEffect(() => {
    const saved = localStorage.getItem("theme");
    if (saved === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, []);
  if (!isLoggedIn) return <LoginScreen />;
  if (!isOnboarded) return <OnboardingScreen />;


  const renderScreen = () => {
    switch (screen) {
      case "sos": return <SOSScreen />;
      case "profile": return <ProfileScreen />;
      case "documents": return <DocumentsScreen />;
      case "hospitals": return <HospitalsScreen />;
       case "reminders": return <RemindersScreen />;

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
