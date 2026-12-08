import { useContext, useState, useEffect, useRef } from "react";

import {
  UserRound,
  Mail,
  Phone,
  BriefcaseBusiness,
  Pencil,
  Save,
  X,
  ShieldCheck,
  Camera,
  ImagePlus,
  Trash2,
  Upload,
} from "lucide-react";

import { PreferencesContext } from "../context/PreferencesContext";

// Resize and compress images before storing them
const processImage = (file, type) => {
  return new Promise((resolve, reject) => {
    if (!file.type.startsWith("image/")) {
      reject(new Error("Please select a valid image."));
      return;
    }

    if (file.size > 8 * 1024 * 1024) {
      reject(new Error("Image must be smaller than 8 MB."));
      return;
    }

    const reader = new FileReader();

    reader.onload = () => {
      const image = new Image();

      image.onload = () => {
        const canvas = document.createElement("canvas");

        const maxWidth = type === "cover" ? 1400 : 600;
        const maxHeight = type === "cover" ? 600 : 600;

        let width = image.width;
        let height = image.height;

        const ratio = Math.min(
          maxWidth / width,
          maxHeight / height,
          1
        );

        width = Math.round(width * ratio);
        height = Math.round(height * ratio);

        canvas.width = width;
        canvas.height = height;

        const context = canvas.getContext("2d");

        context.drawImage(image, 0, 0, width, height);

        resolve(canvas.toDataURL("image/jpeg", 0.78));
      };

      image.onerror = () => reject(
        new Error("Unable to process this image.")
      );

      image.src = reader.result;
    };

    reader.onerror = () => reject(
      new Error("Unable to read this image.")
    );

    reader.readAsDataURL(file);
  });
};

function Profile() {
  const { user, updateUser } = useContext(PreferencesContext);

  const [isEditing, setIsEditing] = useState(false);
  const [imageError, setImageError] = useState("");

  const profileInputRef = useRef(null);
  const coverInputRef = useRef(null);

  const [formData, setFormData] = useState({
    name: user?.name || "",
    email: user?.email || "",
    phone: user?.phone || "",
    bio: user?.bio || "",
    profileImage: user?.profileImage || "",
    coverImage: user?.coverImage || "",
  });

  useEffect(() => {
    setFormData({
      name: user?.name || "",
      email: user?.email || "",
      phone: user?.phone || "",
      bio: user?.bio || "",
      profileImage: user?.profileImage || "",
      coverImage: user?.coverImage || "",
    });
  }, [user]);

  const handleChange = (e) => {
    setFormData((previous) => ({
      ...previous,
      [e.target.name]: e.target.value,
    }));
  };

  const handleEdit = () => {
    setFormData({
      name: user?.name || "",
      email: user?.email || "",
      phone: user?.phone || "",
      bio: user?.bio || "",
      profileImage: user?.profileImage || "",
      coverImage: user?.coverImage || "",
    });

    setImageError("");
    setIsEditing(true);
  };

  // Upload profile picture or cover image
  const handleImageUpload = async (event, type) => {
    const file = event.target.files?.[0];

    if (!file) return;

    setImageError("");

    try {
      const imageData = await processImage(file, type);

      setFormData((previous) => ({
        ...previous,
        [type === "profile" ? "profileImage" : "coverImage"]:
          imageData,
      }));
    } catch (error) {
      setImageError(error.message);
    }

    // Allow selecting the same file again
    event.target.value = "";
  };

  const removeImage = (type) => {
    setFormData((previous) => ({
      ...previous,
      [type === "profile" ? "profileImage" : "coverImage"]: "",
    }));
  };

  const handleSave = (e) => {
    e.preventDefault();

    if (!formData.name.trim() || !formData.email.trim()) {
      setImageError("Name and email cannot be empty.");
      return;
    }

    try {
      updateUser({
        ...formData,
        name: formData.name.trim(),
        email: formData.email.trim().toLowerCase(),
      });

      setImageError("");
      setIsEditing(false);
    } catch {
      setImageError(
        "Unable to save changes. Your browser storage may be full."
      );
    }
  };

  const handleCancel = () => {
    setFormData({
      name: user?.name || "",
      email: user?.email || "",
      phone: user?.phone || "",
      bio: user?.bio || "",
      profileImage: user?.profileImage || "",
      coverImage: user?.coverImage || "",
    });

    setImageError("");
    setIsEditing(false);
  };

  const inputStyle = {
    backgroundColor: "var(--app-bg)",
    borderColor: "var(--border)",
    color: "var(--text)",
  };

  const labelStyle = {
    color: "var(--text)",
  };

  const mutedStyle = {
    color: "var(--muted)",
  };

  const iconStyle = {
    color: "var(--accent)",
  };

  const fields = [
    {
      label: "Full Name",
      name: "name",
      icon: UserRound,
      type: "text",
    },
    {
      label: "Email Address",
      name: "email",
      icon: Mail,
      type: "email",
    },
    {
      label: "Phone Number",
      name: "phone",
      icon: Phone,
      type: "tel",
    },
  ];

  return (
    <div className="space-y-8">

      {/* Page Heading */}

      <section>
        <p
          className="text-xs font-semibold uppercase tracking-[2px]"
          style={iconStyle}
        >
          Account Management
        </p>

        <h1
          className="mt-3 text-3xl font-bold"
          style={{ color: "var(--text)" }}
        >
          My Profile
        </h1>

        <p className="mt-2 text-sm" style={mutedStyle}>
          Personalize your profile and manage your account.
        </p>
      </section>

      {/* Profile Header */}

      <section
        className="overflow-hidden rounded-2xl border transition-colors duration-300"
        style={{
          backgroundColor: "var(--card-bg)",
          borderColor: "var(--border)",
        }}
      >

        {/* Cover Image */}

        <div className="group relative h-48 overflow-hidden sm:h-64">

          {formData.coverImage ? (
            <img
              src={formData.coverImage}
              alt="Profile cover"
              className="h-full w-full object-cover"
            />
          ) : (
            <div
              className="h-full w-full"
              style={{
                background:
                  "linear-gradient(110deg, var(--primary), var(--secondary))",
              }}
            />
          )}

          <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />

          {isEditing && (
            <div className="absolute bottom-4 right-4 flex gap-2">

              <button
                type="button"
                onClick={() => coverInputRef.current?.click()}
                className="flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-sm font-semibold text-[#123B3A] shadow-lg transition hover:bg-[#F6F3EC]"
              >
                <ImagePlus size={17} />
                <span className="hidden sm:inline">
                  Change Cover
                </span>
                <span className="sm:hidden">
                  Cover
                </span>
              </button>

              {formData.coverImage && (
                <button
                  type="button"
                  onClick={() => removeImage("cover")}
                  title="Remove cover image"
                  className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-red-500 shadow-lg hover:bg-red-50"
                >
                  <Trash2 size={17} />
                </button>
              )}

            </div>
          )}

          <input
            ref={coverInputRef}
            type="file"
            accept="image/*"
            hidden
            onChange={(e) => handleImageUpload(e, "cover")}
          />

        </div>

        {/* Profile Information */}

        <div className="flex flex-col gap-5 px-6 pb-7 sm:flex-row sm:items-end sm:px-8">

          {/* Profile Picture */}

          <div className="relative -mt-16 h-32 w-32 shrink-0">

            <div
              className="flex h-32 w-32 items-center justify-center overflow-hidden rounded-full border-[5px] shadow-lg"
              style={{
                backgroundColor: "var(--app-bg)",
                borderColor: "var(--card-bg)",
              }}
            >
              {formData.profileImage ? (
                <img
                  src={formData.profileImage}
                  alt="Profile picture"
                  className="h-full w-full object-cover"
                />
              ) : (
                <span
                  className="text-5xl font-bold"
                  style={{ color: "var(--accent)" }}
                >
                  {formData.name?.charAt(0)?.toUpperCase() || "U"}
                </span>
              )}
            </div>

            {isEditing && (
              <>
                <button
                  type="button"
                  onClick={() => profileInputRef.current?.click()}
                  title="Change profile picture"
                  className="absolute bottom-1 right-1 flex h-10 w-10 items-center justify-center rounded-full border-4 shadow-md transition hover:scale-110"
                  style={{
                    backgroundColor: "var(--primary)",
                    borderColor: "var(--card-bg)",
                    color: "#FFFFFF",
                  }}
                >
                  <Camera size={17} />
                </button>

                {formData.profileImage && (
                  <button
                    type="button"
                    onClick={() => removeImage("profile")}
                    title="Remove profile picture"
                    className="absolute left-0 top-0 flex h-8 w-8 items-center justify-center rounded-full bg-red-500 text-white shadow-md hover:bg-red-600"
                  >
                    <Trash2 size={14} />
                  </button>
                )}
              </>
            )}

            <input
              ref={profileInputRef}
              type="file"
              accept="image/*"
              hidden
              onChange={(e) => handleImageUpload(e, "profile")}
            />

          </div>

          {/* Name and Email */}

          <div className="min-w-0 flex-1 sm:pb-2">

            <h2
              className="break-words text-xl font-bold"
              style={{ color: "var(--text)" }}
            >
              {formData.name || "Your Name"}
            </h2>

            <p className="mt-1 break-all text-sm" style={mutedStyle}>
              {formData.email}
            </p>

            {formData.phone && (
              <p className="mt-1 text-sm" style={mutedStyle}>
                {formData.phone}
              </p>
            )}

          </div>

          {!isEditing && (
            <button
              onClick={handleEdit}
              className="flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold text-white transition hover:brightness-110"
              style={{ backgroundColor: "var(--primary)" }}
            >
              <Pencil size={17} />
              Edit Profile
            </button>
          )}

        </div>

        {isEditing && (
          <div className="px-6 pb-6 sm:px-8">
            <p className="text-xs" style={mutedStyle}>
              <Camera size={14} className="mr-1 inline" />
              Click the camera icon to change your profile picture
              or Change Cover to upload a background image.
            </p>
          </div>
        )}

      </section>

      {/* Image Error */}

      {imageError && (
        <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
          {imageError}
        </div>
      )}

      {/* Personal Information */}

      <section
        className="rounded-2xl border p-7"
        style={{
          backgroundColor: "var(--card-bg)",
          borderColor: "var(--border)",
        }}
      >

        <div className="mb-7 flex items-center justify-between">

          <div>
            <h3
              className="text-lg font-semibold"
              style={{ color: "var(--text)" }}
            >
              Personal Information
            </h3>

            <p className="mt-1 text-sm" style={mutedStyle}>
              Your personal account details.
            </p>
          </div>

          <div
            className="rounded-xl p-3"
            style={{
              backgroundColor: "var(--app-bg)",
              color: "var(--accent)",
            }}
          >
            <UserRound size={22} />
          </div>

        </div>

        <form onSubmit={handleSave}>

          <div className="grid gap-6 md:grid-cols-2">

            {fields.map((field) => {
              const Icon = field.icon;

              return (
                <div key={field.name}>

                  <label
                    className="mb-2 block text-sm font-semibold"
                    style={labelStyle}
                  >
                    {field.label}
                  </label>

                  <div className="relative">

                    <Icon
                      size={18}
                      className="absolute left-4 top-1/2 -translate-y-1/2"
                      style={mutedStyle}
                    />

                    <input
                      type={field.type}
                      name={field.name}
                      value={formData[field.name]}
                      onChange={handleChange}
                      disabled={!isEditing}
                      required={field.name !== "phone"}
                      className="w-full rounded-xl border py-3.5 pl-11 pr-4 text-sm outline-none transition focus:border-[var(--accent)] disabled:opacity-80"
                      style={inputStyle}
                    />

                  </div>

                </div>
              );
            })}

            {/* Bio */}

            <div className="md:col-span-2">

              <label
                className="mb-2 block text-sm font-semibold"
                style={labelStyle}
              >
                About Me
              </label>

              <div className="relative">

                <BriefcaseBusiness
                  size={18}
                  className="absolute left-4 top-4"
                  style={mutedStyle}
                />

                <textarea
                  name="bio"
                  value={formData.bio}
                  onChange={handleChange}
                  disabled={!isEditing}
                  rows="4"
                  className="w-full resize-none rounded-xl border py-3.5 pl-11 pr-4 text-sm outline-none transition focus:border-[var(--accent)] disabled:opacity-80"
                  style={inputStyle}
                />

              </div>

            </div>

          </div>

          {/* Action Buttons */}

          {isEditing && (
            <div
              className="mt-7 flex flex-wrap justify-end gap-3 border-t pt-6"
              style={{ borderColor: "var(--border)" }}
            >

              <button
                type="button"
                onClick={handleCancel}
                className="flex items-center gap-2 rounded-xl border px-5 py-3 text-sm font-semibold transition hover:opacity-70"
                style={{
                  borderColor: "var(--border)",
                  color: "var(--text)",
                }}
              >
                <X size={17} />
                Cancel
              </button>

              <button
                type="submit"
                className="flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold text-white transition hover:brightness-110"
                style={{ backgroundColor: "var(--accent)" }}
              >
                <Save size={17} />
                Save Changes
              </button>

            </div>
          )}

        </form>

      </section>

      {/* Account Security */}

      <section
        className="flex flex-col gap-4 rounded-2xl border p-6 sm:flex-row sm:items-center"
        style={{
          backgroundColor: "var(--card-bg)",
          borderColor: "var(--border)",
        }}
      >

        <div
          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl"
          style={{
            backgroundColor: "var(--app-bg)",
            color: "var(--accent)",
          }}
        >
          <ShieldCheck size={24} />
        </div>

        <div>
          <h3
            className="font-semibold"
            style={{ color: "var(--text)" }}
          >
            Your information is protected
          </h3>

          <p className="mt-1 text-sm leading-6" style={mutedStyle}>
            Your profile information and images are stored in your
            browser for this demonstration.
          </p>
        </div>

      </section>

    </div>
  );
}

export default Profile;