import { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import {
  Leaf,
  UserRound,
  Mail,
  Phone,
  LockKeyhole,
  Eye,
  EyeOff,
  CheckCircle2,
  ArrowRight,
  Sparkles,
  ShieldCheck,
} from "lucide-react";

import { PreferencesContext } from "../context/PreferencesContext";

function Register() {
  const navigate = useNavigate();

  const { registerUser } = useContext(PreferencesContext);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] =
    useState(false);

  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  // Password requirements
  const passwordRules = [
    {
      label: "At least 8 characters",
      valid: formData.password.length >= 8,
    },
    {
      label: "One uppercase letter",
      valid: /[A-Z]/.test(formData.password),
    },
    {
      label: "One lowercase letter",
      valid: /[a-z]/.test(formData.password),
    },
    {
      label: "One number",
      valid: /[0-9]/.test(formData.password),
    },
    {
      label: "One special character",
      valid: /[^A-Za-z0-9]/.test(formData.password),
    },
  ];

  const passwordStrength = passwordRules.filter(
    (rule) => rule.valid
  ).length;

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

  // Validate form
  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Full name is required.";
    } else if (formData.name.trim().length < 2) {
      newErrors.name = "Name must contain at least 2 characters.";
    }

    const emailPattern =
      /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    if (!formData.email.trim()) {
      newErrors.email = "Email address is required.";
    } else if (!emailPattern.test(formData.email.trim())) {
      newErrors.email = "Please enter a valid email address.";
    }

    if (
      formData.phone &&
      !/^\+?[0-9\s()-]{7,20}$/.test(formData.phone.trim())
    ) {
      newErrors.phone = "Please enter a valid phone number.";
    }

    if (passwordStrength !== 5) {
      newErrors.password =
        "Please satisfy all password requirements.";
    }

    if (!formData.confirmPassword) {
      newErrors.confirmPassword =
        "Please confirm your password.";
    } else if (
      formData.password !== formData.confirmPassword
    ) {
      newErrors.confirmPassword =
        "Passwords do not match.";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  // Register account
  const handleSubmit = async (event) => {
    event.preventDefault();

    setMessage("");

    if (!validateForm()) return;

    setLoading(true);

    try {
      const result = await registerUser({
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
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

  const strengthLabels = [
    "Very weak",
    "Weak",
    "Fair",
    "Good",
    "Strong",
  ];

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
                rgba(18,59,58,0.78),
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

          {/* Main Content */}

          <div className="relative z-10 max-w-lg">

            <div className="mb-5 flex w-fit items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm backdrop-blur-md">
              <Sparkles size={16} />
              Your personal workspace
            </div>

            <h2 className="mb-6 text-4xl font-bold leading-tight xl:text-6xl">
              Create Your
              <br />
              Own Space.
            </h2>

            <p className="mb-9 max-w-md text-base leading-8 text-white/80 xl:text-lg">
              Join us and experience a personalized
              workspace designed around your preferences,
              your style and your productivity.
            </p>

            <div className="space-y-5">

              {[
                "Personalize your experience",
                "Manage your preferences",
                "Choose from beautiful themes",
                "Keep your profile organized",
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-3"
                >
                  <div className="rounded-full bg-white/20 p-1.5">
                    <CheckCircle2 size={18} />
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
              "A space that feels like yours."
            </p>
          </div>

          {/* Decorative Circle */}

          <div className="absolute -bottom-28 -right-20 h-80 w-80 rounded-full border border-white/10" />

        </section>

        {/* RIGHT REGISTRATION FORM */}

        <section className="flex flex-1 items-center justify-center px-5 py-8 sm:px-10 lg:px-12 xl:px-16">

          <div className="w-full max-w-[480px]">

            {/* Top Link */}

            <div className="mb-8 flex justify-end">
              <p className="text-sm text-[#84918C]">
                Already have an account?

                <Link
                  to="/login"
                  className="ml-2 font-semibold text-[#123B3A] hover:text-[#C47B57]"
                >
                  Sign in →
                </Link>
              </p>
            </div>

            {/* Heading */}

            <div className="mb-8 text-center">

              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#EAF0EB] text-[#123B3A]">
                <Leaf size={32} />
              </div>

              <h2 className="text-3xl font-bold text-[#123B3A] sm:text-4xl">
                Create Account
              </h2>

              <p className="mt-3 text-sm text-[#84918C]">
                Enter your details to get started.
              </p>

            </div>

            {/* Error Message */}

            {message && (
              <div className="mb-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
                {message}
              </div>
            )}

            {/* Form */}

            <form
              onSubmit={handleSubmit}
              className="space-y-4"
            >

              {/* Full Name */}

              <div>
                <label className="mb-2 block text-sm font-semibold text-[#344B46]">
                  Full Name
                </label>

                <div
                  className="flex items-center gap-3 rounded-xl px-4 py-3 transition focus-within:border-[#123B3A]"
                  style={inputStyle}
                >
                  <UserRound size={19} className="text-[#84918C]" />

                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                    className="w-full bg-transparent text-sm outline-none placeholder:text-[#A8B0AA]"
                  />
                </div>

                {errors.name && (
                  <p className="mt-1 text-xs text-red-500">
                    {errors.name}
                  </p>
                )}
              </div>

              {/* Email */}

              <div>
                <label className="mb-2 block text-sm font-semibold text-[#344B46]">
                  Email Address
                </label>

                <div
                  className="flex items-center gap-3 rounded-xl px-4 py-3"
                  style={inputStyle}
                >
                  <Mail size={19} className="text-[#84918C]" />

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
                  <p className="mt-1 text-xs text-red-500">
                    {errors.email}
                  </p>
                )}
              </div>

              {/* Phone */}

              <div>
                <label className="mb-2 block text-sm font-semibold text-[#344B46]">
                  Phone Number
                  <span className="ml-1 font-normal text-[#84918C]">
                    (Optional)
                  </span>
                </label>

                <div
                  className="flex items-center gap-3 rounded-xl px-4 py-3"
                  style={inputStyle}
                >
                  <Phone size={19} className="text-[#84918C]" />

                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="Enter your phone number"
                    className="w-full bg-transparent text-sm outline-none placeholder:text-[#A8B0AA]"
                  />
                </div>

                {errors.phone && (
                  <p className="mt-1 text-xs text-red-500">
                    {errors.phone}
                  </p>
                )}
              </div>

              {/* Password */}

              <div>
                <label className="mb-2 block text-sm font-semibold text-[#344B46]">
                  Password
                </label>

                <div
                  className="flex items-center gap-3 rounded-xl px-4 py-3"
                  style={inputStyle}
                >
                  <LockKeyhole
                    size={19}
                    className="text-[#84918C]"
                  />

                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="Create a strong password"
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
                      <EyeOff size={19} />
                    ) : (
                      <Eye size={19} />
                    )}
                  </button>
                </div>

                {/* Password Strength */}

                {formData.password && (
                  <div className="mt-3">

                    <div className="flex gap-1.5">
                      {[1, 2, 3, 4, 5].map((level) => (
                        <div
                          key={level}
                          className={`h-1.5 flex-1 rounded-full transition-all ${
                            passwordStrength >= level
                              ? "bg-[#1D8B65]"
                              : "bg-[#E9E4D9]"
                          }`}
                        />
                      ))}
                    </div>

                    <p className="mt-2 text-xs text-[#84918C]">
                      Password strength:{" "}
                      <span className="font-semibold text-[#1D8B65]">
                        {strengthLabels[passwordStrength - 1] ||
                          "Very weak"}
                      </span>
                    </p>

                  </div>
                )}

                {errors.password && (
                  <p className="mt-1 text-xs text-red-500">
                    {errors.password}
                  </p>
                )}
              </div>

              {/* Confirm Password */}

              <div>
                <label className="mb-2 block text-sm font-semibold text-[#344B46]">
                  Confirm Password
                </label>

                <div
                  className="flex items-center gap-3 rounded-xl px-4 py-3"
                  style={inputStyle}
                >
                  <LockKeyhole
                    size={19}
                    className="text-[#84918C]"
                  />

                  <input
                    type={
                      showConfirmPassword ? "text" : "password"
                    }
                    name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    placeholder="Confirm your password"
                    className="w-full bg-transparent text-sm outline-none placeholder:text-[#A8B0AA]"
                  />

                  <button
                    type="button"
                    onClick={() =>
                      setShowConfirmPassword(
                        !showConfirmPassword
                      )
                    }
                    className="text-[#84918C] hover:text-[#123B3A]"
                  >
                    {showConfirmPassword ? (
                      <EyeOff size={19} />
                    ) : (
                      <Eye size={19} />
                    )}
                  </button>
                </div>

                {errors.confirmPassword && (
                  <p className="mt-1 text-xs text-red-500">
                    {errors.confirmPassword}
                  </p>
                )}
              </div>

              {/* Password Requirements */}

              <div className="rounded-xl border border-[#E9E4D9] bg-[#F8F7F2] p-4">

                <p className="mb-3 text-xs font-semibold text-[#344B46]">
                  Password requirements
                </p>

                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">

                  {passwordRules.map((rule) => (
                    <div
                      key={rule.label}
                      className="flex items-center gap-2"
                    >
                      <CheckCircle2
                        size={15}
                        className={
                          rule.valid
                            ? "text-green-600"
                            : "text-[#B8C0BA]"
                        }
                      />

                      <span
                        className={`text-xs ${
                          rule.valid
                            ? "text-green-700"
                            : "text-[#84918C]"
                        }`}
                      >
                        {rule.label}
                      </span>
                    </div>
                  ))}

                </div>
              </div>

              {/* Register Button */}

              <button
                type="submit"
                disabled={loading}
                className="group flex w-full items-center justify-center gap-3 rounded-xl bg-[#123B3A] px-5 py-4 font-semibold text-white shadow-lg shadow-[#123B3A]/15 transition hover:-translate-y-0.5 hover:bg-[#1D5B57] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? "Creating Account..." : "Create Account"}

                {!loading && (
                  <ArrowRight
                    size={19}
                    className="transition-transform group-hover:translate-x-1"
                  />
                )}
              </button>

            </form>

            {/* Security Note */}

            <div className="mt-6 flex items-center justify-center gap-2 text-xs text-[#84918C]">
              <ShieldCheck size={17} className="text-[#1D8B65]" />

              <span>
                Your account is protected in this demo.
              </span>
            </div>

            <p className="mt-5 text-center text-xs text-[#A0A9A2]">
              © 2026 Preference Manager. All rights reserved.
            </p>

          </div>
        </section>

      </div>
    </div>
  );
}

export default Register;