import { createContext, useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import { validateEmail, validatePassword } from "./authValidation";
const BASE = import.meta.env.VITE_API_BASE_URL;

const AuthContext = createContext(null);
export const useAuth = () => useContext(AuthContext);

const getStoredToken = () =>
  localStorage.getItem("token") || sessionStorage.getItem("token");

const clearToken = () => {
  localStorage.removeItem("token");
  sessionStorage.removeItem("token");
};

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [userLoading, setUserLoading] = useState(true);
  const [loggingIn, setLoggingIn] = useState(false);
  const [userError, setUserError] = useState("");
  const [connected, setConnected] = useState(false);

  const [email, setEmail] = useState("");
  const [emailError, setEmailError] = useState("");
  const [password, setPassword] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [rememberMe, setRememberMe] = useState(false);

  const [sendingCode, setSendingCode] = useState(false);

  const [savingProfile, setSavingProfile] = useState(false);

  const isAdmin = user?.role === ("admin" || "Admin");

  const navigate = useNavigate();
  const login = async (email, password, rememberMe) => {
    if (loggingIn) return false;

    try {
      setLoggingIn(true);
      setUserError("");

      const response = await fetch(`${BASE}/api/v1/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const result = await response.json().catch(() => null);

      if (!response.ok) {
        throw new Error(result?.message || "Login failed");
      }

      const { token, ...userData } = result.data;

      clearToken();
      (rememberMe ? localStorage : sessionStorage).setItem("token", token);

      setUser(userData);
      setConnected(true);
      setPassword("");
      navigate("/");
      return true;
    } catch (error) {
      setUserError(
        error.message === "Failed to fetch"
          ? "Can't reach the server"
          : error.message,
      );
      return false;
    } finally {
      setLoggingIn(false);
    }
  };

  const getUserAfterLogin = async () => {
    const savedToken = getStoredToken();

    if (!savedToken) {
      setUserLoading(false);
      return;
    }

    try {
      const response = await fetch(`${BASE}/api/v1/auth/me`, {
        headers: { Authorization: `Bearer ${savedToken}` },
      });

      const result = await response.json().catch(() => null);

      if (!response.ok) {
        const err = new Error(result?.message || "Authentication failed");
        err.status = response.status;
        throw err;
      }

      setUser(result.data);
      setConnected(true);
    } catch (error) {
      if (error.status === 401) {
        clearToken();
        setUser(null);
        setConnected(false);
      }
    } finally {
      setUserLoading(false);
    }
  };

  const logout = () => {
    clearToken();
    setUser(null);
    setConnected(false);
    navigate("/login");
  };

  const updateProfile = async ({ name, email }) => {
    if (savingProfile) return { success: false };

    try {
      setSavingProfile(true);

      const response = await fetch(`${BASE}/api/v1/auth/me`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${getStoredToken()}`,
        },
        body: JSON.stringify({ name, email }),
      });

      const result = await response.json().catch(() => null);

      if (!response.ok) {
        throw new Error(result?.message || "Failed to update profile");
      }

      setUser(result.data);
      return { success: true };
    } catch (error) {
      return {
        success: false,
        message:
          error.message === "Failed to fetch"
            ? "Can't reach the server"
            : error.message,
      };
    } finally {
      setSavingProfile(false);
    }
  };

  const forgotPassword = async (email) => {
    if (sendingCode) return { success: false };

    try {
      setSendingCode(true);
      setUserError("");

      const response = await fetch(`${BASE}/api/v1/auth/forgot_password`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      const result = await response.json().catch(() => null);

      if (!response.ok) {
        throw new Error(result?.message || "Failed to send reset code");
      }

      return { success: true, message: result.message };
    } catch (error) {
      const message =
        error.message === "Failed to fetch"
          ? "Can't reach the server"
          : error.message;
      setUserError(message);
      return { success: false, message };
    } finally {
      setSendingCode(false);
    }
  };

  useEffect(() => {
    getUserAfterLogin();
  }, []);

  const value = {
    user,
    setUser,
    userLoading,
    loggingIn,
    userError,
    setUserError,
    connected,
    isAdmin,
    login,
    logout,
    forgotPassword,

    email,
    setEmail,
    emailError,
    setEmailError,
    validateEmail,

    password,
    setPassword,
    passwordError,
    setPasswordError,
    validatePassword,

    rememberMe,
    setRememberMe,
    loggingIn,
    sendingCode,

    savingProfile,
    updateProfile,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
