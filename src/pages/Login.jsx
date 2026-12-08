import { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import {
  Leaf,
  Mail,
  LockKeyhole,
  Eye,
  EyeOff,
  ArrowRight,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

import { PreferencesContext } from "../context/PreferencesContext";

function Login() {
  const navigate = useNavigate();

  const { loginUser } = useContext(PreferencesContext);

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setErrors((previous) => ({
      ...previous,
      [name]: "",
    }));

    setMessage("");
  };

  const validateForm = () => {
    const newErrors = {};

    const emailPattern =
      /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    if (!formData.email.trim()) {
      newErrors.email = "Email address is required.";
    } else if (!emailPattern.test(formData.email.trim())) {
      newErrors.email = "Enter a valid email address.";
    }

    if (!formData.password) {
      newErrors.password = "Password is required.";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    setMessage("");

    if (!validateForm()) return;

    setLoading(true);

    try {
      const result = await loginUser({
        email: formData.email,
        password: formData.password,
      });

      if (!result.success) {
        setMessage(result.message);
        return;
      }

      navigate("/");
    } catch {
      setMessage(
        "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const inputStyle = {
    backgroundColor: "#FFFEFA",
    border: "1px solid #E9E4D9",
    color: "#202B2A",
  };

  return (
    <div className="min-h-screen bg-[#F6F3EC] p-3 sm:p-6 lg:p-8">

      <div className="mx-auto flex min-h-[calc(100vh-48px)] max-w-[1450px] overflow-hidden rounded-[28px] bg-white shadow-2xl">

        {/* LEFT VISUAL PANEL */}

        <section
          className="relative hidden w-[43%] flex-col justify-between overflow-hidden bg-[#123B3A] p-10 text-white lg:flex xl:p-14"
          style={{
            backgroundImage: `
              linear-gradient(
                180deg,
                rgba(18,59,58,0.76),
                rgba(18,59,58,0.94)
              ),
              url("https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=1200&q=85")
            `,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >

          {/* Logo */}

          <div className="relative z-10 flex items-center gap-3">

            <div className="rounded-xl bg-white/15 p-3 backdrop-blur-md">
              <Leaf size={27} />
            </div>

            <div>
              <h1 className="text-2xl font-bold tracking-wide">
                Preference
              </h1>

              <p className="text-xs tracking-[3px] text-white/65">
                MANAGER
              </p>
            </div>

          </div>

          {/* Welcome Content */}

          <div className="relative z-10 max-w-lg">

            <div className="mb-5 flex w-fit items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm backdrop-blur-md">
              <Sparkles size={16} />
              Welcome back
            </div>

            <h2 className="mb-6 text-4xl font-bold leading-tight xl:text-6xl">
              Your Space.
              <br />
              Your Choices.
            </h2>

            <p className="mb-9 max-w-md text-base leading-8 text-white/80 xl:text-lg">
              Sign in to continue managing your personal
              workspace and exploring your favourite
              preferences.
            </p>

            <div className="space-y-5">

              {[
                "Access your personal dashboard",
                "Manage your profile information",
                "Customize your workspace themes",
                "Keep everything in one place",
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-3"
                >
                  <div className="rounded-full bg-white/20 p-1.5">
                    <ShieldCheck size={18} />
                  </div>

                  <span className="text-sm font-medium text-white/90">
                    {item}
                  </span>
                </div>
              ))}

            </div>

          </div>

          {/* Footer */}

          <div className="relative z-10 border-t border-white/20 pt-5">
            <p className="text-sm italic tracking-wide text-white/65">
              "Welcome to your personal space."
            </p>
          </div>

          <div className="absolute -bottom-28 -right-20 h-80 w-80 rounded-full border border-white/10" />

        </section>

        {/* RIGHT LOGIN FORM */}

        <section className="flex flex-1 items-center justify-center px-5 py-8 sm:px-10 lg:px-12 xl:px-16">

          <div className="w-full max-w-[460px]">

            {/* Top Link */}

            <div className="mb-12 flex justify-end">

              <p className="text-sm text-[#84918C]">
                New here?

                <Link
                  to="/register"
                  className="ml-2 font-semibold text-[#123B3A] hover:text-[#C47B57]"
                >
                  Create account →
                </Link>
              </p>

            </div>

            {/* Heading */}

            <div className="mb-10 text-center">

              <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#EAF0EB] text-[#123B3A]">
                <Leaf size={32} />
              </div>

              <h2 className="text-3xl font-bold text-[#123B3A] sm:text-4xl">
                Welcome Back
              </h2>

              <p className="mt-3 text-sm text-[#84918C]">
                Sign in to continue to your account.
              </p>

            </div>

            {/* Error Message */}

            {message && (
              <div className="mb-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
                {message}
              </div>
            )}

            {/* Login Form */}

            <form
              onSubmit={handleSubmit}
              className="space-y-6"
            >

              {/* Email */}

              <div>

                <label className="mb-2 block text-sm font-semibold text-[#344B46]">
                  Email Address
                </label>

                <div
                  className="flex items-center gap-3 rounded-xl px-4 py-4"
                  style={inputStyle}
                >

                  <Mail size={20} className="text-[#84918C]" />

                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="example@gmail.com"
                    className="w-full bg-transparent text-sm outline-none placeholder:text-[#A8B0AA]"
                  />

                </div>

                {errors.email && (
                  <p className="mt-2 text-xs text-red-500">
                    {errors.email}
                  </p>
                )}

              </div>

              {/* Password */}

              <div>

                <div className="mb-2 flex items-center justify-between">

                  <label className="text-sm font-semibold text-[#344B46]">
                    Password
                  </label>

                </div>

                <div
                  className="flex items-center gap-3 rounded-xl px-4 py-4"
                  style={inputStyle}
                >

                  <LockKeyhole
                    size={20}
                    className="text-[#84918C]"
                  />

                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="Enter your password"
                    className="w-full bg-transparent text-sm outline-none placeholder:text-[#A8B0AA]"
                  />

                  <button
                    type="button"
                    onClick={() =>
                      setShowPassword(!showPassword)
                    }
                    className="text-[#84918C] hover:text-[#123B3A]"
                  >

                    {showPassword ? (
                      <EyeOff size={20} />
                    ) : (
                      <Eye size={20} />
                    )}

                  </button>

                </div>

                {errors.password && (
                  <p className="mt-2 text-xs text-red-500">
                    {errors.password}
                  </p>
                )}

              </div>

              {/* Remember Account */}

              <div className="flex items-center gap-2 text-xs text-[#84918C]">
                <ShieldCheck size={16} className="text-[#1D8B65]" />

                <span>
                  Your account details are stored locally in this demo.
                </span>
              </div>

              {/* Login Button */}

              <button
                type="submit"
                disabled={loading}
                className="group flex w-full items-center justify-center gap-3 rounded-xl bg-[#123B3A] px-5 py-4 font-semibold text-white shadow-lg shadow-[#123B3A]/15 transition hover:-translate-y-0.5 hover:bg-[#1D5B57] disabled:cursor-not-allowed disabled:opacity-60"
              >

                {loading ? "Signing In..." : "Sign In"}

                {!loading && (
                  <ArrowRight
                    size={19}
                    className="transition-transform group-hover:translate-x-1"
                  />
                )}

              </button>

            </form>

            {/* Registration Link */}

            <div className="mt-10 text-center">

              <p className="text-sm text-[#84918C]">
                Don't have an account?

                <Link
                  to="/register"
                  className="ml-1 font-semibold text-[#123B3A] hover:text-[#C47B57]"
                >
                  Register now
                </Link>
              </p>

            </div>

            {/* Footer */}

            <p className="mt-12 text-center text-xs text-[#A0A9A2]">
              © 2026 Preference Manager. All rights reserved.
            </p>

          </div>

        </section>

      </div>

    </div>
  );
}

export default Login;