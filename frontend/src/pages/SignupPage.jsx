import { useState } from "react";

const STEPS = ["Account", "Preferences", "Done"];

const CUISINES = ["North Indian", "South Indian", "Chinese", "Italian", "Street Food", "Mughlai", "Continental", "Thai", "Mexican", "Seafood"];

function PasswordStrength({ password }) {
  const score = [/.{8,}/, /[A-Z]/, /[0-9]/, /[^A-Za-z0-9]/].filter(r => r.test(password)).length;
  const labels = ["", "Weak", "Fair", "Good", "Strong"];
  const colors = ["#e4ede6", "#ef4444", "#f59e0b", "#3b82f6", "#2d8a4e"];
  if (!password) return null;
  return (
    <div style={{ marginTop: "8px" }}>
      <div style={{ display: "flex", gap: "4px", marginBottom: "5px" }}>
        {[1, 2, 3, 4].map(i => (
          <div key={i} style={{ flex: 1, height: "4px", borderRadius: "4px", background: i <= score ? colors[score] : "#e4ede6", transition: "background 0.3s" }} />
        ))}
      </div>
      {score > 0 && <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "12px", color: colors[score] }}>{labels[score]} password</span>}
    </div>
  );
}

export default function SignupPage() {
  const [step, setStep] = useState(0);
  const [form, setForm] = useState({ name: "", email: "", password: "", confirm: "", city: "", cuisines: [] });
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const toggleCuisine = (c) => {
    setForm(f => ({
      ...f,
      cuisines: f.cuisines.includes(c) ? f.cuisines.filter(x => x !== c) : [...f.cuisines, c],
    }));
  };

  const validateStep0 = () => {
    const e = {};
    if (!form.name.trim()) e.name = "Name is required.";
    if (!form.email.trim()) e.email = "Email is required.";
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = "Enter a valid email.";
    if (!form.password) e.password = "Password is required.";
    else if (form.password.length < 6) e.password = "At least 6 characters.";
    if (form.password !== form.confirm) e.confirm = "Passwords don't match.";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleNext = () => {
    if (step === 0 && !validateStep0()) return;
    setStep(s => s + 1);
  };

  const handleSubmit = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setStep(2);
    }, 1600);
  };

  return (
    <div style={{ fontFamily: "'DM Sans', sans-serif", minHeight: "100vh", display: "flex", background: "#f7f9f4" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Lora:ital,wght@0,600;0,700;1,400&family=DM+Sans:wght@300;400;500&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }

        .auth-input {
          width: 100%;
          padding: 14px 16px;
          border: 1.5px solid #d4e4d4;
          border-radius: 12px;
          font-family: 'DM Sans', sans-serif;
          font-size: 15px;
          color: #1a2e1a;
          background: #fff;
          outline: none;
          transition: border-color 0.2s, box-shadow 0.2s;
        }
        .auth-input:focus {
          border-color: #2d8a4e;
          box-shadow: 0 0 0 3px rgba(45,138,78,0.10);
        }
        .auth-input.error { border-color: #ef4444; }
        .auth-input::placeholder { color: #9ab89a; }

        .auth-btn {
          width: 100%;
          padding: 15px;
          background: #2d8a4e;
          color: #fff;
          border: none;
          border-radius: 12px;
          font-family: 'DM Sans', sans-serif;
          font-size: 16px;
          font-weight: 500;
          cursor: pointer;
          transition: background 0.2s, transform 0.15s, box-shadow 0.2s;
          box-shadow: 0 4px 16px rgba(45,138,78,0.18);
          display: flex; align-items: center; justify-content: center; gap: 8px;
        }
        .auth-btn:hover:not(:disabled) {
          background: #236b3c;
          transform: translateY(-1px);
          box-shadow: 0 8px 24px rgba(45,138,78,0.26);
        }
        .auth-btn:disabled { opacity: 0.7; cursor: not-allowed; }

        .auth-btn-outline {
          width: 100%;
          padding: 14px;
          background: transparent;
          color: #2d8a4e;
          border: 1.5px solid #2d8a4e;
          border-radius: 12px;
          font-family: 'DM Sans', sans-serif;
          font-size: 15px;
          font-weight: 500;
          cursor: pointer;
          transition: background 0.2s, color 0.2s;
        }
        .auth-btn-outline:hover { background: #f0faf3; }

        .social-btn {
          width: 100%;
          padding: 13px;
          background: #fff;
          color: #1a2e1a;
          border: 1.5px solid #d4e4d4;
          border-radius: 12px;
          font-family: 'DM Sans', sans-serif;
          font-size: 15px;
          cursor: pointer;
          transition: border-color 0.2s, box-shadow 0.2s, transform 0.15s;
          display: flex; align-items: center; justify-content: center; gap: 10px;
        }
        .social-btn:hover {
          border-color: #2d8a4e;
          box-shadow: 0 4px 14px rgba(45,138,78,0.09);
          transform: translateY(-1px);
        }

        .cuisine-chip {
          padding: 8px 16px;
          border-radius: 50px;
          border: 1.5px solid #d4e4d4;
          background: #fff;
          font-family: 'DM Sans', sans-serif;
          font-size: 13px;
          color: #4a6b4a;
          cursor: pointer;
          transition: all 0.18s;
          white-space: nowrap;
          user-select: none;
        }
        .cuisine-chip:hover { border-color: #2d8a4e; color: #2d8a4e; }
        .cuisine-chip.selected {
          background: #e8f5ec;
          border-color: #2d8a4e;
          color: #2d8a4e;
          font-weight: 500;
        }

        .show-pass {
          background: none; border: none; cursor: pointer;
          color: #6b8f6b; font-size: 18px; padding: 0 4px;
          position: absolute; right: 14px; top: 50%; transform: translateY(-50%);
          transition: color 0.18s;
        }
        .show-pass:hover { color: #2d8a4e; }

        .err-msg {
          font-family: 'DM Sans', sans-serif;
          font-size: 12px; color: #ef4444; margin-top: 5px;
        }

        .step-dot {
          width: 10px; height: 10px; border-radius: 50%;
          transition: all 0.3s;
        }

        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(16px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .fade-in { animation: fadeInUp 0.45s ease forwards; }

        @keyframes spin { to { transform: rotate(360deg); } }
        .spinner {
          width: 18px; height: 18px;
          border: 2px solid rgba(255,255,255,0.4);
          border-top-color: #fff;
          border-radius: 50%;
          animation: spin 0.7s linear infinite;
        }

        @keyframes popIn {
          0% { transform: scale(0.5); opacity: 0; }
          70% { transform: scale(1.15); }
          100% { transform: scale(1); opacity: 1; }
        }
        .pop-in { animation: popIn 0.5s ease forwards; }

        .panel-feature {
          display: flex; align-items: flex-start; gap: 14px;
          padding: 16px; background: rgba(255,255,255,0.08);
          border-radius: 14px; border: 1px solid rgba(255,255,255,0.12);
          transition: background 0.2s;
        }
        .panel-feature:hover { background: rgba(255,255,255,0.13); }

        @media (max-width: 900px) {
          .auth-panel { display: none !important; }
          .auth-form-wrap { max-width: 100% !important; }
        }
      `}</style>

      {/* ── LEFT PANEL ── */}
      <div className="auth-panel" style={{
        flex: "0 0 460px", background: "#1a2e1a",
        position: "relative", overflow: "hidden",
        display: "flex", flexDirection: "column",
        justifyContent: "space-between", padding: "48px 52px",
      }}>
        <div style={{ position: "absolute", width: 300, height: 300, background: "rgba(45,138,78,0.18)", borderRadius: "50%", filter: "blur(60px)", top: -60, right: -60, pointerEvents: "none" }} />
        <div style={{ position: "absolute", width: 200, height: 200, background: "rgba(110,200,140,0.10)", borderRadius: "50%", filter: "blur(50px)", bottom: 80, left: -40, pointerEvents: "none" }} />
        <div style={{ position: "absolute", inset: 0, backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.06) 1px, transparent 1px)", backgroundSize: "32px 32px", pointerEvents: "none" }} />

        <a href="/" style={{ position: "relative", zIndex: 1, display: "inline-flex", alignItems: "center", gap: "10px", textDecoration: "none" }}>
          <div style={{ width: 38, height: 38, background: "#2d8a4e", borderRadius: "10px", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "20px" }}>🍽️</div>
          <span style={{ fontFamily: "'Lora', serif", fontSize: "22px", fontWeight: 700, color: "#fff" }}>DishDen</span>
        </a>

        <div style={{ position: "relative", zIndex: 1 }}>
          <h2 style={{ fontFamily: "'Lora', serif", fontSize: "34px", fontWeight: 700, color: "#fff", lineHeight: 1.22, marginBottom: "12px" }}>
            Join the community<br />of <em style={{ color: "#6dbb88" }}>food lovers.</em>
          </h2>
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "15px", color: "#8fa88f", lineHeight: 1.7, marginBottom: "36px" }}>
            Sign up free and start discovering dishes, rating restaurants, and getting personalised AI recommendations.
          </p>

          {/* Progress tracker on panel */}
          <div style={{ display: "flex", flexDirection: "column", gap: "0" }}>
            {STEPS.map((s, i) => (
              <div key={s} style={{ display: "flex", alignItems: "flex-start", gap: "16px", paddingBottom: i < STEPS.length - 1 ? "24px" : 0 }}>
                <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
                  <div style={{
                    width: 32, height: 32, borderRadius: "50%", flexShrink: 0,
                    background: i < step ? "#2d8a4e" : i === step ? "#fff" : "rgba(255,255,255,0.12)",
                    border: `2px solid ${i <= step ? (i < step ? "#2d8a4e" : "#2d8a4e") : "rgba(255,255,255,0.2)"}`,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    transition: "all 0.3s",
                  }}>
                    {i < step
                      ? <span style={{ fontSize: "14px", color: "#fff" }}>✓</span>
                      : <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "13px", fontWeight: 500, color: i === step ? "#1a2e1a" : "rgba(255,255,255,0.4)" }}>{i + 1}</span>
                    }
                  </div>
                  {i < STEPS.length - 1 && (
                    <div style={{ width: 2, height: 20, background: i < step ? "#2d8a4e" : "rgba(255,255,255,0.12)", marginTop: "4px", transition: "background 0.3s" }} />
                  )}
                </div>
                <div style={{ paddingTop: "4px" }}>
                  <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "14px", fontWeight: 500, color: i <= step ? "#fff" : "rgba(255,255,255,0.35)", transition: "color 0.3s" }}>{s}</div>
                  <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "12px", color: "rgba(255,255,255,0.3)", marginTop: "2px" }}>
                    {["Create your account", "Pick your taste", "Start exploring"][i]}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div style={{ position: "relative", zIndex: 1, borderLeft: "3px solid #2d8a4e", paddingLeft: "16px" }}>
          <p style={{ fontFamily: "'Lora', serif", fontSize: "15px", fontStyle: "italic", color: "#8fa88f", lineHeight: 1.6 }}>
            "The AI bot recommended something I never would have ordered — and it was the best thing I've ever eaten."
          </p>
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "13px", color: "#5a7a5a", marginTop: "8px" }}>— Meera J., Pune</p>
        </div>
      </div>

      {/* ── RIGHT: FORM ── */}
      <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", padding: "40px 24px" }}>
        <div className="auth-form-wrap" style={{ width: "100%", maxWidth: 460 }}>

          {/* ─ STEP 0: Account Details ─ */}
          {step === 0 && (
            <div className="fade-in">
              <div style={{ marginBottom: "32px" }}>
                <h1 style={{ fontFamily: "'Lora', serif", fontSize: "30px", fontWeight: 700, color: "#1a2e1a" }}>Create your account</h1>
                <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "15px", color: "#6b8f6b", marginTop: "8px" }}>
                  Already have one?{" "}
                  <a href="/login" style={{ color: "#2d8a4e", fontWeight: 500, textDecoration: "none" }}>Log in →</a>
                </p>
              </div>

              {/* Social */}
              <div style={{ display: "flex", gap: "12px", marginBottom: "24px" }}>
                <button className="social-btn">
                  <svg width="18" height="18" viewBox="0 0 24 24"><path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/><path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/><path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/></svg>
                  Google
                </button>
                <button className="social-btn">
                  <svg width="18" height="18" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" fill="#1877F2"/></svg>
                  Facebook
                </button>
              </div>

              <div style={{ display: "flex", alignItems: "center", gap: "14px", marginBottom: "24px" }}>
                <div style={{ flex: 1, height: "1px", background: "#e4ede6" }} />
                <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "13px", color: "#9ab89a" }}>or with email</span>
                <div style={{ flex: 1, height: "1px", background: "#e4ede6" }} />
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px", marginBottom: "16px" }}>
                <div>
                  <label style={{ display: "block", fontFamily: "'DM Sans', sans-serif", fontSize: "14px", fontWeight: 500, color: "#2a3d2a", marginBottom: "8px" }}>Full name</label>
                  <input className={`auth-input ${errors.name ? "error" : ""}`} placeholder="Arjun Sharma" value={form.name} onChange={e => set("name", e.target.value)} />
                  {errors.name && <p className="err-msg">{errors.name}</p>}
                </div>
                <div>
                  <label style={{ display: "block", fontFamily: "'DM Sans', sans-serif", fontSize: "14px", fontWeight: 500, color: "#2a3d2a", marginBottom: "8px" }}>City</label>
                  <input className="auth-input" placeholder="Delhi" value={form.city} onChange={e => set("city", e.target.value)} />
                </div>
              </div>

              <div style={{ marginBottom: "16px" }}>
                <label style={{ display: "block", fontFamily: "'DM Sans', sans-serif", fontSize: "14px", fontWeight: 500, color: "#2a3d2a", marginBottom: "8px" }}>Email address</label>
                <input type="email" className={`auth-input ${errors.email ? "error" : ""}`} placeholder="you@example.com" value={form.email} onChange={e => set("email", e.target.value)} />
                {errors.email && <p className="err-msg">{errors.email}</p>}
              </div>

              <div style={{ marginBottom: "16px" }}>
                <label style={{ display: "block", fontFamily: "'DM Sans', sans-serif", fontSize: "14px", fontWeight: 500, color: "#2a3d2a", marginBottom: "8px" }}>Password</label>
                <div style={{ position: "relative" }}>
                  <input type={showPass ? "text" : "password"} className={`auth-input ${errors.password ? "error" : ""}`} placeholder="Min. 6 characters" value={form.password} onChange={e => set("password", e.target.value)} style={{ paddingRight: "48px" }} />
                  <button type="button" className="show-pass" onClick={() => setShowPass(v => !v)}>{showPass ? "🙈" : "👁️"}</button>
                </div>
                <PasswordStrength password={form.password} />
                {errors.password && <p className="err-msg">{errors.password}</p>}
              </div>

              <div style={{ marginBottom: "28px" }}>
                <label style={{ display: "block", fontFamily: "'DM Sans', sans-serif", fontSize: "14px", fontWeight: 500, color: "#2a3d2a", marginBottom: "8px" }}>Confirm password</label>
                <input type="password" className={`auth-input ${errors.confirm ? "error" : ""}`} placeholder="Re-enter password" value={form.confirm} onChange={e => set("confirm", e.target.value)} />
                {errors.confirm && <p className="err-msg">{errors.confirm}</p>}
              </div>

              <button className="auth-btn" onClick={handleNext}>Continue →</button>

              <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "13px", color: "#9ab89a", textAlign: "center", marginTop: "18px", lineHeight: 1.6 }}>
                By continuing, you agree to our{" "}
                <a href="/terms" style={{ color: "#2d8a4e", textDecoration: "none" }}>Terms</a> &amp;{" "}
                <a href="/privacy" style={{ color: "#2d8a4e", textDecoration: "none" }}>Privacy Policy</a>.
              </p>
            </div>
          )}

          {/* ─ STEP 1: Preferences ─ */}
          {step === 1 && (
            <div className="fade-in">
              <div style={{ marginBottom: "32px" }}>
                <button onClick={() => setStep(0)} style={{ background: "none", border: "none", cursor: "pointer", fontFamily: "'DM Sans', sans-serif", fontSize: "14px", color: "#6b8f6b", padding: 0, marginBottom: "16px", display: "flex", alignItems: "center", gap: "6px" }}>
                  ← Back
                </button>
                <h1 style={{ fontFamily: "'Lora', serif", fontSize: "30px", fontWeight: 700, color: "#1a2e1a" }}>What's your taste?</h1>
                <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "15px", color: "#6b8f6b", marginTop: "8px" }}>
                  Pick your favourite cuisines so our AI can give you better recommendations.
                </p>
              </div>

              <div style={{ display: "flex", flexWrap: "wrap", gap: "10px", marginBottom: "36px" }}>
                {CUISINES.map(c => (
                  <button key={c} className={`cuisine-chip ${form.cuisines.includes(c) ? "selected" : ""}`} onClick={() => toggleCuisine(c)}>
                    {form.cuisines.includes(c) && <span style={{ marginRight: "4px" }}>✓</span>}{c}
                  </button>
                ))}
              </div>

              {form.cuisines.length > 0 && (
                <div style={{ background: "#e8f5ec", border: "1px solid #c8e0cc", borderRadius: "12px", padding: "14px 16px", marginBottom: "24px", fontFamily: "'DM Sans', sans-serif", fontSize: "14px", color: "#2d6e3e" }}>
                  ✨ Great picks! Our AI will use these to personalise your recommendations.
                </div>
              )}

              <button className="auth-btn" onClick={handleSubmit} disabled={loading}>
                {loading ? <><div className="spinner" /> Creating your account…</> : "Create my account 🎉"}
              </button>
              <button className="auth-btn-outline" onClick={() => setStep(2)} style={{ marginTop: "12px" }}>
                Skip for now
              </button>
            </div>
          )}

          {/* ─ STEP 2: Success ─ */}
          {step === 2 && (
            <div className="fade-in" style={{ textAlign: "center" }}>
              <div className="pop-in" style={{ fontSize: "72px", marginBottom: "24px" }}>🎉</div>
              <h1 style={{ fontFamily: "'Lora', serif", fontSize: "34px", fontWeight: 700, color: "#1a2e1a", marginBottom: "12px" }}>
                You're in, {form.name.split(" ")[0] || "food lover"}!
              </h1>
              <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "16px", color: "#4a6b4a", lineHeight: 1.7, marginBottom: "36px", maxWidth: 360, margin: "0 auto 36px" }}>
                Welcome to DishDen. Your account is ready. Let's find you something delicious.
              </p>

              <div style={{ display: "flex", gap: "12px", flexDirection: "column", maxWidth: 320, margin: "0 auto" }}>
                <a href="/dashboard" className="auth-btn" style={{ display: "flex", alignItems: "center", justifyContent: "center", textDecoration: "none", borderRadius: "12px", padding: "15px" }}>
                  Go to Dashboard →
                </a>
                <a href="/ai-bot" style={{ textAlign: "center", fontFamily: "'DM Sans', sans-serif", fontSize: "14px", color: "#2d8a4e", textDecoration: "none", padding: "12px", border: "1.5px solid #d4e4d4", borderRadius: "12px", transition: "background 0.2s" }}>
                  🤖 Try the AI bot first
                </a>
              </div>

              {form.cuisines.length > 0 && (
                <div style={{ marginTop: "32px", padding: "16px 20px", background: "#f0faf3", border: "1px solid #c8e0cc", borderRadius: "14px", display: "inline-block" }}>
                  <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "13px", color: "#2d6e3e", marginBottom: "8px", fontWeight: 500 }}>Your taste profile is ready</div>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "6px", justifyContent: "center" }}>
                    {form.cuisines.map(c => (
                      <span key={c} style={{ background: "#e8f5ec", border: "1px solid #b8dcbf", borderRadius: "50px", padding: "4px 12px", fontFamily: "'DM Sans', sans-serif", fontSize: "12px", color: "#236b3c" }}>{c}</span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
