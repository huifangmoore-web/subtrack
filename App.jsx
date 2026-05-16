import { useState, useMemo } from "react";

const CATEGORIES = ["All", "Entertainment", "Productivity", "Health", "Learning", "Cloud", "Other"];

const CANCEL_LINKS = {
  "Netflix": "https://www.netflix.com/cancelplan",
  "Spotify": "https://www.spotify.com/account/subscription/cancel",
  "Adobe": "https://account.adobe.com/plans",
  "ChatGPT Plus": "https://chat.openai.com/account/billing",
  "YouTube Premium": "https://www.youtube.com/paid_memberships",
  "Apple TV+": "https://support.apple.com/billing",
  "Hulu": "https://secure.hulu.com/account/cancel",
  "Amazon Prime": "https://www.amazon.com/gp/help/customer/display.html?nodeId=G9DSDLGFKCKUDHCX",
  "Notion": "https://www.notion.so/profile/billing",
  "Canva Pro": "https://www.canva.com/account/billing",
};

const INIT_SUBS = [
  { id: 1, name: "Netflix", category: "Entertainment", price: 15.99, cycle: "mo", lastUsed: 3, currency: "$", active: true, color: "#E50914" },
  { id: 2, name: "Spotify", category: "Entertainment", price: 9.99, cycle: "mo", lastUsed: 1, currency: "$", active: true, color: "#1DB954" },
  { id: 3, name: "Adobe", category: "Productivity", price: 54.99, cycle: "mo", lastUsed: 45, currency: "$", active: true, color: "#FF0000" },
  { id: 4, name: "ChatGPT Plus", category: "Productivity", price: 20, cycle: "mo", lastUsed: 2, currency: "$", active: true, color: "#10A37F" },
  { id: 5, name: "YouTube Premium", category: "Entertainment", price: 13.99, cycle: "mo", lastUsed: 60, currency: "$", active: true, color: "#FF0000" },
  { id: 6, name: "Apple TV+", category: "Entertainment", price: 9.99, cycle: "mo", lastUsed: 90, currency: "$", active: true, color: "#555" },
  { id: 7, name: "Notion", category: "Productivity", price: 8, cycle: "mo", lastUsed: 7, currency: "$", active: true, color: "#000" },
  { id: 8, name: "Canva Pro", category: "Productivity", price: 12.99, cycle: "mo", lastUsed: 30, currency: "$", active: true, color: "#00C4CC" },
];

function isZombie(sub) {
  return sub.lastUsed > 30;
}

function cycleToMonthly(price, cycle) {
  if (cycle === "yr") return price / 12;
  if (cycle === "wk") return price * 4.33;
  return price;
}

function ZombieTag() {
  return (
    <span style={{
      background: "#FEF3C7", color: "#92400E",
      fontSize: 10, fontWeight: 700, padding: "2px 8px",
      borderRadius: 99, letterSpacing: 0.4,
      border: "1px solid #FDE68A", textTransform: "uppercase"
    }}>Zombie</span>
  );
}

function CycleTag({ cycle }) {
  const map = { mo: ["Monthly", "#E8F4FD", "#1E6FA7"], yr: ["Yearly", "#E8FDF5", "#0C6B4A"], wk: ["Weekly", "#FDF3E8", "#92400E"] };
  const [label, bg, fg] = map[cycle] || ["–", "#F0F0F0", "#555"];
  return (
    <span style={{
      background: bg, color: fg,
      fontSize: 10, fontWeight: 700, padding: "2px 8px",
      borderRadius: 99, border: `1px solid ${fg}22`, textTransform: "uppercase", letterSpacing: 0.4
    }}>{label}</span>
  );
}

function AddModal({ onClose, onAdd }) {
  const [form, setForm] = useState({ name: "", category: "Other", price: "", cycle: "mo", lastUsed: 1, currency: "$" });
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  return (
    <div style={{
      position: "fixed", inset: 0, background: "rgba(0,0,0,0.55)",
      display: "flex", alignItems: "center", justifyContent: "center", zIndex: 999
    }} onClick={onClose}>
      <div onClick={e => e.stopPropagation()} style={{
        background: "#fff", borderRadius: 20, padding: "28px 32px",
        width: 400, boxShadow: "0 24px 60px rgba(0,0,0,0.18)"
      }}>
        <h3 style={{ margin: "0 0 20px", fontSize: 18, fontWeight: 700, color: "#111" }}>Add Subscription</h3>
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <div>
            <label style={{ fontSize: 11, color: "#888", fontWeight: 700, letterSpacing: 0.8, textTransform: "uppercase" }}>Service Name</label>
            <input value={form.name} onChange={e => set("name", e.target.value)}
              placeholder="e.g. Netflix" style={{ width: "100%", marginTop: 6, padding: "10px 14px", borderRadius: 10, border: "1.5px solid #E5E7EB", fontSize: 14, boxSizing: "border-box", outline: "none", fontFamily: "inherit" }} />
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
            <div>
              <label style={{ fontSize: 11, color: "#888", fontWeight: 700, letterSpacing: 0.8, textTransform: "uppercase" }}>Amount</label>
              <input type="number" value={form.price} onChange={e => set("price", e.target.value)}
                placeholder="0.00" style={{ width: "100%", marginTop: 6, padding: "10px 14px", borderRadius: 10, border: "1.5px solid #E5E7EB", fontSize: 14, boxSizing: "border-box", outline: "none", fontFamily: "inherit" }} />
            </div>
            <div>
              <label style={{ fontSize: 11, color: "#888", fontWeight: 700, letterSpacing: 0.8, textTransform: "uppercase" }}>Billing Cycle</label>
              <select value={form.cycle} onChange={e => set("cycle", e.target.value)}
                style={{ width: "100%", marginTop: 6, padding: "10px 14px", borderRadius: 10, border: "1.5px solid #E5E7EB", fontSize: 14, boxSizing: "border-box", fontFamily: "inherit" }}>
                <option value="mo">Monthly</option>
                <option value="yr">Yearly</option>
                <option value="wk">Weekly</option>
              </select>
            </div>
          </div>
          <div>
            <label style={{ fontSize: 11, color: "#888", fontWeight: 700, letterSpacing: 0.8, textTransform: "uppercase" }}>Category</label>
            <select value={form.category} onChange={e => set("category", e.target.value)}
              style={{ width: "100%", marginTop: 6, padding: "10px 14px", borderRadius: 10, border: "1.5px solid #E5E7EB", fontSize: 14, boxSizing: "border-box", fontFamily: "inherit" }}>
              {CATEGORIES.slice(1).map(c => <option key={c}>{c}</option>)}
            </select>
          </div>
          <div>
            <label style={{ fontSize: 11, color: "#888", fontWeight: 700, letterSpacing: 0.8, textTransform: "uppercase" }}>Days Since Last Use</label>
            <input type="number" value={form.lastUsed} onChange={e => set("lastUsed", Number(e.target.value))}
              style={{ width: "100%", marginTop: 6, padding: "10px 14px", borderRadius: 10, border: "1.5px solid #E5E7EB", fontSize: 14, boxSizing: "border-box", outline: "none", fontFamily: "inherit" }} />
          </div>
        </div>
        <div style={{ display: "flex", gap: 10, marginTop: 24 }}>
          <button onClick={onClose} style={{ flex: 1, padding: "12px", borderRadius: 12, border: "1.5px solid #E5E7EB", background: "transparent", fontSize: 14, color: "#555", cursor: "pointer", fontWeight: 600, fontFamily: "inherit" }}>Discard</button>
          <button onClick={() => {
            if (!form.name || !form.price) return;
            onAdd({ ...form, id: Date.now(), price: Number(form.price), active: true, currency: "$", color: "#6366F1" });
            onClose();
          }} style={{ flex: 1, padding: "12px", borderRadius: 12, border: "none", background: "#111", color: "#fff", fontSize: 14, fontWeight: 700, cursor: "pointer", fontFamily: "inherit" }}>
            Add Subscription
          </button>
        </div>
      </div>
    </div>
  );
}

function SubCard({ sub, onDelete }) {
  const zombie = isZombie(sub);
  const monthlyEq = cycleToMonthly(sub.price, sub.cycle);

  return (
    <div style={{
      background: zombie ? "#FFFBEB" : "#fff",
      border: `1.5px solid ${zombie ? "#FDE68A" : "#F0F0F0"}`,
      borderRadius: 16, padding: "16px 20px",
      display: "flex", alignItems: "center", gap: 16,
      transition: "box-shadow 0.2s",
    }}
      onMouseEnter={e => e.currentTarget.style.boxShadow = "0 4px 20px rgba(0,0,0,0.08)"}
      onMouseLeave={e => e.currentTarget.style.boxShadow = "none"}
    >
      <div style={{
        width: 44, height: 44, borderRadius: 12,
        background: sub.color + "18", display: "flex", alignItems: "center", justifyContent: "center",
        fontSize: 18, fontWeight: 800, color: sub.color, flexShrink: 0,
        border: `1px solid ${sub.color}22`
      }}>
        {sub.name.slice(0, 1)}
      </div>

      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 7, flexWrap: "wrap" }}>
          <span style={{ fontWeight: 700, fontSize: 15, color: "#111" }}>{sub.name}</span>
          {zombie && <ZombieTag />}
          <CycleTag cycle={sub.cycle} />
        </div>
        <div style={{ fontSize: 12, color: "#999", marginTop: 3 }}>
          {sub.category} ·{" "}
          <span style={{ color: zombie ? "#D97706" : "#999" }}>
            {sub.lastUsed === 0 ? "Used today" : `${sub.lastUsed}d since last use`}
          </span>
          {sub.cycle !== "mo" && (
            <span> · ~{sub.currency}{monthlyEq.toFixed(2)}/mo</span>
          )}
        </div>
      </div>

      <div style={{ textAlign: "right", flexShrink: 0 }}>
        <div style={{ fontWeight: 800, fontSize: 18, color: zombie ? "#D97706" : "#111" }}>
          {sub.currency}{sub.price.toFixed(2)}
        </div>
        <div style={{ fontSize: 11, color: "#aaa" }}>/{sub.cycle}</div>
      </div>

      <div style={{ display: "flex", gap: 8, flexShrink: 0 }}>
        {CANCEL_LINKS[sub.name] && (
          <a href={CANCEL_LINKS[sub.name]} target="_blank" rel="noreferrer"
            style={{
              padding: "7px 14px", borderRadius: 10, fontSize: 12, fontWeight: 700,
              background: zombie ? "#FEF3C7" : "#F3F4F6",
              color: zombie ? "#92400E" : "#555",
              textDecoration: "none",
              border: zombie ? "1px solid #FDE68A" : "1px solid #E5E7EB",
              whiteSpace: "nowrap"
            }}>
            Cancel →
          </a>
        )}
        <button onClick={() => onDelete(sub.id)} style={{
          width: 34, height: 34, borderRadius: 10, border: "1px solid #F0F0F0",
          background: "transparent", cursor: "pointer", color: "#ccc", fontSize: 20,
          display: "flex", alignItems: "center", justifyContent: "center", lineHeight: 1
        }} title="Remove">×</button>
      </div>
    </div>
  );
}

export default function App() {
  const [subs, setSubs] = useState(INIT_SUBS);
  const [filter, setFilter] = useState("All");
  const [catFilter, setCatFilter] = useState("All");
  const [showAdd, setShowAdd] = useState(false);
  const [sortBy, setSortBy] = useState("price");

  const zombies = subs.filter(isZombie);
  const monthly = subs.reduce((s, sub) => s + cycleToMonthly(sub.price, sub.cycle), 0);
  const zombieWaste = zombies.reduce((s, sub) => s + cycleToMonthly(sub.price, sub.cycle), 0);

  const filtered = useMemo(() => {
    let list = subs;
    if (filter === "Zombies") list = list.filter(isZombie);
    else if (filter === "Active") list = list.filter(s => !isZombie(s));
    if (catFilter !== "All") list = list.filter(s => s.category === catFilter);
    if (sortBy === "price") list = [...list].sort((a, b) => cycleToMonthly(b.price, b.cycle) - cycleToMonthly(a.price, a.cycle));
    else if (sortBy === "zombie") list = [...list].sort((a, b) => b.lastUsed - a.lastUsed);
    else list = [...list].sort((a, b) => a.name.localeCompare(b.name));
    return list;
  }, [subs, filter, catFilter, sortBy]);

  return (
    <div style={{ fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif", minHeight: "100vh", background: "#F7F8FC", paddingBottom: 48 }}>
      {showAdd && <AddModal onClose={() => setShowAdd(false)} onAdd={sub => setSubs(s => [sub, ...s])} />}

      {/* Header */}
      <div style={{ background: "#111", padding: "28px 32px 88px" }}>
        <div style={{ maxWidth: 720, margin: "0 auto" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 16 }}>
            <div>
              <div style={{ fontSize: 10, color: "#555", fontWeight: 700, letterSpacing: 2.5, textTransform: "uppercase" }}>SubTrack</div>
              <h1 style={{ margin: "6px 0 6px", fontSize: 26, fontWeight: 800, color: "#fff", letterSpacing: -0.5 }}>Subscription Manager</h1>
              <p style={{ margin: 0, fontSize: 13, color: "#666" }}>Stop bleeding money on forgotten subscriptions.</p>
            </div>
            <button onClick={() => setShowAdd(true)} style={{
              background: "#fff", color: "#111", border: "none", borderRadius: 14,
              padding: "12px 22px", fontWeight: 700, fontSize: 13, cursor: "pointer",
              flexShrink: 0, fontFamily: "inherit"
            }}>+ Add</button>
          </div>

          {/* Stat Cards */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 14, marginTop: 28 }}>
            {[
              { label: "Monthly Spend", value: `$${monthly.toFixed(2)}`, sub: `$${(monthly * 12).toFixed(0)} per year`, accent: false },
              { label: "Subscriptions", value: `${subs.length}`, sub: `${zombies.length} zombie${zombies.length !== 1 ? "s" : ""} detected`, accent: false },
              { label: "💸 Monthly Waste", value: `$${zombieWaste.toFixed(2)}`, sub: "you could save today", accent: true },
            ].map(card => (
              <div key={card.label} style={{
                background: card.accent ? "#FEF3C7" : "rgba(255,255,255,0.07)",
                border: card.accent ? "1.5px solid #FDE68A" : "1.5px solid rgba(255,255,255,0.1)",
                borderRadius: 16, padding: "18px 20px"
              }}>
                <div style={{ fontSize: 10, color: card.accent ? "#92400E" : "#666", fontWeight: 700, letterSpacing: 0.8, textTransform: "uppercase" }}>{card.label}</div>
                <div style={{ fontSize: 26, fontWeight: 800, color: card.accent ? "#D97706" : "#fff", margin: "6px 0 4px", letterSpacing: -0.5 }}>{card.value}</div>
                <div style={{ fontSize: 12, color: card.accent ? "#B45309" : "#555" }}>{card.sub}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Main Panel */}
      <div style={{ maxWidth: 720, margin: "-52px auto 0", padding: "0 16px" }}>
        <div style={{ background: "#fff", borderRadius: 22, padding: "22px 24px", boxShadow: "0 8px 48px rgba(0,0,0,0.09)" }}>

          {/* Filter Row */}
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 10, marginBottom: 16 }}>
            <div style={{ display: "flex", gap: 6 }}>
              {["All", "Active", "Zombies"].map(f => (
                <button key={f} onClick={() => setFilter(f)} style={{
                  padding: "7px 16px", borderRadius: 99, fontSize: 13, fontWeight: 600, cursor: "pointer",
                  border: filter === f ? "none" : "1.5px solid #E5E7EB",
                  background: filter === f ? (f === "Zombies" ? "#FEF3C7" : "#111") : "transparent",
                  color: filter === f ? (f === "Zombies" ? "#92400E" : "#fff") : "#888",
                  fontFamily: "inherit"
                }}>
                  {f === "Zombies" ? "🧟 Zombies" : f}
                </button>
              ))}
            </div>
            <select value={sortBy} onChange={e => setSortBy(e.target.value)} style={{
              padding: "7px 14px", borderRadius: 10, border: "1.5px solid #E5E7EB",
              fontSize: 13, background: "#fff", color: "#555", cursor: "pointer", fontFamily: "inherit"
            }}>
              <option value="price">Sort by price</option>
              <option value="zombie">Sort by idle time</option>
              <option value="name">Sort by name</option>
            </select>
          </div>

          {/* Category Chips */}
          <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 20 }}>
            {CATEGORIES.map(c => (
              <button key={c} onClick={() => setCatFilter(c)} style={{
                padding: "5px 13px", borderRadius: 99, fontSize: 12, fontWeight: 600, cursor: "pointer",
                border: catFilter === c ? "none" : "1px solid #E5E7EB",
                background: catFilter === c ? "#6366F1" : "transparent",
                color: catFilter === c ? "#fff" : "#999",
                fontFamily: "inherit"
              }}>{c}</button>
            ))}
          </div>

          {/* List */}
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {filtered.length === 0 && (
              <div style={{ textAlign: "center", padding: "40px 0", color: "#ccc", fontSize: 14 }}>No subscriptions found.</div>
            )}
            {filtered.map(sub => (
              <SubCard key={sub.id} sub={sub} onDelete={id => setSubs(s => s.filter(x => x.id !== id))} />
            ))}
          </div>

          {/* Zombie Alert Banner */}
          {zombies.length > 0 && filter !== "Zombies" && (
            <div onClick={() => setFilter("Zombies")} style={{
              marginTop: 20, padding: "14px 20px", borderRadius: 14,
              background: "#FFFBEB", border: "1.5px solid #FDE68A",
              display: "flex", alignItems: "center", justifyContent: "space-between",
              cursor: "pointer"
            }}>
              <div>
                <span style={{ fontWeight: 700, color: "#92400E", fontSize: 14 }}>
                  🧟 {zombies.length} zombie subscription{zombies.length !== 1 ? "s" : ""} draining your wallet
                </span>
                <span style={{ color: "#B45309", fontSize: 13, marginLeft: 8 }}>
                  ${zombieWaste.toFixed(2)}/mo wasted
                </span>
              </div>
              <span style={{ color: "#D97706", fontSize: 13, fontWeight: 700, whiteSpace: "nowrap" }}>Clean up →</span>
            </div>
          )}
        </div>

        <div style={{ textAlign: "center", marginTop: 20, fontSize: 11, color: "#ccc", letterSpacing: 0.3 }}>
          All data stored locally · Private by design · Delete anytime
        </div>
      </div>
    </div>
  );
}
