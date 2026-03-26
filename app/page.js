"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import WelcomePage from "./components/WelcomePage";
import LoginPage from "./components/auth/LoginPage";
import RegisterPage from "./components/auth/RegisterPage";
import Dashboard from "./components/dashboard/Dashboard";
import { styles } from "./styles/AppStyles";
import AdminDashboard from "../app/features/admin/AdminDashboard";

import {
  saveSession,
  clearSession,
  hasSessionFlag,
  updateActivityTimestamp,
} from "./utils/sessionHelper";

/* ─────────────────────────────────────────
   CONSTANTS
───────────────────────────────────────── */
const INACTIVITY_TIMEOUT_MS = 30 * 60 * 1000; // 30 minutes

/* ─────────────────────────────────────────
   COMPONENT
───────────────────────────────────────── */
export default function SBIApp() {
  const [currentPage, setCurrentPage] = useState("welcome");
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [loading, setLoading] = useState(false);
  const [user, setUser] = useState(null);

  const BASE_URL = process.env.NEXT_PUBLIC_API_URL;
  const inactivityTimer = useRef(null);

  /* ════════════════════════════════════════
     FETCH USER PROFILE  (cookie-auth)
  ════════════════════════════════════════ */
  const fetchUserProfile = useCallback(async () => {
    try {
      // ==========================================
      // DUMMY PROFILE INTERCEPTOR (For testing only)
      // ==========================================
      const dummyUser = typeof sessionStorage !== "undefined" ? sessionStorage.getItem("dummy_login") : null;
      if (dummyUser) {
        const isDummyAdmin = dummyUser === "admin";
        const mockProfile = {
          username: dummyUser,
          firstName: isDummyAdmin ? "Test" : "Regular",
          lastName: isDummyAdmin ? "Admin" : "User",
          departmentCode: "QA",
          userType: isDummyAdmin ? 1 : 0
        };
        setUser(mockProfile);
        setIsLoggedIn(true);
        saveSession(mockProfile);
        return true;
      }
      // ==========================================

      const response = await fetch(`${BASE_URL}/users/me`, {
        method: "GET",
        credentials: "include",          // send HttpOnly auth cookie
        headers: { Accept: "application/json" },
      });

      let userData;
      try { userData = await response.json(); }
      catch { userData = {}; }

      if (!response.ok || !userData || typeof userData !== "object") {
        return false; // no valid session
      }

      const resolvedUserType = Number(
        userData.userType ?? userData.user_type ?? 0
      );

      const fullUser = { ...userData, userType: resolvedUserType };
      setUser(fullUser);
      setIsLoggedIn(true);

      // Persist non-sensitive profile to client cookie so refresh is fast
      saveSession(fullUser);

      return true;
    } catch (err) {
      console.error("fetchUserProfile error:", err);
      return false;
    }
  }, [BASE_URL]);

  /* ════════════════════════════════════════
     INACTIVITY TIMER
     — only active while logged in
     — resets on mouse / key / touch / scroll
  ════════════════════════════════════════ */
  const resetInactivityTimer = useCallback(() => {
    updateActivityTimestamp();

    if (inactivityTimer.current) {
      clearTimeout(inactivityTimer.current);
    }

    inactivityTimer.current = setTimeout(() => {
      console.warn("Session expired due to inactivity.");
      handleLogout(true /* silent */);
    }, INACTIVITY_TIMEOUT_MS);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (!isLoggedIn) {
      // Clear any leftover timer when logged out
      if (inactivityTimer.current) clearTimeout(inactivityTimer.current);
      return;
    }

    // Attach listeners
    const events = ["mousemove", "keydown", "click", "touchstart", "scroll"];
    events.forEach(ev => window.addEventListener(ev, resetInactivityTimer, { passive: true }));

    // Start the timer immediately on login
    resetInactivityTimer();

    return () => {
      events.forEach(ev => window.removeEventListener(ev, resetInactivityTimer));
      if (inactivityTimer.current) clearTimeout(inactivityTimer.current);
    };
  }, [isLoggedIn, resetInactivityTimer]);

  /* ════════════════════════════════════════
     ON APP LOAD — RESTORE SESSION (if any)

     ✅ NO server call when there is no prior session.
     ✅ Only calls /users/me if sessionStorage flag is set
        (meaning the user already logged in during this tab session).
  ════════════════════════════════════════ */
  useEffect(() => {
    const restoreSession = async () => {
      if (!hasSessionFlag()) {
        // Fresh visitor or new tab — show welcome page, zero server calls
        return;
      }

      // User was logged in this tab session — validate HttpOnly cookie
      setLoading(true);
      const ok = await fetchUserProfile();
      if (!ok) {
        // Cookie expired / revoked on backend
        clearSession();
      }
      setLoading(false);
    };

    restoreSession();
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  /* ════════════════════════════════════════
     LOGIN SUCCESS  (called by LoginPage after /token succeeds)
  ════════════════════════════════════════ */
  const handleLoginSuccess = useCallback(async () => {
    setLoading(true);
    const ok = await fetchUserProfile(); // fetches /users/me, sets user + cookie
    if (!ok) {
      // Edge case: token issued but /users/me failed
      clearSession();
    }
    setLoading(false);
  }, [fetchUserProfile]);

  /* ════════════════════════════════════════
     LOGOUT
  ════════════════════════════════════════ */
  const handleLogout = useCallback(async (silent = false) => {
    // Stop the inactivity timer immediately
    if (inactivityTimer.current) clearTimeout(inactivityTimer.current);

    try {
      await fetch(`${BASE_URL}/logout`, {
        method: "POST",
        credentials: "include",
      });
    } catch (err) {
      if (!silent) console.error("Logout error:", err);
    }

    // Clear all client-side session data
    clearSession();

    setUser(null);
    setIsLoggedIn(false);
    setCurrentPage("welcome");
  }, [BASE_URL]);

  /* ════════════════════════════════════════
     LOADING SCREEN
  ════════════════════════════════════════ */
  if (loading) {
    return (
      <div style={styles.loadingContainer}>
        <div style={styles.spinner}></div>
        <p style={styles.loadingText}>Loading...</p>
      </div>
    );
  }

  /* ════════════════════════════════════════
     ROUTING
  ════════════════════════════════════════ */

  // ── Pre-login pages (no server interaction) ──────────────────────
  if (!isLoggedIn) {
    if (currentPage === "welcome") {
      return <WelcomePage onNavigate={setCurrentPage} />;
    }
    if (currentPage === "login") {
      return (
        <LoginPage
          onLoginSuccess={handleLoginSuccess}
          onNavigate={setCurrentPage}
        />
      );
    }
    if (currentPage === "register") {
      return <RegisterPage onNavigate={setCurrentPage} />;
    }
  }

  // ── Post-login: route Dashboard for everyone ─────────────────────────
  if (isLoggedIn && user) {
    // Dashboard.js handles checking userType and rendering Admin views vs User views
    return <Dashboard user={user} onLogout={handleLogout} />;
  }

  // Fallback spinner (should rarely appear)
  return (
    <div style={styles.loadingContainer}>
      <div style={styles.spinner}></div>
      <p style={styles.loadingText}>Loading...</p>
    </div>
  );
}
