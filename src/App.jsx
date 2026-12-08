import { useContext } from "react";

import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  Outlet,
} from "react-router-dom";

import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";

import Dashboard from "./pages/Dashboard";
import Profile from "./pages/Profile";
import Settings from "./pages/Settings";
import ThemeManagement from "./pages/ThemeManagement";

import Login from "./pages/Login";
import Register from "./pages/Register";

import { PreferencesContext } from "./context/PreferencesContext";

// Protected application layout
function ProtectedLayout() {
  const { user, theme } = useContext(PreferencesContext);

  // Redirect logged-out users
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return (
    <div
      data-theme={theme}
      className="min-h-screen transition-colors duration-300"
      style={{
        backgroundColor: "var(--app-bg)",
        color: "var(--text)",
      }}
    >
      <div className="flex min-h-screen">

        <Sidebar />

        <div className="flex min-w-0 flex-1 flex-col">

          <Navbar />

          <main className="flex-1 p-6 sm:p-8">
            <div className="mx-auto max-w-7xl">
              <Outlet />
            </div>
          </main>

        </div>

      </div>
    </div>
  );
}

// Main application routes
function AppContent() {
  const { user } = useContext(PreferencesContext);

  return (
    <Routes>

      {/* Public authentication routes */}

      <Route
        path="/login"
        element={
          user ? <Navigate to="/" replace /> : <Login />
        }
      />

      <Route
        path="/register"
        element={
          user ? <Navigate to="/" replace /> : <Register />
        }
      />

      {/* Protected application routes */}

      <Route element={<ProtectedLayout />}>

        <Route path="/" element={<Dashboard />} />

        <Route path="/profile" element={<Profile />} />

        <Route path="/settings" element={<Settings />} />

        <Route path="/themes" element={<ThemeManagement />} />

      </Route>

      {/* Unknown routes */}

      <Route
        path="*"
        element={
          <Navigate
            to={user ? "/" : "/login"}
            replace
          />
        }
      />

    </Routes>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}

export default App;