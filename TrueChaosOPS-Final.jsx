import { useState, useEffect } from "react";

const CLIENTS = [
  {
    id: 1, name: "Novu Hotel & Spa", contact: "James Mwangi",
    email: "james@novuhotel.co.ke", phone: "+254 712 345 678",
    package: "Premium Digital Package", retainer: 40000,
    status: "ACTIVE", darkColor: "#00ff41", lightColor: "#1a6edb",
    startDate: "2026-01-15", industry: "Hospitality",
    tasks: [
      { id: 1, title: "Lobby screen motion graphics", priority: "HIGH", status: "IN_PROGRESS", due: "2026-03-12" },
      { id: 2, title: "March promo poster",           priority: "HIGH", status: "PENDING",     due: "2026-03-10" },
      { id: 3, title: "Weekly content shoot",         priority: "MED",  status: "DONE",        due: "2026-03-06" },
      { id: 4, title: "Email campaign - Easter",      priority: "LOW",  status: "PENDING",     due: "2026-03-20" },
    ],
    invoices: [
      { id: "INV-001", amount: 40000, due: "2026-03-01", paid: true,  ref: "MPE7823KS" },
      { id: "INV-002", amount: 40000, due: "2026-04-01", paid: false, ref: "" },
    ],
    assets: ["logo.ai", "brand_guide.pdf", "hero_photos/", "menu_v3.pdf"],
    notes: [
      { date: "2026-03-04", text: "Client requested Easter campaign by March 20th. Budget approved." },
      { date: "2026-02-28", text: "Website SEO audit completed. 40% traffic increase reported." },
    ],
  },
  {
    id: 2, name: "Greenfield Academy", contact: "Dr. Wanjiku Kariuki",
    email: "wanjiku@greenfield.ac.ke", phone: "+254 723 456 789",
    package: "Growth Marketing Package", retainer: 25000,
    status: "ACTIVE", darkColor: "#00d4ff", lightColor: "#0d9e6e",
    startDate: "2026-02-01", industry: "Education",
    tasks: [
      { id: 5, title: "Admissions campaign graphics",      priority: "HIGH", status: "DONE",        due: "2026-03-01" },
      { id: 6, title: "School event poster - Open Day",    priority: "HIGH", status: "IN_PROGRESS", due: "2026-03-14" },
      { id: 7, title: "Google Business optimization",      priority: "MED",  status: "PENDING",     due: "2026-03-15" },
    ],
    invoices: [
      { id: "INV-003", amount: 25000, due: "2026-02-01", paid: true, ref: "MPE4411GT" },
      { id: "INV-004", amount: 25000, due: "2026-03-01", paid: true, ref: "MPE9923RK" },
    ],
    assets: ["school_logo.png", "brand_colors.pdf", "staff_photos/"],
    notes: [{ date: "2026-03-02", text: "Open Day is March 21st. All collateral needed by 14th." }],
  },
  {
    id: 3, name: "StackFlow Technologies", contact: "Brian Odhiambo",
    email: "brian@stackflow.io", phone: "+254 734 567 890",
    package: "Starter Visibility Package", retainer: 10000,
    status: "ACTIVE", darkColor: "#ff6b35", lightColor: "#d4470c",
    startDate: "2026-03-03", industry: "Tech Startup",
    tasks: [
      { id: 8,  title: "Brand identity design",      priority: "HIGH", status: "IN_PROGRESS", due: "2026-03-18" },
      { id: 9,  title: "Social media launch kit",    priority: "HIGH", status: "PENDING",     due: "2026-03-22" },
      { id: 10, title: "Website wireframes review",  priority: "MED",  status: "PENDING",     due: "2026-03-25" },
    ],
    invoices: [{ id: "INV-005", amount: 10000, due: "2026-03-03", paid: true, ref: "MPE1122SF" }],
    assets: ["brief.docx"],
    notes: [{ date: "2026-03-03", text: "New client onboarded. Product: project mgmt SaaS. Target: SMEs in EA." }],
  },
  {
    id: 4, name: "NexaBuild Systems", contact: "Amara Njoroge",
    email: "amara@nexabuild.co.ke", phone: "+254 745 678 901",
    package: "Starter Visibility Package", retainer: 10000,
    status: "ACTIVE", darkColor: "#b44fff", lightColor: "#7c3aed",
    startDate: "2026-03-06", industry: "Tech Startup",
    tasks: [
      { id: 11, title: "Logo design - 3 concepts", priority: "HIGH", status: "PENDING", due: "2026-03-16" },
      { id: 12, title: "Pitch deck design",        priority: "HIGH", status: "PENDING", due: "2026-03-20" },
      { id: 13, title: "LinkedIn brand setup",     priority: "LOW",  status: "PENDING", due: "2026-03-28" },
    ],
    invoices: [{ id: "INV-006", amount: 10000, due: "2026-03-06", paid: false, ref: "" }],
    assets: ["project_brief.pdf"],
    notes: [{ date: "2026-03-06", text: "Construction tech startup. Seeking investors. Pitch deck critical." }],
  },
];

const DELIVERABLES = [
  { date: "2026-03-10", client: "Novu Hotel",        item: "March Promo Poster",       type: "DESIGN" },
  { date: "2026-03-12", client: "Novu Hotel",        item: "Lobby Motion Graphics",    type: "MOTION" },
  { date: "2026-03-14", client: "Greenfield Academy",item: "Open Day Poster",          type: "DESIGN" },
  { date: "2026-03-15", client: "Greenfield Academy",item: "Google Business Opt.",     type: "SEO" },
  { date: "2026-03-16", client: "NexaBuild Systems", item: "Logo Concepts x3",         type: "BRAND" },
  { date: "2026-03-18", client: "StackFlow Tech",    item: "Brand Identity",           type: "BRAND" },
  { date: "2026-03-20", client: "NexaBuild Systems", item: "Pitch Deck Design",        type: "DESIGN" },
  { date: "2026-03-20", client: "Novu Hotel",        item: "Easter Email Campaign",    type: "MARKETING" },
  { date: "2026-03-22", client: "StackFlow Tech",    item: "Social Media Launch Kit",  type: "DESIGN" },
];

const NAV_ITEMS = [
  { id: "dashboard", icon: "▦", label: "Dashboard" },
  { id: "clients",   icon: "◉", label: "Clients" },
  { id: "tasks",     icon: "◆", label: "Tasks" },
  { id: "invoices",  icon: "◈", label: "Invoices" },
  { id: "calendar",  icon: "▤", label: "Calendar" },
  { id: "notes",     icon: "◇", label: "Notes" },
];

// ─── THEME TOKENS ─────────────────────────────────────────────────────────────
function getTheme(dark) {
  return dark ? {
    // backgrounds
    appBg:      "#050505",
    sidebarBg:  "#080808",
    cardBg:     "#0a0a0a",
    cardBg2:    "#080808",
    inputBg:    "#111",
    rowBg:      "#080808",
    // borders
    border:     "#1a1a1a",
    borderSoft: "#111",
    // text
    textPrimary:   "#e0e0e0",
    textSecondary: "#666",
    textMuted:     "#333",
    // accents
    accent:     "#00ff41",
    accentGlow: "0 0 16px rgba(0,255,65,0.3)",
    danger:     "#ff3333",
    warning:    "#ffaa00",
    success:    "#00ff41",
    info:       "#00d4ff",
    // tags
    tagDanger:  { color: "#ff3333",  bg: "rgba(255,51,51,0.1)" },
    tagWarning: { color: "#ffaa00",  bg: "rgba(255,170,0,0.1)" },
    tagSuccess: { color: "#00ff41",  bg: "rgba(0,255,65,0.08)" },
    tagInfo:    { color: "#00d4ff",  bg: "rgba(0,212,255,0.1)" },
    tagPurple:  { color: "#b44fff",  bg: "rgba(180,79,255,0.1)" },
    // priority
    priorityHigh: "#ff3333", priorityMed: "#ffaa00", priorityLow: "#00ff41",
    statusPending: "#ffaa00", statusInProgress: "#00d4ff", statusDone: "#00ff41", statusWaiting: "#b44fff",
    // type colors
    typeDesign: "#00d4ff", typeMotion: "#b44fff", typeSeo: "#00ff41", typeBrand: "#ff6b35", typeMarketing: "#ffaa00",
    // misc
    progressTrack: "#111",
    font: "'Courier New', 'Lucida Console', monospace",
    fontDisplay: "'Courier New', monospace",
    scanlines: true,
    navActiveText: "#00ff41",
    navActiveBg: "rgba(0,255,65,0.05)",
    navActiveBorder: "#00ff41",
    sidebarFooterColor: "#1a1a1a",
  } : {
    appBg:      "#f8f9fa",
    sidebarBg:  "#ffffff",
    cardBg:     "#ffffff",
    cardBg2:    "#fafafa",
    inputBg:    "#f9fafb",
    rowBg:      "#fafafa",
    border:     "#e5e7eb",
    borderSoft: "#f0f0f0",
    textPrimary:   "#111111",
    textSecondary: "#6b7280",
    textMuted:     "#d1d5db",
    accent:     "#111111",
    accentGlow: "none",
    danger:     "#dc2626",
    warning:    "#d97706",
    success:    "#16a34a",
    info:       "#1a6edb",
    tagDanger:  { color: "#dc2626", bg: "#fef2f2" },
    tagWarning: { color: "#d97706", bg: "#fffbeb" },
    tagSuccess: { color: "#16a34a", bg: "#f0fdf4" },
    tagInfo:    { color: "#1a6edb", bg: "#eff6ff" },
    tagPurple:  { color: "#7c3aed", bg: "#f5f3ff" },
    priorityHigh: "#dc2626", priorityMed: "#d97706", priorityLow: "#16a34a",
    statusPending: "#d97706", statusInProgress: "#1a6edb", statusDone: "#16a34a", statusWaiting: "#7c3aed",
    typeDesign: "#1a6edb", typeMotion: "#7c3aed", typeSeo: "#16a34a", typeBrand: "#d4470c", typeMarketing: "#d97706",
    progressTrack: "#f0f0f0",
    font: "'Inter', 'Helvetica Neue', Arial, sans-serif",
    fontDisplay: "'Inter', sans-serif",
    scanlines: false,
    navActiveText: "#111",
    navActiveBg: "#f3f4f6",
    navActiveBorder: "#111",
    sidebarFooterColor: "#9ca3af",
  };
}

export default function TrueChaosOPS() {
  const [dark, setDark]               = useState(true);
  const [active, setActive]           = useState("dashboard");
  const [selectedClient, setSelectedClient] = useState(null);
  const [time, setTime]               = useState(new Date());
  const [glitch, setGlitch]           = useState(false);
  const [transitioning, setTransitioning] = useState(false);

  const T = getTheme(dark);

  useEffect(() => { const t = setInterval(() => setTime(new Date()), 1000); return () => clearInterval(t); }, []);
  useEffect(() => {
    if (!dark) return;
    const g = setInterval(() => { setGlitch(true); setTimeout(() => setGlitch(false), 150); }, 9000);
    return () => clearInterval(g);
  }, [dark]);

  const toggleTheme = () => {
    setTransitioning(true);
    setTimeout(() => { setDark(d => !d); setTransitioning(false); }, 180);
  };

  const clientColor = (c) => dark ? c.darkColor : c.lightColor;

  const allTasks       = CLIENTS.flatMap(c => c.tasks.map(t => ({ ...t, clientName: c.name, clientColor: clientColor(c) })));
  const pendingTasks   = allTasks.filter(t => t.status !== "DONE");
  const highPriority   = allTasks.filter(t => t.priority === "HIGH" && t.status !== "DONE");
  const allInvoices    = CLIENTS.flatMap(c => c.invoices.map(i => ({ ...i, clientName: c.name, clientColor: clientColor(c) })));
  const unpaidInvoices = allInvoices.filter(i => !i.paid);
  const totalRetainer  = CLIENTS.reduce((s, c) => s + c.retainer, 0);
  const unpaidTotal    = unpaidInvoices.reduce((s, i) => s + i.amount, 0);

  const typeColor = { DESIGN: T.typeDesign, MOTION: T.typeMotion, SEO: T.typeSeo, BRAND: T.typeBrand, MARKETING: T.typeMarketing };
  const typeBg    = dark
    ? { DESIGN: "rgba(0,212,255,0.08)", MOTION: "rgba(180,79,255,0.08)", SEO: "rgba(0,255,65,0.06)", BRAND: "rgba(255,107,53,0.08)", MARKETING: "rgba(255,170,0,0.08)" }
    : { DESIGN: "#eff6ff", MOTION: "#f5f3ff", SEO: "#f0fdf4", BRAND: "#fff7ed", MARKETING: "#fffbeb" };

  const priorityColor = { HIGH: T.priorityHigh, MED: T.priorityMed, LOW: T.priorityLow };
  const priorityBg    = dark
    ? { HIGH: "rgba(255,51,51,0.1)", MED: "rgba(255,170,0,0.1)", LOW: "rgba(0,255,65,0.08)" }
    : { HIGH: "#fef2f2", MED: "#fffbeb", LOW: "#f0fdf4" };
  const statusColor   = { PENDING: T.statusPending, IN_PROGRESS: T.statusInProgress, DONE: T.statusDone, WAITING_APPROVAL: T.statusWaiting };
  const statusBg      = dark
    ? { PENDING: "rgba(255,170,0,0.1)", IN_PROGRESS: "rgba(0,212,255,0.1)", DONE: "rgba(0,255,65,0.08)", WAITING_APPROVAL: "rgba(180,79,255,0.1)" }
    : { PENDING: "#fffbeb", IN_PROGRESS: "#eff6ff", DONE: "#f0fdf4", WAITING_APPROVAL: "#f5f3ff" };

  // ─── SHARED STYLE HELPERS ──────────────────────────────────────────────────
  const card = (extraBorder) => ({
    background: T.cardBg,
    border: `1px solid ${extraBorder || T.border}`,
    borderRadius: dark ? 4 : 10,
    padding: 20,
    transition: "background 0.3s, border-color 0.3s",
  });
  const tag = (color, bg) => ({
    display: "inline-block", fontSize: 10,
    fontWeight: dark ? 400 : 600,
    letterSpacing: dark ? 1.5 : 0.3,
    color, background: bg,
    padding: "2px 8px",
    borderRadius: dark ? 2 : 20,
    border: dark ? `1px solid ${color}33` : "none",
  });
  const th = {
    textAlign: "left", fontSize: 10,
    fontWeight: dark ? 400 : 700,
    letterSpacing: dark ? 2 : 1,
    textTransform: "uppercase",
    color: T.textSecondary,
    padding: "8px 12px",
    borderBottom: `1px solid ${T.borderSoft}`,
  };
  const td = { padding: "11px 12px", borderBottom: `1px solid ${T.borderSoft}`, color: dark ? "#888" : "#374151", fontSize: 12 };
  const progressTrack = { height: dark ? 3 : 4, background: T.progressTrack, borderRadius: 4, marginTop: 6, overflow: "hidden" };
  const progressFill  = (pct, color) => ({ height: "100%", width: `${pct}%`, background: color, borderRadius: 4, boxShadow: dark ? `0 0 6px ${color}66` : "none" });
  const btn = (color, bg = "transparent") => ({
    background: bg, border: `${dark ? 1 : 1.5}px solid ${color}`,
    color, padding: "6px 14px",
    fontSize: dark ? 10 : 11,
    fontWeight: dark ? 400 : 600,
    letterSpacing: dark ? 1.5 : 0.3,
    cursor: "pointer", borderRadius: dark ? 2 : 6,
    fontFamily: T.font, transition: "all 0.12s",
  });

  // ─── TOGGLE SWITCH ─────────────────────────────────────────────────────────
  const ThemeToggle = () => (
    <div onClick={toggleTheme} style={{ display: "flex", alignItems: "center", gap: 8, cursor: "pointer", padding: "6px 10px", borderRadius: dark ? 2 : 20, border: `1px solid ${T.border}`, background: T.cardBg2, transition: "all 0.2s" }}>
      <span style={{ fontSize: 13 }}>{dark ? "☀" : "☽"}</span>
      <div style={{ position: "relative", width: 32, height: 17, background: dark ? "#1a1a1a" : "#e5e7eb", borderRadius: 20, border: `1px solid ${T.border}`, transition: "background 0.3s" }}>
        <div style={{ position: "absolute", top: 2, left: dark ? 2 : 15, width: 11, height: 11, borderRadius: "50%", background: dark ? T.accent : "#111", transition: "left 0.25s, background 0.3s", boxShadow: dark ? `0 0 6px ${T.accent}` : "none" }} />
      </div>
      <span style={{ fontSize: 10, color: T.textSecondary, letterSpacing: dark ? 1.5 : 0.5, fontFamily: T.font }}>{dark ? "DARK" : "LIGHT"}</span>
    </div>
  );

  // ─── VIEWS ─────────────────────────────────────────────────────────────────

  const Dashboard = () => (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 28 }}>
        <div>
          {dark && <div style={{ fontSize: 10, color: T.textMuted, letterSpacing: 3, marginBottom: 6 }}>&gt; SYSTEM ONLINE // TRUE CHAOS OPS_</div>}
          <div style={{ fontSize: 22, fontWeight: 800, color: dark ? T.accent : "#111", letterSpacing: dark ? 4 : -0.5, textShadow: dark ? T.accentGlow : "none", fontFamily: T.fontDisplay }}>
            {dark ? "COMMAND DASHBOARD" : "Command Dashboard"}
          </div>
          {!dark && <div style={{ fontSize: 12, color: T.textSecondary, marginTop: 4 }}>True Chaos Client Operations · Sunday, 8 March 2026</div>}
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <ThemeToggle />
          <div style={{ textAlign: "right" }}>
            <div style={{ fontSize: dark ? 14 : 24, fontWeight: 800, color: dark ? T.accent : "#111", letterSpacing: dark ? 2 : -1, textShadow: dark ? T.accentGlow : "none" }}>{time.toTimeString().slice(0, 8)}</div>
            <div style={{ fontSize: 10, color: T.textMuted, marginTop: 2 }}>{dark ? "SYS CLOCK" : "LIVE"}</div>
          </div>
        </div>
      </div>

      {/* KPI */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: dark ? 12 : 14, marginBottom: 20 }}>
        {[
          { label: dark ? "ACTIVE CLIENTS"   : "Active Clients",   value: CLIENTS.length,  color: dark ? T.accent : "#111", accent: dark ? T.accent : "#111",  sub: "+2 this week" },
          { label: dark ? "MONTHLY REVENUE"  : "Monthly Revenue",  value: `KES ${(totalRetainer/1000).toFixed(0)}K`, color: dark ? T.info : "#1a6edb", accent: dark ? T.info : "#1a6edb", sub: "combined retainer" },
          { label: dark ? "OPEN TASKS"       : "Open Tasks",       value: pendingTasks.length, color: T.warning, accent: T.warning, sub: `${highPriority.length} high priority` },
          { label: dark ? "UNPAID INVOICES"  : "Unpaid Invoices",  value: unpaidInvoices.length, color: T.danger, accent: T.danger, sub: `KES ${unpaidTotal.toLocaleString()}` },
        ].map(k => (
          <div key={k.label} style={{ background: T.cardBg, border: `1px solid ${T.border}`, borderTop: `3px solid ${k.accent}`, borderRadius: dark ? 4 : 10, padding: "18px 20px", transition: "all 0.3s" }}>
            <div style={{ fontSize: 10, color: T.textSecondary, letterSpacing: dark ? 2 : 1.5, textTransform: "uppercase", marginBottom: 8 }}>{k.label}</div>
            <div style={{ fontSize: 30, fontWeight: 800, color: k.color, lineHeight: 1, textShadow: dark ? `0 0 16px ${k.color}44` : "none" }}>{k.value}</div>
            <div style={{ fontSize: 11, color: T.textMuted, marginTop: 5 }}>{k.sub}</div>
          </div>
        ))}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 20 }}>
        {/* Client Roster */}
        <div style={card()}>
          <div style={{ fontSize: 11, fontWeight: 700, color: dark ? T.textSecondary : "#111", letterSpacing: dark ? 3 : 0.5, textTransform: "uppercase", marginBottom: 14 }}>{dark ? "CLIENT ROSTER — LIVE" : "Client Roster"}</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {CLIENTS.map(c => {
              const col = clientColor(c);
              const done = c.tasks.filter(t => t.status === "DONE").length;
              const pct  = c.tasks.length ? Math.round((done / c.tasks.length) * 100) : 0;
              return (
                <div key={c.id} onClick={() => { setSelectedClient(c.id); setActive("clients"); }}
                  style={{ display: "flex", alignItems: "center", gap: 12, padding: "10px 14px", background: T.cardBg2, borderRadius: dark ? 3 : 8, cursor: "pointer", border: `1px solid ${T.borderSoft}`, borderLeft: `${dark ? 2 : 3}px solid ${col}`, transition: "all 0.12s" }}>
                  <div style={{ width: dark ? 8 : 10, height: dark ? 8 : 10, background: col, borderRadius: "50%", boxShadow: dark ? `0 0 8px ${col}` : "none", flexShrink: 0 }} />
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: dark ? 12 : 13, fontWeight: 600, color: dark ? "#ccc" : "#111", marginBottom: 2 }}>{c.name}</div>
                    <div style={{ fontSize: 10, color: T.textSecondary }}>{c.package} · KES {c.retainer.toLocaleString()}/mo</div>
                    <div style={progressTrack}><div style={progressFill(pct, col)} /></div>
                  </div>
                  <div style={{ textAlign: "right" }}>
                    <div style={{ fontSize: 15, fontWeight: 800, color: col }}>{pct}%</div>
                    <div style={{ fontSize: 10, color: T.textMuted }}>{done}/{c.tasks.length}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Priority Tasks */}
        <div style={card()}>
          <div style={{ fontSize: 11, fontWeight: 700, color: dark ? T.textSecondary : "#111", letterSpacing: dark ? 3 : 0.5, textTransform: "uppercase", marginBottom: 14 }}>{dark ? "HIGH PRIORITY // ACTIVE" : "High Priority — Open"}</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
            {allTasks.filter(t => t.status !== "DONE").sort((a, b) => ({ HIGH: 0, MED: 1, LOW: 2 }[a.priority] - { HIGH: 0, MED: 1, LOW: 2 }[b.priority])).slice(0, 7).map(t => (
              <div key={t.id} style={{ display: "flex", alignItems: "center", gap: 10, padding: "9px 0", borderBottom: `1px solid ${T.borderSoft}` }}>
                <div style={{ width: 3, height: 28, background: priorityColor[t.priority], borderRadius: 2, flexShrink: 0, boxShadow: dark ? `0 0 6px ${priorityColor[t.priority]}88` : "none" }} />
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 12, fontWeight: 500, color: dark ? "#aaa" : "#111" }}>{t.title}</div>
                  <div style={{ fontSize: 10, color: T.textSecondary, marginTop: 2 }}>{t.clientName} · Due {t.due}</div>
                </div>
                <span style={tag(statusColor[t.status], statusBg[t.status])}>{t.status.replace("_", " ")}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Deliverables Timeline */}
      <div style={card()}>
        <div style={{ fontSize: 11, fontWeight: 700, color: dark ? T.textSecondary : "#111", letterSpacing: dark ? 3 : 0.5, textTransform: "uppercase", marginBottom: 14 }}>{dark ? "UPCOMING DELIVERABLES — MARCH 2026" : "Upcoming Deliverables — March 2026"}</div>
        <div style={{ display: "flex", gap: 10, overflowX: "auto", paddingBottom: 6 }}>
          {DELIVERABLES.map((d, i) => {
            const days = Math.ceil((new Date(d.date) - new Date("2026-03-08")) / 86400000);
            const tc = typeColor[d.type]; const tbg = typeBg[d.type];
            return (
              <div key={i} style={{ minWidth: 145, background: T.cardBg2, border: `1px solid ${T.border}`, borderTop: `${dark ? 2 : 3}px solid ${tc}`, borderRadius: dark ? 3 : 8, padding: 12, flexShrink: 0 }}>
                <div style={{ fontSize: 9, fontWeight: dark ? 400 : 700, color: tc, letterSpacing: dark ? 2 : 1, marginBottom: 6 }}>{d.type}</div>
                <div style={{ fontSize: 12, fontWeight: 600, color: dark ? "#bbb" : "#111", marginBottom: 4, lineHeight: 1.3 }}>{d.item}</div>
                <div style={{ fontSize: 10, color: T.textSecondary }}>{d.client}</div>
                <div style={{ fontSize: 18, fontWeight: 800, color: days <= 3 ? T.danger : days <= 7 ? T.warning : T.textMuted, marginTop: 8 }}>
                  {days <= 0 ? "TODAY" : `+${days}d`}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );

  const Clients = () => {
    const client = selectedClient ? CLIENTS.find(c => c.id === selectedClient) : null;
    const [tab, setTab] = useState("overview");
    const col = client ? clientColor(client) : null;

    if (client) return (
      <div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 24 }}>
          <div>
            <div style={{ fontSize: 12, color: T.textSecondary, cursor: "pointer", marginBottom: 8 }} onClick={() => setSelectedClient(null)}>← {dark ? "BACK TO ROSTER" : "Back to Roster"}</div>
            <div style={{ fontSize: 22, fontWeight: 800, color: col, letterSpacing: dark ? 3 : -0.5, textShadow: dark ? `0 0 20px ${col}44` : "none" }}>{client.name}</div>
            <div style={{ fontSize: 12, color: T.textSecondary, marginTop: 4 }}>{client.industry} · {client.package}</div>
          </div>
          <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
            <ThemeToggle />
            <span style={tag(T.success, dark ? "rgba(0,255,65,0.08)" : "#f0fdf4")}>{dark ? "ACTIVE" : "Active"}</span>
          </div>
        </div>

        <div style={{ display: "flex", gap: 8, marginBottom: 20 }}>
          {["overview","tasks","invoices","assets","notes"].map(t => (
            <button key={t} onClick={() => setTab(t)} style={{ ...btn(tab === t ? col : T.border, tab === t ? `${col}15` : "transparent"), textTransform: dark ? "uppercase" : "capitalize", fontWeight: tab === t ? 700 : 400 }}>{t}</button>
          ))}
        </div>

        {tab === "overview" && (
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
            <div style={{ ...card(`${col}44`), borderTop: `3px solid ${col}` }}>
              <div style={{ fontSize: 11, fontWeight: 700, color: dark ? T.textSecondary : "#111", letterSpacing: dark ? 3 : 0.5, textTransform: "uppercase", marginBottom: 14 }}>{dark ? "CONTACT INTEL" : "Contact Info"}</div>
              {[["Contact",client.contact],["Email",client.email],["Phone",client.phone],["Retainer",`KES ${client.retainer.toLocaleString()}/month`]].map(([k,v]) => (
                <div key={k} style={{ display: "flex", justifyContent: "space-between", padding: "9px 0", borderBottom: `1px solid ${T.borderSoft}` }}>
                  <span style={{ fontSize: 10, color: T.textSecondary, letterSpacing: dark ? 1.5 : 0 }}>{dark ? k.toUpperCase() : k}</span>
                  <span style={{ fontSize: 13, fontWeight: 500, color: dark ? "#aaa" : "#111" }}>{v}</span>
                </div>
              ))}
            </div>
            <div style={card()}>
              <div style={{ fontSize: 11, fontWeight: 700, color: dark ? T.textSecondary : "#111", letterSpacing: dark ? 3 : 0.5, textTransform: "uppercase", marginBottom: 14 }}>Task Summary</div>
              {["PENDING","IN_PROGRESS","DONE"].map(s => (
                <div key={s} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "9px 0", borderBottom: `1px solid ${T.borderSoft}` }}>
                  <span style={tag(statusColor[s], statusBg[s])}>{s.replace("_"," ")}</span>
                  <span style={{ fontSize: 22, fontWeight: 800, color: statusColor[s] }}>{client.tasks.filter(t => t.status === s).length}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === "tasks" && (
          <div style={card()}>
            <div style={{ fontSize: 11, fontWeight: 700, color: dark ? T.textSecondary : "#111", letterSpacing: dark ? 3 : 0.5, textTransform: "uppercase", marginBottom: 14 }}>Task Queue</div>
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 12 }}>
              <thead><tr>{["Task","Priority","Status","Due Date"].map(h => <th key={h} style={th}>{h}</th>)}</tr></thead>
              <tbody>{client.tasks.map(t => (
                <tr key={t.id}>
                  <td style={{ ...td, fontWeight: 500, color: dark ? "#ccc" : "#111" }}>{t.title}</td>
                  <td style={td}><span style={tag(priorityColor[t.priority], priorityBg[t.priority])}>{t.priority}</span></td>
                  <td style={td}><span style={tag(statusColor[t.status], statusBg[t.status])}>{t.status.replace("_"," ")}</span></td>
                  <td style={{ ...td, color: T.textSecondary }}>{t.due}</td>
                </tr>
              ))}</tbody>
            </table>
          </div>
        )}

        {tab === "invoices" && (
          <div style={card()}>
            <div style={{ fontSize: 11, fontWeight: 700, color: dark ? T.textSecondary : "#111", letterSpacing: dark ? 3 : 0.5, textTransform: "uppercase", marginBottom: 14 }}>Invoice Ledger</div>
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 12 }}>
              <thead><tr>{["Invoice","Amount","Due Date","Status","M-Pesa Ref"].map(h => <th key={h} style={th}>{h}</th>)}</tr></thead>
              <tbody>{client.invoices.map(inv => (
                <tr key={inv.id}>
                  <td style={{ ...td, fontWeight: 600, color: col }}>{inv.id}</td>
                  <td style={{ ...td, fontWeight: 600, color: dark ? "#ccc" : "#111" }}>KES {inv.amount.toLocaleString()}</td>
                  <td style={td}>{inv.due}</td>
                  <td style={td}><span style={tag(inv.paid ? T.success : T.danger, inv.paid ? (dark ? "rgba(0,255,65,0.08)" : "#f0fdf4") : (dark ? "rgba(255,51,51,0.1)" : "#fef2f2"))}>{inv.paid ? "PAID" : "UNPAID"}</span></td>
                  <td style={{ ...td, fontFamily: "monospace" }}>{inv.ref || "—"}</td>
                </tr>
              ))}</tbody>
            </table>
          </div>
        )}

        {tab === "assets" && (
          <div style={card()}>
            <div style={{ fontSize: 11, fontWeight: 700, color: dark ? T.textSecondary : "#111", letterSpacing: dark ? 3 : 0.5, textTransform: "uppercase", marginBottom: 14 }}>Asset Vault</div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
              {client.assets.map((a, i) => (
                <div key={i} style={{ background: T.cardBg2, border: `1px solid ${T.border}`, padding: "10px 16px", borderRadius: dark ? 3 : 8, display: "flex", alignItems: "center", gap: 8 }}>
                  <span style={{ color: col, fontSize: 15 }}>{a.endsWith("/") ? "▤" : "◫"}</span>
                  <span style={{ fontSize: 12, fontWeight: 500, color: dark ? "#888" : "#374151" }}>{a}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === "notes" && (
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {client.notes.map((n, i) => (
              <div key={i} style={{ ...card(), borderLeft: `${dark ? 2 : 4}px solid ${col}` }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
                  <span style={{ fontSize: 13, fontWeight: 700, color: col }}>{client.name}</span>
                  <span style={{ fontSize: 11, color: T.textSecondary }}>{n.date}</span>
                </div>
                <div style={{ fontSize: 13, color: dark ? "#888" : "#374151", lineHeight: 1.7 }}>{dark ? `> ${n.text}` : n.text}</div>
              </div>
            ))}
          </div>
        )}
      </div>
    );

    return (
      <div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 28 }}>
          <div>
            <div style={{ fontSize: 22, fontWeight: 800, color: dark ? T.accent : "#111", letterSpacing: dark ? 4 : -0.5, textShadow: dark ? T.accentGlow : "none" }}>{dark ? "CLIENT ROSTER" : "Client Roster"}</div>
            <div style={{ fontSize: 12, color: T.textSecondary, marginTop: 4 }}>{CLIENTS.length} active contracts · KES {totalRetainer.toLocaleString()}/mo total</div>
          </div>
          <ThemeToggle />
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {CLIENTS.map(c => {
            const col = clientColor(c);
            const done = c.tasks.filter(t => t.status === "DONE").length;
            const pct  = c.tasks.length ? Math.round((done / c.tasks.length) * 100) : 0;
            const unpaid = c.invoices.filter(i => !i.paid).length;
            return (
              <div key={c.id} onClick={() => setSelectedClient(c.id)}
                style={{ display: "grid", gridTemplateColumns: "auto 1fr auto auto auto", alignItems: "center", gap: 20, background: T.cardBg, border: `1px solid ${T.border}`, borderLeft: `${dark ? 3 : 4}px solid ${col}`, borderRadius: dark ? 4 : 10, padding: "14px 20px", cursor: "pointer", transition: "all 0.15s" }}>
                <div style={{ width: dark ? 8 : 10, height: dark ? 8 : 10, background: col, borderRadius: "50%", boxShadow: dark ? `0 0 10px ${col}` : "none" }} />
                <div>
                  <div style={{ fontSize: dark ? 13 : 15, fontWeight: 700, color: dark ? "#ccc" : "#111", marginBottom: 2 }}>{c.name}</div>
                  <div style={{ fontSize: 11, color: T.textSecondary }}>{c.contact} · {c.industry}</div>
                  <div style={progressTrack}><div style={progressFill(pct, col)} /></div>
                </div>
                <div style={{ textAlign: "center" }}>
                  <div style={{ fontSize: 18, fontWeight: 800, color: col }}>{pct}%</div>
                  <div style={{ fontSize: 10, color: T.textMuted }}>complete</div>
                </div>
                <div style={{ textAlign: "center" }}>
                  <div style={{ fontSize: 16, fontWeight: 700, color: dark ? "#00d4ff" : "#111" }}>KES {(c.retainer/1000).toFixed(0)}K</div>
                  <div style={{ fontSize: 10, color: T.textMuted }}>monthly</div>
                </div>
                <div>
                  <span style={tag(unpaid > 0 ? T.danger : T.success, unpaid > 0 ? (dark ? "rgba(255,51,51,0.1)" : "#fef2f2") : (dark ? "rgba(0,255,65,0.08)" : "#f0fdf4"))}>
                    {unpaid > 0 ? `${unpaid} unpaid` : "All clear"}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  const Tasks = () => {
    const columns = [
      { key: "PENDING",          label: dark ? "BACKLOG"      : "Backlog",      color: T.warning },
      { key: "IN_PROGRESS",      label: dark ? "IN PROGRESS"  : "In Progress",  color: T.info },
      { key: "WAITING_APPROVAL", label: dark ? "AWAITING"     : "Awaiting",     color: T.statusWaiting },
      { key: "DONE",             label: dark ? "SHIPPED"      : "Shipped",      color: T.success },
    ];
    return (
      <div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 28 }}>
          <div>
            <div style={{ fontSize: 22, fontWeight: 800, color: dark ? T.accent : "#111", letterSpacing: dark ? 4 : -0.5, textShadow: dark ? T.accentGlow : "none" }}>{dark ? "TASK MATRIX" : "Task Matrix"}</div>
            <div style={{ fontSize: 12, color: T.textSecondary, marginTop: 4 }}>{pendingTasks.length} open · {highPriority.length} high priority</div>
          </div>
          <ThemeToggle />
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 14 }}>
          {columns.map(col => {
            const ct = allTasks.filter(t => t.status === col.key);
            return (
              <div key={col.key} style={{ background: T.cardBg, border: `1px solid ${T.border}`, borderTop: `${dark ? 2 : 3}px solid ${col.color}`, borderRadius: dark ? 4 : 10, padding: 14, transition: "all 0.3s" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
                  <div style={{ fontSize: 11, fontWeight: dark ? 400 : 700, color: col.color, letterSpacing: dark ? 2 : 0.3 }}>{col.label}</div>
                  <div style={{ fontSize: 12, fontWeight: 700, background: `${col.color}18`, color: col.color, width: 22, height: 22, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center" }}>{ct.length}</div>
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                  {ct.map(t => (
                    <div key={t.id} style={{ background: T.cardBg2, border: `1px solid ${T.borderSoft}`, borderLeft: `${dark ? 2 : 3}px solid ${priorityColor[t.priority]}`, borderRadius: dark ? 3 : 7, padding: "10px 12px" }}>
                      <div style={{ fontSize: 12, fontWeight: 500, color: dark ? "#aaa" : "#111", marginBottom: 6, lineHeight: 1.4 }}>{t.title}</div>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                        <span style={{ fontSize: 10, color: t.clientColor, fontWeight: 600 }}>{t.clientName}</span>
                        <span style={tag(priorityColor[t.priority], priorityBg[t.priority])}>{t.priority}</span>
                      </div>
                      <div style={{ fontSize: 10, color: T.textMuted, marginTop: 5 }}>Due {t.due}</div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  const Invoices = () => {
    const paid = allInvoices.filter(i => i.paid);
    const unpaid = allInvoices.filter(i => !i.paid);
    const totalPaid = paid.reduce((s, i) => s + i.amount, 0);
    return (
      <div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 28 }}>
          <div>
            <div style={{ fontSize: 22, fontWeight: 800, color: dark ? T.accent : "#111", letterSpacing: dark ? 4 : -0.5, textShadow: dark ? T.accentGlow : "none" }}>{dark ? "INVOICE COMMAND" : "Invoice Command"}</div>
            <div style={{ fontSize: 12, color: T.textSecondary, marginTop: 4 }}>{allInvoices.length} total invoices</div>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <ThemeToggle />
            <div style={{ display: "flex", gap: 20 }}>
              <div style={{ textAlign: "center" }}>
                <div style={{ fontSize: 20, fontWeight: 800, color: T.success }}>KES {totalPaid.toLocaleString()}</div>
                <div style={{ fontSize: 10, color: T.textMuted }}>Collected</div>
              </div>
              <div style={{ width: 1, background: T.border }} />
              <div style={{ textAlign: "center" }}>
                <div style={{ fontSize: 20, fontWeight: 800, color: T.danger }}>KES {unpaidTotal.toLocaleString()}</div>
                <div style={{ fontSize: 10, color: T.textMuted }}>Outstanding</div>
              </div>
            </div>
          </div>
        </div>

        {unpaid.length > 0 && (
          <div style={{ ...card(dark ? "#ff333333" : "#fecaca"), background: dark ? "#080808" : "#fff5f5", marginBottom: 16 }}>
            <div style={{ fontSize: 11, fontWeight: 700, color: T.danger, marginBottom: 12 }}>⚠ {dark ? "OUTSTANDING — ACTION REQUIRED" : "Outstanding — Action Required"}</div>
            {unpaid.map(inv => (
              <div key={inv.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 0", borderBottom: `1px solid ${dark ? "#1a1a1a" : "#fee2e2"}` }}>
                <div>
                  <span style={{ fontSize: 13, fontWeight: 600, color: inv.clientColor }}>{inv.clientName}</span>
                  <span style={{ color: T.textMuted, fontSize: 11, marginLeft: 10 }}>{inv.id}</span>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                  <span style={{ fontSize: 15, fontWeight: 800, color: T.danger }}>KES {inv.amount.toLocaleString()}</span>
                  <span style={{ fontSize: 11, color: T.textSecondary }}>Due {inv.due}</span>
                  <button style={btn(T.success, dark ? "rgba(0,255,65,0.06)" : "#f0fdf4")}>Mark Paid</button>
                </div>
              </div>
            ))}
          </div>
        )}

        <div style={card()}>
          <div style={{ fontSize: 11, fontWeight: 700, color: dark ? T.textSecondary : "#111", letterSpacing: dark ? 3 : 0.5, textTransform: "uppercase", marginBottom: 14 }}>Full Ledger</div>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 12 }}>
            <thead><tr>{["Client","Invoice","Amount","Due","Status","M-Pesa Ref"].map(h => <th key={h} style={th}>{h}</th>)}</tr></thead>
            <tbody>{allInvoices.map(inv => (
              <tr key={inv.id}>
                <td style={{ ...td, fontWeight: 600, color: inv.clientColor }}>{inv.clientName}</td>
                <td style={{ ...td, color: T.textSecondary }}>{inv.id}</td>
                <td style={{ ...td, fontWeight: 700, color: dark ? "#ccc" : "#111" }}>KES {inv.amount.toLocaleString()}</td>
                <td style={td}>{inv.due}</td>
                <td style={td}><span style={tag(inv.paid ? T.success : T.danger, inv.paid ? (dark ? "rgba(0,255,65,0.08)" : "#f0fdf4") : (dark ? "rgba(255,51,51,0.1)" : "#fef2f2"))}>{inv.paid ? "PAID" : "UNPAID"}</span></td>
                <td style={{ ...td, fontFamily: "monospace", color: T.textSecondary }}>{inv.ref || "—"}</td>
              </tr>
            ))}</tbody>
          </table>
        </div>
      </div>
    );
  };

  const Calendar = () => {
    const today = 8;
    return (
      <div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 28 }}>
          <div>
            <div style={{ fontSize: 22, fontWeight: 800, color: dark ? T.accent : "#111", letterSpacing: dark ? 4 : -0.5, textShadow: dark ? T.accentGlow : "none" }}>{dark ? "DELIVERABLES CALENDAR" : "Deliverables Calendar"}</div>
            <div style={{ fontSize: 12, color: T.textSecondary, marginTop: 4 }}>March 2026 · {DELIVERABLES.length} scheduled deliverables</div>
          </div>
          <ThemeToggle />
        </div>
        <div style={{ ...card(), marginBottom: 16 }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(7,1fr)", gap: 6 }}>
            {["Mon","Tue","Wed","Thu","Fri","Sat","Sun"].map(d => (
              <div key={d} style={{ textAlign: "center", fontSize: 10, fontWeight: dark ? 400 : 700, color: T.textSecondary, padding: "6px 0", letterSpacing: dark ? 1 : 0 }}>{dark ? d.toUpperCase() : d}</div>
            ))}
            {Array.from({ length: 6 }, (_, i) => <div key={`p${i}`} />)}
            {Array.from({ length: 31 }, (_, i) => i + 1).map(d => {
              const dd = DELIVERABLES.filter(x => parseInt(x.date.slice(-2)) === d);
              const isToday = d === today; const isPast = d < today;
              return (
                <div key={d} style={{ background: isToday ? (dark ? "rgba(0,255,65,0.05)" : "#f0fdf4") : T.cardBg2, border: `1px solid ${isToday ? (dark ? T.accent : "#16a34a") : T.borderSoft}`, borderRadius: dark ? 3 : 6, padding: 6, minHeight: 56, transition: "all 0.3s" }}>
                  <div style={{ fontSize: 11, fontWeight: isToday ? 800 : 400, color: isToday ? T.success : isPast ? T.textMuted : dark ? "#444" : "#374151", marginBottom: 3 }}>{d}</div>
                  {dd.map((x, i) => (
                    <div key={i} style={{ fontSize: 8, fontWeight: 600, color: typeColor[x.type], background: typeBg[x.type], padding: "1px 4px", borderRadius: dark ? 2 : 3, marginBottom: 2, overflow: "hidden", whiteSpace: "nowrap", textOverflow: "ellipsis" }}>{x.item}</div>
                  ))}
                </div>
              );
            })}
          </div>
        </div>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          {Object.entries(typeColor).map(([type, color]) => (
            <span key={type} style={tag(color, typeBg[type])}>{type}</span>
          ))}
        </div>
      </div>
    );
  };

  const Notes = () => {
    const all = CLIENTS.flatMap(c => c.notes.map(n => ({ ...n, clientName: c.name, clientColor: clientColor(c) }))).sort((a, b) => b.date.localeCompare(a.date));
    return (
      <div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 28 }}>
          <div>
            <div style={{ fontSize: 22, fontWeight: 800, color: dark ? T.accent : "#111", letterSpacing: dark ? 4 : -0.5, textShadow: dark ? T.accentGlow : "none" }}>{dark ? "SESSION LOG" : "Session Log"}</div>
            <div style={{ fontSize: 12, color: T.textSecondary, marginTop: 4 }}>{all.length} entries across {CLIENTS.length} clients</div>
          </div>
          <ThemeToggle />
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {all.map((n, i) => (
            <div key={i} style={{ ...card(), borderLeft: `${dark ? 2 : 4}px solid ${n.clientColor}` }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
                <span style={{ fontSize: 13, fontWeight: 700, color: n.clientColor }}>{n.clientName}</span>
                <span style={{ fontSize: 11, color: T.textSecondary }}>{n.date}</span>
              </div>
              <div style={{ fontSize: 13, color: dark ? "#888" : "#374151", lineHeight: 1.7 }}>{dark ? `> ${n.text}` : n.text}</div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  const VIEWS = { dashboard: Dashboard, clients: Clients, tasks: Tasks, invoices: Invoices, calendar: Calendar, notes: Notes };
  const View = VIEWS[active];

  return (
    <div style={{ display: "flex", height: "100vh", background: T.appBg, fontFamily: T.font, color: T.textPrimary, transition: "background 0.3s, color 0.3s", opacity: transitioning ? 0 : 1 }}>
      <style>{`
        * { box-sizing: border-box; }
        ::-webkit-scrollbar { width: 5px; height: 5px; }
        ::-webkit-scrollbar-track { background: ${T.appBg}; }
        ::-webkit-scrollbar-thumb { background: ${T.border}; border-radius: 4px; }
        body { margin: 0; }
        ${dark ? `@keyframes blink { 0%,100%{opacity:1} 50%{opacity:0} }` : ""}
      `}</style>

      {/* Scanlines (dark only) */}
      {dark && (
        <div style={{ position: "fixed", top: 0, left: 0, right: 0, bottom: 0, backgroundImage: "repeating-linear-gradient(0deg,transparent,transparent 2px,rgba(0,0,0,0.12) 2px,rgba(0,0,0,0.12) 4px)", pointerEvents: "none", zIndex: 9999 }} />
      )}

      {/* Sidebar */}
      <div style={{ width: 220, background: T.sidebarBg, borderRight: `1px solid ${T.border}`, display: "flex", flexDirection: "column", flexShrink: 0, transition: "background 0.3s, border-color 0.3s" }}>
        <div style={{ padding: "24px 20px 20px", borderBottom: `1px solid ${T.border}` }}>
          <div style={{ fontSize: 9, color: T.textMuted, letterSpacing: 3, marginBottom: 4 }}>TRUE CHAOS ·</div>
          <div style={{ fontSize: 17, fontWeight: 800, color: dark ? T.accent : "#111", letterSpacing: dark ? 2 : 0.5, textShadow: dark ? (glitch ? "2px 0 #ff0040, -2px 0 #00d4ff" : T.accentGlow) : "none", transition: "text-shadow 0.1s" }}>
            T · C · O · S
          </div>
          <div style={{ fontSize: 9, color: T.textMuted, letterSpacing: 3, marginTop: 2 }}>CLIENT OPS SYSTEM</div>
        </div>

        <nav style={{ flex: 1, padding: "12px 0" }}>
          {NAV_ITEMS.map(item => (
            <div key={item.id}
              onClick={() => { setActive(item.id); setSelectedClient(null); }}
              style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 20px", cursor: "pointer", fontSize: dark ? 11 : 13, fontWeight: active === item.id ? (dark ? 400 : 600) : (dark ? 400 : 400), letterSpacing: dark ? 2 : 0, color: active === item.id ? T.navActiveText : T.textSecondary, background: active === item.id ? T.navActiveBg : "transparent", borderLeft: `${dark ? 2 : 3}px solid ${active === item.id ? T.navActiveBorder : "transparent"}`, transition: "all 0.12s" }}>
              <span style={{ fontSize: 14 }}>{item.icon}</span>
              <span>{dark ? item.label.toUpperCase() : item.label}</span>
            </div>
          ))}
        </nav>

        <div style={{ padding: "16px 20px", borderTop: `1px solid ${T.border}`, fontSize: 11, color: T.sidebarFooterColor, transition: "all 0.3s" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 6 }}>
            <div style={{ width: 7, height: 7, background: T.success, borderRadius: "50%", boxShadow: dark ? `0 0 6px ${T.success}` : "none" }} />
            <span style={{ color: dark ? "#2a2a2a" : "#374151", fontWeight: 600 }}>{dark ? "SYS ONLINE" : "System Online"}</span>
          </div>
          <div>{CLIENTS.length} clients · {pendingTasks.length} tasks</div>
          <div style={{ marginTop: 4, color: dark ? "#1a1a1a" : "#374151", fontWeight: 600 }}>KES {totalRetainer.toLocaleString()}/mo</div>
        </div>
      </div>

      {/* Main */}
      <main style={{ flex: 1, overflow: "auto", padding: "28px 32px", background: T.appBg, transition: "background 0.3s" }}>
        <View />
      </main>
    </div>
  );
}
