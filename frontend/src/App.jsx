import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider, useAuth } from "./AuthContext";

import LandingPage  from "./pages/LandingPage";
import LoginPage    from "./pages/LoginPage";
import SignupPage   from "./pages/SignupPage";
import Dashboard    from "./pages/Dashboard";

// ── Shared Loading Screen ──
const LoadingScreen = () => (
  <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", background: "#f7f9f4" }}>
    <div style={{ textAlign: "center" }}>
      <div style={{ fontSize: "40px", marginBottom: "16px" }}>🍽️</div>
      <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "15px", color: "#6b8f6b" }}>Loading DishDen…</div>
    </div>
  </div>
);

// ── Protected Route: Redirects to /login if not authenticated ──
function ProtectedRoute({ children }) {
  const { user, loading } = useAuth();

  // Wait for AuthContext to check for an existing token/user
  if (loading) return <LoadingScreen />;
  
  // If no user exists, kick them to login
  return user ? children : <Navigate to="/login" replace />;
}

// ── Guest Route: Redirects to /dashboard if already logged in ──
function GuestRoute({ children }) {
  const { user, loading } = useAuth();

  if (loading) return <LoadingScreen />;

  // If user is already logged in, they shouldn't see login/signup
  return user ? <Navigate to="/dashboard" replace /> : children;
}

function AppRoutes() {
  return (
    <Routes>
      {/* Public Landing Page */}
      <Route path="/" element={<LandingPage />} />

      {/* Guest Only: Logged in users cannot access these */}
      <Route path="/login" element={<GuestRoute><LoginPage /></GuestRoute>} />
      <Route path="/signup" element={<GuestRoute><SignupPage /></GuestRoute>} />

      {/* Protected: Only logged in users can access */}
      <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />

      {/* Fallback: Catch-all redirects to home */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AppRoutes />
      </AuthProvider>
    </BrowserRouter>
  );
}