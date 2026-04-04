import { useState, useEffect } from "react";
import { Moon, Sun } from "lucide-react";

const ThemeToggle = () => {
  const [dark, setDark] = useState(() => {
    if (typeof window !== "undefined") {
      return localStorage.getItem("theme") !== "light";
    }
    return true;
  });

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    localStorage.setItem("theme", dark ? "dark" : "light");
  }, [dark]);

  return (
    <button
      onClick={() => setDark(!dark)}
      className="relative flex items-center justify-center w-10 h-10 rounded-full surface-elevated transition-all duration-300 hover:scale-110"
      aria-label="Toggle theme"
    >
      {dark ? (
        <Sun className="w-5 h-5 text-warning-glow transition-transform duration-300" />
      ) : (
        <Moon className="w-5 h-5 text-primary transition-transform duration-300" />
      )}
    </button>
  );
};

export default ThemeToggle;
