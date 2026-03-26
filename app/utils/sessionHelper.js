/**
 * sessionHelper.js
 * -----------------
 * Centralised helpers for managing the user session on the client side.
 *
 * Auth cookie strategy:
 *   - HttpOnly cookie "access_token"  → set BY THE BACKEND on /token, unreadable by JS
 *   - Client cookie   "tdc_user"      → set BY THIS HELPER, stores non-sensitive profile
 *   - sessionStorage  "tdc_session"   → flag used to decide if we should hit /users/me on load
 *   - sessionStorage  "tdc_last_active" → UNIX ms timestamp for inactivity tracking
 */

const SESSION_FLAG_KEY = "tdc_session";
const LAST_ACTIVE_KEY = "tdc_last_active";
const USER_COOKIE_NAME = "tdc_user";
const COOKIE_MAX_AGE_SEC = 7 * 24 * 60 * 60; // 7 days — matches a typical backend JWT lifetime

/* ------------------------------------------------------------------ */
/*  COOKIE HELPERS                                                      */
/* ------------------------------------------------------------------ */

/** Write a client-readable cookie. */
function setCookie(name, value, maxAgeSeconds) {
    document.cookie = `${name}=${encodeURIComponent(value)}; max-age=${maxAgeSeconds}; path=/; SameSite=Strict`;
}

/** Read a cookie value by name. Returns null if absent. */
function getCookie(name) {
    const match = document.cookie.split("; ").find((row) => row.startsWith(`${name}=`));
    if (!match) return null;
    try {
        return decodeURIComponent(match.split("=")[1]);
    } catch {
        return null;
    }
}

/** Expire (delete) a cookie immediately. */
function deleteCookie(name) {
    document.cookie = `${name}=; max-age=0; path=/; SameSite=Strict`;
}

/* ------------------------------------------------------------------ */
/*  SESSION MANAGEMENT                                                  */
/* ------------------------------------------------------------------ */

/**
 * saveSession(userData)
 * Call this immediately after a successful /users/me response.
 * Persists a non-sensitive snapshot of the user profile in a client cookie
 * and marks the session as active in sessionStorage.
 *
 * @param {object} userData - Full user object returned from /users/me
 */
export function saveSession(userData) {
    // Only store non-sensitive fields in the client cookie
    const profile = {
        username: userData.username ?? userData.Username ?? "",
        firstName: userData.firstName ?? userData.first_name ?? "",
        lastName: userData.lastName ?? userData.last_name ?? "",
        departmentCode: userData.departmentCode ?? userData.department_code ?? "",
        userType: Number(userData.userType ?? userData.user_type ?? 0),
    };

    setCookie(USER_COOKIE_NAME, JSON.stringify(profile), COOKIE_MAX_AGE_SEC);

    if (typeof sessionStorage !== "undefined") {
        sessionStorage.setItem(SESSION_FLAG_KEY, "true");
        sessionStorage.setItem(LAST_ACTIVE_KEY, String(Date.now()));
    }
}

/**
 * getSessionUser()
 * Read the cached user profile from the client cookie.
 * Returns null if the cookie is absent or malformed.
 */
export function getSessionUser() {
    const raw = getCookie(USER_COOKIE_NAME);
    if (!raw) return null;
    try {
        return JSON.parse(raw);
    } catch {
        return null;
    }
}

/**
 * hasSessionFlag()
 * Returns true only if the user has already logged in during this browser
 * session (tab). Used to decide whether to call /users/me on page load.
 */
export function hasSessionFlag() {
    if (typeof sessionStorage === "undefined") return false;
    return sessionStorage.getItem(SESSION_FLAG_KEY) === "true";
}

/**
 * clearSession()
 * Call on logout (or inactivity expiry).
 * Removes the client cookie AND the sessionStorage flags.
 * The backend's HttpOnly cookie is cleared by the POST /logout call.
 */
export function clearSession() {
    deleteCookie(USER_COOKIE_NAME);
    if (typeof sessionStorage !== "undefined") {
        sessionStorage.removeItem(SESSION_FLAG_KEY);
        sessionStorage.removeItem(LAST_ACTIVE_KEY);
        sessionStorage.removeItem("dummy_login"); // Clear dummy interceptor
    }
}

/* ------------------------------------------------------------------ */
/*  INACTIVITY TRACKING                                                 */
/* ------------------------------------------------------------------ */

/**
 * updateActivityTimestamp()
 * Call this on every user interaction (mouse, key, touch).
 */
export function updateActivityTimestamp() {
    if (typeof sessionStorage !== "undefined") {
        sessionStorage.setItem(LAST_ACTIVE_KEY, String(Date.now()));
    }
}

/**
 * isSessionExpired(timeoutMs)
 * Returns true if the user has been inactive for longer than timeoutMs.
 * @param {number} timeoutMs - e.g. 30 * 60 * 1000 for 30 minutes
 */
export function isSessionExpired(timeoutMs) {
    if (typeof sessionStorage === "undefined") return false;
    const last = sessionStorage.getItem(LAST_ACTIVE_KEY);
    if (!last) return false; // no record yet — treat as active
    return Date.now() - Number(last) > timeoutMs;
}
