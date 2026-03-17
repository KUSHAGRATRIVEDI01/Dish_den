import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../AuthContext"; 

export default function LoginPage() {
  const navigate = useNavigate();
  const { login } = useAuth(); 

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!email || !password) {
      setError("Please fill in all fields.");
      return;
    }

    setLoading(true);

    try {
      await login(email, password);
      navigate("/dashboard");
    } catch (err) {
      setError(err.response?.data?.message || "Invalid email or password.");
      setLoading(false);
    }
  };

  return (
    <div style={{ fontFamily: "'DM Sans', sans-serif", minHeight: "100vh", display: "flex", background: "#f7f9f4" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Lora:ital,wght@0,600;0,700;1,400&family=DM+Sans:wght@300;400;500&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        .auth-input { width: 100%; padding: 14px 16px; border: 1.5px solid #d4e4d4; border-radius: 12px; font-family: 'DM Sans', sans-serif; font-size: 15px; color: #1a2e1a; background: #fff; outline: none; transition: all 0.2s; }
        .auth-input:focus { border-color: #2d8a4e; box-shadow: 0 0 0 3px rgba(45,138,78,0.1); }
        .auth-btn { width: 100%; padding: 15px; background: #2d8a4e; color: #fff; border: none; border-radius: 12px; font-size: 16px; font-weight: 500; cursor: pointer; transition: all 0.2s; display: flex; align-items: center; justify-content: center; gap: 8px; }
        .auth-btn:hover:not(:disabled) { background: #236b3c; transform: translateY(-1px); }
        .auth-btn:disabled { opacity: 0.7; cursor: not-allowed; }
        .spinner { width: 18px; height: 18px; border: 2px solid rgba(255,255,255,0.4); border-top-color: #fff; border-radius: 50%; animation: spin 0.7s linear infinite; }
        @keyframes spin { to { transform: rotate(360deg); } }
        @keyframes fadeInUp { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
        .fade-in { animation: fadeInUp 0.5s ease forwards; }
        @media (max-width: 900px) { .auth-panel { display: none !important; } }
      `}</style>

      {/* LEFT PANEL */}
      <div className="auth-panel" style={{ flex: "0 0 480px", background: "#1a2e1a", padding: "48px 52px", display: "flex", flexDirection: "column", justifyContent: "space-between", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.06) 1px, transparent 1px)", backgroundSize: "32px 32px" }} />
        <div style={{ zIndex: 1 }}>
            <div style={{ display: "flex", alignItems: "center", gap: "10px", color: "#fff", fontSize: "22px", fontFamily: "'Lora', serif", fontWeight: 700 }}>
              <span style={{ background: "#2d8a4e", padding: "8px", borderRadius: "10px" }}>🍽️</span> DishDen
            </div>
        </div>
        <div style={{ zIndex: 1 }}>
          <h2 style={{ fontFamily: "'Lora', serif", fontSize: "36px", color: "#fff", marginBottom: "16px" }}>Welcome back,<br /><span style={{ color: "#6dbb88" }}>food lover.</span></h2>
          <p style={{ color: "#8fa88f", lineHeight: 1.6 }}>Log in to access your saved restaurants and AI-powered recommendations.</p>
        </div>
        <div style={{ zHeader: 1, borderLeft: "3px solid #2d8a4e", paddingLeft: "16px", color: "#8fa88f", fontStyle: "italic" }}>
          "Found my go-to biryani spot thanks to DishDen!" — Arjun T.
        </div>
      </div>

      {/* RIGHT PANEL: FORM */}
      <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", padding: "40px 24px" }}>
        <div className="fade-in" style={{ width: "100%", maxWidth: 440 }}>
          <h1 style={{ fontFamily: "'Lora', serif", fontSize: "32px", color: "#1a2e1a", marginBottom: "8px" }}>Log in to DishDen</h1>
          <p style={{ color: "#6b8f6b", marginBottom: "32px" }}>Don't have an account? <a href="/signup" style={{ color: "#2d8a4e", fontWeight: 500, textDecoration: "none" }}>Sign up free →</a></p>

          <form onSubmit={handleSubmit}>
            {error && (
              <div style={{ background: "#fef2f2", border: "1px solid #fecaca", padding: "12px", borderRadius: "10px", color: "#dc2626", marginBottom: "20px", fontSize: "14px" }}>
                ⚠️ {error}
              </div>
            )}

            <div style={{ marginBottom: "20px" }}>
              <label style={{ display: "block", fontSize: "14px", fontWeight: 500, marginBottom: "8px", color: "#2a3d2a" }}>Email address</label>
              <input type="email" className="auth-input" placeholder="you@example.com" value={email} onChange={e => setEmail(e.target.value)} required />
            </div>

            <div style={{ marginBottom: "24px" }}>
              <label style={{ display: "block", fontSize: "14px", fontWeight: 500, marginBottom: "8px", color: "#2a3d2a" }}>Password</label>
              <div style={{ position: "relative" }}>
                <input type={showPassword ? "text" : "password"} className="auth-input" placeholder="••••••••" value={password} onChange={e => setPassword(e.target.value)} required />
                <button type="button" onClick={() => setShowPassword(!showPassword)} style={{ position: "absolute", right: "12px", top: "50%", transform: "translateY(-50%)", background: "none", border: "none", cursor: "pointer", fontSize: "18px" }}>
                  {showPassword ? "🙈" : "👁️"}
                </button>
              </div>
            </div>

            <button type="submit" className="auth-btn" disabled={loading}>
              {loading ? <><div className="spinner" /> Logging in...</> : "Log in"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}