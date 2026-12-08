import { useContext, useEffect, useState } from "react";

import {
  UserRound,
  Mail,
  Phone,
  BriefcaseBusiness,
  RotateCcw,
  Check,
  ShieldCheck,
  Settings as SettingsIcon,
  Palette,
} from "lucide-react";

import { PreferencesContext } from "../context/PreferencesContext";

function Settings() {
  const {
    theme,
    user,
    updateUser,
    resetPreferences,
  } = useContext(PreferencesContext);

  const [displayName, setDisplayName] = useState(user.name || "");
  const [saved, setSaved] = useState(false);

  // Synchronize display name with Context API
  useEffect(() => {
    setDisplayName(user.name || "");
  }, [user.name]);

  const handleSaveName = () => {
    if (!displayName.trim()) return;

    updateUser({
      name: displayName.trim(),
    });

    setSaved(true);

    setTimeout(() => {
      setSaved(false);
    }, 2500);
  };

  // Reset preferences
  const handleReset = () => {
    const confirmed = window.confirm(
      "Are you sure you want to reset all preferences? Your profile changes and selected theme will also be reset."
    );

    if (confirmed) {
      resetPreferences();
      setSaved(false);
    }
  };

  const cardStyle = {
    backgroundColor: "var(--card-bg)",
    borderColor: "var(--border)",
  };

  const textStyle = {
    color: "var(--text)",
  };

  const mutedStyle = {
    color: "var(--muted)",
  };

  const iconBoxStyle = {
    backgroundColor: "var(--app-bg)",
    color: "var(--accent)",
  };

  const inputStyle = {
    backgroundColor: "var(--app-bg)",
    borderColor: "var(--border)",
    color: "var(--text)",
  };

  const accountDetails = [
    {
      label: "Full Name",
      value: user.name || "Not provided",
      icon: UserRound,
    },
    {
      label: "Email Address",
      value: user.email || "Not provided",
      icon: Mail,
    },
    {
      label: "Phone Number",
      value: user.phone || "Not provided",
      icon: Phone,
    },
    {
      label: "About Me",
      value: user.bio || "No bio added",
      icon: BriefcaseBusiness,
    },
  ];

  const themeNames = {
    light: "Light",
    dark: "Dark",
    warm: "Warm",
    red: "Red",
    yellow: "Yellow",
  };

  return (
    <div className="space-y-8">

      {/* Page Heading */}
      <section>
        <div
          className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-[2px]"
          style={{ color: "var(--accent)" }}
        >
          <SettingsIcon size={16} />
          Preferences
        </div>

        <h1
          className="text-3xl font-bold tracking-tight sm:text-4xl"
          style={textStyle}
        >
          Settings
        </h1>

        <p className="mt-3 max-w-2xl text-sm leading-6" style={mutedStyle}>
          Manage your account information and customize your application
          preferences.
        </p>
      </section>

      {/* Account Overview */}
      <section
        className="rounded-2xl border p-6 shadow-sm"
        style={cardStyle}
      >
        <div className="mb-7 flex items-center gap-3">
          <div className="rounded-xl p-3" style={iconBoxStyle}>
            <UserRound size={22} />
          </div>

          <div>
            <h2 className="text-lg font-bold" style={textStyle}>
              Account Information
            </h2>

            <p className="text-sm" style={mutedStyle}>
              Your current profile information.
            </p>
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          {accountDetails.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.label}
                className="flex min-w-0 items-start gap-3 rounded-xl p-4"
                style={{ backgroundColor: "var(--app-bg)" }}
              >
                <Icon
                  size={20}
                  className="mt-1 shrink-0"
                  style={{ color: "var(--accent)" }}
                />

                <div className="min-w-0">
                  <p className="text-xs font-medium" style={mutedStyle}>
                    {item.label}
                  </p>

                  <p
                    className="mt-1 break-words text-sm font-semibold"
                    style={textStyle}
                  >
                    {item.value}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Display Name */}
      <section
        className="rounded-2xl border p-6 shadow-sm"
        style={cardStyle}
      >
        <div className="mb-6 flex items-center gap-3">
          <div className="rounded-xl p-3" style={iconBoxStyle}>
            <UserRound size={22} />
          </div>

          <div>
            <h2 className="text-lg font-bold" style={textStyle}>
              Display Name
            </h2>

            <p className="text-sm" style={mutedStyle}>
              Update your name across the application.
            </p>
          </div>
        </div>

        <label
          className="mb-2 block text-sm font-semibold"
          style={textStyle}
        >
          Your Name
        </label>

        <div className="flex flex-col gap-3 sm:flex-row">
          <input
            type="text"
            value={displayName}
            onChange={(e) => {
              setDisplayName(e.target.value);
              setSaved(false);
            }}
            placeholder="Enter your display name"
            className="w-full rounded-xl border px-4 py-3 text-sm outline-none transition focus:border-[var(--accent)]"
            style={inputStyle}
          />

          <button
            onClick={handleSaveName}
            disabled={
              !displayName.trim() ||
              displayName.trim() === user.name
            }
            className="flex shrink-0 items-center justify-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold text-white transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-50"
            style={{ backgroundColor: "var(--accent)" }}
          >
            <Check size={17} />
            Save Name
          </button>
        </div>

        {saved && (
          <p
            className="mt-3 text-sm font-medium"
            style={{ color: "var(--accent)" }}
          >
            Display name updated successfully!
          </p>
        )}
      </section>

      {/* Appearance Preferences */}
      <section
        className="rounded-2xl border p-6 shadow-sm"
        style={cardStyle}
      >
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3">
            <div className="rounded-xl p-3" style={iconBoxStyle}>
              <Palette size={22} />
            </div>

            <div>
              <h2 className="text-lg font-bold" style={textStyle}>
                Appearance Preferences
              </h2>

              <p className="mt-1 text-sm" style={mutedStyle}>
                Your current application theme is{" "}
                <span
                  className="font-bold"
                  style={{ color: "var(--accent)" }}
                >
                  {themeNames[theme] || "Light"}
                </span>
                .
              </p>
            </div>
          </div>

          <a
            href="/themes"
            className="flex items-center justify-center rounded-xl px-5 py-3 text-sm font-semibold text-white transition hover:brightness-110"
            style={{ backgroundColor: "var(--primary)" }}
          >
            Manage Themes
          </a>
        </div>
      </section>

      {/* Reset Preferences */}
      <section
        className="rounded-2xl border p-6 shadow-sm"
        style={cardStyle}
      >
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div className="flex items-start gap-3">
            <div className="h-fit rounded-xl p-3" style={iconBoxStyle}>
              <RotateCcw size={22} />
            </div>

            <div>
              <h2 className="text-lg font-bold" style={textStyle}>
                Reset Preferences
              </h2>

              <p className="mt-1 max-w-lg text-sm leading-6" style={mutedStyle}>
                Restore your default profile information and Light theme.
                This will reset your saved profile changes too.
              </p>
            </div>
          </div>

          <button
            onClick={handleReset}
            className="flex shrink-0 items-center justify-center gap-2 rounded-xl border px-5 py-3 text-sm font-semibold transition hover:brightness-95"
            style={{
              borderColor: "var(--accent)",
              color: "var(--accent)",
            }}
          >
            <RotateCcw size={17} />
            Reset All
          </button>
        </div>
      </section>

      {/* Information */}
      <section
        className="flex items-start gap-3 rounded-2xl border p-5"
        style={{
          backgroundColor: "var(--card-bg)",
          borderColor: "var(--border)",
        }}
      >
        <ShieldCheck
          className="mt-1 shrink-0"
          style={{ color: "var(--accent)" }}
          size={23}
        />

        <div>
          <h3 className="font-semibold" style={textStyle}>
            Your Preferences
          </h3>

          <p className="mt-1 text-sm leading-6" style={mutedStyle}>
            Your selected appearance and profile information are currently
            managed using React Context API and localStorage.
          </p>
        </div>
      </section>

    </div>
  );
}

export default Settings;