import { useContext } from "react";
import { useNavigate } from "react-router-dom";

import {
  Bell,
  Search,
  Sun,
  Moon,
  Coffee,
  Flame,
  SunMedium,
  LogOut,
} from "lucide-react";

import { PreferencesContext } from "../context/PreferencesContext";

const themeIcons = {
  light: Sun,
  dark: Moon,
  warm: Coffee,
  red: Flame,
  yellow: SunMedium,
};

const nextThemes = {
  light: "dark",
  dark: "warm",
  warm: "red",
  red: "yellow",
  yellow: "light",
};

function Navbar() {
  const navigate = useNavigate();

  const {
    theme,
    setTheme,
    user,
    logoutUser,
  } = useContext(PreferencesContext);

  const ThemeIcon = themeIcons[theme] || Sun;

  const handleLogout = () => {
    logoutUser();
    navigate("/login", { replace: true });
  };

  return (
    <header
      className="sticky top-0 z-20 flex h-20 items-center justify-between border-b px-4 transition-colors duration-300 sm:px-8"
      style={{
        backgroundColor: "var(--card-bg)",
        borderColor: "var(--border)",
      }}
    >
      {/* Search */}

      <div
        className="flex items-center gap-3 rounded-xl px-3 py-3 sm:px-4"
        style={{ backgroundColor: "var(--app-bg)" }}
      >
        <Search size={19} style={{ color: "var(--muted)" }} />

        <input
          type="text"
          placeholder="Search anything..."
          className="w-24 bg-transparent text-sm outline-none placeholder:opacity-70 sm:w-56"
          style={{ color: "var(--text)" }}
        />
      </div>

      {/* Right Section */}

      <div className="flex items-center gap-2 sm:gap-5">

        {/* Theme Switcher */}

        <button
          onClick={() =>
            setTheme(nextThemes[theme] || "light")
          }
          aria-label="Change application theme"
          title={`Current theme: ${theme}`}
          className="flex h-10 w-10 items-center justify-center rounded-xl transition duration-300 hover:scale-105 sm:h-11 sm:w-11"
          style={{
            backgroundColor: "var(--app-bg)",
            color: "var(--accent)",
          }}
        >
          <ThemeIcon size={21} />
        </button>

        {/* Notifications */}

        <button
          aria-label="Notifications"
          className="relative flex h-10 w-10 items-center justify-center rounded-xl transition hover:opacity-70 sm:h-11 sm:w-11"
          style={{ color: "var(--text)" }}
        >
          <Bell size={21} strokeWidth={1.8} />

          <span
            className="absolute right-2.5 top-2 h-2.5 w-2.5 rounded-full border-2"
            style={{
              backgroundColor: "var(--accent)",
              borderColor: "var(--card-bg)",
            }}
          />
        </button>

        {/* Divider */}

        <div
          className="hidden h-9 w-px sm:block"
          style={{ backgroundColor: "var(--border)" }}
        />

        {/* User Profile */}

        {user && (
          <div className="hidden items-center gap-3 sm:flex">

            <div
              className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-full border text-sm font-bold"
              style={{
                borderColor: "var(--accent)",
                backgroundColor: "var(--app-bg)",
                color: "var(--accent)",
              }}
            >
              {user.profileImage ? (
                <img
                  src={user.profileImage}
                  alt="Profile"
                  className="h-full w-full object-cover"
                />
              ) : (
                user.name.charAt(0).toUpperCase()
              )}
            </div>

            <div className="hidden md:block">
              <p
                className="text-sm font-semibold"
                style={{ color: "var(--text)" }}
              >
                {user.name}
              </p>

              <p
                className="mt-0.5 text-xs"
                style={{ color: "var(--muted)" }}
              >
                User Account
              </p>
            </div>

          </div>
        )}

        {/* Logout */}

        <button
          onClick={handleLogout}
          title="Logout"
          className="flex h-10 items-center justify-center gap-2 rounded-xl px-3 text-sm font-semibold transition hover:opacity-80 sm:h-11 sm:px-4"
          style={{
            backgroundColor: "var(--app-bg)",
            color: "var(--accent)",
          }}
        >
          <LogOut size={19} />

          <span className="hidden md:inline">
            Logout
          </span>
        </button>

      </div>
    </header>
  );
}

export default Navbar;