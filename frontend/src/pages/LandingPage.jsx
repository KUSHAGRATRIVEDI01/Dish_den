import { useState, useEffect, useRef } from "react";

const NAV_LINKS = ["Features", "How It Works", "Reviews", "About"];

const FEATURES = [
  {
    icon: "🍛",
    title: "Dish Ratings",
    desc: "Rate every dish on taste, presentation, and value. Find hidden gems before you visit.",
  },
  {
    icon: "👨‍🍳",
    title: "Staff Reviews",
    desc: "Great food deserves great service. Rate staff friendliness and professionalism.",
  },
  {
    icon: "✨",
    title: "Hygiene Scores",
    desc: "Know before you go. Real hygiene ratings from diners who've been there.",
  },
  {
    icon: "🤖",
    title: "AI Recommendations",
    desc: "Our smart bot learns your taste and recommends exactly what you'll love.",
  },
  {
    icon: "💬",
    title: "Community Reviews",
    desc: "Read honest feedback from real diners. Share your own experience instantly.",
  },
  {
    icon: "📍",
    title: "Local Discovery",
    desc: "Explore restaurants near you ranked by what actually matters — the food.",
  },
];

const STEPS = [
  {
    num: "01",
    title: "Find a restaurant",
    desc: "Search by location, cuisine, or dish name. Browse curated lists instantly.",
  },
  {
    num: "02",
    title: "Read real reviews",
    desc: "See dish, staff, and hygiene scores from verified diners in your community.",
  },
  {
    num: "03",
    title: "Rate your experience",
    desc: "After dining, share your honest ratings and help others make great choices.",
  },
  {
    num: "04",
    title: "Get AI picks",
    desc: "Chat with our AI bot and get personalized dish recommendations just for you.",
  },
];

const TESTIMONIALS = [
  {
    name: "Priya S.",
    location: "Delhi",
    text: "DishDen helped me find the best butter chicken in my neighbourhood. The hygiene scores gave me total confidence!",
    rating: 5,
    avatar: "PS",
    color: "#d4edda",
  },
  {
    name: "Rahul M.",
    location: "Mumbai",
    text: "The AI bot recommended a dish I would have never ordered. Absolutely blown away. Best biryani of my life.",
    rating: 5,
    avatar: "RM",
    color: "#d1ecf1",
  },
  {
    name: "Ananya K.",
    location: "Bangalore",
    text: "Love how I can see staff ratings separately. Found a place with amazing food AND incredible hospitality.",
    rating: 5,
    avatar: "AK",
    color: "#fff3cd",
  },
];

function StarRating({ count = 5 }) {
  return (
    <div style={{ display: "flex", gap: "2px" }}>
      {Array.from({ length: count }).map((_, i) => (
        <span key={i} style={{ color: "#2d8a4e", fontSize: "14px" }}>★</span>
      ))}
    </div>
  );
}

function useInView(threshold = 0.15) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setInView(true); },
      { threshold }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return [ref, inView];
}

export default function LandingPage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [featRef, featInView] = useInView();
  const [stepsRef, stepsInView] = useInView();
  const [testRef, testInView] = useInView();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div style={{ fontFamily: "'Lora', Georgia, serif", background: "#f7f9f4", color: "#1a2e1a", minHeight: "100vh", overflowX: "hidden" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Lora:ital,wght@0,400;0,600;0,700;1,400&family=DM+Sans:wght@300;400;500&display=swap');

        * { box-sizing: border-box; margin: 0; padding: 0; }

        body { background: #f7f9f4; }

        .dd-btn-primary {
          background: #2d8a4e;
          color: #fff;
          border: none;
          padding: 14px 32px;
          border-radius: 50px;
          font-family: 'DM Sans', sans-serif;
          font-size: 15px;
          font-weight: 500;
          cursor: pointer;
          transition: background 0.2s, transform 0.15s, box-shadow 0.2s;
          box-shadow: 0 4px 16px rgba(45,138,78,0.18);
          text-decoration: none;
          display: inline-block;
        }
        .dd-btn-primary:hover {
          background: #236b3c;
          transform: translateY(-2px);
          box-shadow: 0 8px 24px rgba(45,138,78,0.28);
        }

        .dd-btn-ghost {
          background: transparent;
          color: #2d8a4e;
          border: 1.5px solid #2d8a4e;
          padding: 13px 28px;
          border-radius: 50px;
          font-family: 'DM Sans', sans-serif;
          font-size: 15px;
          font-weight: 500;
          cursor: pointer;
          transition: background 0.2s, color 0.2s, transform 0.15s;
          text-decoration: none;
          display: inline-block;
        }
        .dd-btn-ghost:hover {
          background: #2d8a4e;
          color: #fff;
          transform: translateY(-2px);
        }

        .feature-card {
          background: #fff;
          border-radius: 20px;
          padding: 32px 28px;
          border: 1px solid #e4ede6;
          transition: transform 0.25s, box-shadow 0.25s;
        }
        .feature-card:hover {
          transform: translateY(-6px);
          box-shadow: 0 16px 48px rgba(45,138,78,0.10);
        }

        .step-card {
          background: #fff;
          border-radius: 20px;
          padding: 36px 28px;
          border: 1px solid #e4ede6;
          position: relative;
          overflow: hidden;
          transition: transform 0.25s;
        }
        .step-card:hover { transform: translateY(-4px); }

        .testimonial-card {
          background: #fff;
          border-radius: 20px;
          padding: 32px;
          border: 1px solid #e4ede6;
          transition: transform 0.22s, box-shadow 0.22s;
        }
        .testimonial-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 12px 40px rgba(45,138,78,0.09);
        }

        .nav-link {
          font-family: 'DM Sans', sans-serif;
          font-size: 15px;
          color: #3a5c3a;
          text-decoration: none;
          transition: color 0.18s;
          font-weight: 400;
        }
        .nav-link:hover { color: #2d8a4e; }

        .fade-up {
          opacity: 0;
          transform: translateY(28px);
          transition: opacity 0.6s ease, transform 0.6s ease;
        }
        .fade-up.visible {
          opacity: 1;
          transform: translateY(0);
        }

        .hero-badge {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: #e8f5ec;
          color: #2d8a4e;
          border: 1px solid #b8dcbf;
          border-radius: 50px;
          padding: 8px 18px;
          font-family: 'DM Sans', sans-serif;
          font-size: 13px;
          font-weight: 500;
        }

        .stat-chip {
          background: #fff;
          border: 1px solid #e4ede6;
          border-radius: 16px;
          padding: 20px 24px;
          text-align: center;
          min-width: 120px;
          box-shadow: 0 2px 12px rgba(0,0,0,0.04);
        }

        .section-tag {
          display: inline-block;
          background: #e8f5ec;
          color: #2d8a4e;
          border-radius: 50px;
          padding: 6px 16px;
          font-family: 'DM Sans', sans-serif;
          font-size: 12px;
          font-weight: 500;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          margin-bottom: 16px;
        }

        .decorative-blob {
          position: absolute;
          border-radius: 50%;
          filter: blur(60px);
          pointer-events: none;
          z-index: 0;
        }

        @media (max-width: 768px) {
          .hero-grid { flex-direction: column !important; }
          .features-grid { grid-template-columns: 1fr 1fr !important; }
          .steps-grid { grid-template-columns: 1fr 1fr !important; }
          .testimonials-grid { grid-template-columns: 1fr !important; }
          .stats-row { flex-wrap: wrap !important; justify-content: center !important; }
          .nav-desktop { display: none !important; }
          .nav-mobile-toggle { display: flex !important; }
          .cta-section h2 { font-size: 32px !important; }
          .hero-title { font-size: 44px !important; }
        }

        @media (min-width: 769px) {
          .nav-mobile-toggle { display: none !important; }
        }

        .mobile-menu {
          position: fixed;
          top: 0; left: 0; right: 0; bottom: 0;
          background: rgba(247,249,244,0.97);
          z-index: 200;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 32px;
        }

        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-12px); }
        }

        .floating { animation: float 4s ease-in-out infinite; }

        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .hero-animate-1 { animation: fadeInUp 0.7s ease forwards; }
        .hero-animate-2 { animation: fadeInUp 0.7s 0.15s ease forwards; opacity: 0; }
        .hero-animate-3 { animation: fadeInUp 0.7s 0.3s ease forwards; opacity: 0; }
        .hero-animate-4 { animation: fadeInUp 0.7s 0.45s ease forwards; opacity: 0; }

        .ai-badge {
          background: linear-gradient(135deg, #e8f5ec 0%, #d4f0e0 100%);
          border: 1px solid #b8dcbf;
          border-radius: 16px;
          padding: 20px 24px;
          display: flex;
          align-items: flex-start;
          gap: 14px;
          max-width: 360px;
          box-shadow: 0 4px 20px rgba(45,138,78,0.08);
        }

        .rating-pill {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          background: #e8f5ec;
          border: 1px solid #b8dcbf;
          border-radius: 50px;
          padding: 8px 14px;
          font-family: 'DM Sans', sans-serif;
          font-size: 13px;
          color: #236b3c;
          font-weight: 500;
        }

        footer a { color: #6b8f6b; text-decoration: none; transition: color 0.18s; }
        footer a:hover { color: #2d8a4e; }
      `}</style>

      {/* ── NAV ── */}
      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
        padding: "0 40px",
        background: scrolled ? "rgba(247,249,244,0.94)" : "transparent",
        backdropFilter: scrolled ? "blur(12px)" : "none",
        borderBottom: scrolled ? "1px solid #e4ede6" : "none",
        transition: "all 0.3s ease",
        display: "flex", alignItems: "center", justifyContent: "space-between",
        height: "72px",
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <div style={{ width: 36, height: 36, background: "#2d8a4e", borderRadius: "10px", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "18px" }}>🍽️</div>
          <span style={{ fontFamily: "'Lora', serif", fontSize: "22px", fontWeight: 700, color: "#1a2e1a", letterSpacing: "-0.3px" }}>DishDen</span>
        </div>

        <div className="nav-desktop" style={{ display: "flex", alignItems: "center", gap: "36px" }}>
          {NAV_LINKS.map(l => <a key={l} href={`#${l.toLowerCase().replace(" ", "-")}`} className="nav-link">{l}</a>)}
        </div>

        <div className="nav-desktop" style={{ display: "flex", gap: "12px" }}>
          <a href="/login" className="dd-btn-ghost" style={{ padding: "10px 22px", fontSize: "14px" }}>Log in</a>
          <a href="/signup" className="dd-btn-primary" style={{ padding: "10px 22px", fontSize: "14px" }}>Get started</a>
        </div>

        <button className="nav-mobile-toggle" onClick={() => setMenuOpen(true)}
          style={{ background: "none", border: "none", cursor: "pointer", fontSize: "24px", color: "#2d8a4e" }}>☰</button>
      </nav>

      {menuOpen && (
        <div className="mobile-menu">
          <button onClick={() => setMenuOpen(false)} style={{ position: "absolute", top: 24, right: 24, background: "none", border: "none", fontSize: "28px", cursor: "pointer", color: "#2d8a4e" }}>✕</button>
          {NAV_LINKS.map(l => (
            <a key={l} href={`#${l.toLowerCase().replace(" ", "-")}`} onClick={() => setMenuOpen(false)}
              style={{ fontFamily: "'Lora', serif", fontSize: "28px", color: "#1a2e1a", textDecoration: "none", fontWeight: 600 }}>{l}</a>
          ))}
          <a href="/login" className="dd-btn-ghost">Log in</a>
          <a href="/signup" className="dd-btn-primary">Get started free</a>
        </div>
      )}

      {/* ── HERO ── */}
      <section style={{ minHeight: "100vh", display: "flex", alignItems: "center", position: "relative", overflow: "hidden", paddingTop: "72px" }}>
        {/* Background blobs */}
        <div className="decorative-blob" style={{ width: 500, height: 500, background: "rgba(45,138,78,0.07)", top: -100, right: -100 }} />
        <div className="decorative-blob" style={{ width: 300, height: 300, background: "rgba(180,220,140,0.12)", bottom: 100, left: -80 }} />

        {/* Subtle dot grid */}
        <div style={{
          position: "absolute", inset: 0, zIndex: 0,
          backgroundImage: "radial-gradient(circle, #c8e6cc 1px, transparent 1px)",
          backgroundSize: "36px 36px",
          opacity: 0.35,
        }} />

        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "80px 40px", position: "relative", zIndex: 1, width: "100%" }}>
          <div className="hero-grid" style={{ display: "flex", alignItems: "center", gap: "64px" }}>

            {/* Left */}
            <div style={{ flex: 1, minWidth: 0 }}>
              <div className="hero-animate-1">
                <span className="hero-badge">
                  <span style={{ width: 7, height: 7, background: "#2d8a4e", borderRadius: "50%", display: "inline-block" }} />
                  Now with AI-powered recommendations
                </span>
              </div>

              <h1 className="hero-animate-2 hero-title" style={{
                fontFamily: "'Lora', serif",
                fontSize: "58px", fontWeight: 700,
                lineHeight: 1.12, marginTop: "24px",
                color: "#1a2e1a", letterSpacing: "-1px",
              }}>
                Discover dishes<br />
                <em style={{ color: "#2d8a4e", fontStyle: "italic" }}>you'll love.</em><br />
                Rate what's real.
              </h1>

              <p className="hero-animate-3" style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: "18px", color: "#4a6b4a",
                lineHeight: 1.7, marginTop: "24px", maxWidth: "480px",
                fontWeight: 400,
              }}>
                DishDen is your honest guide to restaurants — with ratings for dishes, staff, and hygiene, plus an AI bot that finds exactly what you're craving.
              </p>

              <div className="hero-animate-4" style={{ display: "flex", gap: "14px", marginTop: "36px", flexWrap: "wrap" }}>
                <a href="/signup" className="dd-btn-primary" style={{ fontSize: "16px", padding: "16px 36px" }}>Start exploring free</a>
                <a href="#how-it-works" className="dd-btn-ghost" style={{ fontSize: "16px", padding: "16px 32px" }}>See how it works</a>
              </div>

              {/* Stats */}
              <div className="hero-animate-4 stats-row" style={{ display: "flex", gap: "16px", marginTop: "48px", flexWrap: "wrap" }}>
                {[["10K+", "Restaurants"], ["85K+", "Dish Reviews"], ["4.9★", "App Rating"]].map(([val, label]) => (
                  <div key={label} className="stat-chip">
                    <div style={{ fontFamily: "'Lora', serif", fontSize: "24px", fontWeight: 700, color: "#2d8a4e" }}>{val}</div>
                    <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "12px", color: "#6b8f6b", marginTop: "2px" }}>{label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right – illustrated card stack */}
            <div style={{ flex: "0 0 420px", position: "relative", height: "480px", display: "flex", alignItems: "center", justifyContent: "center" }}>
              {/* Background card */}
              <div style={{
                position: "absolute", top: 30, left: 20,
                width: 340, background: "#e8f5ec",
                borderRadius: "24px", padding: "28px",
                border: "1px solid #c8e0cc",
                transform: "rotate(-4deg)",
              }}>
                <div style={{ height: 140, background: "#c8e0cc", borderRadius: "16px", marginBottom: "16px", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "48px" }}>🍜</div>
                <div style={{ fontFamily: "'Lora', serif", fontSize: "17px", fontWeight: 600, color: "#2d6e3e" }}>Spicy Ramen Bowl</div>
                <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "13px", color: "#4a6b4a", marginTop: "4px" }}>Tokyo Noodle House · ₹320</div>
              </div>

              {/* Main card */}
              <div className="floating" style={{
                position: "absolute", top: 10, left: 40,
                width: 340, background: "#fff",
                borderRadius: "24px", padding: "28px",
                border: "1px solid #e4ede6",
                boxShadow: "0 20px 60px rgba(45,138,78,0.14)",
                transform: "rotate(2deg)",
              }}>
                <div style={{ height: 160, background: "linear-gradient(135deg, #d4edda, #a8d5b5)", borderRadius: "16px", marginBottom: "20px", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "56px" }}>🍛</div>
                <div style={{ fontFamily: "'Lora', serif", fontSize: "19px", fontWeight: 700, color: "#1a2e1a" }}>Butter Chicken</div>
                <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "13px", color: "#6b8f6b", marginTop: "4px" }}>Punjabi Kitchen · Connaught Place</div>
                <div style={{ display: "flex", gap: "10px", marginTop: "16px", flexWrap: "wrap" }}>
                  <span className="rating-pill">🍽️ Dish 4.8</span>
                  <span className="rating-pill">👨‍🍳 Staff 4.6</span>
                  <span className="rating-pill">✨ Hygiene 4.9</span>
                </div>
              </div>

              {/* AI bot chip */}
              <div className="ai-badge floating" style={{ position: "absolute", bottom: 30, right: 0, animationDelay: "1s" }}>
                <div style={{ fontSize: "28px", flexShrink: 0 }}>🤖</div>
                <div>
                  <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "12px", color: "#2d8a4e", fontWeight: 500, marginBottom: "4px" }}>AI Recommendation</div>
                  <div style={{ fontFamily: "'Lora', serif", fontSize: "14px", color: "#1a2e1a", lineHeight: 1.45 }}>"Based on your taste, try the Dal Makhani here!"</div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ── FEATURES ── */}
      <section id="features" style={{ background: "#fff", padding: "100px 40px" }}>
        <div ref={featRef} style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "64px" }}>
            <span className="section-tag">Features</span>
            <h2 style={{ fontFamily: "'Lora', serif", fontSize: "42px", fontWeight: 700, color: "#1a2e1a", letterSpacing: "-0.5px" }}>
              Everything you need to<br /><em style={{ color: "#2d8a4e" }}>eat well</em>
            </h2>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "17px", color: "#4a6b4a", marginTop: "16px", maxWidth: 480, margin: "16px auto 0" }}>
              From honest hygiene scores to AI dish picks — DishDen covers every part of the dining experience.
            </p>
          </div>

          <div className="features-grid" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "24px" }}>
            {FEATURES.map((f, i) => (
              <div key={f.title} className={`feature-card fade-up ${featInView ? "visible" : ""}`}
                style={{ transitionDelay: `${i * 80}ms` }}>
                <div style={{ fontSize: "36px", marginBottom: "16px" }}>{f.icon}</div>
                <h3 style={{ fontFamily: "'Lora', serif", fontSize: "20px", fontWeight: 600, color: "#1a2e1a", marginBottom: "10px" }}>{f.title}</h3>
                <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "15px", color: "#5a7a5a", lineHeight: 1.65 }}>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section id="how-it-works" style={{ background: "#f7f9f4", padding: "100px 40px" }}>
        <div ref={stepsRef} style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "64px" }}>
            <span className="section-tag">How it works</span>
            <h2 style={{ fontFamily: "'Lora', serif", fontSize: "42px", fontWeight: 700, color: "#1a2e1a", letterSpacing: "-0.5px" }}>
              Four steps to your<br /><em style={{ color: "#2d8a4e" }}>perfect meal</em>
            </h2>
          </div>

          <div className="steps-grid" style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "24px" }}>
            {STEPS.map((s, i) => (
              <div key={s.num} className={`step-card fade-up ${stepsInView ? "visible" : ""}`}
                style={{ transitionDelay: `${i * 100}ms` }}>
                <div style={{
                  position: "absolute", top: -2, right: 20,
                  fontFamily: "'Lora', serif", fontSize: "72px", fontWeight: 700,
                  color: "#e4ede6", lineHeight: 1, userSelect: "none",
                }}>{s.num}</div>
                <div style={{ position: "relative", zIndex: 1 }}>
                  <div style={{ width: 48, height: 48, background: "#e8f5ec", borderRadius: "14px", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "20px" }}>
                    <div style={{ width: 20, height: 20, background: "#2d8a4e", borderRadius: "50%" }} />
                  </div>
                  <h3 style={{ fontFamily: "'Lora', serif", fontSize: "19px", fontWeight: 600, color: "#1a2e1a", marginBottom: "10px" }}>{s.title}</h3>
                  <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "14px", color: "#5a7a5a", lineHeight: 1.65 }}>{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── REVIEWS ── */}
      <section id="reviews" style={{ background: "#fff", padding: "100px 40px" }}>
        <div ref={testRef} style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "64px" }}>
            <span className="section-tag">Reviews</span>
            <h2 style={{ fontFamily: "'Lora', serif", fontSize: "42px", fontWeight: 700, color: "#1a2e1a", letterSpacing: "-0.5px" }}>
              Diners <em style={{ color: "#2d8a4e" }}>love</em> DishDen
            </h2>
          </div>

          <div className="testimonials-grid" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "24px" }}>
            {TESTIMONIALS.map((t, i) => (
              <div key={t.name} className={`testimonial-card fade-up ${testInView ? "visible" : ""}`}
                style={{ transitionDelay: `${i * 100}ms` }}>
                <div style={{ background: t.color, borderRadius: "12px", padding: "20px", marginBottom: "20px" }}>
                  <StarRating />
                  <p style={{ fontFamily: "'Lora', serif", fontSize: "16px", color: "#1a2e1a", lineHeight: 1.65, marginTop: "12px", fontStyle: "italic" }}>
                    "{t.text}"
                  </p>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                  <div style={{
                    width: 42, height: 42, background: "#2d8a4e", borderRadius: "50%",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontFamily: "'DM Sans', sans-serif", fontSize: "13px", fontWeight: 500, color: "#fff",
                  }}>{t.avatar}</div>
                  <div>
                    <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "15px", fontWeight: 500, color: "#1a2e1a" }}>{t.name}</div>
                    <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "13px", color: "#6b8f6b" }}>{t.location}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section style={{ background: "#1a2e1a", padding: "100px 40px", position: "relative", overflow: "hidden" }}>
        <div className="decorative-blob" style={{ width: 400, height: 400, background: "rgba(45,138,78,0.20)", top: -100, right: -50 }} />
        <div className="decorative-blob" style={{ width: 250, height: 250, background: "rgba(180,220,140,0.10)", bottom: -60, left: -40 }} />
        <div style={{ maxWidth: 700, margin: "0 auto", textAlign: "center", position: "relative", zIndex: 1 }}>
          <span className="section-tag" style={{ background: "rgba(45,138,78,0.25)", color: "#8fd4a4", borderColor: "rgba(45,138,78,0.4)" }}>Get started today</span>
          <h2 className="cta-section" style={{ fontFamily: "'Lora', serif", fontSize: "48px", fontWeight: 700, color: "#fff", letterSpacing: "-0.5px", marginTop: "8px", lineHeight: 1.2 }}>
            Your next favourite<br /><em style={{ color: "#6dbb88" }}>dish is waiting.</em>
          </h2>
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "17px", color: "#8fa88f", lineHeight: 1.7, marginTop: "20px" }}>
            Join thousands of food lovers already using DishDen to find, rate, and discover incredible food near them.
          </p>
          <div style={{ display: "flex", gap: "16px", justifyContent: "center", marginTop: "40px", flexWrap: "wrap" }}>
            <a href="/signup" className="dd-btn-primary" style={{ fontSize: "17px", padding: "18px 42px", boxShadow: "0 6px 24px rgba(45,138,78,0.35)" }}>
              Create free account
            </a>
            <a href="/login" className="dd-btn-ghost" style={{ fontSize: "17px", padding: "18px 38px", borderColor: "#4a7a5a", color: "#8fd4a4" }}>
              Log in
            </a>
          </div>
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "13px", color: "#5a7a5a", marginTop: "20px" }}>
            No credit card required · Free forever for diners
          </p>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer style={{ background: "#111e11", padding: "60px 40px 40px", color: "#6b8f6b" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: "40px", marginBottom: "48px" }}>
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "12px" }}>
                <div style={{ width: 32, height: 32, background: "#2d8a4e", borderRadius: "8px", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "16px" }}>🍽️</div>
                <span style={{ fontFamily: "'Lora', serif", fontSize: "20px", fontWeight: 700, color: "#fff" }}>DishDen</span>
              </div>
              <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "14px", lineHeight: 1.65, maxWidth: 260 }}>
                Discover dishes you'll love. Rate what's real. Built for food lovers across India.
              </p>
            </div>
            {[
              { heading: "Product", links: ["Features", "How It Works", "AI Bot", "Pricing"] },
              { heading: "Company", links: ["About", "Blog", "Careers", "Press"] },
              { heading: "Support", links: ["Help Centre", "Contact", "Privacy", "Terms"] },
            ].map(col => (
              <div key={col.heading}>
                <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "13px", fontWeight: 500, color: "#fff", marginBottom: "16px", letterSpacing: "0.06em", textTransform: "uppercase" }}>{col.heading}</div>
                {col.links.map(l => (
                  <div key={l} style={{ marginBottom: "10px" }}>
                    <a href="#" style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "14px" }}>{l}</a>
                  </div>
                ))}
              </div>
            ))}
          </div>
          <div style={{ borderTop: "1px solid #2a3d2a", paddingTop: "28px", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "12px" }}>
            <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "13px" }}>© 2025 DishDen. Made with 🍽️ in India.</span>
            <div style={{ display: "flex", gap: "20px" }}>
              {["Twitter", "Instagram", "LinkedIn"].map(s => (
                <a key={s} href="#" style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "13px" }}>{s}</a>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
