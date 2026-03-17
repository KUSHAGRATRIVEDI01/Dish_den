import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../AuthContext";

export default function LoginPage() {
  const { login }               = useAuth();
  const navigate                = useNavigate();

  const [email, setEmail]       = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading]   = useState(false);
  const [error, setError]       = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!email.trim() || !password) {
      setError("Please fill in all fields.");
      return;
    }

    setLoading(true);
    try {
      await login(email.trim(), password);
      navigate("/dashboard");
    } catch (err) {
      setError(err.message || "Login failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ fontFamily: "'DM Sans', sans-serif", minHeight: "100vh", display: "flex", background: "#f7f9f4" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Lora:ital,wght@0,600;0,700;1,400&family=DM+Sans:wght@300;400;500&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }

        .auth-input {
          width: 100%; padding: 14px 16px;
          border: 1.5px solid #d4e4d4; border-radius: 12px;
          font-family: 'DM Sans', sans-serif; font-size: 15px;
          color: #1a2e1a; background: #fff; outline: none;
          transition: border-color 0.2s, box-shadow 0.2s;
        }
        .auth-input:focus { border-color: #2d8a4e; box-shadow: 0 0 0 3px rgba(45,138,78,0.10); }
        .auth-input::placeholder { color: #9ab89a; }

        .auth-btn {
          width: 100%; padding: 15px; background: #2d8a4e; color: #fff;
          border: none; border-radius: 12px;
          font-family: 'DM Sans', sans-serif; font-size: 16px; font-weight: 500;
          cursor: pointer; transition: background 0.2s, transform 0.15s, box-shadow 0.2s;
          box-shadow: 0 4px 16px rgba(45,138,78,0.18);
          display: flex; align-items: center; justify-content: center; gap: 8px;
        }
        .auth-btn:hover:not(:disabled) { background: #236b3c; transform: translateY(-1px); box-shadow: 0 8px 24px rgba(45,138,78,0.26); }
        .auth-btn:disabled { opacity: 0.7; cursor: not-allowed; }

        .social-btn {
          width: 100%; padding: 13px; background: #fff; color: #1a2e1a;
          border: 1.5px solid #d4e4d4; border-radius: 12px;
          font-family: 'DM Sans', sans-serif; font-size: 15px; cursor: pointer;
          transition: border-color 0.2s, box-shadow 0.2s, transform 0.15s;
          display: flex; align-items: center; justify-content: center; gap: 10px;
        }
        .social-btn:hover { border-color: #2d8a4e; box-shadow: 0 4px 14px rgba(45,138,78,0.09); transform: translateY(-1px); }

        .show-pass { background: none; border: none; cursor: pointer; color: #6b8f6b; font-size: 18px; padding: 0 4px; transition: color 0.18s; }
        .show-pass:hover { color: #2d8a4e; }

        @keyframes fadeInUp { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
        .fade-in   { animation: fadeInUp 0.5s ease forwards; }
        .fade-in-2 { animation: fadeInUp 0.5s 0.1s ease forwards; opacity: 0; }
        .fade-in-3 { animation: fadeInUp 0.5s 0.2s ease forwards; opacity: 0; }

        @keyframes spin { to { transform: rotate(360deg); } }
        .spinner { width: 18px; height: 18px; border: 2px solid rgba(255,255,255,0.4); border-top-color: #fff; border-radius: 50%; animation: spin 0.7s linear infinite; }

        .panel-feature { display: flex; align-items: flex-start; gap: 14px; padding: 16px; background: rgba(255,255,255,0.08); border-radius: 14px; border: 1px solid rgba(255,255,255,0.12); transition: background 0.2s; }
        .panel-feature:hover { background: rgba(255,255,255,0.13); }

        @media (max-width: 900px) { .auth-panel { display: none !important; } }
      `}</style>

      {/* ── LEFT PANEL ── */}
      <div className="auth-panel" style={{ flex: "0 0 480px", background: "#1a2e1a", position: "relative", overflow: "hidden", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "48px 52px" }}>
        <div style={{ position: "absolute", width: 320, height: 320, background: "rgba(45,138,78,0.18)", borderRadius: "50%", filter: "blur(60px)", top: -80, right: -80, pointerEvents: "none" }} />
        <div style={{ position: "absolute", inset: 0, backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.06) 1px, transparent 1px)", backgroundSize: "32px 32px", pointerEvents: "none" }} />

        <Link to="/" style={{ position: "relative", zIndex: 1, display: "inline-flex", alignItems: "center", gap: "10px", textDecoration: "none" }}>
          <div style={{ width: 38, height: 38, background: "#2d8a4e", borderRadius: "10px", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "20px" }}>🍽️</div>
          <span style={{ fontFamily: "'Lora', serif", fontSize: "22px", fontWeight: 700, color: "#fff" }}>DishDen</span>
        </Link>

        <div style={{ position: "relative", zIndex: 1 }}>
          <h2 style={{ fontFamily: "'Lora', serif", fontSize: "36px", fontWeight: 700, color: "#fff", lineHeight: 1.2, marginBottom: "12px" }}>
            Welcome back,<br /><em style={{ color: "#6dbb88" }}>food lover.</em>
          </h2>
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "15px", color: "#8fa88f", lineHeight: 1.7, marginBottom: "36px" }}>
            Log in to access your saved restaurants, reviews, and AI dish recommendations.
          </p>
          <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
            {[
              { icon: "⭐", title: "Three-way ratings",    sub: "Dish, staff & hygiene scores" },
              { icon: "🤖", title: "AI recommendations",   sub: "Personalised dish picks just for you" },
              { icon: "💬", title: "Community reviews",    sub: "Honest feedback from real diners" },
            ].map(f => (
              <div key={f.title} className="panel-feature">
                <div style={{ fontSize: "22px", flexShrink: 0 }}>{f.icon}</div>
                <div>
                  <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "14px", fontWeight: 500, color: "#fff" }}>{f.title}</div>
                  <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "13px", color: "#7a9e7a", marginTop: "2px" }}>{f.sub}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div style={{ position: "relative", zIndex: 1, borderLeft: "3px solid #2d8a4e", paddingLeft: "16px" }}>
          <p style={{ fontFamily: "'Lora', serif", fontSize: "15px", fontStyle: "italic", color: "#8fa88f", lineHeight: 1.6 }}>
            "Found my go-to biryani spot thanks to DishDen's AI bot."
          </p>
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "13px", color: "#5a7a5a", marginTop: "8px" }}>— Arjun T., Hyderabad</p>
        </div>
      </div>

      {/* ── RIGHT: FORM ── */}
      <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", padding: "40px 24px" }}>
        <div style={{ width: "100%", maxWidth: 440 }}>

          <div className="fade-in" style={{ marginBottom: "36px" }}>
            <h1 style={{ fontFamily: "'Lora', serif", fontSize: "32px", fontWeight: 700, color: "#1a2e1a", letterSpacing: "-0.4px" }}>Log in to DishDen</h1>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "15px", color: "#6b8f6b", marginTop: "8px" }}>
              Don't have an account?{" "}
              <Link to="/signup" style={{ color: "#2d8a4e", fontWeight: 500, textDecoration: "none" }}>Sign up free →</Link>
            </p>
          </div>

          {/* Social logins */}
          <div className="fade-in-2" style={{ display: "flex", gap: "12px", marginBottom: "28px" }}>
            <button className="social-btn">
              <svg width="18" height="18" viewBox="0 0 24 24"><path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/><path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/><path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/></svg>
              Continue with Google
            </button>
            <button className="social-btn">
              <svg width="18" height="18" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" fill="#1877F2"/></svg>
              Facebook
            </button>
          </div>

          <div className="fade-in-2" style={{ display: "flex", alignItems: "center", gap: "14px", marginBottom: "28px" }}>
            <div style={{ flex: 1, height: "1px", background: "#e4ede6" }} />
            <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "13px", color: "#9ab89a" }}>or continue with email</span>
            <div style={{ flex: 1, height: "1px", background: "#e4ede6" }} />
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="fade-in-3">
            {error && (
              <div style={{ background: "#fef2f2", border: "1px solid #fecaca", borderRadius: "10px", padding: "12px 16px", marginBottom: "20px", fontFamily: "'DM Sans', sans-serif", fontSize: "14px", color: "#dc2626", display: "flex", alignItems: "center", gap: "8px" }}>
                ⚠️ {error}
              </div>
            )}

            <div style={{ marginBottom: "18px" }}>
              <label style={{ display: "block", fontFamily: "'DM Sans', sans-serif", fontSize: "14px", fontWeight: 500, color: "#2a3d2a", marginBottom: "8px" }}>Email address</label>
              <input type="email" className="auth-input" placeholder="you@example.com" value={email} onChange={e => setEmail(e.target.value)} />
            </div>

            <div style={{ marginBottom: "8px" }}>
              <label style={{ display: "block", fontFamily: "'DM Sans', sans-serif", fontSize: "14px", fontWeight: 500, color: "#2a3d2a", marginBottom: "8px" }}>Password</label>
              <div style={{ position: "relative" }}>
                <input type={showPass ? "text" : "password"} className="auth-input" placeholder="Enter your password" value={password} onChange={e => setPassword(e.target.value)} style={{ paddingRight: "48px" }} />
                <button type="button" className="show-pass" onClick={() => setShowPass(v => !v)} style={{ position: "absolute", right: "14px", top: "50%", transform: "translateY(-50%)" }}>
                  {showPass ? "🙈" : "👁️"}
                </button>
              </div>
            </div>

            <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: "24px" }}>
              <Link to="/forgot-password" style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "13px", color: "#2d8a4e", textDecoration: "none", fontWeight: 500 }}>Forgot password?</Link>
            </div>

            <button type="submit" className="auth-btn" disabled={loading}>
              {loading ? <><div className="spinner" /> Logging in…</> : "Log in"}
            </button>

            <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "13px", color: "#9ab89a", textAlign: "center", marginTop: "20px", lineHeight: 1.6 }}>
              By continuing, you agree to DishDen's{" "}
              <Link to="/terms" style={{ color: "#2d8a4e", textDecoration: "none" }}>Terms</Link> and{" "}
              <Link to="/privacy" style={{ color: "#2d8a4e", textDecoration: "none" }}>Privacy Policy</Link>.
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}
