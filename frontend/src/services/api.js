// ── DishDen API Service ───────────────────────────────────────────────────
// Place this file in: src/services/api.js
// All frontend components import from here instead of calling fetch() directly.
const BASE_URL = "http://localhost:5000/api";
// ── helpers ───────────────────────────────────────────────────────────────
function getToken() {
  return localStorage.getItem("dishden_token");
}

function saveToken(token) {
  localStorage.setItem("dishden_token", token);
}

function clearToken() {
  localStorage.removeItem("dishden_token");
}

async function request(endpoint, options = {}) {
  const token = getToken();

  const headers = {
    "Content-Type": "application/json",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...options.headers,
  };

  const res = await fetch(`${BASE_URL}${endpoint}`, {
    ...options,
    headers,
  });

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.error || "Something went wrong.");
  }

  return data;
}

// ── AUTH ──────────────────────────────────────────────────────────────────
export const auth = {
  /**
   * Register a new user
   * @param {{ name, email, password, city, cuisines: string[] }} payload
   */
  register: async (payload) => {
    const data = await request("/auth/register", {
      method: "POST",
      body: JSON.stringify(payload),
    });
    saveToken(data.token);
    return data;
  },

  /**
   * Log in an existing user
   * @param {{ email, password }} payload
   */
  login: async (payload) => {
    const data = await request("/auth/login", {
      method: "POST",
      body: JSON.stringify(payload),
    });
    saveToken(data.token);
    return data;
  },

  /** Get current user's profile */
  getProfile: () => request("/auth/profile"),

  /**
   * Update current user's profile
   * @param {{ name?, city?, cuisines?: string[] }} payload
   */
  updateProfile: (payload) =>
    request("/auth/profile", {
      method: "PUT",
      body: JSON.stringify(payload),
    }),

  /** Log out (clears local token) */
  logout: () => {
    clearToken();
  },

  /** Returns true if a token exists in localStorage */
  isLoggedIn: () => Boolean(getToken()),
};

// ── RESTAURANTS ───────────────────────────────────────────────────────────
export const restaurants = {
  /**
   * Fetch all restaurants with optional filters
   * @param {{ cuisine?, search?, sort?, open_now? }} params
   */
  getAll: (params = {}) => {
    const qs = new URLSearchParams(
      Object.fromEntries(Object.entries(params).filter(([, v]) => v))
    ).toString();
    return request(`/restaurants/${qs ? "?" + qs : ""}`);
  },

  /** Fetch a single restaurant by ID */
  getOne: (id) => request(`/restaurants/${id}`),

  /** Fetch dishes for a restaurant */
  getDishes: (restaurantId) => request(`/restaurants/${restaurantId}/dishes`),

  /** Fetch a single dish */
  getDish: (restaurantId, dishId) =>
    request(`/restaurants/${restaurantId}/dishes/${dishId}`),
};

// ── RATINGS ───────────────────────────────────────────────────────────────
export const ratings = {
  /**
   * Submit or update a rating (requires login)
   * @param {{ dish_id, dish_rating, staff_rating, hygiene_rating }} payload
   */
  submit: (payload) =>
    request("/ratings/", {
      method: "POST",
      body: JSON.stringify(payload),
    }),

  /** Get aggregated ratings for a dish */
  forDish: (dishId) => request(`/ratings/dish/${dishId}`),

  /** Get current user's rating for a specific dish */
  myRating: (dishId) => request(`/ratings/dish/${dishId}/my`),
};

// ── COMMENTS ──────────────────────────────────────────────────────────────
export const comments = {
  /** Fetch all comments for a dish */
  forDish: (dishId) => request(`/comments/dish/${dishId}`),

  /**
   * Post a new comment (requires login)
   * @param {{ dish_id, text }} payload
   */
  post: (payload) =>
    request("/comments/", {
      method: "POST",
      body: JSON.stringify(payload),
    }),

  /** Like a comment (requires login) */
  like: (commentId) =>
    request(`/comments/${commentId}/like`, { method: "POST" }),

  /** Delete your own comment (requires login) */
  delete: (commentId) =>
    request(`/comments/${commentId}`, { method: "DELETE" }),
};
