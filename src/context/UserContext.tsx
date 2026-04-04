import { createContext, useContext, useState, useEffect, ReactNode } from "react";

export interface EmergencyContact {
  name: string;
  number: string;
  relation: string;
}

export interface UserProfile {
  email: string;
  name: string;
  age: string;
  height: string;
  weight: string;
  emergencyContact: EmergencyContact;
  disease: string;
  bloodGroup: string;
  avatar: string;
}

interface UserContextType {
  isLoggedIn: boolean;
  isOnboarded: boolean;
  profile: UserProfile;
  login: (email: string) => void;
  logout: () => void;
  completeOnboarding: (data: Partial<UserProfile>) => void;
  updateProfile: (data: Partial<UserProfile>) => void;
}

const defaultProfile: UserProfile = {
  email: "",
  name: "",
  age: "",
  height: "",
  weight: "",
  emergencyContact: { name: "", number: "", relation: "" },
  disease: "",
  bloodGroup: "",
  avatar: "",
};

const UserContext = createContext<UserContextType | null>(null);

export const useUser = () => {
  const ctx = useContext(UserContext);
  if (!ctx) throw new Error("useUser must be inside UserProvider");
  return ctx;
};

export const UserProvider = ({ children }: { children: ReactNode }) => {
  const [isLoggedIn, setIsLoggedIn] = useState(() => !!localStorage.getItem("hs_logged_in"));
  const [isOnboarded, setIsOnboarded] = useState(() => !!localStorage.getItem("hs_onboarded"));
  const [profile, setProfile] = useState<UserProfile>(() => {
    const saved = localStorage.getItem("hs_profile");
    return saved ? JSON.parse(saved) : defaultProfile;
  });

  useEffect(() => {
    localStorage.setItem("hs_profile", JSON.stringify(profile));
  }, [profile]);

  const login = (email: string) => {
    setProfile((p) => ({ ...p, email }));
    setIsLoggedIn(true);
    localStorage.setItem("hs_logged_in", "true");
  };

  const logout = () => {
    setIsLoggedIn(false);
    setIsOnboarded(false);
    localStorage.removeItem("hs_logged_in");
    localStorage.removeItem("hs_onboarded");
    localStorage.removeItem("hs_profile");
    setProfile(defaultProfile);
  };

  const completeOnboarding = (data: Partial<UserProfile>) => {
    setProfile((p) => ({ ...p, ...data }));
    setIsOnboarded(true);
    localStorage.setItem("hs_onboarded", "true");
  };

  const updateProfile = (data: Partial<UserProfile>) => {
    setProfile((p) => ({ ...p, ...data }));
  };

  return (
    <UserContext.Provider value={{ isLoggedIn, isOnboarded, profile, login, logout, completeOnboarding, updateProfile }}>
      {children}
    </UserContext.Provider>
  );
};
