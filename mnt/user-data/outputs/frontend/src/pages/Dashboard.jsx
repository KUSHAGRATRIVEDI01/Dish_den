import { useState, useRef, useEffect, useCallback } from "react";
import { useNavigate }    from "react-router-dom";
import { useAuth }        from "../AuthContext";
import { restaurants as restaurantsApi, ratings as ratingsApi, comments as commentsApi } from "../services/api";

const CUISINES = ["All","North Indian","South Indian","Japanese","Street Food","Italian","Chinese"];

// ── HELPERS ───────────────────────────────────────────────────────────────
function RatingRow({ label, value, icon }) {
  const color = value >= 4.5 ? "#2d8a4e" : value >= 3.5 ? "#6dbb88" : "#f59e0b";
  return (
    <div style={{ display:"flex", alignItems:"center", gap:"10px", marginBottom:"8px" }}>
      <span style={{ fontSize:"14px", flexShrink:0 }}>{icon}</span>
      <span style={{ fontFamily:"'DM Sans',sans-serif", fontSize:"13px", color:"#4a6b4a", width:58, flexShrink:0 }}>{label}</span>
      <div style={{ flex:1, height:"6px", background:"#e8f5ec", borderRadius:"4px", overflow:"hidden" }}>
        <div style={{ width:`${(value/5)*100}%`, height:"100%", background:color, borderRadius:"4px", transition:"width 0.5s ease" }} />
      </div>
      <span style={{ fontFamily:"'DM Sans',sans-serif", fontSize:"13px", fontWeight:500, color:"#1a2e1a", width:28, textAlign:"right", flexShrink:0 }}>{value ? value.toFixed(1) : "—"}</span>
    </div>
  );
}

// ── DISH MODAL ─────────────────────────────────────────────────────────────
function DishModal({ dish, restaurant, onClose, currentUser }) {
  const [commentsList, setCommentsList] = useState(dish.comments || []);
  const [commentText, setCommentText]   = useState("");
  const [userRatings, setUserRatings]   = useState({ dish:0, staff:0, hygiene:0 });
  const [hovered, setHovered]           = useState({ dish:0, staff:0, hygiene:0 });
  const [submitted, setSubmitted]       = useState(false);
  const [posting, setPosting]           = useState(false);
  const [ratingSaving, setRatingSaving] = useState(false);

  // load existing user rating
  useEffect(() => {
    if (!currentUser) return;
    ratingsApi.myRating(dish.id)
      .then(data => {
        if (data.rating) {
          setUserRatings({ dish: data.rating.dish_rating, staff: data.rating.staff_rating, hygiene: data.rating.hygiene_rating });
          setSubmitted(true);
        }
      })
      .catch(() => {});
  }, [dish.id, currentUser]);

  // load fresh comments
  useEffect(() => {
    commentsApi.forDish(dish.id)
      .then(data => setCommentsList(data.comments || []))
      .catch(() => {});
  }, [dish.id]);

  const saveRating = async (key, val) => {
    const next = { ...userRatings, [key]: val };
    setUserRatings(next);
    if (!currentUser || !next.dish || !next.staff || !next.hygiene) return;
    setRatingSaving(true);
    try {
      await ratingsApi.submit({ dish_id: dish.id, dish_rating: next.dish, staff_rating: next.staff, hygiene_rating: next.hygiene });
      setSubmitted(true);
    } catch (e) { console.error(e); }
    finally { setRatingSaving(false); }
  };

  const postComment = async () => {
    if (!commentText.trim() || !currentUser) return;
    setPosting(true);
    try {
      const data = await commentsApi.post({ dish_id: dish.id, text: commentText.trim() });
      setCommentsList(c => [data.comment, ...c]);
      setCommentText("");
    } catch (e) { console.error(e); }
    finally { setPosting(false); }
  };

  const likeComment = async (commentId) => {
    try {
      const data = await commentsApi.like(commentId);
      setCommentsList(c => c.map(cm => cm.id === commentId ? { ...cm, likes: data.likes } : cm));
    } catch (e) { console.error(e); }
  };

  return (
    <div onClick={onClose} style={{ position:"fixed", inset:0, background:"rgba(26,46,26,0.55)", zIndex:300, display:"flex", alignItems:"center", justifyContent:"center", padding:"20px", backdropFilter:"blur(4px)" }}>
      <div onClick={e => e.stopPropagation()} style={{ background:"#fff", borderRadius:"24px", width:"100%", maxWidth:560, maxHeight:"88vh", overflow:"auto", boxShadow:"0 32px 80px rgba(26,46,26,0.22)" }}>

        <div style={{ background:"linear-gradient(135deg,#e8f5ec,#d4f0e0)", padding:"28px 28px 20px", borderRadius:"24px 24px 0 0", position:"relative" }}>
          <button onClick={onClose} style={{ position:"absolute", top:20, right:20, background:"rgba(255,255,255,0.8)", border:"none", borderRadius:"50%", width:34, height:34, cursor:"pointer", fontSize:"16px", display:"flex", alignItems:"center", justifyContent:"center" }}>✕</button>
          <div style={{ fontSize:"52px", marginBottom:"12px" }}>{dish.emoji || "🍽️"}</div>
          <h2 style={{ fontFamily:"'Lora',serif", fontSize:"24px", fontWeight:700, color:"#1a2e1a", marginBottom:"4px" }}>{dish.name}</h2>
          <div style={{ fontFamily:"'DM Sans',sans-serif", fontSize:"14px", color:"#4a6b4a" }}>{restaurant.name} · {restaurant.location}</div>
          <div style={{ fontFamily:"'Lora',serif", fontSize:"22px", fontWeight:700, color:"#2d8a4e", marginTop:"8px" }}>₹{dish.price}</div>
        </div>

        <div style={{ padding:"24px 28px" }}>
          {/* Community ratings */}
          <div style={{ marginBottom:"24px" }}>
            <div style={{ fontFamily:"'DM Sans',sans-serif", fontSize:"12px", fontWeight:500, color:"#6b8f6b", textTransform:"uppercase", letterSpacing:"0.07em", marginBottom:"14px" }}>Community Ratings</div>
            <RatingRow label="Dish"    icon="🍽️" value={dish.dish_rating}    />
            <RatingRow label="Staff"   icon="👨‍🍳" value={dish.staff_rating}   />
            <RatingRow label="Hygiene" icon="✨"  value={dish.hygiene_rating} />
          </div>

          {/* Rate it */}
          <div style={{ background:"#f7f9f4", borderRadius:"16px", padding:"20px", marginBottom:"24px" }}>
            <div style={{ fontFamily:"'DM Sans',sans-serif", fontSize:"13px", fontWeight:500, color:"#2a3d2a", marginBottom:"14px" }}>
              {currentUser ? "Rate your experience" : "Log in to rate this dish"}
            </div>
            {[["dish","Dish","🍽️"],["staff","Staff","👨‍🍳"],["hygiene","Hygiene","✨"]].map(([key,label,icon]) => (
              <div key={key} style={{ display:"flex", alignItems:"center", gap:"10px", marginBottom:"10px" }}>
                <span style={{ fontSize:"14px" }}>{icon}</span>
                <span style={{ fontFamily:"'DM Sans',sans-serif", fontSize:"13px", color:"#4a6b4a", width:56 }}>{label}</span>
                <div style={{ display:"flex", gap:"4px" }}>
                  {[1,2,3,4,5].map(s => (
                    <button key={s}
                      onMouseEnter={() => currentUser && setHovered(h => ({...h,[key]:s}))}
                      onMouseLeave={() => setHovered(h => ({...h,[key]:0}))}
                      onClick={() => currentUser && saveRating(key, s)}
                      style={{ background:"none", border:"none", cursor: currentUser ? "pointer" : "default", fontSize:"22px", color: s <= (hovered[key]||userRatings[key]) ? "#2d8a4e" : "#d4e4d4", transition:"color 0.12s,transform 0.12s", transform: s <= (hovered[key]||userRatings[key]) ? "scale(1.2)" : "scale(1)", padding:"0 1px" }}>★</button>
                  ))}
                </div>
              </div>
            ))}
            {ratingSaving && <div style={{ fontFamily:"'DM Sans',sans-serif", fontSize:"13px", color:"#9ab89a" }}>Saving…</div>}
            {submitted && !ratingSaving && <div style={{ fontFamily:"'DM Sans',sans-serif", fontSize:"13px", color:"#2d8a4e" }}>✓ Rating saved!</div>}
          </div>

          {/* Comments */}
          <div>
            <div style={{ fontFamily:"'DM Sans',sans-serif", fontSize:"12px", fontWeight:500, color:"#6b8f6b", textTransform:"uppercase", letterSpacing:"0.07em", marginBottom:"14px" }}>
              Reviews ({commentsList.length})
            </div>
            {commentsList.length === 0 && (
              <div style={{ fontFamily:"'DM Sans',sans-serif", fontSize:"14px", color:"#9ab89a", textAlign:"center", padding:"20px 0", fontStyle:"italic" }}>No reviews yet. Be the first!</div>
            )}
            {commentsList.map((c, i) => (
              <div key={c.id || i} style={{ display:"flex", gap:"12px", marginBottom:"16px" }}>
                <div style={{ width:36, height:36, background:"#2d8a4e", borderRadius:"50%", display:"flex", alignItems:"center", justifyContent:"center", fontFamily:"'DM Sans',sans-serif", fontSize:"11px", fontWeight:500, color:"#fff", flexShrink:0 }}>{c.avatar || "??"}</div>
                <div style={{ flex:1 }}>
                  <div style={{ display:"flex", justifyContent:"space-between", marginBottom:"4px" }}>
                    <span style={{ fontFamily:"'DM Sans',sans-serif", fontSize:"13px", fontWeight:500, color:"#1a2e1a" }}>{c.user}</span>
                    <span style={{ fontFamily:"'DM Sans',sans-serif", fontSize:"12px", color:"#9ab89a" }}>{c.time}</span>
                  </div>
                  <p style={{ fontFamily:"'DM Sans',sans-serif", fontSize:"14px", color:"#4a6b4a", lineHeight:1.55, margin:0 }}>{c.text}</p>
                  <button onClick={() => likeComment(c.id)} style={{ background:"none", border:"none", cursor:"pointer", fontFamily:"'DM Sans',sans-serif", fontSize:"12px", color:"#9ab89a", marginTop:"4px", padding:0 }}>
                    👍 {c.likes || 0}
                  </button>
                </div>
              </div>
            ))}

            {/* Post comment */}
            {currentUser ? (
              <div style={{ marginTop:"16px", display:"flex", gap:"10px" }}>
                <div style={{ width:36, height:36, background:"#e8f5ec", border:"2px solid #2d8a4e", borderRadius:"50%", display:"flex", alignItems:"center", justifyContent:"center", fontFamily:"'DM Sans',sans-serif", fontSize:"11px", fontWeight:500, color:"#2d8a4e", flexShrink:0 }}>
                  {currentUser.name.split(" ").map(n=>n[0]).join("").toUpperCase().slice(0,2)}
                </div>
                <div style={{ flex:1 }}>
                  <textarea value={commentText} onChange={e => setCommentText(e.target.value)}
                    placeholder="Share your experience with this dish…"
                    style={{ width:"100%", padding:"12px 14px", border:"1.5px solid #d4e4d4", borderRadius:"12px", fontFamily:"'DM Sans',sans-serif", fontSize:"14px", color:"#1a2e1a", resize:"none", outline:"none", height:"76px", lineHeight:1.5, display:"block" }}
                    onFocus={e => e.target.style.borderColor="#2d8a4e"}
                    onBlur={e => e.target.style.borderColor="#d4e4d4"} />
                  <button onClick={postComment} disabled={posting || !commentText.trim()}
                    style={{ marginTop:"8px", padding:"10px 20px", background:"#2d8a4e", color:"#fff", border:"none", borderRadius:"10px", fontFamily:"'DM Sans',sans-serif", fontSize:"14px", fontWeight:500, cursor:"pointer", opacity: posting || !commentText.trim() ? 0.6 : 1 }}>
                    {posting ? "Posting…" : "Post review"}
                  </button>
                </div>
              </div>
            ) : (
              <div style={{ background:"#f7f9f4", borderRadius:"12px", padding:"16px", textAlign:"center", marginTop:"12px" }}>
                <p style={{ fontFamily:"'DM Sans',sans-serif", fontSize:"14px", color:"#6b8f6b", marginBottom:"10px" }}>Log in to post a review</p>
                <a href="/login" style={{ display:"inline-block", padding:"9px 20px", background:"#2d8a4e", color:"#fff", borderRadius:"8px", fontFamily:"'DM Sans',sans-serif", fontSize:"14px", textDecoration:"none" }}>Log in</a>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// ── RESTAURANT CARD ────────────────────────────────────────────────────────
function RestaurantCard({ r, onClick }) {
  return (
    <div onClick={() => onClick(r)}
      style={{ background:"#fff", borderRadius:"20px", border:"1px solid #e4ede6", overflow:"hidden", cursor:"pointer", transition:"transform 0.22s,box-shadow 0.22s" }}
      onMouseEnter={e => { e.currentTarget.style.transform="translateY(-5px)"; e.currentTarget.style.boxShadow="0 16px 48px rgba(45,138,78,0.11)"; }}
      onMouseLeave={e => { e.currentTarget.style.transform=""; e.currentTarget.style.boxShadow=""; }}>

      <div style={{ height:160, background:"linear-gradient(135deg,#e8f5ec,#c8e6cc)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:"64px", position:"relative" }}>
        {r.image_emoji || "🍽️"}
        <div style={{ position:"absolute", top:12, right:12, background:r.open_now?"#2d8a4e":"#9ca3af", color:"#fff", borderRadius:"50px", padding:"4px 10px", fontFamily:"'DM Sans',sans-serif", fontSize:"11px", fontWeight:500 }}>
          {r.open_now ? "Open" : "Closed"}
        </div>
        <div style={{ position:"absolute", top:12, left:12, background:"rgba(255,255,255,0.9)", borderRadius:"50px", padding:"4px 10px", fontFamily:"'DM Sans',sans-serif", fontSize:"11px", color:"#4a6b4a", fontWeight:500 }}>
          {r.price_range}
        </div>
      </div>

      <div style={{ padding:"18px 20px" }}>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:"6px" }}>
          <h3 style={{ fontFamily:"'Lora',serif", fontSize:"18px", fontWeight:700, color:"#1a2e1a", lineHeight:1.25 }}>{r.name}</h3>
          <div style={{ display:"flex", alignItems:"center", gap:"4px", background:"#e8f5ec", borderRadius:"8px", padding:"4px 8px", flexShrink:0, marginLeft:"8px" }}>
            <span style={{ fontSize:"12px", color:"#2d8a4e" }}>★</span>
            <span style={{ fontFamily:"'DM Sans',sans-serif", fontSize:"13px", fontWeight:500, color:"#2d8a4e" }}>{r.avg_rating || "—"}</span>
          </div>
        </div>
        <div style={{ fontFamily:"'DM Sans',sans-serif", fontSize:"13px", color:"#6b8f6b", marginBottom:"10px" }}>{r.cuisine} · {r.location}</div>
        <div style={{ display:"flex", gap:"6px", flexWrap:"wrap", marginBottom:"14px" }}>
          {(r.tags || []).map(t => (
            <span key={t} style={{ background:"#f0faf3", border:"1px solid #c8e0cc", borderRadius:"50px", padding:"3px 10px", fontFamily:"'DM Sans',sans-serif", fontSize:"11px", color:"#2d6e3e" }}>{t}</span>
          ))}
        </div>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", borderTop:"1px solid #f0f4f0", paddingTop:"12px" }}>
          <span style={{ fontFamily:"'DM Sans',sans-serif", fontSize:"13px", color:"#9ab89a" }}>{r.total_reviews} reviews</span>
          <span style={{ fontFamily:"'DM Sans',sans-serif", fontSize:"13px", color:"#2d8a4e", fontWeight:500 }}>{(r.dishes||[]).length} dishes →</span>
        </div>
      </div>
    </div>
  );
}

// ── RESTAURANT SIDE PANEL ──────────────────────────────────────────────────
function RestaurantPanel({ r, onClose, onDishClick }) {
  return (
    <div style={{ position:"fixed", top:0, right:0, bottom:0, width:"100%", maxWidth:460, background:"#fff", zIndex:200, boxShadow:"-8px 0 48px rgba(26,46,26,0.14)", overflowY:"auto", display:"flex", flexDirection:"column" }}>
      <div style={{ background:"linear-gradient(135deg,#1a2e1a,#2d5a3d)", padding:"28px 28px 24px", position:"relative", flexShrink:0 }}>
        <button onClick={onClose} style={{ position:"absolute", top:20, right:20, background:"rgba(255,255,255,0.15)", border:"none", borderRadius:"50%", width:36, height:36, cursor:"pointer", fontSize:"18px", color:"#fff", display:"flex", alignItems:"center", justifyContent:"center" }}>✕</button>
        <div style={{ fontSize:"48px", marginBottom:"12px" }}>{r.image_emoji}</div>
        <h2 style={{ fontFamily:"'Lora',serif", fontSize:"26px", fontWeight:700, color:"#fff", marginBottom:"6px" }}>{r.name}</h2>
        <div style={{ fontFamily:"'DM Sans',sans-serif", fontSize:"14px", color:"#8fa88f", marginBottom:"12px" }}>{r.cuisine} · {r.location}</div>
        <div style={{ display:"flex", gap:"10px", flexWrap:"wrap" }}>
          <span style={{ background:"rgba(45,138,78,0.3)", color:"#6dbb88", border:"1px solid rgba(109,187,136,0.3)", borderRadius:"50px", padding:"5px 12px", fontFamily:"'DM Sans',sans-serif", fontSize:"12px", fontWeight:500 }}>★ {r.avg_rating}</span>
          <span style={{ background:"rgba(255,255,255,0.1)", color:"#c8e0cc", border:"1px solid rgba(255,255,255,0.15)", borderRadius:"50px", padding:"5px 12px", fontFamily:"'DM Sans',sans-serif", fontSize:"12px" }}>{r.total_reviews} reviews</span>
          <span style={{ background:r.open_now?"rgba(45,138,78,0.3)":"rgba(156,163,175,0.3)", color:r.open_now?"#6dbb88":"#d1d5db", border:`1px solid ${r.open_now?"rgba(109,187,136,0.3)":"rgba(209,213,219,0.2)"}`, borderRadius:"50px", padding:"5px 12px", fontFamily:"'DM Sans',sans-serif", fontSize:"12px" }}>{r.open_now?"Open now":"Closed"}</span>
        </div>
      </div>

      <div style={{ padding:"24px", flex:1 }}>
        <div style={{ fontFamily:"'DM Sans',sans-serif", fontSize:"12px", fontWeight:500, color:"#6b8f6b", textTransform:"uppercase", letterSpacing:"0.07em", marginBottom:"16px" }}>Menu · {(r.dishes||[]).length} dishes</div>
        {(r.dishes||[]).map(d => (
          <div key={d.id} onClick={() => onDishClick(d)}
            style={{ background:"#f7f9f4", border:"1px solid #e4ede6", borderRadius:"16px", padding:"18px", marginBottom:"12px", cursor:"pointer", transition:"background 0.18s,border-color 0.18s" }}
            onMouseEnter={e => { e.currentTarget.style.background="#edf7f0"; e.currentTarget.style.borderColor="#b8dcbf"; }}
            onMouseLeave={e => { e.currentTarget.style.background="#f7f9f4"; e.currentTarget.style.borderColor="#e4ede6"; }}>
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:"12px" }}>
              <div style={{ display:"flex", gap:"12px", alignItems:"center" }}>
                <span style={{ fontSize:"28px" }}>{d.emoji || "🍽️"}</span>
                <div>
                  <div style={{ fontFamily:"'Lora',serif", fontSize:"16px", fontWeight:600, color:"#1a2e1a" }}>{d.name}</div>
                  <div style={{ fontFamily:"'DM Sans',sans-serif", fontSize:"13px", color:"#6b8f6b", marginTop:"2px" }}>₹{d.price}</div>
                </div>
              </div>
              <span style={{ fontFamily:"'DM Sans',sans-serif", fontSize:"12px", color:"#2d8a4e", fontWeight:500 }}>{(d.comments||[]).length} reviews →</span>
            </div>
            <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:"8px" }}>
              {[["🍽️","Dish",d.dish_rating],["👨‍🍳","Staff",d.staff_rating],["✨","Hygiene",d.hygiene_rating]].map(([icon,label,val]) => (
                <div key={label} style={{ background:"#fff", borderRadius:"10px", padding:"8px 10px", textAlign:"center", border:"1px solid #e4ede6" }}>
                  <div style={{ fontSize:"13px", marginBottom:"2px" }}>{icon}</div>
                  <div style={{ fontFamily:"'DM Sans',sans-serif", fontSize:"11px", color:"#9ab89a", marginBottom:"2px" }}>{label}</div>
                  <div style={{ fontFamily:"'DM Sans',sans-serif", fontSize:"14px", fontWeight:500, color:"#2d8a4e" }}>{val ? val.toFixed(1) : "—"}</div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ── AI BOT ─────────────────────────────────────────────────────────────────
function AIBot({ restaurantData }) {
  const [open, setOpen]       = useState(false);
  const [messages, setMessages] = useState([{ role:"assistant", text:"Hi! 👋 I'm DishDen's AI. Tell me what you're craving and I'll find the perfect dish for you!" }]);
  const [input, setInput]     = useState("");
  const [loading, setLoading] = useState(false);
  const bottomRef             = useRef(null);

  useEffect(() => { if (open) bottomRef.current?.scrollIntoView({ behavior:"smooth" }); }, [messages, open]);

  const send = async () => {
    if (!input.trim() || loading) return;
    const userMsg = input.trim();
    setInput("");
    setMessages(m => [...m, { role:"user", text:userMsg }]);
    setLoading(true);
    try {
      const context = restaurantData.map(r =>
        `${r.name} (${r.cuisine}, ${r.location}, ${r.price_range}): ${(r.dishes||[]).map(d => `${d.name} ₹${d.price} Dish:${d.dish_rating} Staff:${d.staff_rating} Hygiene:${d.hygiene_rating}`).join(", ")}`
      ).join("\n");
      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method:"POST",
        headers:{ "Content-Type":"application/json" },
        body: JSON.stringify({
          model:"claude-sonnet-4-20250514", max_tokens:1000,
          system:`You are DishDen's friendly AI food recommendation assistant for restaurants in Delhi, India. Help users find dishes based on cravings, mood, or preferences. Be warm and concise. Keep replies under 100 words. Use 1-2 emojis max.\n\nRestaurant data:\n${context}`,
          messages:[{ role:"user", content:userMsg }]
        })
      });
      const data = await res.json();
      const reply = data.content?.find(b => b.type==="text")?.text || "Sorry, couldn't get a recommendation right now!";
      setMessages(m => [...m, { role:"assistant", text:reply }]);
    } catch {
      setMessages(m => [...m, { role:"assistant", text:"Oops! Something went wrong. Please try again." }]);
    } finally { setLoading(false); }
  };

  return (
    <>
      {open && (
        <div style={{ position:"fixed", bottom:88, right:24, width:356, height:476, background:"#fff", borderRadius:"20px", boxShadow:"0 20px 60px rgba(26,46,26,0.20)", zIndex:400, display:"flex", flexDirection:"column", border:"1px solid #e4ede6", overflow:"hidden" }}>
          <div style={{ background:"#1a2e1a", padding:"16px 20px", display:"flex", alignItems:"center", justifyContent:"space-between", flexShrink:0 }}>
            <div style={{ display:"flex", alignItems:"center", gap:"10px" }}>
              <div style={{ width:36, height:36, background:"#2d8a4e", borderRadius:"10px", display:"flex", alignItems:"center", justifyContent:"center", fontSize:"18px" }}>🤖</div>
              <div>
                <div style={{ fontFamily:"'DM Sans',sans-serif", fontSize:"14px", fontWeight:500, color:"#fff" }}>DishDen AI</div>
                <div style={{ fontFamily:"'DM Sans',sans-serif", fontSize:"11px", color:"#6dbb88" }}>● Online · Powered by Claude</div>
              </div>
            </div>
            <button onClick={() => setOpen(false)} style={{ background:"rgba(255,255,255,0.12)", border:"none", borderRadius:"50%", width:30, height:30, cursor:"pointer", color:"#fff", fontSize:"16px", display:"flex", alignItems:"center", justifyContent:"center" }}>✕</button>
          </div>
          <div style={{ flex:1, overflowY:"auto", padding:"16px", display:"flex", flexDirection:"column", gap:"12px" }}>
            {messages.map((m, i) => (
              <div key={i} style={{ display:"flex", justifyContent: m.role==="user"?"flex-end":"flex-start" }}>
                <div style={{ maxWidth:"82%", padding:"10px 14px", borderRadius: m.role==="user"?"16px 16px 4px 16px":"16px 16px 16px 4px", background: m.role==="user"?"#2d8a4e":"#f7f9f4", border: m.role==="user"?"none":"1px solid #e4ede6", fontFamily:"'DM Sans',sans-serif", fontSize:"14px", lineHeight:1.55, color: m.role==="user"?"#fff":"#1a2e1a" }}>
                  {m.text}
                </div>
              </div>
            ))}
            {loading && (
              <div style={{ display:"flex", gap:"5px", padding:"10px 14px", background:"#f7f9f4", borderRadius:"16px 16px 16px 4px", width:"fit-content", border:"1px solid #e4ede6" }}>
                {[0,1,2].map(i => <div key={i} style={{ width:7, height:7, background:"#9ab89a", borderRadius:"50%", animation:"botBounce 1s infinite", animationDelay:`${i*0.15}s` }} />)}
              </div>
            )}
            <div ref={bottomRef} />
          </div>
          <div style={{ padding:"12px 14px", borderTop:"1px solid #e4ede6", display:"flex", gap:"8px", flexShrink:0 }}>
            <input value={input} onChange={e => setInput(e.target.value)} onKeyDown={e => e.key==="Enter" && send()} placeholder="What are you craving?"
              style={{ flex:1, padding:"10px 14px", border:"1.5px solid #d4e4d4", borderRadius:"10px", fontFamily:"'DM Sans',sans-serif", fontSize:"14px", outline:"none", color:"#1a2e1a" }} />
            <button onClick={send} disabled={loading||!input.trim()}
              style={{ width:40, height:40, background:"#2d8a4e", border:"none", borderRadius:"10px", cursor:"pointer", color:"#fff", fontSize:"18px", display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0, opacity: loading||!input.trim()?0.5:1 }}>↑</button>
          </div>
        </div>
      )}
      <button onClick={() => setOpen(o => !o)}
        style={{ position:"fixed", bottom:24, right:24, width:56, height:56, background:"#2d8a4e", border:"none", borderRadius:"50%", cursor:"pointer", fontSize:"24px", boxShadow:"0 6px 24px rgba(45,138,78,0.35)", zIndex:400, display:"flex", alignItems:"center", justifyContent:"center", transition:"transform 0.2s" }}
        onMouseEnter={e => e.currentTarget.style.transform="scale(1.1)"}
        onMouseLeave={e => e.currentTarget.style.transform=""}>
        {open?"✕":"🤖"}
      </button>
    </>
  );
}

// ── MAIN DASHBOARD ─────────────────────────────────────────────────────────
export default function Dashboard() {
  const { user, logout }        = useAuth();
  const navigate                = useNavigate();

  const [allRestaurants, setAllRestaurants] = useState([]);
  const [loading, setLoading]               = useState(true);
  const [fetchError, setFetchError]         = useState("");
  const [search, setSearch]                 = useState("");
  const [cuisine, setCuisine]               = useState("All");
  const [sortBy, setSortBy]                 = useState("rating");
  const [selectedRestaurant, setSelectedRestaurant] = useState(null);
  const [selectedDish, setSelectedDish]             = useState(null);

  // fetch restaurants from Flask
  const fetchRestaurants = useCallback(async () => {
    setLoading(true);
    setFetchError("");
    try {
      const params = {};
      if (cuisine !== "All") params.cuisine = cuisine;
      if (search)            params.search  = search;
      params.sort = sortBy;
      const data = await restaurantsApi.getAll(params);
      setAllRestaurants(data.restaurants || []);
    } catch (err) {
      setFetchError("Could not load restaurants. Is the Flask server running?");
    } finally {
      setLoading(false);
    }
  }, [cuisine, search, sortBy]);

  useEffect(() => { fetchRestaurants(); }, [fetchRestaurants]);

  const handleLogout = () => { logout(); navigate("/"); };

  const initials = user ? user.name.split(" ").map(n=>n[0]).join("").toUpperCase().slice(0,2) : "ME";

  return (
    <div style={{ fontFamily:"'DM Sans',sans-serif", background:"#f7f9f4", minHeight:"100vh" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Lora:ital,wght@0,600;0,700;1,400&family=DM+Sans:wght@300;400;500&display=swap');
        * { box-sizing:border-box; margin:0; padding:0; }
        ::-webkit-scrollbar{width:6px} ::-webkit-scrollbar-track{background:#f0f4f0} ::-webkit-scrollbar-thumb{background:#c8e0cc;border-radius:4px}
        @keyframes botBounce{0%,100%{transform:translateY(0)}50%{transform:translateY(-5px)}}
        @keyframes fadeInUp{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:translateY(0)}}
        @keyframes spin{to{transform:rotate(360deg)}}
        .card-anim{animation:fadeInUp 0.4s ease forwards}
        .cuisine-tab{padding:8px 18px;border-radius:50px;border:1.5px solid #d4e4d4;background:#fff;font-family:'DM Sans',sans-serif;font-size:13px;color:#4a6b4a;cursor:pointer;white-space:nowrap;transition:all 0.18s}
        .cuisine-tab:hover{border-color:#2d8a4e;color:#2d8a4e}
        .cuisine-tab.active{background:#2d8a4e;border-color:#2d8a4e;color:#fff;font-weight:500}
        .sort-btn{padding:8px 16px;border-radius:50px;border:1.5px solid #d4e4d4;background:#fff;font-family:'DM Sans',sans-serif;font-size:13px;color:#4a6b4a;cursor:pointer;transition:all 0.18s}
        .sort-btn.active{background:#1a2e1a;border-color:#1a2e1a;color:#fff}
        .spinner-sm{width:20px;height:20px;border:2px solid #e4ede6;border-top-color:#2d8a4e;border-radius:50%;animation:spin 0.7s linear infinite;margin:0 auto}
        @media(max-width:768px){.dash-grid{grid-template-columns:1fr !important}}
        @media(min-width:769px) and (max-width:1100px){.dash-grid{grid-template-columns:repeat(2,1fr) !important}}
      `}</style>

      {/* Topbar */}
      <nav style={{ background:"#fff", borderBottom:"1px solid #e4ede6", padding:"0 32px", height:64, display:"flex", alignItems:"center", justifyContent:"space-between", position:"sticky", top:0, zIndex:100 }}>
        <a href="/" style={{ display:"flex", alignItems:"center", gap:"8px", textDecoration:"none" }}>
          <div style={{ width:34, height:34, background:"#2d8a4e", borderRadius:"9px", display:"flex", alignItems:"center", justifyContent:"center", fontSize:"17px" }}>🍽️</div>
          <span style={{ fontFamily:"'Lora',serif", fontSize:"20px", fontWeight:700, color:"#1a2e1a" }}>DishDen</span>
        </a>
        <div style={{ display:"flex", alignItems:"center", gap:"12px" }}>
          {user && <span style={{ fontFamily:"'DM Sans',sans-serif", fontSize:"14px", color:"#4a6b4a" }}>Hi, {user.name.split(" ")[0]}!</span>}
          <div style={{ width:36, height:36, background:"#e8f5ec", border:"2px solid #2d8a4e", borderRadius:"50%", display:"flex", alignItems:"center", justifyContent:"center", fontFamily:"'DM Sans',sans-serif", fontSize:"12px", fontWeight:500, color:"#2d8a4e" }}>{initials}</div>
          <button onClick={handleLogout} style={{ background:"none", border:"1.5px solid #e4ede6", borderRadius:"8px", padding:"6px 14px", fontFamily:"'DM Sans',sans-serif", fontSize:"13px", color:"#6b8f6b", cursor:"pointer" }}>Log out</button>
        </div>
      </nav>

      {/* Hero search */}
      <div style={{ background:"linear-gradient(135deg,#1a2e1a 0%,#2d5a3d 100%)", padding:"44px 32px", position:"relative", overflow:"hidden" }}>
        <div style={{ position:"absolute", inset:0, backgroundImage:"radial-gradient(circle,rgba(255,255,255,0.04) 1px,transparent 1px)", backgroundSize:"32px 32px" }} />
        <div style={{ position:"absolute", width:300, height:300, background:"rgba(45,138,78,0.2)", borderRadius:"50%", filter:"blur(60px)", top:-80, right:40 }} />
        <div style={{ maxWidth:1200, margin:"0 auto", position:"relative", zIndex:1 }}>
          <h1 style={{ fontFamily:"'Lora',serif", fontSize:"30px", fontWeight:700, color:"#fff", marginBottom:"6px" }}>
            Discover great <em style={{ color:"#6dbb88" }}>dishes</em> near you
          </h1>
          <p style={{ fontFamily:"'DM Sans',sans-serif", fontSize:"14px", color:"#8fa88f", marginBottom:"22px" }}>
            {allRestaurants.length} restaurants · {allRestaurants.reduce((a,r)=>a+(r.dishes||[]).length,0)} dishes · Real ratings from real diners
          </p>
          <div style={{ position:"relative", maxWidth:540 }}>
            <span style={{ position:"absolute", left:"16px", top:"50%", transform:"translateY(-50%)", fontSize:"17px" }}>🔍</span>
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search restaurants, dishes, cuisines…"
              style={{ width:"100%", padding:"15px 16px 15px 46px", border:"2px solid rgba(255,255,255,0.15)", borderRadius:"14px", fontFamily:"'DM Sans',sans-serif", fontSize:"15px", background:"rgba(255,255,255,0.1)", color:"#fff", outline:"none", backdropFilter:"blur(6px)" }}
              onFocus={e => e.target.style.borderColor="#2d8a4e"}
              onBlur={e => e.target.style.borderColor="rgba(255,255,255,0.15)"} />
          </div>
        </div>
      </div>

      {/* Filter bar */}
      <div style={{ background:"#fff", borderBottom:"1px solid #e4ede6", padding:"12px 32px" }}>
        <div style={{ maxWidth:1200, margin:"0 auto", display:"flex", alignItems:"center", justifyContent:"space-between", gap:"16px", flexWrap:"wrap" }}>
          <div style={{ display:"flex", gap:"8px", overflowX:"auto", paddingBottom:"2px" }}>
            {CUISINES.map(c => <button key={c} className={`cuisine-tab ${cuisine===c?"active":""}`} onClick={() => setCuisine(c)}>{c}</button>)}
          </div>
          <div style={{ display:"flex", gap:"8px", flexShrink:0, alignItems:"center" }}>
            <span style={{ fontFamily:"'DM Sans',sans-serif", fontSize:"13px", color:"#9ab89a" }}>Sort:</span>
            <button className={`sort-btn ${sortBy==="rating"?"active":""}`}  onClick={() => setSortBy("rating")}>Top Rated</button>
            <button className={`sort-btn ${sortBy==="reviews"?"active":""}`} onClick={() => setSortBy("reviews")}>Most Reviewed</button>
          </div>
        </div>
      </div>

      {/* Grid */}
      <div style={{ maxWidth:1200, margin:"0 auto", padding:"32px" }}>
        {loading ? (
          <div style={{ textAlign:"center", padding:"80px 20px" }}>
            <div className="spinner-sm" style={{ marginBottom:"16px" }} />
            <p style={{ fontFamily:"'DM Sans',sans-serif", fontSize:"14px", color:"#6b8f6b" }}>Loading restaurants…</p>
          </div>
        ) : fetchError ? (
          <div style={{ textAlign:"center", padding:"80px 20px" }}>
            <div style={{ fontSize:"40px", marginBottom:"16px" }}>⚠️</div>
            <h3 style={{ fontFamily:"'Lora',serif", fontSize:"20px", color:"#1a2e1a", marginBottom:"8px" }}>Backend not connected</h3>
            <p style={{ fontFamily:"'DM Sans',sans-serif", fontSize:"14px", color:"#6b8f6b", marginBottom:"16px" }}>{fetchError}</p>
            <button onClick={fetchRestaurants} style={{ padding:"10px 24px", background:"#2d8a4e", color:"#fff", border:"none", borderRadius:"10px", fontFamily:"'DM Sans',sans-serif", fontSize:"14px", cursor:"pointer" }}>Retry</button>
          </div>
        ) : allRestaurants.length === 0 ? (
          <div style={{ textAlign:"center", padding:"80px 20px" }}>
            <div style={{ fontSize:"48px", marginBottom:"16px" }}>🔍</div>
            <h3 style={{ fontFamily:"'Lora',serif", fontSize:"22px", color:"#1a2e1a", marginBottom:"8px" }}>No restaurants found</h3>
            <p style={{ fontFamily:"'DM Sans',sans-serif", fontSize:"15px", color:"#6b8f6b" }}>Try a different search or cuisine filter.</p>
          </div>
        ) : (
          <>
            <div style={{ fontFamily:"'DM Sans',sans-serif", fontSize:"14px", color:"#9ab89a", marginBottom:"20px" }}>
              Showing <strong style={{ color:"#1a2e1a" }}>{allRestaurants.length}</strong> restaurants
            </div>
            <div className="dash-grid" style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:"24px" }}>
              {allRestaurants.map((r, i) => (
                <div key={r.id} className="card-anim" style={{ animationDelay:`${i*55}ms` }}>
                  <RestaurantCard r={r} onClick={setSelectedRestaurant} />
                </div>
              ))}
            </div>
          </>
        )}
      </div>

      {/* Side panel */}
      {selectedRestaurant && (
        <>
          <div onClick={() => setSelectedRestaurant(null)} style={{ position:"fixed", inset:0, background:"rgba(26,46,26,0.4)", zIndex:199 }} />
          <RestaurantPanel r={selectedRestaurant} onClose={() => setSelectedRestaurant(null)} onDishClick={d => setSelectedDish({ dish:d, restaurant:selectedRestaurant })} />
        </>
      )}

      {/* Dish modal */}
      {selectedDish && (
        <DishModal dish={selectedDish.dish} restaurant={selectedDish.restaurant} currentUser={user} onClose={() => setSelectedDish(null)} />
      )}

      {/* AI Bot */}
      <AIBot restaurantData={allRestaurants} />
    </div>
  );
}
