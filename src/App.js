import { useState, useEffect, useRef, useCallback } from "react";

// ============================================================
// DESIGN SYSTEM TOKENS
// ============================================================
const tokens = {
  primary: "#0B3633",
  primaryHover: "#094a45",
  primaryLight: "#E8F5F2",
  bg: "#F7FBFA",
  surface: "#FFFFFF",
  border: "#D4DDD9",
  borderFocus: "#0B3633",
  heading: "#0B3633",
  text: "#353535",
  muted: "#7A8A85",
  success: "#1B7D3A",
  successBg: "#E8F5E9",
  warning: "#C67A0E",
  warningBg: "#FFF3E0",
  danger: "#C0392B",
  dangerBg: "#FFF5F5",
  radiusSm: "6px",
  radiusMd: "10px",
  radiusLg: "14px",
  shadowSm: "0 1px 3px rgba(11,54,51,0.06)",
  shadowMd: "0 4px 12px rgba(11,54,51,0.08)",
  shadowLg: "0 8px 24px rgba(11,54,51,0.12)",
  font: "'Plus Jakarta Sans', 'Segoe UI', system-ui, sans-serif",
  mono: "'JetBrains Mono', 'IBM Plex Mono', 'Courier New', monospace",
};

// ============================================================
// ICONS (inline SVG components)
// ============================================================
const Icon = ({ name, size = 20, color = "currentColor" }) => {
  const icons = {
    logo: <><circle cx="12" cy="12" r="10" fill={tokens.primary} /><text x="12" y="16" textAnchor="middle" fill="white" fontSize="12" fontWeight="700" fontFamily={tokens.font}>S</text></>,
    dashboard: <><rect x="3" y="3" width="7" height="7" rx="1.5" /><rect x="14" y="3" width="7" height="7" rx="1.5" /><rect x="3" y="14" width="7" height="7" rx="1.5" /><rect x="14" y="14" width="7" height="7" rx="1.5" /></>,
    plus: <><line x1="12" y1="5" x2="12" y2="19" strokeWidth="2" strokeLinecap="round" /><line x1="5" y1="12" x2="19" y2="12" strokeWidth="2" strokeLinecap="round" /></>,
    list: <><line x1="8" y1="6" x2="21" y2="6" strokeWidth="2" strokeLinecap="round" /><line x1="8" y1="12" x2="21" y2="12" strokeWidth="2" strokeLinecap="round" /><line x1="8" y1="18" x2="21" y2="18" strokeWidth="2" strokeLinecap="round" /><circle cx="4" cy="6" r="1.5" fill="currentColor" /><circle cx="4" cy="12" r="1.5" fill="currentColor" /><circle cx="4" cy="18" r="1.5" fill="currentColor" /></>,
    users: <><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></>,
    search: <><circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" strokeWidth="2" strokeLinecap="round" /></>,
    edit: <><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" /><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" /></>,
    printer: <><polyline points="6 9 6 2 18 2 18 9" /><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" /><rect x="6" y="14" width="12" height="8" /></>,
    back: <><line x1="19" y1="12" x2="5" y2="12" strokeWidth="2" strokeLinecap="round" /><polyline points="12 19 5 12 12 5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></>,
    logout: <><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" /><polyline points="16 17 21 12 16 7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /><line x1="21" y1="12" x2="9" y2="12" strokeWidth="2" strokeLinecap="round" /></>,
    help: <><circle cx="12" cy="12" r="10" /><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" /><circle cx="12" cy="17" r="0.5" fill="currentColor" /></>,
    check: <><polyline points="20 6 9 17 4 12" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" /></>,
    x: <><line x1="18" y1="6" x2="6" y2="18" strokeWidth="2" strokeLinecap="round" /><line x1="6" y1="6" x2="18" y2="18" strokeWidth="2" strokeLinecap="round" /></>,
    eye: <><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" /><circle cx="12" cy="12" r="3" /></>,
    eyeOff: <><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94" /><path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19" /><line x1="1" y1="1" x2="23" y2="23" strokeWidth="2" strokeLinecap="round" /></>,
    vendor: <><rect x="2" y="7" width="20" height="14" rx="2" /><path d="M16 7V5a4 4 0 0 0-8 0v2" /><line x1="12" y1="12" x2="12" y2="16" strokeWidth="2" strokeLinecap="round" /></>,
    customer: <><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" /></>,
    trend: <><polyline points="23 6 13.5 15.5 8.5 10.5 1 18" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /><polyline points="17 6 23 6 23 12" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></>,
    rupee: <><text x="12" y="17" textAnchor="middle" fill="currentColor" fontSize="16" fontWeight="700" fontFamily={tokens.mono}>₨</text></>,
    settings: <><circle cx="12" cy="12" r="3" /><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" /></>,
    calendar: <><rect x="3" y="4" width="18" height="18" rx="2" ry="2" /><line x1="16" y1="2" x2="16" y2="6" strokeWidth="2" strokeLinecap="round" /><line x1="8" y1="2" x2="8" y2="6" strokeWidth="2" strokeLinecap="round" /><line x1="3" y1="10" x2="21" y2="10" /></>,
    filter: <><polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" /></>,
    chevDown: <><polyline points="6 9 12 15 18 9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></>,
    arrowRight: <><line x1="5" y1="12" x2="19" y2="12" strokeWidth="2" strokeLinecap="round" /><polyline points="12 5 19 12 12 19" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></>,
    history: <><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></>,
  };
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}>
      {icons[name] || null}
    </svg>
  );
};

// ============================================================
// SAMPLE DATA
// ============================================================
const sampleVendors = [
  { id: "V-0042", vendor: "Ali Traders", product: "Blue PE Tarp 12ft", qty: 500, unit: "Meters", total: 120000, paid: 40000, date: "2026-04-03", method: "Bank Transfer", status: "partial", payments: [{ date: "2026-04-03", amount: 40000, method: "Bank Transfer", note: "Initial payment" }] },
  { id: "V-0041", vendor: "Karachi Manufacturing", product: "PVC Sheet Roll", qty: 200, unit: "Rolls", total: 34500, paid: 34500, date: "2026-04-01", method: "Cash", status: "paid", payments: [{ date: "2026-04-01", amount: 34500, method: "Cash", note: "Full payment" }] },
  { id: "V-0040", vendor: "Punjab Plastics Ltd", product: "HDPE Woven Sack", qty: 1000, unit: "Pieces", total: 45000, paid: 0, date: "2026-03-28", method: "-", status: "unpaid", payments: [] },
  { id: "V-0039", vendor: "Faisalabad Polymers", product: "Tarpaulin Canvas 18ft", qty: 300, unit: "Meters", total: 89000, paid: 50000, date: "2026-03-25", method: "Cheque", status: "partial", payments: [{ date: "2026-03-25", amount: 30000, method: "Cheque", note: "" }, { date: "2026-03-30", amount: 20000, method: "Cash", note: "Second installment" }] },
  { id: "V-0038", vendor: "Lahore Suppliers Co", product: "Nylon Rope 10mm", qty: 2000, unit: "Meters", total: 56000, paid: 56000, date: "2026-03-22", method: "Bank Transfer", status: "paid", payments: [{ date: "2026-03-22", amount: 56000, method: "Bank Transfer", note: "Full payment" }] },
  { id: "V-0037", vendor: "Ali Traders", product: "Green PE Tarp 15ft", qty: 800, unit: "Meters", total: 196000, paid: 100000, date: "2026-03-18", method: "Cash", status: "partial", payments: [{ date: "2026-03-18", amount: 60000, method: "Cash", note: "Advance" }, { date: "2026-03-28", amount: 40000, method: "Cash", note: "" }] },
  { id: "V-0036", vendor: "Multan Textiles", product: "Cotton Canvas", qty: 450, unit: "Meters", total: 67500, paid: 67500, date: "2026-03-15", method: "Bank Transfer", status: "paid", payments: [{ date: "2026-03-15", amount: 67500, method: "Bank Transfer", note: "" }] },
];

const sampleCustomers = [
  { id: "C-0028", vendor: "Shahid Construction", product: "Blue PE Tarp 12ft", qty: 1200, unit: "Meters", total: 312000, paid: 150000, date: "2026-04-02", method: "Cheque", status: "partial", payments: [{ date: "2026-04-02", amount: 150000, method: "Cheque", note: "First installment" }] },
  { id: "C-0027", vendor: "Army Welfare Store", product: "Tarpaulin Canvas 18ft", qty: 600, unit: "Meters", total: 198000, paid: 198000, date: "2026-03-30", method: "Bank Transfer", status: "paid", payments: [{ date: "2026-03-30", amount: 198000, method: "Bank Transfer", note: "Full cleared" }] },
  { id: "C-0026", vendor: "Peshawar Traders", product: "HDPE Woven Sack", qty: 5000, unit: "Pieces", total: 225000, paid: 0, date: "2026-03-28", method: "-", status: "unpaid", payments: [] },
  { id: "C-0025", vendor: "Islamabad Events Co", product: "Green PE Tarp 15ft", qty: 300, unit: "Meters", total: 78000, paid: 40000, date: "2026-03-25", method: "Cash", status: "partial", payments: [{ date: "2026-03-25", amount: 40000, method: "Cash", note: "" }] },
  { id: "C-0024", vendor: "Rawalpindi Municipal", product: "PVC Sheet Roll", qty: 150, unit: "Rolls", total: 58500, paid: 58500, date: "2026-03-20", method: "Bank Transfer", status: "paid", payments: [{ date: "2026-03-20", amount: 58500, method: "Bank Transfer", note: "" }] },
];

// ============================================================
// UTILITY FUNCTIONS
// ============================================================
const formatRupee = (n) => "₨ " + Number(n).toLocaleString("en-PK");
const formatDate = (d) => {
  const date = new Date(d);
  return date.toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "2-digit" });
};

const StatusBadge = ({ status }) => {
  const map = {
    paid: { bg: tokens.successBg, color: tokens.success, label: "Paid" },
    partial: { bg: tokens.warningBg, color: tokens.warning, label: "Partial" },
    unpaid: { bg: tokens.dangerBg, color: tokens.danger, label: "Unpaid" },
  };
  const s = map[status] || map.unpaid;
  return (
    <span style={{ display: "inline-flex", alignItems: "center", gap: 4, padding: "3px 10px", borderRadius: 99, background: s.bg, color: s.color, fontSize: 12, fontWeight: 600, letterSpacing: "0.02em" }}>
      {status === "paid" && "✓ "}{s.label}
    </span>
  );
};

// ============================================================
// TOAST NOTIFICATION
// ============================================================
const Toast = ({ message, type = "success", onClose }) => {
  useEffect(() => { const t = setTimeout(onClose, 3500); return () => clearTimeout(t); }, [onClose]);
  const colors = { success: tokens.success, warning: tokens.warning, error: tokens.danger };
  return (
    <div style={{ position: "fixed", top: 24, right: 24, zIndex: 9999, background: tokens.surface, borderLeft: `4px solid ${colors[type]}`, borderRadius: tokens.radiusMd, boxShadow: tokens.shadowLg, padding: "14px 20px", display: "flex", alignItems: "center", gap: 12, minWidth: 300, animation: "slideInRight 0.25s ease-out" }}>
      <Icon name="check" size={18} color={colors[type]} />
      <span style={{ fontSize: 14, color: tokens.text, flex: 1 }}>{message}</span>
      <button onClick={onClose} style={{ background: "none", border: "none", cursor: "pointer", padding: 2 }}><Icon name="x" size={16} color={tokens.muted} /></button>
    </div>
  );
};

// ============================================================
// SCREEN: LOGIN
// ============================================================
const LoginScreen = ({ onLogin }) => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = () => {
    setError("");
    if (!username || !password) { setError("Please enter both username and password"); return; }
    setLoading(true);
    setTimeout(() => {
      if (username === "admin" && password === "admin") { onLogin(); }
      else { setError("Invalid username or password"); setLoading(false); }
    }, 800);
  };

  return (
    <div style={{ minHeight: "100vh", background: tokens.bg, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", fontFamily: tokens.font }}>
      <div style={{ width: 400, background: tokens.surface, borderRadius: tokens.radiusLg, boxShadow: tokens.shadowLg, padding: "48px 40px 40px", animation: "fadeUp 0.5s ease-out" }}>
        {/* Logo */}
        <div style={{ textAlign: "center", marginBottom: 32 }}>
          <div style={{ width: 56, height: 56, borderRadius: "50%", background: tokens.primary, display: "inline-flex", alignItems: "center", justifyContent: "center", marginBottom: 16 }}>
            <span style={{ color: "white", fontSize: 24, fontWeight: 800, fontFamily: tokens.font }}>S</span>
          </div>
          <h1 style={{ fontSize: 22, fontWeight: 700, color: tokens.heading, margin: "0 0 4px", letterSpacing: "-0.02em" }}>Saif Tarpaal House</h1>
          <div style={{ width: 48, height: 2, background: tokens.primary, opacity: 0.3, margin: "12px auto 0", borderRadius: 1 }} />
        </div>

        {error && (
          <div style={{ background: tokens.dangerBg, borderLeft: `4px solid ${tokens.danger}`, borderRadius: tokens.radiusSm, padding: "10px 14px", marginBottom: 20, fontSize: 13, color: tokens.danger, display: "flex", alignItems: "center", gap: 8 }}>
            <Icon name="x" size={16} color={tokens.danger} /> {error}
          </div>
        )}

        <div style={{ marginBottom: 18 }}>
          <label style={{ display: "block", fontSize: 13, fontWeight: 500, color: tokens.text, marginBottom: 6, letterSpacing: "0.01em" }}>Username</label>
          <input value={username} onChange={e => setUsername(e.target.value)} placeholder="Enter username" onKeyDown={e => e.key === "Enter" && handleLogin()}
            style={{ width: "100%", height: 44, border: `1px solid ${tokens.border}`, borderRadius: tokens.radiusSm, padding: "0 16px", fontSize: 15, color: tokens.text, fontFamily: tokens.font, outline: "none", boxSizing: "border-box", transition: "border-color 0.15s, box-shadow 0.15s" }}
            onFocus={e => { e.target.style.borderColor = tokens.borderFocus; e.target.style.boxShadow = `0 0 0 3px rgba(11,54,51,0.08)`; }}
            onBlur={e => { e.target.style.borderColor = tokens.border; e.target.style.boxShadow = "none"; }}
          />
        </div>

        <div style={{ marginBottom: 24 }}>
          <label style={{ display: "block", fontSize: 13, fontWeight: 500, color: tokens.text, marginBottom: 6 }}>Password</label>
          <div style={{ position: "relative" }}>
            <input value={password} onChange={e => setPassword(e.target.value)} type={showPass ? "text" : "password"} placeholder="Enter password" onKeyDown={e => e.key === "Enter" && handleLogin()}
              style={{ width: "100%", height: 44, border: `1px solid ${tokens.border}`, borderRadius: tokens.radiusSm, padding: "0 44px 0 16px", fontSize: 15, color: tokens.text, fontFamily: tokens.font, outline: "none", boxSizing: "border-box", transition: "border-color 0.15s, box-shadow 0.15s" }}
              onFocus={e => { e.target.style.borderColor = tokens.borderFocus; e.target.style.boxShadow = `0 0 0 3px rgba(11,54,51,0.08)`; }}
              onBlur={e => { e.target.style.borderColor = tokens.border; e.target.style.boxShadow = "none"; }}
            />
            <button onClick={() => setShowPass(!showPass)} style={{ position: "absolute", right: 10, top: "50%", transform: "translateY(-50%)", background: "none", border: "none", cursor: "pointer", padding: 4, display: "flex" }}>
              <Icon name={showPass ? "eyeOff" : "eye"} size={18} color={tokens.muted} />
            </button>
          </div>
        </div>

        <button onClick={handleLogin} disabled={loading}
          style={{ width: "100%", height: 46, background: loading ? tokens.primaryHover : tokens.primary, color: "white", border: "none", borderRadius: tokens.radiusSm, fontSize: 15, fontWeight: 600, cursor: loading ? "wait" : "pointer", fontFamily: tokens.font, transition: "background 0.15s", letterSpacing: "0.01em" }}
          onMouseEnter={e => !loading && (e.target.style.background = tokens.primaryHover)}
          onMouseLeave={e => !loading && (e.target.style.background = tokens.primary)}>
          {loading ? "Signing in..." : "Log In"}
        </button>

        <p style={{ textAlign: "center", fontSize: 11, color: tokens.muted, marginTop: 32, marginBottom: 0, letterSpacing: "0.02em" }}>Use admin / admin to sign in</p>
      </div>
      <p style={{ fontSize: 12, color: tokens.muted, marginTop: 32, letterSpacing: "0.02em" }}>Powered by <span style={{ fontWeight: 600, color: tokens.primary }}>Nexordis</span></p>
    </div>
  );
};

// ============================================================
// HEADER BAR (shared)
// ============================================================
const Header = ({ showBack, onBack, onLogout, onHelp }) => (
  <header style={{ height: 64, background: tokens.surface, borderBottom: `1px solid ${tokens.border}`, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 28px", flexShrink: 0 }}>
    <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
      {showBack && (
        <button onClick={onBack} style={{ display: "flex", alignItems: "center", gap: 6, background: "none", border: "none", cursor: "pointer", color: tokens.primary, fontSize: 13, fontWeight: 600, fontFamily: tokens.font, padding: "6px 10px", borderRadius: tokens.radiusSm, transition: "background 0.15s" }}
          onMouseEnter={e => e.currentTarget.style.background = tokens.primaryLight} onMouseLeave={e => e.currentTarget.style.background = "transparent"}>
          <Icon name="back" size={16} color={tokens.primary} /> Back to Home
        </button>
      )}
      {!showBack && (
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 34, height: 34, borderRadius: "50%", background: tokens.primary, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <span style={{ color: "white", fontSize: 16, fontWeight: 800, fontFamily: tokens.font }}>S</span>
          </div>
          <span style={{ fontSize: 17, fontWeight: 700, color: tokens.heading, letterSpacing: "-0.01em" }}>Saif Tarpaal House</span>
        </div>
      )}
    </div>
    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
      <button onClick={onHelp} style={{ height: 36, padding: "0 14px", background: "transparent", border: `1px solid ${tokens.border}`, borderRadius: tokens.radiusSm, cursor: "pointer", display: "flex", alignItems: "center", gap: 6, fontSize: 13, fontWeight: 500, color: tokens.text, fontFamily: tokens.font, transition: "all 0.15s" }}
        onMouseEnter={e => { e.currentTarget.style.borderColor = tokens.primary; e.currentTarget.style.color = tokens.primary; }}
        onMouseLeave={e => { e.currentTarget.style.borderColor = tokens.border; e.currentTarget.style.color = tokens.text; }}>
        <Icon name="help" size={16} /> Help
      </button>
      <button onClick={onLogout} style={{ height: 36, padding: "0 14px", background: "transparent", border: `1px solid ${tokens.border}`, borderRadius: tokens.radiusSm, cursor: "pointer", display: "flex", alignItems: "center", gap: 6, fontSize: 13, fontWeight: 500, color: tokens.text, fontFamily: tokens.font, transition: "all 0.15s" }}
        onMouseEnter={e => { e.currentTarget.style.borderColor = tokens.danger; e.currentTarget.style.color = tokens.danger; }}
        onMouseLeave={e => { e.currentTarget.style.borderColor = tokens.border; e.currentTarget.style.color = tokens.text; }}>
        <Icon name="logout" size={16} /> Logout
      </button>
    </div>
  </header>
);

// ============================================================
// SCREEN: MAIN HUB
// ============================================================
const MainHub = ({ onNavigate, vendorData, customerData }) => {
  const totalPayable = vendorData.reduce((s, v) => s + (v.total - v.paid), 0);
  const totalReceivable = customerData.reduce((s, c) => s + (c.total - c.paid), 0);

  const QuickAction = ({ icon, label, onClick }) => {
    const [hovered, setHovered] = useState(false);
    return (
      <button onClick={onClick} onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}
        style={{ height: 52, padding: "0 20px", background: hovered ? tokens.primaryLight : "transparent", border: `1px solid ${hovered ? tokens.primary : tokens.border}`, borderRadius: tokens.radiusSm, cursor: "pointer", display: "flex", alignItems: "center", gap: 8, fontSize: 13, fontWeight: 600, color: hovered ? tokens.primary : tokens.text, fontFamily: tokens.font, transition: "all 0.2s", whiteSpace: "nowrap" }}>
        <Icon name={icon} size={18} color={hovered ? tokens.primary : tokens.muted} /> {label}
      </button>
    );
  };

  const NavTile = ({ icon, title, desc, onClick }) => {
    const [hovered, setHovered] = useState(false);
    return (
      <button onClick={onClick} onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}
        style={{ width: 340, padding: "36px 32px 32px", background: tokens.surface, border: `1.5px solid ${hovered ? tokens.primary : tokens.border}`, borderRadius: tokens.radiusLg, cursor: "pointer", textAlign: "center", transition: "all 0.25s", boxShadow: hovered ? tokens.shadowMd : tokens.shadowSm, transform: hovered ? "translateY(-3px)" : "none", fontFamily: tokens.font }}>
        <div style={{ width: 60, height: 60, borderRadius: "50%", background: hovered ? tokens.primary : tokens.primaryLight, display: "inline-flex", alignItems: "center", justifyContent: "center", transition: "all 0.25s", marginBottom: 20 }}>
          <Icon name={icon} size={26} color={hovered ? "white" : tokens.primary} />
        </div>
        <h2 style={{ fontSize: 20, fontWeight: 700, color: tokens.heading, margin: "0 0 8px", letterSpacing: "-0.01em" }}>{title}</h2>
        <p style={{ fontSize: 14, color: tokens.muted, margin: "0 0 20px", lineHeight: 1.5 }}>{desc}</p>
        <span style={{ fontSize: 14, fontWeight: 600, color: tokens.primary, display: "inline-flex", alignItems: "center", gap: 6 }}>
          Open <Icon name="arrowRight" size={16} color={tokens.primary} />
        </span>
      </button>
    );
  };

  return (
    <div style={{ flex: 1, overflow: "auto", padding: "40px 48px" }}>
      <div style={{ maxWidth: 900, margin: "0 auto" }}>
        {/* Welcome */}
        <div style={{ marginBottom: 36, animation: "fadeUp 0.4s ease-out" }}>
          <h1 style={{ fontSize: 26, fontWeight: 700, color: tokens.heading, margin: "0 0 4px", letterSpacing: "-0.02em" }}>Welcome back, Admin</h1>
          <p style={{ fontSize: 14, color: tokens.muted, margin: 0 }}>{new Date().toLocaleDateString("en-US", { weekday: "long", day: "numeric", month: "long", year: "numeric" })}</p>
        </div>

        {/* Quick Stats */}
        <div style={{ display: "flex", gap: 20, marginBottom: 40, animation: "fadeUp 0.45s ease-out" }}>
          {[{ label: "Total Payable to Vendors", amount: totalPayable, accent: tokens.warning },
            { label: "Total Receivable from Customers", amount: totalReceivable, accent: tokens.primary }
          ].map((s, i) => (
            <div key={i} style={{ flex: 1, background: tokens.surface, borderRadius: tokens.radiusLg, boxShadow: tokens.shadowSm, padding: "20px 24px", borderLeft: `4px solid ${s.accent}` }}>
              <p style={{ fontSize: 13, color: tokens.muted, margin: "0 0 8px", fontWeight: 500 }}>{s.label}</p>
              <p style={{ fontSize: 26, fontWeight: 700, color: tokens.heading, margin: 0, fontFamily: tokens.mono, letterSpacing: "-0.02em" }}>{formatRupee(s.amount)}</p>
            </div>
          ))}
        </div>

        {/* Main Nav Tiles */}
        <div style={{ display: "flex", gap: 24, justifyContent: "center", marginBottom: 48, animation: "fadeUp 0.5s ease-out" }}>
          <NavTile icon="vendor" title="Vendor Management" desc="Manage purchases, vendor payments & outstanding balances" onClick={() => onNavigate("vendor")} />
          <NavTile icon="customer" title="Customer Management" desc="Manage sales, customer payments & outstanding balances" onClick={() => onNavigate("customer")} />
        </div>

        {/* Quick Actions */}
        <div style={{ animation: "fadeUp 0.55s ease-out" }}>
          <h3 style={{ fontSize: 14, fontWeight: 600, color: tokens.muted, margin: "0 0 14px", letterSpacing: "0.04em", textTransform: "uppercase" }}>Quick Actions</h3>
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
            <QuickAction icon="plus" label="+ New Purchase" onClick={() => onNavigate("vendor", "new")} />
            <QuickAction icon="plus" label="+ New Sale" onClick={() => onNavigate("customer", "new")} />
            <QuickAction icon="search" label="Search Invoice" onClick={() => onNavigate("search")} />
            <QuickAction icon="settings" label="App Settings" onClick={() => {}} />
          </div>
        </div>
      </div>
    </div>
  );
};

// ============================================================
// SIDEBAR (shared between vendor/customer)
// ============================================================
const Sidebar = ({ type, activeView, onViewChange }) => {
  const isVendor = type === "vendor";
  const items = [
    { key: "dashboard", icon: "dashboard", label: "Dashboard" },
    { key: "new", icon: "plus", label: isVendor ? "New Entry" : "New Sale" },
    { key: "records", icon: "list", label: "Records" },
    { key: "directory", icon: "users", label: isVendor ? "Vendors" : "Customers" },
  ];

  return (
    <aside style={{ width: 240, background: tokens.surface, borderRight: `1px solid ${tokens.border}`, display: "flex", flexDirection: "column", flexShrink: 0, paddingTop: 28 }}>
      <div style={{ padding: "0 20px 20px", borderBottom: `1px solid ${tokens.border}`, marginBottom: 8 }}>
        <span style={{ fontSize: 11, fontWeight: 700, color: tokens.muted, letterSpacing: "0.08em", textTransform: "uppercase" }}>
          {isVendor ? "Vendor Management" : "Customer Management"}
        </span>
      </div>
      <nav style={{ padding: "8px 12px", flex: 1 }}>
        {items.map(item => {
          const active = activeView === item.key;
          return (
            <button key={item.key} onClick={() => onViewChange(item.key)}
              style={{ width: "100%", height: 42, display: "flex", alignItems: "center", gap: 10, padding: "0 14px", background: active ? tokens.primaryLight : "transparent", border: "none", borderRadius: tokens.radiusSm, cursor: "pointer", marginBottom: 4, transition: "all 0.15s", fontFamily: tokens.font, borderLeft: active ? `3px solid ${tokens.primary}` : "3px solid transparent" }}
              onMouseEnter={e => !active && (e.currentTarget.style.background = "#f0f5f4")}
              onMouseLeave={e => !active && (e.currentTarget.style.background = "transparent")}>
              <Icon name={item.icon} size={18} color={active ? tokens.primary : tokens.muted} />
              <span style={{ fontSize: 14, fontWeight: active ? 600 : 500, color: active ? tokens.primary : tokens.text }}>{item.label}</span>
            </button>
          );
        })}
      </nav>
    </aside>
  );
};

// ============================================================
// DASHBOARD VIEW
// ============================================================
const DashboardView = ({ data, type }) => {
  const isVendor = type === "vendor";
  const totalAmount = data.reduce((s, d) => s + d.total, 0);
  const totalPaid = data.reduce((s, d) => s + d.paid, 0);
  const totalOutstanding = totalAmount - totalPaid;
  const activeCount = [...new Set(data.map(d => d.vendor))].length;

  const stats = [
    { label: isVendor ? "Total Purchases" : "Total Sales", value: formatRupee(totalAmount), accent: tokens.primary },
    { label: "Total Paid", value: formatRupee(totalPaid), accent: tokens.success },
    { label: isVendor ? "Total Outstanding" : "Total Receivable", value: formatRupee(totalOutstanding), accent: tokens.warning },
    { label: isVendor ? "Active Vendors" : "Active Customers", value: activeCount.toString(), accent: tokens.primary },
  ];

  const topByOutstanding = Object.entries(data.reduce((acc, d) => { acc[d.vendor] = (acc[d.vendor] || 0) + (d.total - d.paid); return acc; }, {}))
    .filter(([, v]) => v > 0).sort((a, b) => b[1] - a[1]).slice(0, 5);
  const maxOutstanding = topByOutstanding[0]?.[1] || 1;

  return (
    <div style={{ padding: "32px 36px", overflow: "auto", flex: 1 }}>
      <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", marginBottom: 28 }}>
        <h1 style={{ fontSize: 24, fontWeight: 700, color: tokens.heading, margin: 0, letterSpacing: "-0.02em" }}>
          {isVendor ? "Vendor" : "Customer"} Dashboard
        </h1>
      </div>

      {/* Stat Cards */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 18, marginBottom: 28, animation: "fadeUp 0.35s ease-out" }}>
        {stats.map((s, i) => (
          <div key={i} style={{ background: tokens.surface, borderRadius: tokens.radiusMd, boxShadow: tokens.shadowSm, padding: "20px 22px", borderTop: `3px solid ${s.accent}` }}>
            <p style={{ fontSize: 12, color: tokens.muted, margin: "0 0 10px", fontWeight: 500, letterSpacing: "0.02em" }}>{s.label}</p>
            <p style={{ fontSize: 22, fontWeight: 700, color: tokens.heading, margin: 0, fontFamily: s.label.includes("Active") ? tokens.font : tokens.mono, letterSpacing: "-0.01em" }}>{s.value}</p>
          </div>
        ))}
      </div>

      {/* Charts Row */}
      <div style={{ display: "grid", gridTemplateColumns: "1.4fr 1fr", gap: 18, marginBottom: 28, animation: "fadeUp 0.4s ease-out" }}>
        {/* Bar Chart */}
        <div style={{ background: tokens.surface, borderRadius: tokens.radiusMd, boxShadow: tokens.shadowSm, padding: "24px" }}>
          <h3 style={{ fontSize: 15, fontWeight: 600, color: tokens.heading, margin: "0 0 20px" }}>Monthly Trend</h3>
          <div style={{ display: "flex", alignItems: "flex-end", gap: 12, height: 140 }}>
            {["Nov", "Dec", "Jan", "Feb", "Mar", "Apr"].map((m, i) => {
              const heights = [55, 70, 45, 85, 90, 65];
              return (
                <div key={m} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
                  <div style={{ width: "100%", height: heights[i] * 1.4, background: i === 5 ? `${tokens.primary}88` : tokens.primary, borderRadius: "4px 4px 0 0", transition: "height 0.5s ease", minHeight: 8 }} />
                  <span style={{ fontSize: 11, color: tokens.muted, fontWeight: 500 }}>{m}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Top Outstanding */}
        <div style={{ background: tokens.surface, borderRadius: tokens.radiusMd, boxShadow: tokens.shadowSm, padding: "24px" }}>
          <h3 style={{ fontSize: 15, fontWeight: 600, color: tokens.heading, margin: "0 0 18px" }}>
            Top {isVendor ? "Vendors" : "Customers"} by Outstanding
          </h3>
          {topByOutstanding.length === 0 ? (
            <p style={{ fontSize: 14, color: tokens.muted }}>All accounts are settled!</p>
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              {topByOutstanding.map(([name, amount], i) => (
                <div key={name}>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 5 }}>
                    <span style={{ fontSize: 13, fontWeight: 500, color: tokens.text }}>{i + 1}. {name.length > 20 ? name.slice(0, 20) + "…" : name}</span>
                    <span style={{ fontSize: 13, fontWeight: 600, color: tokens.heading, fontFamily: tokens.mono }}>{formatRupee(amount)}</span>
                  </div>
                  <div style={{ height: 6, background: tokens.primaryLight, borderRadius: 3 }}>
                    <div style={{ height: "100%", width: `${(amount / maxOutstanding) * 100}%`, background: tokens.primary, borderRadius: 3, transition: "width 0.6s ease" }} />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Recent Table */}
      <div style={{ background: tokens.surface, borderRadius: tokens.radiusMd, boxShadow: tokens.shadowSm, padding: "24px", animation: "fadeUp 0.45s ease-out" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 18 }}>
          <h3 style={{ fontSize: 15, fontWeight: 600, color: tokens.heading, margin: 0 }}>Recent {isVendor ? "Purchases" : "Sales"}</h3>
        </div>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ borderBottom: `2px solid ${tokens.border}` }}>
              {["Bill #", isVendor ? "Vendor" : "Customer", "Product", "Date", "Amount", "Status"].map(h => (
                <th key={h} style={{ padding: "10px 12px", fontSize: 11, fontWeight: 700, color: tokens.muted, textAlign: h === "Amount" ? "right" : "left", letterSpacing: "0.06em", textTransform: "uppercase" }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {data.slice(0, 5).map(row => (
              <tr key={row.id} style={{ borderBottom: `1px solid ${tokens.border}`, transition: "background 0.1s" }}
                onMouseEnter={e => e.currentTarget.style.background = tokens.bg}
                onMouseLeave={e => e.currentTarget.style.background = "transparent"}>
                <td style={{ padding: "12px", fontSize: 14, fontWeight: 600, color: tokens.primary, fontFamily: tokens.mono }}>{row.id}</td>
                <td style={{ padding: "12px", fontSize: 14, color: tokens.text }}>{row.vendor}</td>
                <td style={{ padding: "12px", fontSize: 14, color: tokens.text, maxWidth: 160, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{row.product}</td>
                <td style={{ padding: "12px", fontSize: 13, color: tokens.muted }}>{formatDate(row.date)}</td>
                <td style={{ padding: "12px", fontSize: 14, fontWeight: 600, color: tokens.text, fontFamily: tokens.mono, textAlign: "right" }}>{formatRupee(row.total)}</td>
                <td style={{ padding: "12px" }}><StatusBadge status={row.status} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

// ============================================================
// NEW ENTRY FORM
// ============================================================
const NewEntryForm = ({ type, data, setData, onShowToast }) => {
  const isVendor = type === "vendor";
  const prefix = isVendor ? "V" : "C";
  const [form, setForm] = useState({ vendor: "", contact: "", product: "", qty: "", unit: "Meters", rate: "", total: "", paid: "", method: "Cash", notes: "" });
  const [saved, setSaved] = useState(null);
  const [errors, setErrors] = useState({});

  const remaining = (Number(form.total) || 0) - (Number(form.paid) || 0);

  const validate = () => {
    const e = {};
    if (!form.vendor.trim()) e.vendor = "Required";
    if (!form.product.trim()) e.product = "Required";
    if (!form.qty) e.qty = "Required";
    if (!form.total) e.total = "Required";
    if (form.paid === "") e.paid = "Required";
    if (Number(form.paid) > Number(form.total)) e.paid = "Cannot exceed total";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSave = () => {
    if (!validate()) return;
    const nextId = `${prefix}-${String(data.length + 30).padStart(4, "0")}`;
    const entry = {
      id: nextId, vendor: form.vendor, product: form.product, qty: Number(form.qty), unit: form.unit,
      total: Number(form.total), paid: Number(form.paid), date: new Date().toISOString().slice(0, 10),
      method: form.method, status: Number(form.paid) >= Number(form.total) ? "paid" : Number(form.paid) > 0 ? "partial" : "unpaid",
      payments: Number(form.paid) > 0 ? [{ date: new Date().toISOString().slice(0, 10), amount: Number(form.paid), method: form.method, note: "Initial payment" }] : []
    };
    setData([entry, ...data]);
    setSaved(entry);
    onShowToast(`${isVendor ? "Purchase" : "Sale"} saved successfully!`);
  };

  const resetForm = () => { setForm({ vendor: "", contact: "", product: "", qty: "", unit: "Meters", rate: "", total: "", paid: "", method: "Cash", notes: "" }); setSaved(null); setErrors({}); };

  const InputField = ({ label, required, error, ...props }) => (
    <div style={{ flex: 1 }}>
      <label style={{ display: "block", fontSize: 13, fontWeight: 500, color: tokens.text, marginBottom: 6 }}>
        {label}{required && <span style={{ color: tokens.danger }}> *</span>}
      </label>
      <input {...props}
        style={{ width: "100%", height: 44, border: `1px solid ${error ? tokens.danger : tokens.border}`, borderRadius: tokens.radiusSm, padding: "0 16px", fontSize: 15, color: tokens.text, fontFamily: tokens.font, outline: "none", boxSizing: "border-box", background: error ? tokens.dangerBg : "white", transition: "border-color 0.15s, box-shadow 0.15s", ...(props.style || {}) }}
        onFocus={e => { if (!error) { e.target.style.borderColor = tokens.borderFocus; e.target.style.boxShadow = `0 0 0 3px rgba(11,54,51,0.08)`; } }}
        onBlur={e => { e.target.style.borderColor = error ? tokens.danger : tokens.border; e.target.style.boxShadow = "none"; }}
      />
      {error && <span style={{ fontSize: 12, color: tokens.danger, marginTop: 4, display: "block" }}>{error}</span>}
    </div>
  );

  if (saved) {
    return (
      <div style={{ padding: "32px 36px", flex: 1, display: "flex", alignItems: "center", justifyContent: "center" }}>
        <div style={{ background: tokens.surface, borderRadius: tokens.radiusLg, boxShadow: tokens.shadowMd, padding: "48px 56px", textAlign: "center", maxWidth: 440, animation: "fadeUp 0.4s ease-out" }}>
          <div style={{ width: 64, height: 64, borderRadius: "50%", background: tokens.successBg, display: "inline-flex", alignItems: "center", justifyContent: "center", marginBottom: 20 }}>
            <Icon name="check" size={32} color={tokens.success} />
          </div>
          <h2 style={{ fontSize: 22, fontWeight: 700, color: tokens.heading, margin: "0 0 24px" }}>{isVendor ? "Purchase" : "Sale"} Saved!</h2>
          <div style={{ background: tokens.bg, borderRadius: tokens.radiusMd, padding: "20px 24px", textAlign: "left", marginBottom: 28 }}>
            {[["Bill #", saved.id], [isVendor ? "Vendor" : "Customer", saved.vendor], ["Product", saved.product], ["Total", formatRupee(saved.total)], ["Paid", formatRupee(saved.paid)], ["Remaining", formatRupee(saved.total - saved.paid)]].map(([l, v]) => (
              <div key={l} style={{ display: "flex", justifyContent: "space-between", padding: "6px 0", borderBottom: `1px solid ${tokens.border}` }}>
                <span style={{ fontSize: 13, color: tokens.muted }}>{l}</span>
                <span style={{ fontSize: 14, fontWeight: 600, color: tokens.text, fontFamily: l === "Bill #" || l === "Total" || l === "Paid" || l === "Remaining" ? tokens.mono : tokens.font }}>{v}</span>
              </div>
            ))}
          </div>
          <div style={{ display: "flex", gap: 12, justifyContent: "center" }}>
            <button style={{ height: 44, padding: "0 24px", background: tokens.primary, color: "white", border: "none", borderRadius: tokens.radiusSm, fontSize: 14, fontWeight: 600, cursor: "pointer", fontFamily: tokens.font, display: "flex", alignItems: "center", gap: 8 }}>
              <Icon name="printer" size={16} color="white" /> Print Invoice
            </button>
            <button onClick={resetForm} style={{ height: 44, padding: "0 24px", background: "transparent", color: tokens.primary, border: `1.5px solid ${tokens.primary}`, borderRadius: tokens.radiusSm, fontSize: 14, fontWeight: 600, cursor: "pointer", fontFamily: tokens.font, display: "flex", alignItems: "center", gap: 8 }}>
              <Icon name="plus" size={16} color={tokens.primary} /> New {isVendor ? "Purchase" : "Sale"}
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={{ padding: "32px 36px", overflow: "auto", flex: 1 }}>
      <div style={{ maxWidth: 720, animation: "fadeUp 0.35s ease-out" }}>
        <h1 style={{ fontSize: 24, fontWeight: 700, color: tokens.heading, margin: "0 0 4px" }}>New {isVendor ? "Purchase" : "Sale"} Entry</h1>
        <p style={{ fontSize: 14, color: tokens.muted, margin: "0 0 28px" }}>Record a new {isVendor ? "vendor purchase" : "customer sale"}</p>

        <div style={{ background: tokens.surface, borderRadius: tokens.radiusMd, boxShadow: tokens.shadowSm, padding: "32px" }}>
          {/* Vendor / Customer Info */}
          <div style={{ marginBottom: 28 }}>
            <h3 style={{ fontSize: 11, fontWeight: 700, color: tokens.muted, letterSpacing: "0.08em", textTransform: "uppercase", margin: "0 0 6px" }}>{isVendor ? "VENDOR" : "CUSTOMER"} INFORMATION</h3>
            <div style={{ height: 1, background: tokens.border, marginBottom: 18 }} />
            <div style={{ display: "flex", gap: 16 }}>
              <InputField label={isVendor ? "Vendor Name" : "Customer Name"} required error={errors.vendor} value={form.vendor} onChange={e => setForm({ ...form, vendor: e.target.value })} placeholder={`Enter ${isVendor ? "vendor" : "customer"} name`} />
              <InputField label="Contact (optional)" value={form.contact} onChange={e => setForm({ ...form, contact: e.target.value })} placeholder="Phone number" />
            </div>
          </div>

          {/* Product Details */}
          <div style={{ marginBottom: 28 }}>
            <h3 style={{ fontSize: 11, fontWeight: 700, color: tokens.muted, letterSpacing: "0.08em", textTransform: "uppercase", margin: "0 0 6px" }}>PRODUCT DETAILS</h3>
            <div style={{ height: 1, background: tokens.border, marginBottom: 18 }} />
            <div style={{ display: "flex", gap: 16, marginBottom: 16 }}>
              <InputField label="Product / Description" required error={errors.product} value={form.product} onChange={e => setForm({ ...form, product: e.target.value })} placeholder="e.g. Blue PE Tarp 12ft" />
              <InputField label="Quantity" required error={errors.qty} value={form.qty} onChange={e => setForm({ ...form, qty: e.target.value.replace(/\D/g, "") })} placeholder="500" style={{ maxWidth: 120 }} />
              <div style={{ minWidth: 140 }}>
                <label style={{ display: "block", fontSize: 13, fontWeight: 500, color: tokens.text, marginBottom: 6 }}>Unit <span style={{ color: tokens.danger }}>*</span></label>
                <select value={form.unit} onChange={e => setForm({ ...form, unit: e.target.value })}
                  style={{ width: "100%", height: 44, border: `1px solid ${tokens.border}`, borderRadius: tokens.radiusSm, padding: "0 12px", fontSize: 15, color: tokens.text, fontFamily: tokens.font, background: "white", cursor: "pointer", outline: "none" }}>
                  {["Meters", "Kilograms", "Pieces", "Rolls", "Sheets", "Bundles", "Bags", "Feet", "Yards"].map(u => <option key={u} value={u}>{u}</option>)}
                </select>
              </div>
            </div>
            <div style={{ display: "flex", gap: 16 }}>
              <InputField label="Rate per Unit (optional)" value={form.rate} onChange={e => setForm({ ...form, rate: e.target.value.replace(/\D/g, "") })} placeholder="₨" />
              <InputField label="Total Amount" required error={errors.total} value={form.total} onChange={e => setForm({ ...form, total: e.target.value.replace(/\D/g, "") })} placeholder="₨" style={{ fontFamily: tokens.mono }} />
            </div>
          </div>

          {/* Payment */}
          <div style={{ marginBottom: 28 }}>
            <h3 style={{ fontSize: 11, fontWeight: 700, color: tokens.muted, letterSpacing: "0.08em", textTransform: "uppercase", margin: "0 0 6px" }}>PAYMENT</h3>
            <div style={{ height: 1, background: tokens.border, marginBottom: 18 }} />
            <div style={{ display: "flex", gap: 16, marginBottom: 18 }}>
              <InputField label="Amount Paid Now" required error={errors.paid} value={form.paid} onChange={e => setForm({ ...form, paid: e.target.value.replace(/\D/g, "") })} placeholder="₨" style={{ fontFamily: tokens.mono }} />
              <div style={{ flex: 1 }}>
                <label style={{ display: "block", fontSize: 13, fontWeight: 500, color: tokens.text, marginBottom: 6 }}>Remaining Balance</label>
                <div style={{ height: 44, border: `1px solid ${tokens.border}`, borderRadius: tokens.radiusSm, padding: "0 16px", display: "flex", alignItems: "center", background: tokens.bg, fontFamily: tokens.mono, fontSize: 15, fontWeight: 600, color: remaining <= 0 ? tokens.success : tokens.warning }}>
                  {formatRupee(Math.max(0, remaining))}
                </div>
              </div>
            </div>
            <div style={{ marginBottom: 18 }}>
              <label style={{ display: "block", fontSize: 13, fontWeight: 500, color: tokens.text, marginBottom: 10 }}>Payment Method</label>
              <div style={{ display: "flex", gap: 20 }}>
                {["Cash", "Bank Transfer", "Cheque", "Other"].map(m => (
                  <label key={m} style={{ display: "flex", alignItems: "center", gap: 8, cursor: "pointer", fontSize: 14, color: tokens.text }}>
                    <div style={{ width: 20, height: 20, borderRadius: "50%", border: `2px solid ${form.method === m ? tokens.primary : tokens.border}`, display: "flex", alignItems: "center", justifyContent: "center", transition: "border-color 0.15s" }}
                      onClick={() => setForm({ ...form, method: m })}>
                      {form.method === m && <div style={{ width: 10, height: 10, borderRadius: "50%", background: tokens.primary }} />}
                    </div>
                    {m}
                  </label>
                ))}
              </div>
            </div>
            <div>
              <label style={{ display: "block", fontSize: 13, fontWeight: 500, color: tokens.text, marginBottom: 6 }}>Notes (optional)</label>
              <textarea value={form.notes} onChange={e => setForm({ ...form, notes: e.target.value })} placeholder="Any additional details..."
                style={{ width: "100%", height: 80, border: `1px solid ${tokens.border}`, borderRadius: tokens.radiusSm, padding: "12px 16px", fontSize: 14, color: tokens.text, fontFamily: tokens.font, outline: "none", resize: "vertical", boxSizing: "border-box" }}
                onFocus={e => { e.target.style.borderColor = tokens.borderFocus; e.target.style.boxShadow = `0 0 0 3px rgba(11,54,51,0.08)`; }}
                onBlur={e => { e.target.style.borderColor = tokens.border; e.target.style.boxShadow = "none"; }}
              />
            </div>
          </div>

          {/* Actions */}
          <div style={{ display: "flex", justifyContent: "flex-end", gap: 12, paddingTop: 8 }}>
            <button onClick={resetForm} style={{ height: 44, padding: "0 24px", background: "transparent", border: `1px solid ${tokens.border}`, borderRadius: tokens.radiusSm, fontSize: 14, fontWeight: 500, cursor: "pointer", color: tokens.text, fontFamily: tokens.font }}>Cancel</button>
            <button onClick={handleSave} style={{ height: 44, padding: "0 28px", background: tokens.primary, color: "white", border: "none", borderRadius: tokens.radiusSm, fontSize: 14, fontWeight: 600, cursor: "pointer", fontFamily: tokens.font, display: "flex", alignItems: "center", gap: 8, transition: "background 0.15s" }}
              onMouseEnter={e => e.currentTarget.style.background = tokens.primaryHover}
              onMouseLeave={e => e.currentTarget.style.background = tokens.primary}>
              <Icon name="check" size={16} color="white" /> Save {isVendor ? "Purchase" : "Sale"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

// ============================================================
// RECORDS VIEW
// ============================================================
const RecordsView = ({ data, setData, type, onShowToast }) => {
  const isVendor = type === "vendor";
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [editEntry, setEditEntry] = useState(null);
  const [payAmount, setPayAmount] = useState("");
  const [payMethod, setPayMethod] = useState("Cash");
  const [drawerEntry, setDrawerEntry] = useState(null);
  const [page, setPage] = useState(1);
  const perPage = 8;

  const filtered = data.filter(d => {
    const matchesSearch = !search || d.id.toLowerCase().includes(search.toLowerCase()) || d.vendor.toLowerCase().includes(search.toLowerCase()) || d.product.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === "all" || d.status === statusFilter;
    return matchesSearch && matchesStatus;
  });
  const totalPages = Math.ceil(filtered.length / perPage);
  const paged = filtered.slice((page - 1) * perPage, page * perPage);

  const handlePaymentUpdate = () => {
    if (!payAmount || Number(payAmount) <= 0) return;
    const amount = Number(payAmount);
    const updated = data.map(d => {
      if (d.id !== editEntry.id) return d;
      const newPaid = d.paid + amount;
      return { ...d, paid: newPaid, status: newPaid >= d.total ? "paid" : "partial",
        payments: [...d.payments, { date: new Date().toISOString().slice(0, 10), amount, method: payMethod, note: "" }]
      };
    });
    setData(updated);
    setEditEntry(null);
    setPayAmount("");
    onShowToast("Payment updated successfully!");
  };

  return (
    <div style={{ padding: "32px 36px", overflow: "auto", flex: 1, position: "relative" }}>
      <h1 style={{ fontSize: 24, fontWeight: 700, color: tokens.heading, margin: "0 0 4px" }}>{isVendor ? "Vendor" : "Customer"} Records</h1>
      <p style={{ fontSize: 14, color: tokens.muted, margin: "0 0 24px" }}>{filtered.length} total entries</p>

      {/* Search + Filters */}
      <div style={{ display: "flex", gap: 12, marginBottom: 22, animation: "fadeUp 0.3s ease-out" }}>
        <div style={{ position: "relative", flex: 1, maxWidth: 440 }}>
          <div style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)" }}><Icon name="search" size={18} color={tokens.muted} /></div>
          <input value={search} onChange={e => { setSearch(e.target.value); setPage(1); }} placeholder={`Search by Bill #, ${isVendor ? "vendor" : "customer"} name, or product...`}
            style={{ width: "100%", height: 44, border: `1px solid ${tokens.border}`, borderRadius: tokens.radiusSm, padding: "0 16px 0 42px", fontSize: 14, color: tokens.text, fontFamily: tokens.font, outline: "none", boxSizing: "border-box", transition: "border-color 0.15s" }}
            onFocus={e => e.target.style.borderColor = tokens.borderFocus}
            onBlur={e => e.target.style.borderColor = tokens.border}
          />
        </div>
        <select value={statusFilter} onChange={e => { setStatusFilter(e.target.value); setPage(1); }}
          style={{ height: 44, padding: "0 16px", border: `1px solid ${tokens.border}`, borderRadius: tokens.radiusSm, fontSize: 13, fontWeight: 500, color: tokens.text, fontFamily: tokens.font, background: "white", cursor: "pointer" }}>
          <option value="all">All Status</option>
          <option value="paid">Paid</option>
          <option value="partial">Partial</option>
          <option value="unpaid">Unpaid</option>
        </select>
      </div>

      {/* Table */}
      <div style={{ background: tokens.surface, borderRadius: tokens.radiusMd, boxShadow: tokens.shadowSm, overflow: "hidden", animation: "fadeUp 0.35s ease-out" }}>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ background: tokens.bg, borderBottom: `2px solid ${tokens.border}` }}>
              {["Bill #", isVendor ? "Vendor" : "Customer", "Product", "Date", "Total", "Paid", "Remaining", "Status", "Actions"].map(h => (
                <th key={h} style={{ padding: "12px 14px", fontSize: 11, fontWeight: 700, color: tokens.muted, textAlign: ["Total", "Paid", "Remaining"].includes(h) ? "right" : "left", letterSpacing: "0.06em", textTransform: "uppercase", whiteSpace: "nowrap" }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {paged.map(row => (
              <tr key={row.id} style={{ borderBottom: `1px solid ${tokens.border}`, transition: "background 0.1s" }}
                onMouseEnter={e => e.currentTarget.style.background = tokens.bg}
                onMouseLeave={e => e.currentTarget.style.background = "transparent"}>
                <td style={{ padding: "14px", fontSize: 14, fontWeight: 600, fontFamily: tokens.mono }}>
                  <button onClick={() => setDrawerEntry(row)} style={{ background: "none", border: "none", color: tokens.primary, cursor: "pointer", fontWeight: 600, fontSize: 14, fontFamily: tokens.mono, textDecoration: "underline", textDecorationColor: `${tokens.primary}44`, padding: 0 }}>{row.id}</button>
                </td>
                <td style={{ padding: "14px", fontSize: 14, color: tokens.text, fontWeight: 500 }}>{row.vendor}</td>
                <td style={{ padding: "14px", fontSize: 13, color: tokens.muted, maxWidth: 140, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{row.product}</td>
                <td style={{ padding: "14px", fontSize: 13, color: tokens.muted }}>{formatDate(row.date)}</td>
                <td style={{ padding: "14px", fontSize: 14, fontWeight: 600, fontFamily: tokens.mono, textAlign: "right", color: tokens.text }}>{formatRupee(row.total)}</td>
                <td style={{ padding: "14px", fontSize: 13, fontFamily: tokens.mono, textAlign: "right", color: tokens.success }}>{formatRupee(row.paid)}</td>
                <td style={{ padding: "14px", fontSize: 13, fontFamily: tokens.mono, textAlign: "right", color: row.total - row.paid > 0 ? tokens.warning : tokens.success, fontWeight: 600 }}>{formatRupee(row.total - row.paid)}</td>
                <td style={{ padding: "14px" }}><StatusBadge status={row.status} /></td>
                <td style={{ padding: "14px" }}>
                  <div style={{ display: "flex", gap: 6 }}>
                    <button onClick={() => { setEditEntry(row); setPayAmount(""); }} title="Update Payment"
                      style={{ width: 34, height: 34, border: `1px solid ${tokens.border}`, borderRadius: tokens.radiusSm, background: "transparent", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", transition: "all 0.15s" }}
                      onMouseEnter={e => { e.currentTarget.style.borderColor = tokens.primary; e.currentTarget.style.background = tokens.primaryLight; }}
                      onMouseLeave={e => { e.currentTarget.style.borderColor = tokens.border; e.currentTarget.style.background = "transparent"; }}>
                      <Icon name="edit" size={15} color={tokens.primary} />
                    </button>
                    <button title="Print Invoice"
                      style={{ width: 34, height: 34, border: `1px solid ${tokens.border}`, borderRadius: tokens.radiusSm, background: "transparent", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", transition: "all 0.15s" }}
                      onMouseEnter={e => { e.currentTarget.style.borderColor = tokens.primary; e.currentTarget.style.background = tokens.primaryLight; }}
                      onMouseLeave={e => { e.currentTarget.style.borderColor = tokens.border; e.currentTarget.style.background = "transparent"; }}>
                      <Icon name="printer" size={15} color={tokens.primary} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {paged.length === 0 && (
              <tr><td colSpan={9} style={{ padding: 48, textAlign: "center" }}>
                <Icon name="search" size={40} color={tokens.border} />
                <p style={{ fontSize: 16, fontWeight: 600, color: tokens.heading, margin: "16px 0 4px" }}>No records found</p>
                <p style={{ fontSize: 14, color: tokens.muted, margin: 0 }}>Try adjusting your search or filters</p>
              </td></tr>
            )}
          </tbody>
        </table>
        {/* Pagination */}
        {totalPages > 1 && (
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "14px 20px", borderTop: `1px solid ${tokens.border}` }}>
            <span style={{ fontSize: 13, color: tokens.muted }}>Showing {(page - 1) * perPage + 1}–{Math.min(page * perPage, filtered.length)} of {filtered.length}</span>
            <div style={{ display: "flex", gap: 4 }}>
              {Array.from({ length: totalPages }, (_, i) => i + 1).map(p => (
                <button key={p} onClick={() => setPage(p)}
                  style={{ width: 32, height: 32, borderRadius: tokens.radiusSm, border: "none", background: page === p ? tokens.primary : "transparent", color: page === p ? "white" : tokens.text, fontSize: 13, fontWeight: 600, cursor: "pointer", fontFamily: tokens.font, transition: "all 0.15s" }}>
                  {p}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* ========== EDIT PAYMENT MODAL ========== */}
      {editEntry && (
        <div style={{ position: "fixed", inset: 0, zIndex: 1000, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <div onClick={() => setEditEntry(null)} style={{ position: "absolute", inset: 0, background: "rgba(11,54,51,0.35)", backdropFilter: "blur(2px)" }} />
          <div style={{ position: "relative", width: 480, background: tokens.surface, borderRadius: tokens.radiusLg, boxShadow: tokens.shadowLg, padding: "32px", animation: "fadeUp 0.25s ease-out", zIndex: 1 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
              <h2 style={{ fontSize: 18, fontWeight: 700, color: tokens.heading, margin: 0 }}>Update Payment — {editEntry.id}</h2>
              <button onClick={() => setEditEntry(null)} style={{ background: "none", border: "none", cursor: "pointer", padding: 4 }}><Icon name="x" size={20} color={tokens.muted} /></button>
            </div>

            <div style={{ background: tokens.bg, borderRadius: tokens.radiusMd, padding: "16px 20px", marginBottom: 24 }}>
              {[[isVendor ? "Vendor" : "Customer", editEntry.vendor], ["Product", editEntry.product], ["Total Amount", formatRupee(editEntry.total)], ["Previously Paid", formatRupee(editEntry.paid)], ["Remaining", formatRupee(editEntry.total - editEntry.paid)]].map(([l, v]) => (
                <div key={l} style={{ display: "flex", justifyContent: "space-between", padding: "5px 0" }}>
                  <span style={{ fontSize: 13, color: tokens.muted }}>{l}</span>
                  <span style={{ fontSize: 14, fontWeight: 600, color: tokens.text, fontFamily: tokens.mono }}>{v}</span>
                </div>
              ))}
            </div>

            <label style={{ display: "block", fontSize: 13, fontWeight: 500, color: tokens.text, marginBottom: 6 }}>New Payment Amount <span style={{ color: tokens.danger }}>*</span></label>
            <input value={payAmount} onChange={e => setPayAmount(e.target.value.replace(/\D/g, ""))} placeholder="₨" autoFocus
              style={{ width: "100%", height: 44, border: `1px solid ${tokens.border}`, borderRadius: tokens.radiusSm, padding: "0 16px", fontSize: 16, fontFamily: tokens.mono, fontWeight: 600, color: tokens.text, outline: "none", boxSizing: "border-box", marginBottom: 16 }}
              onFocus={e => { e.target.style.borderColor = tokens.borderFocus; e.target.style.boxShadow = `0 0 0 3px rgba(11,54,51,0.08)`; }}
              onBlur={e => { e.target.style.borderColor = tokens.border; e.target.style.boxShadow = "none"; }}
            />

            {payAmount && (
              <div style={{ background: tokens.primaryLight, borderRadius: tokens.radiusSm, padding: "10px 16px", marginBottom: 16, display: "flex", alignItems: "center", gap: 8 }}>
                <span style={{ fontSize: 13, color: tokens.muted }}>Updated Remaining:</span>
                <span style={{ fontSize: 15, fontWeight: 700, fontFamily: tokens.mono, color: (editEntry.total - editEntry.paid - Number(payAmount)) <= 0 ? tokens.success : tokens.warning }}>
                  {formatRupee(Math.max(0, editEntry.total - editEntry.paid - Number(payAmount)))}
                </span>
                {(editEntry.total - editEntry.paid - Number(payAmount)) <= 0 && (
                  <span style={{ fontSize: 12, fontWeight: 600, color: tokens.success, background: tokens.successBg, padding: "2px 8px", borderRadius: 99 }}>Fully Paid ✓</span>
                )}
              </div>
            )}

            <label style={{ display: "block", fontSize: 13, fontWeight: 500, color: tokens.text, marginBottom: 8 }}>Payment Method</label>
            <div style={{ display: "flex", gap: 16, marginBottom: 24 }}>
              {["Cash", "Bank Transfer", "Cheque", "Other"].map(m => (
                <label key={m} style={{ display: "flex", alignItems: "center", gap: 6, cursor: "pointer", fontSize: 13, color: tokens.text }}>
                  <div style={{ width: 18, height: 18, borderRadius: "50%", border: `2px solid ${payMethod === m ? tokens.primary : tokens.border}`, display: "flex", alignItems: "center", justifyContent: "center" }}
                    onClick={() => setPayMethod(m)}>
                    {payMethod === m && <div style={{ width: 8, height: 8, borderRadius: "50%", background: tokens.primary }} />}
                  </div>
                  {m}
                </label>
              ))}
            </div>

            <div style={{ display: "flex", justifyContent: "flex-end", gap: 12 }}>
              <button onClick={() => setEditEntry(null)} style={{ height: 42, padding: "0 22px", background: "transparent", border: `1px solid ${tokens.border}`, borderRadius: tokens.radiusSm, fontSize: 14, fontWeight: 500, cursor: "pointer", color: tokens.text, fontFamily: tokens.font }}>Cancel</button>
              <button onClick={handlePaymentUpdate} style={{ height: 42, padding: "0 24px", background: tokens.primary, color: "white", border: "none", borderRadius: tokens.radiusSm, fontSize: 14, fontWeight: 600, cursor: "pointer", fontFamily: tokens.font, display: "flex", alignItems: "center", gap: 8 }}>
                <Icon name="check" size={16} color="white" /> Update & Save
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ========== PAYMENT HISTORY DRAWER ========== */}
      {drawerEntry && (
        <div style={{ position: "fixed", inset: 0, zIndex: 1000, display: "flex", justifyContent: "flex-end" }}>
          <div onClick={() => setDrawerEntry(null)} style={{ position: "absolute", inset: 0, background: "rgba(11,54,51,0.25)" }} />
          <div style={{ position: "relative", width: 440, background: tokens.surface, boxShadow: tokens.shadowLg, padding: "32px", overflowY: "auto", animation: "slideInRight 0.3s ease-out", zIndex: 1 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "start", marginBottom: 8 }}>
              <div>
                <h2 style={{ fontSize: 18, fontWeight: 700, color: tokens.heading, margin: "0 0 2px", fontFamily: tokens.mono }}>{drawerEntry.id}</h2>
                <p style={{ fontSize: 15, fontWeight: 600, color: tokens.text, margin: "0 0 2px" }}>{drawerEntry.vendor}</p>
                <p style={{ fontSize: 13, color: tokens.muted, margin: 0 }}>{drawerEntry.product} — {drawerEntry.qty} {drawerEntry.unit}</p>
              </div>
              <button onClick={() => setDrawerEntry(null)} style={{ background: "none", border: "none", cursor: "pointer", padding: 4 }}><Icon name="x" size={20} color={tokens.muted} /></button>
            </div>

            <div style={{ height: 1, background: tokens.border, margin: "20px 0" }} />

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12, marginBottom: 20 }}>
              {[["Total", formatRupee(drawerEntry.total), tokens.text], ["Paid", formatRupee(drawerEntry.paid), tokens.success], ["Remaining", formatRupee(drawerEntry.total - drawerEntry.paid), drawerEntry.total - drawerEntry.paid > 0 ? tokens.warning : tokens.success]].map(([l, v, c]) => (
                <div key={l} style={{ background: tokens.bg, borderRadius: tokens.radiusSm, padding: "12px" }}>
                  <p style={{ fontSize: 11, color: tokens.muted, margin: "0 0 4px", fontWeight: 600, letterSpacing: "0.04em", textTransform: "uppercase" }}>{l}</p>
                  <p style={{ fontSize: 16, fontWeight: 700, fontFamily: tokens.mono, color: c, margin: 0 }}>{v}</p>
                </div>
              ))}
            </div>

            <StatusBadge status={drawerEntry.status} />

            <div style={{ height: 1, background: tokens.border, margin: "24px 0 20px" }} />

            <h3 style={{ fontSize: 11, fontWeight: 700, color: tokens.muted, letterSpacing: "0.08em", textTransform: "uppercase", margin: "0 0 18px" }}>PAYMENT TIMELINE</h3>

            {drawerEntry.payments.length === 0 ? (
              <p style={{ fontSize: 14, color: tokens.muted, textAlign: "center", padding: 24 }}>No payments recorded yet</p>
            ) : (
              <div style={{ position: "relative", paddingLeft: 24 }}>
                <div style={{ position: "absolute", left: 7, top: 4, bottom: 4, width: 2, background: tokens.border }} />
                {[...drawerEntry.payments].reverse().map((p, i) => (
                  <div key={i} style={{ position: "relative", marginBottom: 24 }}>
                    <div style={{ position: "absolute", left: -20, top: 3, width: 12, height: 12, borderRadius: "50%", background: tokens.primary, border: `2px solid ${tokens.surface}` }} />
                    <div>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
                        <span style={{ fontSize: 13, color: tokens.muted }}>{formatDate(p.date)}</span>
                        <span style={{ fontSize: 15, fontWeight: 700, fontFamily: tokens.mono, color: tokens.heading }}>{formatRupee(p.amount)}</span>
                      </div>
                      <p style={{ fontSize: 12, color: tokens.muted, margin: "4px 0 0" }}>{p.method}{p.note ? ` • ${p.note}` : ""}</p>
                    </div>
                  </div>
                ))}
                <div style={{ position: "relative" }}>
                  <div style={{ position: "absolute", left: -20, top: 3, width: 12, height: 12, borderRadius: "50%", background: tokens.border, border: `2px solid ${tokens.surface}` }} />
                  <span style={{ fontSize: 12, color: tokens.muted, fontStyle: "italic" }}>Entry created — {formatDate(drawerEntry.date)}</span>
                </div>
              </div>
            )}

            <div style={{ height: 1, background: tokens.border, margin: "28px 0 20px" }} />
            <div style={{ display: "flex", gap: 10 }}>
              <button style={{ flex: 1, height: 42, background: tokens.primary, color: "white", border: "none", borderRadius: tokens.radiusSm, fontSize: 13, fontWeight: 600, cursor: "pointer", fontFamily: tokens.font, display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }}>
                <Icon name="printer" size={15} color="white" /> Print Invoice
              </button>
              <button onClick={() => { setDrawerEntry(null); setEditEntry(drawerEntry); setPayAmount(""); }}
                style={{ flex: 1, height: 42, background: "transparent", color: tokens.primary, border: `1.5px solid ${tokens.primary}`, borderRadius: tokens.radiusSm, fontSize: 13, fontWeight: 600, cursor: "pointer", fontFamily: tokens.font, display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }}>
                <Icon name="edit" size={15} color={tokens.primary} /> Update Payment
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// ============================================================
// MANAGEMENT SCREEN (Vendor or Customer)
// ============================================================
const ManagementScreen = ({ type, onBack, onLogout, data, setData, initialView, onShowToast }) => {
  const [activeView, setActiveView] = useState(initialView || "dashboard");

  const renderContent = () => {
    switch (activeView) {
      case "dashboard": return <DashboardView data={data} type={type} />;
      case "new": return <NewEntryForm type={type} data={data} setData={setData} onShowToast={onShowToast} />;
      case "records": return <RecordsView data={data} setData={setData} type={type} onShowToast={onShowToast} />;
      case "directory": return <DashboardView data={data} type={type} />;
      default: return <DashboardView data={data} type={type} />;
    }
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100vh", fontFamily: tokens.font, background: tokens.bg }}>
      <Header showBack onBack={onBack} onLogout={onLogout} onHelp={() => {}} />
      <div style={{ display: "flex", flex: 1, overflow: "hidden" }}>
        <Sidebar type={type} activeView={activeView} onViewChange={setActiveView} />
        <div style={{ flex: 1, overflow: "auto", display: "flex", flexDirection: "column" }}>
          {renderContent()}
        </div>
      </div>
    </div>
  );
};

// ============================================================
// MAIN APP
// ============================================================
export default function App() {
  const [screen, setScreen] = useState("login");
  const [mgmtType, setMgmtType] = useState(null);
  const [initialView, setInitialView] = useState(null);
  const [vendorData, setVendorData] = useState(sampleVendors);
  const [customerData, setCustomerData] = useState(sampleCustomers);
  const [toast, setToast] = useState(null);

  const handleNavigate = (section, view) => {
    if (section === "vendor" || section === "customer") {
      setMgmtType(section);
      setInitialView(view || "dashboard");
      setScreen("management");
    } else if (section === "search") {
      // placeholder
    }
  };

  const showToast = useCallback((msg) => setToast(msg), []);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600;700&display=swap');
        * { margin: 0; padding: 0; box-sizing: border-box; }
        html, body, #root { height: 100%; overflow: hidden; }
        ::selection { background: ${tokens.primaryLight}; color: ${tokens.primary}; }
        ::-webkit-scrollbar { width: 8px; height: 8px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: ${tokens.border}; border-radius: 4px; }
        ::-webkit-scrollbar-thumb:hover { background: ${tokens.muted}; }
        @keyframes fadeUp { from { opacity: 0; transform: translateY(12px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes slideInRight { from { opacity: 0; transform: translateX(20px); } to { opacity: 1; transform: translateX(0); } }
        input::placeholder, textarea::placeholder { color: ${tokens.muted}; opacity: 0.7; }
        select:focus { border-color: ${tokens.borderFocus} !important; outline: none; box-shadow: 0 0 0 3px rgba(11,54,51,0.08); }
      `}</style>

      {toast && <Toast message={toast} onClose={() => setToast(null)} />}

      {screen === "login" && <LoginScreen onLogin={() => setScreen("hub")} />}
      {screen === "hub" && (
        <div style={{ display: "flex", flexDirection: "column", height: "100vh", fontFamily: tokens.font, background: tokens.bg }}>
          <Header showBack={false} onLogout={() => setScreen("login")} onHelp={() => {}} />
          <MainHub onNavigate={handleNavigate} vendorData={vendorData} customerData={customerData} />
        </div>
      )}
      {screen === "management" && (
        <ManagementScreen
          type={mgmtType}
          onBack={() => setScreen("hub")}
          onLogout={() => setScreen("login")}
          data={mgmtType === "vendor" ? vendorData : customerData}
          setData={mgmtType === "vendor" ? setVendorData : setCustomerData}
          initialView={initialView}
          onShowToast={showToast}
        />
      )}
    </>
  );
}