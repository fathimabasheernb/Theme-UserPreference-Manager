import { useContext } from "react";

import {
  Moon,
  Sun,
  UserRound,
  Palette,
  Settings,
  ArrowUpRight,
  Sparkles,
  ShieldCheck,
  CheckCircle2,
  Coffee,
  Flame,
  SunMedium,
  Mail,
  User,
  Camera,
} from "lucide-react";

import { Link } from "react-router-dom";
import { PreferencesContext } from "../context/PreferencesContext";

const themeDetails = {
  light: {
    name: "Light Mode",
    description: "Your workspace is using a clean and elegant light appearance.",
    icon: Sun,
  },
  dark: {
    name: "Dark Mode",
    description: "Your workspace is using a comfortable dark appearance.",
    icon: Moon,
  },
  warm: {
    name: "Warm Mode",
    description: "Your workspace is using a soft and relaxing warm appearance.",
    icon: Coffee,
  },
  red: {
    name: "Red Mode",
    description: "Your workspace is using a bold and expressive red appearance.",
    icon: Flame,
  },
  yellow: {
    name: "Yellow Mode",
    description: "Your workspace is using a bright and cheerful yellow appearance.",
    icon: SunMedium,
  },
};

function Dashboard() {
  const { theme, user } = useContext(PreferencesContext);

  const currentTheme = themeDetails[theme] || themeDetails.light;
  const ThemeIcon = currentTheme.icon;

  const card =
    "rounded-2xl border p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl";

  const textStyle = { color: "var(--text)" };
  const mutedStyle = { color: "var(--muted)" };
  const accentStyle = { color: "var(--accent)" };

  const iconBox = {
    backgroundColor: "var(--app-bg)",
    color: "var(--primary)",
  };

  return (
    <div className="space-y-8">

      {/* Welcome Section */}
      <section>
        <div className="mb-3 flex items-center gap-2">
          <span
            className="h-2 w-2 rounded-full"
            style={{ backgroundColor: "var(--accent)" }}
          />

          <p
            className="text-xs font-semibold uppercase tracking-[2px]"
            style={accentStyle}
          >
            Your Personal Space
          </p>
        </div>

        <h1
          className="text-3xl font-bold tracking-tight sm:text-4xl"
          style={textStyle}
        >
          Welcome back, {user.name.split(" ")[0]}! 👋
        </h1>

        <p className="mt-3 text-sm sm:text-base" style={mutedStyle}>
          Manage your profile and personalize your experience.
        </p>
      </section>

      {/* Current Theme Banner */}
      <section
        className="relative overflow-hidden rounded-3xl p-7 shadow-xl transition-colors duration-300 sm:p-9"
        style={{
          background: "linear-gradient(135deg, var(--primary), var(--secondary))",
          color: "#FFFFFF",
        }}
      >
        <div className="absolute -right-12 -top-20 h-64 w-64 rounded-full border border-white/10" />
        <div className="absolute -right-4 -top-12 h-48 w-48 rounded-full border border-white/10" />

        <div className="relative z-10 flex flex-col justify-between gap-7 sm:flex-row sm:items-center">
          <div>
            <div className="flex items-center gap-2">
              <Sparkles size={16} />

              <p className="text-xs font-semibold uppercase tracking-[2px] text-white/75">
                Current Application Theme
              </p>
            </div>

            <h2 className="mt-4 text-3xl font-bold sm:text-4xl">
              {currentTheme.name}
            </h2>

            <p className="mt-3 max-w-md text-sm leading-6 text-white/80">
              {currentTheme.description}
            </p>

            <div className="mt-5 flex items-center gap-2 text-xs text-white/80">
              <CheckCircle2 size={15} />
              Theme is active across your application
            </div>
          </div>

          <Link
            to="/themes"
            className="relative z-10 flex shrink-0 items-center justify-center gap-3 rounded-xl px-6 py-4 text-sm font-semibold text-white shadow-lg transition duration-300 hover:-translate-y-1 hover:brightness-110"
            style={{ backgroundColor: "var(--accent)" }}
          >
            <ThemeIcon size={19} />
            Customize Appearance
            <ArrowUpRight size={17} />
          </Link>
        </div>
      </section>

      {/* Dashboard Cards */}
      <section className="grid gap-6 lg:grid-cols-2">

        {/* Profile Card */}
        <div
          className={card}
          style={{
            backgroundColor: "var(--card-bg)",
            borderColor: "var(--border)",
          }}
        >
          <div className="flex items-center justify-between">
            <div
              className="flex h-12 w-12 items-center justify-center overflow-hidden rounded-xl"
              style={iconBox}
            >
              {user.profileImage ? (
                <img
                  src={user.profileImage}
                  alt="Profile"
                  className="h-full w-full object-cover"
                />
              ) : (
                <UserRound size={23} />
              )}
            </div>

            <Link
              to="/profile"
              className="rounded-full p-2 transition hover:opacity-70"
              style={accentStyle}
            >
              <ArrowUpRight size={21} />
            </Link>
          </div>

          <h3 className="mt-6 text-lg font-semibold" style={textStyle}>
            User Profile
          </h3>

          <div className="mt-4 space-y-3">
            <div className="flex items-center gap-3">
              <User size={16} style={accentStyle} />
              <p className="text-sm" style={mutedStyle}>
                {user.name}
              </p>
            </div>

            <div className="flex items-center gap-3">
              <Mail size={16} style={accentStyle} />
              <p className="text-sm" style={mutedStyle}>
                {user.email}
              </p>
            </div>
          </div>

          <Link
            to="/profile"
            className="mt-6 inline-flex items-center gap-2 text-sm font-semibold transition hover:gap-3"
            style={accentStyle}
          >
            View Profile
            <ArrowUpRight size={16} />
          </Link>
        </div>

        {/* Appearance Card */}
        <div
          className={card}
          style={{
            backgroundColor: "var(--card-bg)",
            borderColor: "var(--border)",
          }}
        >
          <div className="flex items-center justify-between">
            <div
              className="flex h-12 w-12 items-center justify-center rounded-xl"
              style={{
                backgroundColor: "var(--app-bg)",
                color: "var(--accent)",
              }}
            >
              <Palette size={23} />
            </div>

            <div
              className="rounded-full px-3 py-1.5 text-xs font-semibold capitalize"
              style={{
                backgroundColor: "var(--app-bg)",
                color: "var(--primary)",
              }}
            >
              {theme}
            </div>
          </div>

          <h3 className="mt-6 text-lg font-semibold" style={textStyle}>
            Appearance
          </h3>

          <p className="mt-2 text-sm capitalize" style={mutedStyle}>
            Current theme: {theme}
          </p>

          <p className="mt-1 text-sm" style={mutedStyle}>
            Customize your application appearance.
          </p>

          <Link
            to="/themes"
            className="mt-6 inline-flex items-center gap-2 text-sm font-semibold transition hover:gap-3"
            style={accentStyle}
          >
            Manage Themes
            <ArrowUpRight size={16} />
          </Link>
        </div>

      </section>

      {/* Quick Overview */}
      <section
        className={card}
        style={{
          backgroundColor: "var(--card-bg)",
          borderColor: "var(--border)",
        }}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div
              className="flex h-10 w-10 items-center justify-center rounded-xl"
              style={iconBox}
            >
              <Settings size={20} />
            </div>

            <div>
              <h3 className="font-semibold" style={textStyle}>
                Quick Overview
              </h3>

              <p className="mt-1 text-xs" style={mutedStyle}>
                Your current account preferences
              </p>
            </div>
          </div>

          <ShieldCheck size={22} style={accentStyle} />
        </div>

        <div className="mt-7 grid gap-4 sm:grid-cols-2">

          {/* Account Name */}
          <div
            className="rounded-xl border p-5"
            style={{
              backgroundColor: "var(--app-bg)",
              borderColor: "var(--border)",
            }}
          >
            <p
              className="text-xs font-medium uppercase tracking-wider"
              style={mutedStyle}
            >
              Account Name
            </p>

            <p className="mt-3 font-semibold" style={textStyle}>
              {user.name}
            </p>
          </div>

          {/* Theme Status */}
          <div
            className="rounded-xl border p-5"
            style={{
              backgroundColor: "var(--app-bg)",
              borderColor: "var(--border)",
            }}
          >
            <p
              className="text-xs font-medium uppercase tracking-wider"
              style={mutedStyle}
            >
              Theme Status
            </p>

            <div className="mt-3 flex items-center gap-2">
              <span
                className="h-2.5 w-2.5 rounded-full"
                style={{ backgroundColor: "var(--accent)" }}
              />

              <p className="font-semibold capitalize" style={textStyle}>
                {theme} Appearance
              </p>
            </div>
          </div>

        </div>
      </section>
    </div>
  );
}

export default Dashboard;