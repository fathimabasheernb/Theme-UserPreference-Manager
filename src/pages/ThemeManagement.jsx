import { useContext } from "react";

import {
  Check,
  Palette,
  Sun,
  Moon,
  Coffee,
  Flame,
  SunMedium,
  Sparkles,
  CheckCircle2,
} from "lucide-react";

import { PreferencesContext } from "../context/PreferencesContext";

const themes = [
  {
    id: "light",
    name: "Light",
    description: "Clean, elegant and minimal.",
    icon: Sun,
    colors: ["#123B3A", "#C47B57", "#F6F3EC", "#FFFEFA"],
    background: "#F6F3EC",
    card: "#FFFEFA",
    primary: "#123B3A",
    text: "#202B2A",
  },
  {
    id: "dark",
    name: "Dark",
    description: "Modern and comfortable for night use.",
    icon: Moon,
    colors: ["#263B32", "#83A991", "#202B2A", "#263431"],
    background: "#202B2A",
    card: "#263431",
    primary: "#83A991",
    text: "#F6F3EC",
  },
  {
    id: "warm",
    name: "Warm",
    description: "Soft, cozy and relaxing.",
    icon: Coffee,
    colors: ["#89513D", "#D28D68", "#F5E9DC", "#FFF9F1"],
    background: "#F5E9DC",
    card: "#FFF9F1",
    primary: "#89513D",
    text: "#493329",
  },
  {
    id: "red",
    name: "Red",
    description: "Bold, expressive and confident.",
    icon: Flame,
    colors: ["#722F40", "#C66B78", "#F8EEF0", "#FFFAFA"],
    background: "#F8EEF0",
    card: "#FFFAFA",
    primary: "#722F40",
    text: "#45232D",
  },
  {
    id: "yellow",
    name: "Yellow",
    description: "Bright, cheerful and energetic.",
    icon: SunMedium,
    colors: ["#927014", "#D5AA36", "#FFF8DF", "#FFFEF4"],
    background: "#FFF8DF",
    card: "#FFFEF4",
    primary: "#927014",
    text: "#443916",
  },
];

function ThemeManagement() {
  const { theme, setTheme } = useContext(PreferencesContext);

  const activeTheme = themes.find((item) => item.id === theme);

  return (
    <div className="space-y-8">

      {/* Page Heading */}
      <section>
        <div
          className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-[2px]"
          style={{ color: "var(--accent)" }}
        >
          <Sparkles size={16} />
          Personalization
        </div>

        <h1
          className="text-3xl font-bold tracking-tight sm:text-4xl"
          style={{ color: "var(--text)" }}
        >
          Theme Management
        </h1>

        <p
          className="mt-3 max-w-2xl text-sm leading-6 sm:text-base"
          style={{ color: "var(--muted)" }}
        >
          Personalize your workspace with beautiful themes.
          Choose an appearance that matches your style.
        </p>
      </section>

      {/* Active Theme Banner */}
      <section
        className="relative overflow-hidden rounded-3xl p-7 shadow-lg sm:p-9"
        style={{
          background: "linear-gradient(135deg, var(--primary), var(--secondary))",
          color: "#FFFFFF",
        }}
      >
        <div className="absolute -right-12 -top-16 h-56 w-56 rounded-full border border-white/10" />

        <div className="relative z-10 flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
          <div>
            <div className="flex items-center gap-2 text-white/70">
              <Palette size={17} />
              <span className="text-xs font-semibold uppercase tracking-widest">
                Currently Active
              </span>
            </div>

            <h2 className="mt-4 text-3xl font-bold">
              {activeTheme?.name || "Light"} Theme
            </h2>

            <p className="mt-2 text-sm text-white/75">
              {activeTheme?.description}
            </p>
          </div>

          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white/15">
            {activeTheme &&
              (() => {
                const Icon = activeTheme.icon;
                return <Icon size={34} />;
              })()}
          </div>
        </div>
      </section>

      {/* Theme Gallery */}
      <section>
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h2
              className="text-xl font-bold"
              style={{ color: "var(--text)" }}
            >
              Explore Themes
            </h2>

            <p className="mt-1 text-sm" style={{ color: "var(--muted)" }}>
              Select your preferred application appearance.
            </p>
          </div>

          <span
            className="hidden rounded-full px-4 py-2 text-xs font-semibold sm:block"
            style={{
              backgroundColor: "var(--card-bg)",
              color: "var(--primary)",
            }}
          >
            {themes.length} Available Themes
          </span>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">

          {themes.map((item) => {
            const Icon = item.icon;
            const isActive = theme === item.id;

            return (
              <div
                key={item.id}
                className="overflow-hidden rounded-2xl border transition duration-300 hover:-translate-y-1 hover:shadow-xl"
                style={{
                  backgroundColor: "var(--card-bg)",
                  borderColor: isActive ? "var(--accent)" : "var(--border)",
                  boxShadow: isActive
                    ? "0 0 0 1px var(--accent)"
                    : "none",
                }}
              >

                {/* Theme Preview */}
                <div
                  className="p-5"
                  style={{ backgroundColor: item.background }}
                >
                  <div
                    className="rounded-xl p-4 shadow-sm"
                    style={{ backgroundColor: item.card }}
                  >
                    <div className="flex items-center justify-between">
                      <div
                        className="flex h-9 w-9 items-center justify-center rounded-lg"
                        style={{
                          backgroundColor: item.background,
                          color: item.primary,
                        }}
                      >
                        <Icon size={19} />
                      </div>

                      {isActive && (
                        <span
                          className="flex items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-bold"
                          style={{
                            backgroundColor: item.primary,
                            color: "#FFFFFF",
                          }}
                        >
                          <Check size={12} />
                          ACTIVE
                        </span>
                      )}
                    </div>

                    <div className="mt-5">
                      <div
                        className="h-2 w-24 rounded-full"
                        style={{ backgroundColor: item.primary }}
                      />

                      <div
                        className="mt-2 h-2 w-16 rounded-full opacity-30"
                        style={{ backgroundColor: item.text }}
                      />
                    </div>

                    <div className="mt-5 flex gap-2">
                      <div
                        className="h-8 flex-1 rounded-lg"
                        style={{ backgroundColor: item.primary }}
                      />

                      <div
                        className="h-8 w-12 rounded-lg"
                        style={{ backgroundColor: item.colors[1] }}
                      />
                    </div>
                  </div>
                </div>

                {/* Theme Details */}
                <div className="p-5">
                  <div className="flex items-center justify-between">
                    <h3
                      className="text-lg font-bold"
                      style={{ color: "var(--text)" }}
                    >
                      {item.name}
                    </h3>

                    {isActive && (
                      <CheckCircle2
                        size={20}
                        style={{ color: "var(--accent)" }}
                      />
                    )}
                  </div>

                  <p
                    className="mt-2 text-sm"
                    style={{ color: "var(--muted)" }}
                  >
                    {item.description}
                  </p>

                  {/* Colour Palette */}
                  <div className="mt-5 flex items-center gap-2">
                    {item.colors.map((color, index) => (
                      <span
                        key={index}
                        className="h-7 w-7 rounded-full border"
                        style={{
                          backgroundColor: color,
                          borderColor: "var(--border)",
                        }}
                      />
                    ))}
                  </div>

                  {/* Apply Button */}
                  <button
                    onClick={() => setTheme(item.id)}
                    disabled={isActive}
                    className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold transition duration-300 hover:brightness-110 disabled:cursor-default"
                    style={{
                      backgroundColor: isActive
                        ? "var(--app-bg)"
                        : "var(--primary)",
                      color: isActive
                        ? "var(--text)"
                        : "#FFFFFF",
                    }}
                  >
                    {isActive ? (
                      <>
                        <Check size={17} />
                        Currently Applied
                      </>
                    ) : (
                      "Apply Theme"
                    )}
                  </button>
                </div>
              </div>
            );
          })}

        </div>
      </section>
    </div>
  );
}

export default ThemeManagement;