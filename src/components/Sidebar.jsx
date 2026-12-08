import { NavLink } from "react-router-dom";

import {
  LayoutDashboard,
  UserRound,
  Settings,
  SlidersHorizontal,
  ChevronRight,
  Palette,
} from "lucide-react";

function Sidebar() {
  const menuItems = [
    {
      name: "Dashboard",
      path: "/",
      icon: LayoutDashboard,
    },
    {
      name: "My Profile",
      path: "/profile",
      icon: UserRound,
    },
    {
      name: "Theme Management",
      path: "/themes",
      icon: Palette,
    },
    {
      name: "Settings",
      path: "/settings",
      icon: Settings,
    },
  ];

  return (
    <aside
      className="flex min-h-screen w-64 shrink-0 flex-col px-5 py-7"
      style={{
        backgroundColor: "var(--primary)",
      }}
    >
      {/* Logo */}
      <div className="mb-14 flex items-center gap-3 px-2">
        <div
          className="rounded-xl p-3 text-white shadow-lg"
          style={{ backgroundColor: "var(--accent)" }}
        >
          <SlidersHorizontal size={23} />
        </div>

        <div>
          <h1 className="text-lg font-bold tracking-wide text-white">
            Preference
          </h1>

          <p className="text-xs tracking-wider text-white/65">
            MANAGER
          </p>
        </div>
      </div>

      {/* Menu Heading */}
      <div className="mb-4 px-3">
        <p className="text-[11px] font-semibold uppercase tracking-[2px] text-white/60">
          Main Menu
        </p>
      </div>

      {/* Navigation */}
      <nav className="flex flex-col gap-2">
        {menuItems.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.name}
              to={item.path}
              end={item.path === "/"}
              className={({ isActive }) =>
                `group flex items-center justify-between rounded-xl px-4 py-3.5 text-sm font-medium transition-all duration-300 ${
                  isActive
                    ? "shadow-lg shadow-black/10"
                    : "text-white/80 hover:bg-white/10 hover:text-white"
                }`
              }
              style={({ isActive }) =>
                isActive
                  ? {
                      backgroundColor: "var(--accent)",
                      color: "#FFFFFF",
                    }
                  : {}
              }
            >
              {({ isActive }) => (
                <>
                  <div className="flex items-center gap-3">
                    <Icon size={19} strokeWidth={1.8} />

                    <span>{item.name}</span>
                  </div>

                  {isActive && <ChevronRight size={16} />}
                </>
              )}
            </NavLink>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="mt-auto border-t border-white/15 pt-5 text-center">
        <p className="text-[10px] tracking-wider text-white/55">
          PERSONAL PREFERENCES MANAGER
        </p>
      </div>
    </aside>
  );
}

export default Sidebar;