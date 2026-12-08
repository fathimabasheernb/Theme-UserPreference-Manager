import {
  createContext,
  useEffect,
  useState,
} from "react";

export const PreferencesContext = createContext();

// Available themes
const validThemes = [
  "light",
  "dark",
  "warm",
  "red",
  "yellow",
];

// Get saved theme
const getSavedTheme = () => {
  try {
    const saved = JSON.parse(
      localStorage.getItem("userPreferences")
    );

    return validThemes.includes(saved?.theme)
      ? saved.theme
      : "light";
  } catch {
    return "light";
  }
};

// Get logged-in user
const getSavedUser = () => {
  try {
    return JSON.parse(localStorage.getItem("currentUser")) || null;
  } catch {
    return null;
  }
};

// Convert bytes into hexadecimal
const toHex = (buffer) =>
  Array.from(new Uint8Array(buffer))
    .map((byte) => byte.toString(16).padStart(2, "0"))
    .join("");

// Hash password using PBKDF2
async function hashPassword(password, salt) {
  const encoder = new TextEncoder();

  const key = await crypto.subtle.importKey(
    "raw",
    encoder.encode(password),
    "PBKDF2",
    false,
    ["deriveBits"]
  );

  const hash = await crypto.subtle.deriveBits(
    {
      name: "PBKDF2",
      salt,
      iterations: 150000,
      hash: "SHA-256",
    },
    key,
    256
  );

  return toHex(hash);
}

export function PreferencesProvider({ children }) {
  const [theme, setThemeState] = useState(getSavedTheme);

  const [user, setUser] = useState(getSavedUser);

  // Save selected theme
  useEffect(() => {
    localStorage.setItem(
      "userPreferences",
      JSON.stringify({ theme })
    );
  }, [theme]);

  // Change theme
  const setTheme = (selectedTheme) => {
    if (validThemes.includes(selectedTheme)) {
      setThemeState(selectedTheme);
    }
  };

  // Toggle Light and Dark
  const toggleTheme = () => {
    setThemeState((previous) =>
      previous === "dark" ? "light" : "dark"
    );
  };

  // Register new user
  const registerUser = async ({
    name,
    email,
    phone,
    password,
  }) => {
    const normalizedEmail = email.trim().toLowerCase();

    const users = JSON.parse(
      localStorage.getItem("demoUsers") || "[]"
    );

    // Check duplicate email
    const existingUser = users.find(
      (item) => item.email === normalizedEmail
    );

    if (existingUser) {
      return {
        success: false,
        message: "An account with this email already exists.",
      };
    }

    // Generate random password salt
    const salt = crypto.getRandomValues(
      new Uint8Array(16)
    );

    const passwordHash = await hashPassword(password, salt);

    // Create profile
    const profile = {
      id: Date.now().toString(),
      name: name.trim(),
      email: normalizedEmail,
      phone: phone.trim(),
      bio: "Welcome to your personal workspace!",
    };

    // Save user account
    const newUser = {
      ...profile,
      registeredProfile: { ...profile },
      salt: toHex(salt),
      passwordHash,
    };

    users.push(newUser);

    localStorage.setItem(
      "demoUsers",
      JSON.stringify(users)
    );

    // Automatically log in after registration
    localStorage.setItem(
      "currentUser",
      JSON.stringify(profile)
    );

    setUser(profile);

    return {
      success: true,
      message: "Registration successful!",
    };
  };

  // Login existing user
  const loginUser = async ({ email, password }) => {
    const normalizedEmail = email.trim().toLowerCase();

    const users = JSON.parse(
      localStorage.getItem("demoUsers") || "[]"
    );

    const existingUser = users.find(
      (item) => item.email === normalizedEmail
    );

    if (!existingUser) {
      return {
        success: false,
        message: "No account found with this email address.",
      };
    }

    // Verify password
    const salt = new Uint8Array(
      existingUser.salt.match(/.{1,2}/g).map((byte) =>
        parseInt(byte, 16)
      )
    );

    const enteredHash = await hashPassword(password, salt);

    if (enteredHash !== existingUser.passwordHash) {
      return {
        success: false,
        message: "Incorrect password. Please try again.",
      };
    }

    // Create logged-in profile
    const profile = {
      id: existingUser.id,
      name: existingUser.name,
      email: existingUser.email,
      phone: existingUser.phone,
      bio: existingUser.bio,
    };

    localStorage.setItem(
      "currentUser",
      JSON.stringify(profile)
    );

    setUser(profile);

    return {
      success: true,
      message: "Login successful!",
    };
  };

  // Logout
  const logoutUser = () => {
    localStorage.removeItem("currentUser");
    setUser(null);
  };

  // Update profile information
  const updateUser = (updatedUser) => {
    if (!user) return;

    const updatedProfile = {
      ...user,
      ...updatedUser,
    };

    setUser(updatedProfile);

    localStorage.setItem(
      "currentUser",
      JSON.stringify(updatedProfile)
    );

    const users = JSON.parse(
      localStorage.getItem("demoUsers") || "[]"
    );

    const updatedUsers = users.map((item) =>
      item.id === user.id
        ? {
            ...item,
            ...updatedProfile,
          }
        : item
    );

    localStorage.setItem(
      "demoUsers",
      JSON.stringify(updatedUsers)
    );
  };

  // Reset preferences and profile to registration details
  const resetPreferences = () => {
    setThemeState("light");

    if (!user) return;

    const users = JSON.parse(
      localStorage.getItem("demoUsers") || "[]"
    );

    const account = users.find(
      (item) => item.id === user.id
    );

    if (account?.registeredProfile) {
      const originalProfile = {
        ...account.registeredProfile,
      };

      setUser(originalProfile);

      localStorage.setItem(
        "currentUser",
        JSON.stringify(originalProfile)
      );

      const updatedUsers = users.map((item) =>
        item.id === user.id
          ? {
              ...item,
              ...originalProfile,
            }
          : item
      );

      localStorage.setItem(
        "demoUsers",
        JSON.stringify(updatedUsers)
      );
    }
  };

  return (
    <PreferencesContext.Provider
      value={{
        theme,
        setTheme,
        toggleTheme,

        user,
        updateUser,

        registerUser,
        loginUser,
        logoutUser,

        resetPreferences,
      }}
    >
      {children}
    </PreferencesContext.Provider>
  );
}