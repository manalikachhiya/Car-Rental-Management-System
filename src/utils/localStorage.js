// Central localStorage helpers used across the app.
// Everything is namespaced under "driveease_" to avoid clashing with other apps.

const BOOKINGS_KEY = "driveease_bookings";
const WISHLIST_KEY = "driveease_wishlist";
const COMPARE_KEY = "driveease_compare";
const THEME_KEY = "driveease_theme";
const USER_KEY = "driveease_user";
const USERS_KEY = "driveease_users";

/* ---------------- Generic helpers ---------------- */
const readJSON = (key, fallback) => {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch (err) {
    console.error(`Failed to read ${key} from localStorage`, err);
    return fallback;
  }
};

const writeJSON = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (err) {
    console.error(`Failed to write ${key} to localStorage`, err);
  }
};

/* ---------------- Bookings ---------------- */
export const generateBookingId = () => {
  const random = Math.random().toString(36).substring(2, 7).toUpperCase();
  return `DE-${Date.now().toString().slice(-6)}-${random}`;
};

export const getBookings = () => readJSON(BOOKINGS_KEY, []);

export const saveBooking = (booking) => {
  const bookings = getBookings();
  const newBooking = {
    ...booking,
    bookingId: generateBookingId(),
    createdAt: new Date().toISOString(),
    status: "Confirmed",
  };
  bookings.unshift(newBooking);
  writeJSON(BOOKINGS_KEY, bookings);
  return newBooking;
};

export const deleteBooking = (bookingId) => {
  const bookings = getBookings().filter((b) => b.bookingId !== bookingId);
  writeJSON(BOOKINGS_KEY, bookings);
  return bookings;
};

/* ---------------- Wishlist ---------------- */
export const getWishlist = () => readJSON(WISHLIST_KEY, []);

export const toggleWishlist = (carId) => {
  const wishlist = getWishlist();
  const exists = wishlist.includes(carId);
  const updated = exists ? wishlist.filter((id) => id !== carId) : [...wishlist, carId];
  writeJSON(WISHLIST_KEY, updated);
  return updated;
};

/* ---------------- Compare ---------------- */
export const getCompareList = () => readJSON(COMPARE_KEY, []);

export const toggleCompare = (carId) => {
  const list = getCompareList();
  const exists = list.includes(carId);
  if (!exists && list.length >= 3) {
    return { list, limitReached: true };
  }
  const updated = exists ? list.filter((id) => id !== carId) : [...list, carId];
  writeJSON(COMPARE_KEY, updated);
  return { list: updated, limitReached: false };
};

/* ---------------- Theme (Dark Mode) ---------------- */
export const getTheme = () => localStorage.getItem(THEME_KEY) || "light";
export const setTheme = (theme) => localStorage.setItem(THEME_KEY, theme);

/* ---------------- Auth (UI only, no real backend) ---------------- */
export const getUsers = () => readJSON(USERS_KEY, []);

export const registerUser = (user) => {
  const users = getUsers();
  if (users.some((u) => u.email === user.email)) {
    return { success: false, message: "An account with this email already exists." };
  }
  users.push(user);
  writeJSON(USERS_KEY, users);
  return { success: true };
};

export const loginUser = (email, password, remember = false) => {
  const users = getUsers();
  const found = users.find((u) => u.email === email && u.password === password);
  if (!found) return { success: false, message: "Invalid email or password." };
  setCurrentUser({ name: found.name, email: found.email }, remember);
  return { success: true, user: found };
};

// Persists the logged-in user. If "remember" is true, the login survives closing the
// browser (localStorage). Otherwise it only lasts for the current browser tab/session
// (sessionStorage) and disappears once the tab or browser is closed.
export const setCurrentUser = (user, remember) => {
  // Clear any existing session in both storages first, so switching accounts
  // or remember-preference never leaves a stale copy behind in the other storage.
  localStorage.removeItem(USER_KEY);
  sessionStorage.removeItem(USER_KEY);

  if (remember) {
    localStorage.setItem(USER_KEY, JSON.stringify(user));
  } else {
    sessionStorage.setItem(USER_KEY, JSON.stringify(user));
  }
};

export const logoutUser = () => {
  localStorage.removeItem(USER_KEY);
  sessionStorage.removeItem(USER_KEY);
};

// Checks the session-only login first, then falls back to a remembered login.
export const getCurrentUser = () => {
  try {
    const sessionRaw = sessionStorage.getItem(USER_KEY);
    if (sessionRaw) return JSON.parse(sessionRaw);
  } catch (err) {
    console.error("Failed to read session user", err);
  }
  return readJSON(USER_KEY, null);
};
