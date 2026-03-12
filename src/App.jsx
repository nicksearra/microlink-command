import { useState, useEffect } from "react";

// ═══════════════════════════════════════════════════════
// DESIGN TOKENS — Premium native-app aesthetic
// ═══════════════════════════════════════════════════════
const CREAM = "#F5F0E8";
const NAVY = "#0F2B4C";
const STEEL = "#3A5A8C";
const MID = "#5B7FAD";
const VERDANT = "#7BC4A0";
const VL = "#C2E8D4";
const WARM = "#C9956B";
const ICE = "#D6E3F0";
const SLATE = "#4A5568";
const BB = "#121B2B";

// Card washes — deep saturated diagonal gradients
const W = {
  sage:  { bg: "linear-gradient(135deg, #B5D0A0 0%, #CCDEBF 100%)", flat: "#B5D0A0", accent: "#6B9F55", light: "#CCDEBF" },
  pink:  { bg: "linear-gradient(135deg, #E0A8C0 0%, #F0CAD8 100%)", flat: "#E0A8C0", accent: "#C4688A", light: "#F0CAD8" },
  amber: { bg: "linear-gradient(135deg, #E0C890 0%, #EDD5A8 100%)", flat: "#E0C890", accent: "#B89840", light: "#EDD5A8" },
  sky:   { bg: "linear-gradient(135deg, #A0C4E0 0%, #BCD4EA 100%)", flat: "#A0C4E0", accent: "#4A8BBF", light: "#BCD4EA" },
  lilac: { bg: "linear-gradient(135deg, #C0ACD8 0%, #D6C8EA 100%)", flat: "#C0ACD8", accent: "#7C5BAF", light: "#D6C8EA" },
  cream: { bg: "linear-gradient(135deg, #DDD4C4 0%, #EDE8DE 100%)", flat: "#DDD4C4", accent: "#8A8070", light: "#EDE8DE" },
  white: { bg: "linear-gradient(135deg, #FFFFFF 0%, #F4F0EA 100%)", flat: "#FFFFFF", accent: NAVY, light: "#F4F0EA" },
};

const R = 24;
// Deeper shadows for more card float
const shadow = "0 6px 28px rgba(0,0,0,0.10), 0 2px 8px rgba(0,0,0,0.06)";
const shadowHover = "0 10px 40px rgba(0,0,0,0.14), 0 4px 12px rgba(0,0,0,0.08)";

// Glossy top-edge shine for glass-like card surfaces
const glossOverlay = {
  position: "absolute", top: 0, left: 0, right: 0, height: "60%",
  background: "linear-gradient(180deg, rgba(255,255,255,0.25) 0%, rgba(255,255,255,0.05) 30%, transparent 60%)",
  borderRadius: `${24}px ${24}px 0 0`, pointerEvents: "none", zIndex: 1,
};

const hashColor = (n) => {
  const pal = ["#7BC4A0","#3A5A8C","#C9956B","#7C5BAF","#C4688A","#5B7FAD","#D4A847","#4A8BBF","#B89840","#6B9F55"];
  let h = 0;
  for (let i = 0; i < n.length; i++) h = n.charCodeAt(i) + ((h << 5) - h);
  return pal[Math.abs(h) % pal.length];
};

// ═══ CSS KEYFRAMES ═══
const styleId = "ml-anim";
if (typeof document !== "undefined" && !document.getElementById(styleId)) {
  const s = document.createElement("style");
  s.id = styleId;
  s.textContent = `
    @keyframes ml-pulse { 0%,100%{opacity:1} 50%{opacity:0.6} }
  `;
  document.head.appendChild(s);
}

// ═══════════════════════════════════════════════════════
// MOCK DATA
// ═══════════════════════════════════════════════════════
const prevMtgs = [
  { id: 1, title: "Hydra Host \u2014 GPU Allocation Review", time: "14:00\u201315:00", cat: "Partner", wash: "sage",
    atts: [{ name: "Aaron Ginn" }, { name: "Garret Johnson" }],
    summary: "Hydra confirmed 4,800 GPU allocation for Newtown Creek Phase 1. H200 vs B200 rack density discussed at length \u2014 B200 offers 30% higher density but requires liquid cooling from day one. Aaron flagged CoreWeave\u2019s active RFP and urged us to move quickly on the site proposal before April 15. Joint presentation deck requested by end of March for their board review.",
    keyDecisions: ["4,800 GPU allocation confirmed for Phase 1", "B200 racks selected over H200 (higher density, liquid-cooled)", "Site proposal submission deadline: April 15", "Joint deck needed for Hydra board review by March 31"],
    keyQuote: "\u201CIf you can get us the site proposal before CoreWeave locks their next three sites, you\u2019re in pole position.\u201D \u2014 Aaron Ginn",
    actions: [{ text: "Draft site proposal for CoreWeave RFP", p: "critical" }, { text: "Joint presentation deck by end of March", p: "high" }, { text: "Get B200 liquid cooling specs from Vertiv", p: "high" }] },
  { id: 2, title: "Ed / KCN \u2014 Funding Structure", time: "16:30\u201317:00", cat: "Investor", wash: "amber",
    atts: [{ name: "Ed (KCN)" }],
    summary: "$25M equity slot remains unfilled. Ed is targeting sovereign wealth funds, with ADIA as the primary lead through his Dubai network. Discussed vesting structure: 4yr/1yr cliff, standard for infrastructure plays. Ed requested a 2-page ADIA-format investment summary emphasizing ESG and industrial symbiosis angles. Need a parallel SWF path beyond ADIA as a fallback.",
    keyDecisions: ["Target: ADIA via Ed\u2019s Dubai network (primary)", "Vesting: 4-year with 1-year cliff", "ESG + industrial symbiosis framing for sovereign wealth", "Need parallel SWF path (Mubadala, ADIA alternatives)"],
    keyQuote: "\u201CSovereign wealth funds love infrastructure with an ESG story. Yours is one of the best I\u2019ve seen \u2014 real circular economy, not greenwashing.\u201D \u2014 Ed",
    actions: [{ text: "2-page ADIA investment summary", p: "critical" }, { text: "Identify parallel SWF paths", p: "high" }, { text: "Financial model update with ESG metrics", p: "high" }] },
];

const upMtgs = [
  { id: 10, title: "NVIDIA Public Sector Follow-up", time: "09:00\u201309:30", when: "Today", wash: "sky",
    atts: [{ name: "Jumbi Edulbehram", role: "Director, Public Sector" }, { name: "John Ashley", role: "Solutions Architect" }],
    company: "NVIDIA \u2014 GPU / AI Infrastructure. ~$3T market cap. Inception member with 4 products registered.",
    prep: "Lead with Newtown Creek 10MW deployment. Ask about DGX Station availability timeline. Request GTC side meeting. Emphasize Inception membership and 4 registered products.",
    talkingPoints: ["Newtown Creek site: 10MW, NYC, industrial symbiosis", "DGX Station for edge inference", "GTC side meeting request", "Sovereign AI infrastructure angle"] },
  { id: 11, title: "Intro Call \u2014 Anaergia Partnership", time: "15:00\u201315:45", when: "Today", wash: "sage",
    atts: [{ name: "Yaniv Scherson", role: "CTO" }, { name: "Lisa Park", role: "Business Development" }],
    company: "Anaergia Inc. \u2014 Waste-to-Resource Tech. TSX: ANRG. 40+ municipal partnerships globally. Rialto facility processing 700 tonnes/day.",
    prep: "Lead with mutual value: waste heat from compute stabilizes anaerobic digesters, biogas powers compute. Reference Rialto facility. Frame as replicable model for municipal partnerships.",
    talkingPoints: ["Waste heat \u2192 digester stabilization", "Biogas \u2192 compute power", "Rialto 700t/day reference", "Municipal partnership model"] },
  { id: 12, title: "Empire AI \u2014 Compute Infrastructure", time: "10:00\u201310:30", when: "Tomorrow", wash: "amber",
    atts: [{ name: "Rachel Torres", role: "Infrastructure Lead" }],
    company: "Empire AI \u2014 NYS public benefit corp. $400M state commitment. Mission: democratize AI compute access.",
    prep: "THE anchor tenant play. Present ROI comparison vs NYC colocation. Lead with public benefit angle. Have hard PUE numbers and cost/GPU-hour ready.",
    talkingPoints: ["ROI vs NYC colo pricing", "Public benefit alignment", "PUE \u2264 1.15 target", "Cost/GPU-hour advantage"] },
  { id: 13, title: "Vertiv \u2014 Thermal Management", time: "14:00\u201314:30", when: "Thu 14 Mar", wash: "sky",
    atts: [{ name: "Marcus Webb", role: "VP Engineering" }],
    company: "Vertiv Holdings \u2014 $7B+ revenue. Critical digital infrastructure and thermal management. CoolTera acquisition for 150kW+ rack cooling.",
    prep: "Bring TPM spec + 3-loop thermal architecture. Explore co-development opportunity. CoolTera system integration for high-density racks. Discuss pilot programme.",
    talkingPoints: ["3-loop thermal architecture", "TPM spec review", "CoolTera for 150kW+ racks", "Pilot co-development"] },
];

const outreachContacts = [
  { name: "Ross Finman", company: "Augmodo" }, { name: "Kyle Machulis", company: "Augmodo" },
  { name: "Mohammad Rastegari", company: "ElastixAI" }, { name: "Jayesh Gupta", company: "Silurian AI" },
  { name: "Jerry Zhou", company: "Supio" }, { name: "Grin Lord", company: "mpathic" },
  { name: "Vijaye Raji", company: "Statsig" }, { name: "Rishi Bhuta", company: "Decohere" },
  { name: "Marcus Webb", company: "Vertiv" }, { name: "Aaron Ginn", company: "Hydra Host" },
  { name: "Rachel Torres", company: "Empire AI" }, { name: "Jumbi Edulbehram", company: "NVIDIA" },
  { name: "Lisa Park", company: "Anaergia" }, { name: "Yaniv Scherson", company: "Anaergia" },
  { name: "Brian Cope", company: "Copperbell" },
];
const liMsg = "Hi [NAME], I\u2019m Nick Searra, co-founder of MicroLink Data Centers. We deploy sustainable AI compute infrastructure inside industrial facilities \u2014 capturing waste heat to power host operations. I\u2019d love to connect and share what we\u2019re building. Looking forward to it.";

const newsItems = [
  { id: 1, source: "Data Center Dynamics", time: "2h ago", title: "CoreWeave Secures $12B Credit Facility for GPU Cloud Expansion", summary: "CoreWeave closed a massive credit facility backed by NVIDIA GPU collateral, signalling aggressive expansion across 14 new US sites.", tag: "Competitor Intel", wash: "amber", relevance: "Direct competitor for anchor tenancy at Newtown Creek. This funding means CoreWeave is actively seeking sites NOW." },
  { id: 2, source: "Bloomberg", time: "5h ago", title: "NYC Announces $2B Green Infrastructure Bond for Municipal Sustainability", summary: "New York City will issue $2B in green bonds targeting waste-to-energy, district heating, and sustainable data centre projects.", tag: "Funding", wash: "sage", relevance: "MicroLink\u2019s Newtown Creek deployment qualifies under multiple green bond categories. Alternative funding path \u2014 worth flagging to Ed." },
  { id: 3, source: "The Verge", time: "8h ago", title: "NVIDIA GTC 2026 Preview: DGX Stations, Sovereign AI, and the Edge", summary: "NVIDIA expected to announce expanded DGX Station availability and sovereign AI infrastructure programme for state and local governments.", tag: "Partner News", wash: "sky", relevance: "Directly relevant to today\u2019s call with Jumbi and John. Ask about DGX Station and sovereign AI \u2014 MicroLink could be a deployment partner." },
];

const tasks = [
  { id: "n1", text: "Draft CoreWeave site proposal", due: "Tue 18 Mar", p: "critical" },
  { id: "n2", text: "Empire AI ROI comparison", due: "Wed 12 Mar", p: "critical" },
  { id: "n3", text: "Update financial model", due: "Fri 14 Mar", p: "high" },
  { id: "i1", text: "File patent ML-IND-001", due: "Sun 16 Mar", p: "critical" },
  { id: "a1", text: "Confirm Columbus logistics", due: "Fri 14 Mar", p: "high" },
  { id: "a2", text: "Book Seattle accommodation", due: "Mon 17 Mar", p: "medium" },
  { id: "n4", text: "Confirm DEP site access", due: "Mon 17 Mar", p: "medium" },
  { id: "i2", text: "ThermalSync trademark", due: "Wed 19 Mar", p: "high" },
  { id: "a3", text: "DC outreach packet", due: "Fri 21 Mar", p: "high" },
  { id: "i3", text: "SPV operating agreement", due: "Mon 17 Mar", p: "high" },
  { id: "a4", text: "Schedule Seattle meetings", due: "Wed 19 Mar", p: "medium" },
];

// ═══════════════════════════════════════════════════════
// COMPONENTS
// ═══════════════════════════════════════════════════════
const Avatar = ({ name, size = 32 }) => {
  const ini = name.split(" ").map(n => n[0]).join("").slice(0, 2);
  return (
    <div style={{
      width: size, height: size, borderRadius: "50%", background: hashColor(name),
      display: "flex", alignItems: "center", justifyContent: "center",
      fontSize: size * 0.34, fontWeight: 700, color: "#fff",
      fontFamily: "'Nunito Sans',sans-serif", flexShrink: 0,
      boxShadow: "0 2px 8px rgba(0,0,0,0.15)",
    }}>{ini}</div>
  );
};

const Badge = ({ color, children }) => (
  <span style={{
    fontSize: 8, fontWeight: 700, padding: "4px 10px", borderRadius: 99,
    background: `${color}20`, color, textTransform: "uppercase",
    letterSpacing: "0.05em", whiteSpace: "nowrap", display: "inline-block",
  }}>{children}</span>
);

const TodayBadge = () => (
  <span style={{
    fontSize: 8, fontWeight: 700, padding: "4px 10px", borderRadius: 99,
    background: `${VERDANT}25`, color: VERDANT, textTransform: "uppercase",
    letterSpacing: "0.05em", display: "inline-block",
    animation: "ml-pulse 2.5s ease-in-out infinite",
    boxShadow: `0 0 8px ${VERDANT}30`,
  }}>Today</span>
);

const PriorityBadge = ({ p }) => {
  const m = {
    critical: ["#F5C4C4", "#9B2020", "0 0 6px rgba(155,32,32,0.25)"],
    high: ["#F0D898", "#7A5A10", "none"],
    medium: ["#B8D4EC", "#2E6B8A", "none"],
  };
  const [bg, c, glow] = m[p] || m.medium;
  return <span style={{
    fontSize: 8, fontWeight: 700, padding: "4px 10px", borderRadius: 99,
    background: bg, color: c, textTransform: "uppercase", letterSpacing: "0.05em",
    whiteSpace: "nowrap", display: "inline-block", boxShadow: glow,
  }}>{p}</span>;
};

const Section = ({ children }) => (
  <div style={{
    fontSize: 9, fontWeight: 700, color: NAVY, textTransform: "uppercase",
    letterSpacing: "0.06em", marginBottom: 14,
    fontFamily: "'Avenir Next LT Pro','Avenir','Nunito Sans',sans-serif",
  }}>{children}</div>
);

const Chev = ({ open }) => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"
    style={{ transform: open ? "rotate(90deg)" : "rotate(0)", transition: "transform 0.25s ease" }}>
    <polyline points="9 18 15 12 9 6" />
  </svg>
);

// ═══ MEETING CARD ═══
// Both previous and upcoming meetings can expand.
// Previous: key decisions, key quote, action items, Draft Follow-up + Transcript buttons
// Upcoming: company overview, attendee roles, talking points
const MeetingCard = ({ m, showPrep }) => {
  const [open, setOpen] = useState(false);
  const w = W[m.wash] || W.cream;
  const isPrev = !showPrep;
  const hasExpandable = showPrep ? !!m.prep : !!(m.keyDecisions || m.keyQuote);
  return (
    <div
      style={{
        background: w.bg, borderRadius: R, boxShadow: shadow,
        overflow: "hidden", position: "relative",
        transition: "transform 0.2s ease, box-shadow 0.2s ease",
      }}
      onMouseOver={e => { e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = shadowHover; }}
      onMouseOut={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = shadow; }}
    >
      {/* Glossy shine overlay */}
      <div style={glossOverlay} />
      <div style={{
        position: "absolute", top: 0, left: 0, width: 5, height: "100%",
        background: w.accent, borderRadius: `${R}px 0 0 ${R}px`, zIndex: 2,
      }} />
      <div style={{ padding: "18px 20px 16px 24px" }}>
        {/* Time + badges */}
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
          <span style={{
            fontSize: 10, fontWeight: 600, color: w.accent,
            fontFamily: "'DM Mono',monospace",
            background: "rgba(255,255,255,0.5)", backdropFilter: "blur(4px)",
            padding: "3px 10px", borderRadius: 10,
          }}>{m.time}</span>
          {m.when === "Today" ? <TodayBadge /> : m.when ? <Badge color={w.accent}>{m.when}</Badge> : null}
          {m.cat && <Badge color={w.accent}>{m.cat}</Badge>}
        </div>
        {/* Title */}
        <div style={{
          fontSize: 14, fontWeight: 700, color: NAVY, lineHeight: 1.3,
          fontFamily: "'Avenir Next LT Pro','Avenir',sans-serif", marginBottom: 8,
        }}>{m.title}</div>
        {/* Summary — always visible, 2-3 lines */}
        <p style={{
          margin: "0 0 12px", fontSize: 11, color: SLATE, lineHeight: 1.7,
          display: "-webkit-box", WebkitLineClamp: 3, WebkitBoxOrient: "vertical",
          overflow: "hidden",
        }}>{m.summary || m.company}</p>
        {/* Action items collapsed */}
        {m.actions && !open && (
          <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 10 }}>
            {m.actions.slice(0, 2).map((a, i) => (
              <div key={i} style={{
                display: "flex", alignItems: "center", gap: 5, fontSize: 9.5, color: NAVY,
                background: "rgba(255,255,255,0.5)", backdropFilter: "blur(4px)",
                padding: "4px 10px", borderRadius: 10,
              }}>
                <PriorityBadge p={a.p} />
                <span>{a.text}</span>
              </div>
            ))}
            {m.actions.length > 2 && <span style={{ fontSize: 9, color: SLATE, alignSelf: "center" }}>+{m.actions.length - 2} more</span>}
          </div>
        )}
        {/* Avatars + expand */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
            {m.atts.map((a, i) => <Avatar key={i} name={a.name} size={28} />)}
            <span style={{ fontSize: 10, color: SLATE, marginLeft: 4 }}>
              {m.atts.map(a => a.name.split(" ")[0]).join(", ")}
            </span>
          </div>
          {hasExpandable && (
            <button onClick={() => setOpen(!open)} style={{
              cursor: "pointer", color: w.accent, display: "flex", alignItems: "center", gap: 5,
              background: "rgba(255,255,255,0.45)", backdropFilter: "blur(8px)",
              border: "1px solid rgba(255,255,255,0.5)", borderRadius: 12,
              padding: "5px 12px", fontSize: 9, fontWeight: 600, fontFamily: "inherit",
              transition: "all 0.2s",
            }}>
              {open ? "Hide" : isPrev ? "Details" : "Prep"} <Chev open={open} />
            </button>
          )}
        </div>
      </div>

      {/* ═══ EXPANDED: PREVIOUS MEETING ═══ */}
      {open && isPrev && hasExpandable && (
        <div style={{ padding: "0 20px 18px 24px" }}>
          <div style={{ height: 1, background: `${w.accent}20`, marginBottom: 14 }} />
          <p style={{ margin: "0 0 14px", fontSize: 11.5, color: NAVY, lineHeight: 1.7 }}>{m.summary}</p>
          {/* Key decisions */}
          {m.keyDecisions && (
            <div style={{
              background: "rgba(255,255,255,0.35)", backdropFilter: "blur(12px)",
              border: "1px solid rgba(255,255,255,0.4)", borderRadius: 16,
              padding: "14px 16px", marginBottom: 12,
            }}>
              <div style={{ fontSize: 8, fontWeight: 700, color: NAVY, textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 8, opacity: 0.6 }}>
                Key Decisions
              </div>
              {m.keyDecisions.map((d, i) => (
                <div key={i} style={{ fontSize: 10.5, color: NAVY, lineHeight: 1.5, paddingLeft: 12, position: "relative", marginBottom: 4 }}>
                  <span style={{ position: "absolute", left: 0, color: w.accent, fontWeight: 700 }}>{"\u2022"}</span>
                  {d}
                </div>
              ))}
            </div>
          )}
          {/* Key quote */}
          {m.keyQuote && (
            <div style={{
              background: `${WARM}12`, borderRadius: 14, padding: "14px 18px",
              borderLeft: `4px solid ${WARM}`, marginBottom: 12,
              fontStyle: "italic",
            }}>
              <div style={{ fontSize: 8, fontWeight: 700, color: WARM, textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 6, fontStyle: "normal" }}>
                Key Quote
              </div>
              <div style={{ fontSize: 11.5, color: NAVY, lineHeight: 1.6 }}>{m.keyQuote}</div>
            </div>
          )}
          {/* Action items — full */}
          {m.actions && (
            <div style={{ marginBottom: 14 }}>
              <div style={{ fontSize: 8, fontWeight: 700, color: NAVY, textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 8, opacity: 0.6 }}>
                Action Items
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                {m.actions.map((a, i) => (
                  <div key={i} style={{
                    display: "flex", alignItems: "center", gap: 8, fontSize: 10.5, color: NAVY,
                    background: "rgba(255,255,255,0.4)", backdropFilter: "blur(4px)",
                    padding: "6px 12px", borderRadius: 12,
                  }}>
                    <PriorityBadge p={a.p} />
                    <span>{a.text}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
          {/* Action buttons */}
          <div style={{ display: "flex", gap: 8 }}>
            <button style={{
              padding: "8px 16px", borderRadius: 14, border: "none", cursor: "pointer",
              background: `linear-gradient(135deg, ${VERDANT}, #58A87A)`,
              color: "#fff", fontSize: 10, fontWeight: 700, fontFamily: "inherit",
              boxShadow: `0 3px 12px ${VERDANT}40, inset 0 1px 0 rgba(255,255,255,0.2)`,
              display: "flex", alignItems: "center", gap: 5, transition: "all 0.2s",
            }}>
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <line x1="22" y1="2" x2="11" y2="13" /><polygon points="22 2 15 22 11 13 2 9 22 2" />
              </svg>
              Draft Follow-up
            </button>
            <button style={{
              padding: "8px 16px", borderRadius: 14, cursor: "pointer",
              background: "rgba(255,255,255,0.5)", backdropFilter: "blur(8px)",
              border: "1px solid rgba(255,255,255,0.5)",
              color: NAVY, fontSize: 10, fontWeight: 600, fontFamily: "inherit",
              boxShadow: "0 2px 8px rgba(0,0,0,0.06), inset 0 1px 0 rgba(255,255,255,0.6)",
              display: "flex", alignItems: "center", gap: 5, transition: "all 0.2s",
            }}>
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke={NAVY} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><polyline points="14 2 14 8 20 8" />
              </svg>
              Transcript
            </button>
          </div>
        </div>
      )}

      {/* ═══ EXPANDED: UPCOMING MEETING (prep) ═══ */}
      {open && showPrep && m.prep && (
        <div style={{ padding: "0 20px 18px 24px" }}>
          <div style={{ height: 1, background: `${w.accent}20`, marginBottom: 14 }} />
          <div style={{
            background: "rgba(255,255,255,0.35)", backdropFilter: "blur(12px)",
            border: "1px solid rgba(255,255,255,0.4)", borderRadius: 16,
            padding: "14px 16px", marginBottom: 12,
          }}>
            <div style={{ fontSize: 8, fontWeight: 700, color: NAVY, textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 4, opacity: 0.6 }}>Company</div>
            <p style={{ margin: 0, fontSize: 11, color: NAVY, lineHeight: 1.6 }}>{m.company}</p>
          </div>
          {m.atts.some(a => a.role) && (
            <div style={{ display: "flex", gap: 8, marginBottom: 12, flexWrap: "wrap" }}>
              {m.atts.filter(a => a.role).map((a, i) => (
                <div key={i} style={{
                  display: "flex", alignItems: "center", gap: 8,
                  background: "rgba(255,255,255,0.3)", backdropFilter: "blur(8px)",
                  border: "1px solid rgba(255,255,255,0.35)", borderRadius: 12,
                  padding: "6px 12px",
                }}>
                  <Avatar name={a.name} size={22} />
                  <div>
                    <div style={{ fontSize: 10, fontWeight: 600, color: NAVY }}>{a.name}</div>
                    <div style={{ fontSize: 8, color: SLATE }}>{a.role}</div>
                  </div>
                </div>
              ))}
            </div>
          )}
          {m.talkingPoints && (
            <div style={{
              background: `${WARM}10`, borderRadius: 14, padding: "12px 16px",
              borderLeft: `4px solid ${WARM}`,
            }}>
              <div style={{ fontSize: 8, fontWeight: 700, color: WARM, textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 6 }}>Talking Points</div>
              {m.talkingPoints.map((tp, i) => (
                <div key={i} style={{ fontSize: 10.5, color: NAVY, lineHeight: 1.5, paddingLeft: 10, position: "relative", marginBottom: 3 }}>
                  <span style={{ position: "absolute", left: 0, color: VERDANT, fontWeight: 700 }}>{"\u2022"}</span>
                  {tp}
                </div>
              ))}
            </div>
          )}
          {!m.talkingPoints && m.prep && (
            <div style={{
              background: `${WARM}10`, borderRadius: 14, padding: "12px 16px",
              borderLeft: `4px solid ${WARM}`,
            }}>
              <div style={{ fontSize: 8, fontWeight: 700, color: WARM, textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 4 }}>Prep Notes</div>
              <p style={{ margin: 0, fontSize: 11, color: NAVY, lineHeight: 1.6 }}>{m.prep}</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

// ═══════════════════════════════════════════════════════
// MAIN APP
// ═══════════════════════════════════════════════════════
export default function App() {
  const [tab, setTab] = useState("brief");
  const [done, setDone] = useState({});
  const [copied, setCopied] = useState(null);
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const t = setInterval(() => setTime(new Date()), 60000);
    return () => clearInterval(t);
  }, []);

  const copyLI = (name, id) => {
    navigator.clipboard.writeText(liMsg.replace("[NAME]", name.split(" ")[0]));
    setCopied(id);
    setTimeout(() => setCopied(null), 2000);
  };

  const tabDef = [
    { id: "brief", label: "Command Brief", emoji: "\uD83D\uDCCB" },
    { id: "outreach", label: "Outreach", emoji: "\uD83D\uDCE8" },
    { id: "news", label: "News & Tasks", emoji: "\uD83D\uDCF0" },
  ];

  return (
    <div style={{
      minHeight: "100vh",
      background: "radial-gradient(ellipse at top center, #F5F0E8 0%, #EDE7DC 50%, #E0D8CC 100%)",
      fontFamily: "'Nunito Sans','Segoe UI',sans-serif",
    }}>

      {/* ═══ HEADER — Frosted glass ═══ */}
      <div style={{
        background: "rgba(15,43,76,0.85)",
        backdropFilter: "blur(16px)", WebkitBackdropFilter: "blur(16px)",
        borderBottom: "1px solid rgba(255,255,255,0.08)",
        padding: "22px 36px 0",
        position: "relative", overflow: "hidden",
      }}>
        {/* Glass shimmer overlay */}
        <div style={{
          position: "absolute", top: 0, left: 0, right: 0, bottom: 0,
          background: "linear-gradient(135deg, rgba(255,255,255,0.06) 0%, transparent 40%, rgba(255,255,255,0.03) 100%)",
          pointerEvents: "none",
        }} />
        {/* Blob 1: green-to-teal ambient glow, top-right of header */}
        <div style={{
          position: "absolute", top: -60, right: -40, width: 300, height: 300,
          background: "radial-gradient(ellipse at center, rgba(123,196,160,0.15) 0%, rgba(123,196,160,0.06) 40%, transparent 70%)",
          borderRadius: "50%", pointerEvents: "none", filter: "blur(40px)",
        }} />
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 18 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <div style={{
              width: 38, height: 38, borderRadius: 12,
              background: `linear-gradient(135deg, ${VERDANT}, ${VL})`,
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 17, fontWeight: 800, color: NAVY,
              boxShadow: `0 4px 16px rgba(123,196,160,0.4)`,
            }}>M</div>
            <div>
              <span style={{
                fontSize: 9, fontWeight: 600, color: ICE,
                letterSpacing: "0.12em", textTransform: "uppercase",
              }}>MicroLink Command</span>
              <h1 style={{
                margin: 0, fontSize: 28, fontWeight: 300, color: "#fff",
                fontFamily: "'Playfair Display',Georgia,serif",
                textShadow: "0 2px 12px rgba(0,0,0,0.2)",
              }}>
                Good {time.getHours() < 12 ? "morning" : time.getHours() < 17 ? "afternoon" : "evening"}, Nick
              </h1>
            </div>
          </div>
          <div style={{ textAlign: "right" }}>
            <div style={{ fontSize: 10, color: ICE, opacity: 0.7 }}>
              {time.toLocaleDateString("en-ZA", { weekday: "long", day: "numeric", month: "long", year: "numeric" })}
            </div>
            <div style={{
              fontSize: 20, fontWeight: 300, color: "#fff",
              fontFamily: "'DM Mono',monospace",
              textShadow: "0 1px 8px rgba(0,0,0,0.15)",
            }}>{time.toLocaleTimeString("en-ZA", { hour: "2-digit", minute: "2-digit" })} SAST</div>
          </div>
        </div>
        {/* Tab bar */}
        <div style={{
          display: "flex", gap: 0, position: "relative", zIndex: 1,
          background: "rgba(255,255,255,0.06)", backdropFilter: "blur(8px)",
          borderRadius: "14px 14px 0 0", marginLeft: -8, marginRight: -8, paddingLeft: 8,
        }}>
          {tabDef.map(t => (
            <button key={t.id} onClick={() => setTab(t.id)} style={{
              display: "flex", alignItems: "center", gap: 8, padding: "12px 24px",
              border: "none", cursor: "pointer", background: "transparent",
              borderBottom: tab === t.id ? `3px solid ${VERDANT}` : "3px solid transparent",
              color: tab === t.id ? "#fff" : `${ICE}70`,
              fontWeight: tab === t.id ? 700 : 500, fontSize: 12, fontFamily: "inherit",
              transition: "all 0.2s", whiteSpace: "nowrap",
              ...(tab === t.id ? { textShadow: `0 0 12px ${VERDANT}50` } : {}),
            }}>
              <span style={{ fontSize: 15 }}>{t.emoji}</span>{t.label}
            </button>
          ))}
        </div>
      </div>

      {/* ═══ CONTENT ═══ */}
      <div style={{ padding: "28px 36px", maxWidth: 1400, margin: "0 auto" }}>

        {/* ═══ TAB 1: COMMAND BRIEF ═══ */}
        {tab === "brief" && (
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, position: "relative" }}>
            {/* Blob 2: rose-to-amber ambient glow, behind Previous Meetings */}
            <div style={{
              position: "absolute", top: -20, left: -30, width: 200, height: 200,
              background: "radial-gradient(ellipse at center, rgba(201,149,107,0.10) 0%, rgba(237,190,208,0.06) 45%, transparent 70%)",
              borderRadius: "50%", pointerEvents: "none", filter: "blur(40px)", zIndex: 0,
            }} />
            <div style={{ position: "relative", zIndex: 1 }}>
              <Section>Previous Meetings</Section>
              <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                {prevMtgs.map(m => <MeetingCard key={m.id} m={m} />)}
              </div>
            </div>
            <div style={{ position: "relative", zIndex: 1 }}>
              <Section>Upcoming Meetings</Section>
              <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                {upMtgs.map(m => <MeetingCard key={m.id} m={m} showPrep />)}
              </div>
            </div>
          </div>
        )}

        {/* ═══ TAB 2: OUTREACH ═══ */}
        {tab === "outreach" && (
          <div>
            <div style={{ display: "flex", gap: 14, marginBottom: 24 }}>
              {/* Send All — glossy glass button */}
              <button style={{
                flex: 1, padding: "18px 28px", borderRadius: R, cursor: "pointer",
                fontFamily: "inherit", fontSize: 15, fontWeight: 700, color: "#fff",
                background: `linear-gradient(135deg, ${VERDANT} 0%, #58A87A 60%, ${VERDANT}DD 100%)`,
                border: "1px solid rgba(255,255,255,0.3)",
                boxShadow: `0 6px 24px rgba(123,196,160,0.35), inset 0 1px 2px rgba(255,255,255,0.35), inset 0 -1px 1px rgba(0,0,0,0.1)`,
                display: "flex", alignItems: "center", justifyContent: "center", gap: 10,
                transition: "transform 0.2s ease, box-shadow 0.2s ease",
                position: "relative", overflow: "hidden",
              }}
                onMouseOver={e => { e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = `0 14px 44px rgba(123,196,160,0.55), inset 0 1px 2px rgba(255,255,255,0.4), inset 0 -1px 1px rgba(0,0,0,0.1), 0 0 24px rgba(123,196,160,0.35)`; }}
                onMouseOut={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = `0 6px 24px rgba(123,196,160,0.35), inset 0 1px 2px rgba(255,255,255,0.35), inset 0 -1px 1px rgba(0,0,0,0.1)`; }}
              >
                <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: "50%", background: "linear-gradient(to bottom, rgba(255,255,255,0.18), rgba(255,255,255,0))", borderRadius: `${R}px ${R}px 0 0`, pointerEvents: "none" }} />
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{position:"relative",zIndex:1}}>
                  <line x1="22" y1="2" x2="11" y2="13" /><polygon points="22 2 15 22 11 13 2 9 22 2" />
                </svg>
                <span style={{position:"relative",zIndex:1}}>Send All 15 Emails</span>
              </button>
              {/* Open All LinkedIn — glossy glass button */}
              <button style={{
                flex: 1, padding: "18px 28px", borderRadius: R, cursor: "pointer",
                fontFamily: "inherit", fontSize: 15, fontWeight: 700, color: "#fff",
                background: "linear-gradient(135deg, #0A66C2 0%, #004A90 60%, #0A66C2DD 100%)",
                border: "1px solid rgba(255,255,255,0.25)",
                boxShadow: "0 6px 24px rgba(10,102,194,0.3), inset 0 1px 2px rgba(255,255,255,0.25), inset 0 -1px 1px rgba(0,0,0,0.15)",
                display: "flex", alignItems: "center", justifyContent: "center", gap: 10,
                transition: "transform 0.2s ease, box-shadow 0.2s ease",
                position: "relative", overflow: "hidden",
              }}
                onClick={() => outreachContacts.forEach((o, i) => setTimeout(() => window.open(`https://linkedin.com/in/${o.name.toLowerCase().replace(/ /g, "")}`, "_blank"), i * 300))}
                onMouseOver={e => { e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = "0 14px 44px rgba(10,102,194,0.5), inset 0 1px 2px rgba(255,255,255,0.3), inset 0 -1px 1px rgba(0,0,0,0.15), 0 0 24px rgba(10,102,194,0.25)"; }}
                onMouseOut={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "0 6px 24px rgba(10,102,194,0.3), inset 0 1px 2px rgba(255,255,255,0.25), inset 0 -1px 1px rgba(0,0,0,0.15)"; }}
              >
                <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: "50%", background: "linear-gradient(to bottom, rgba(255,255,255,0.14), rgba(255,255,255,0))", borderRadius: `${R}px ${R}px 0 0`, pointerEvents: "none" }} />
                <svg width="16" height="16" viewBox="0 0 24 24" fill="#fff" style={{position:"relative",zIndex:1}}>
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
                <span style={{position:"relative",zIndex:1}}>Open All 15 LinkedIn Profiles</span>
              </button>
            </div>

            {/* Contact rows */}
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {outreachContacts.map((o, i) => (
                <div key={i} style={{
                  background: W.cream.bg, borderRadius: R, boxShadow: shadow,
                  padding: "14px 20px", display: "flex", alignItems: "center", gap: 14,
                  position: "relative", overflow: "hidden",
                  transition: "transform 0.2s ease, box-shadow 0.2s ease",
                }}
                  onMouseOver={e => { e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = shadowHover; }}
                  onMouseOut={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = shadow; }}
                >
                  {/* Glossy shine */}
                  <div style={glossOverlay} />
                  <div style={{
                    position: "absolute", top: 0, left: 0, width: 5, height: "100%",
                    background: W.cream.accent, borderRadius: `${R}px 0 0 ${R}px`, zIndex: 2,
                  }} />
                  <Avatar name={o.name} size={40} />
                  <div style={{ flex: 1, minWidth: 0, marginLeft: 2 }}>
                    <div style={{ fontSize: 14, fontWeight: 700, color: NAVY }}>{o.name}</div>
                    <div style={{ fontSize: 10, color: SLATE, fontWeight: 500 }}>{o.company}</div>
                    <div style={{
                      fontSize: 10, color: SLATE, marginTop: 3, overflow: "hidden",
                      textOverflow: "ellipsis", whiteSpace: "nowrap", opacity: 0.6,
                    }}>{liMsg.replace("[NAME]", o.name.split(" ")[0]).slice(0, 90)}...</div>
                  </div>
                  <div style={{ display: "flex", gap: 8, flexShrink: 0 }}>
                    <button onClick={() => copyLI(o.name, i)} style={{
                      padding: "8px 14px", borderRadius: 14, cursor: "pointer", fontFamily: "inherit",
                      border: copied === i ? "none" : "1px solid rgba(0,0,0,0.06)",
                      background: copied === i ? `${VERDANT}18` : "rgba(255,255,255,0.7)",
                      backdropFilter: "blur(4px)",
                      color: copied === i ? VERDANT : SLATE,
                      fontSize: 11, fontWeight: 600, transition: "all 0.2s",
                      boxShadow: copied === i ? `0 0 8px ${VERDANT}30` : "0 1px 4px rgba(0,0,0,0.05)",
                    }}>{copied === i ? "\u2713 Copied!" : "Copy LI"}</button>
                    <button onClick={() => window.open(`https://linkedin.com/in/${o.name.toLowerCase().replace(/ /g, "")}`, "_blank")} style={{
                      padding: "8px 14px", borderRadius: 14, border: "1px solid rgba(255,255,255,0.15)", cursor: "pointer",
                      background: "linear-gradient(135deg, #0A66C2, #004A90)", color: "#fff",
                      fontSize: 11, fontWeight: 600, fontFamily: "inherit",
                      boxShadow: "0 2px 8px rgba(10,102,194,0.3), inset 0 1px 0 rgba(255,255,255,0.15)",
                      transition: "all 0.2s",
                    }}>Open LI</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ═══ TAB 3: NEWS & TASKS ═══ */}
        {tab === "news" && (
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, alignItems: "start", position: "relative" }}>
            {/* Blob 3: purple-to-green ambient glow, behind News section */}
            <div style={{
              position: "absolute", bottom: -40, right: -30, width: 250, height: 250,
              background: "radial-gradient(ellipse at center, rgba(128,90,213,0.08) 0%, rgba(123,196,160,0.04) 45%, transparent 70%)",
              borderRadius: "50%", pointerEvents: "none", filter: "blur(40px)", zIndex: 0,
            }} />
            <div style={{ position: "relative", zIndex: 1 }}>
              <Section>Industry Intelligence</Section>
              <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                {newsItems.map(n => {
                  const w = W[n.wash] || W.cream;
                  return (
                    <div key={n.id} style={{
                      background: w.bg, borderRadius: R, boxShadow: shadow,
                      padding: "20px 22px", position: "relative", overflow: "hidden",
                      transition: "transform 0.2s ease, box-shadow 0.2s ease",
                    }}
                      onMouseOver={e => { e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = shadowHover; }}
                      onMouseOut={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = shadow; }}
                    >
                      {/* Glossy shine */}
                      <div style={glossOverlay} />
                      <div style={{
                        position: "absolute", top: 0, left: 0, width: 5, height: "100%",
                        background: w.accent, borderRadius: `${R}px 0 0 ${R}px`, zIndex: 2,
                      }} />
                      <div style={{ marginLeft: 8, position: "relative", zIndex: 2 }}>
                        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 10 }}>
                          <span style={{ fontSize: 10, fontWeight: 600, color: w.accent }}>{n.source}</span>
                          <span style={{ fontSize: 9, color: SLATE, fontFamily: "'DM Mono',monospace" }}>{n.time}</span>
                          <Badge color={w.accent}>{n.tag}</Badge>
                        </div>
                        <div style={{
                          fontSize: 15, fontWeight: 700, color: NAVY, marginBottom: 10, lineHeight: 1.4,
                          fontFamily: "'Avenir Next LT Pro','Avenir',sans-serif",
                        }}>{n.title}</div>
                        <p style={{ margin: "0 0 14px", fontSize: 11, color: SLATE, lineHeight: 1.7 }}>{n.summary}</p>
                        <div style={{
                          background: "rgba(255,255,255,0.4)", backdropFilter: "blur(8px)",
                          borderRadius: 14, padding: "12px 16px",
                          borderLeft: `4px solid ${VERDANT}`,
                          border: "1px solid rgba(255,255,255,0.3)",
                          borderLeftWidth: 4, borderLeftColor: VERDANT,
                          boxShadow: `0 0 8px ${VERDANT}10`,
                        }}>
                          <div style={{
                            fontSize: 8, fontWeight: 700, color: VERDANT,
                            textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 4,
                          }}>MicroLink Relevance</div>
                          <div style={{ fontSize: 11, color: NAVY, lineHeight: 1.6 }}>{n.relevance}</div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div style={{ position: "relative", zIndex: 1 }}>
              <Section>Tasks</Section>
              <div style={{
                background: W.white.bg, borderRadius: R, boxShadow: shadow, overflow: "hidden",
                position: "relative",
              }}>
                {/* Glossy shine */}
                <div style={glossOverlay} />
                {tasks.map((t, i) => (
                  <div key={t.id} style={{
                    padding: "14px 20px", display: "flex", alignItems: "center", gap: 12,
                    borderBottom: i < tasks.length - 1 ? "1px solid rgba(0,0,0,0.04)" : "none",
                    background: done[t.id] ? "rgba(245,240,232,0.6)" : "transparent",
                    transition: "all 0.2s ease",
                  }}>
                    <div onClick={() => setDone(p => ({ ...p, [t.id]: !p[t.id] }))} style={{
                      width: 22, height: 22, borderRadius: 7, flexShrink: 0, cursor: "pointer",
                      border: done[t.id] ? "none" : `2px solid ${MID}50`,
                      background: done[t.id] ? `linear-gradient(135deg, ${VERDANT}, #58A87A)` : "rgba(255,255,255,0.5)",
                      display: "flex", alignItems: "center", justifyContent: "center",
                      transition: "all 0.2s",
                      boxShadow: done[t.id] ? `0 2px 8px ${VERDANT}40` : "0 1px 3px rgba(0,0,0,0.06)",
                    }}>
                      {done[t.id] && (
                        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                          <polyline points="20 6 9 17 4 12" />
                        </svg>
                      )}
                    </div>
                    <span style={{
                      flex: 1, fontSize: 12, color: done[t.id] ? SLATE : NAVY,
                      fontWeight: done[t.id] ? 400 : 500,
                      textDecoration: done[t.id] ? "line-through" : "none",
                      transition: "all 0.2s",
                    }}>{t.text}</span>
                    <PriorityBadge p={t.p} />
                    <span style={{
                      fontSize: 10, color: SLATE, fontFamily: "'DM Mono',monospace",
                      minWidth: 78, textAlign: "right",
                    }}>{t.due}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      <div style={{
        padding: "18px 36px", textAlign: "center", fontSize: 9, color: SLATE, opacity: 0.2,
        marginTop: 28, fontFamily: "'DM Mono',monospace",
      }}>
        MicroLink Command Center &mdash; Cloudflare Workers &times; D1 &times; Google Workspace &times; Claude API
      </div>
    </div>
  );
}