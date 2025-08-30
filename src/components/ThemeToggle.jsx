// components/ThemeToggle.jsx
import { useEffect, useState } from "react";
import { Sun, Moon, Monitor } from "lucide-react";

const getSystemPref = () =>
  window.matchMedia &&
  window.matchMedia("(prefers-color-scheme: dark)").matches;

export default function ThemeToggle() {
  const [mode, setMode] = useState("system"); // 'light' | 'dark' | 'system'

  // apply theme
  useEffect(() => {
    const saved = localStorage.getItem("theme-mode") || "system";
    setMode(saved);
  }, []);
  useEffect(() => {
    const dark = mode === "dark" || (mode === "system" && getSystemPref());
    document.documentElement.classList.toggle("dark", dark);
    localStorage.setItem("theme-mode", mode);
  }, [mode]);

  return (
    <div className="inline-flex overflow-hidden rounded-xl border border-neutral-300 dark:border-white/15">
      {["light", "dark", "system"].map((m) => (
        <button
          key={m}
          onClick={() => setMode(m)}
          className={`px-2.5 py-2 text-xs transition-colors ${
            mode === m
              ? "bg-neutral-200 dark:bg-white/10"
              : "hover:bg-neutral-100 dark:hover:bg-white/10"
          }`}
          aria-pressed={mode === m}
          title={m}>
          {m === "light" ? (
            <Sun className="h-4 w-4" />
          ) : m === "dark" ? (
            <Moon className="h-4 w-4" />
          ) : (
            <Monitor className="h-4 w-4" />
          )}
        </button>
      ))}
    </div>
  );
}
