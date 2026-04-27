import { useState } from "react";

const COLORS = {
  dark: "#1a1a2e",
  purple: "#6c5ce7",
  gold: "#c8a951",
  green: "#27ae60",
  yellow: "#f39c12",
  red: "#c0392b",
  orange: "#e67e22",
  blue: "#2980b9",
  white: "#ffffff",
  cream: "#fdf8ef",
  body: "#3d3d3d",
  soft: "#999",
  border: "#e8e4df",
  warmBg: "#faf8f5",
  greenBg: "#e8f8f0",
  redBg: "#fdedec",
  yellowBg: "#fef9e7",
  softBg: "#f5f3ff",
};

const MARKERS_CONFIG = [
  {
    id: "tsh", name: "TSH", unit: "mIU/L", type: "builder", role: "The Engine",
    emoji: "⚡", color: "#e74c3c",
    ranges: [
      { min: 0, max: 0.4, zone: "red", label: "Low" },
      { min: 0.4, max: 2.0, zone: "green", label: "Optimal" },
      { min: 2.0, max: 4.5, zone: "yellow", label: "Suboptimal" },
      { min: 4.5, max: 15, zone: "red", label: "Elevated" },
    ],
    optimalMin: 0.5, optimalMax: 2.0, scaleMin: 0, scaleMax: 10,
    whatItDoes: "Controls how fast your skin cells renew and produce collagen. Think of it as the engine speed of your skin's repair system.",
    greenMsg: "Your thyroid is running smoothly — your skin cells are turning over at a healthy pace and collagen production is on track.",
    yellowMsg: "Your thyroid is slowing down slightly. You may notice drier skin, slower healing after treatments, or early dullness. This is very common and improvable.",
    redMsg: "Your thyroid needs attention from your doctor. This level can significantly impact skin hydration, hair thickness, and collagen production. Please follow up with your PCP.",
    defaultVal: 2.8,
  },
  {
    id: "freet3", name: "Free T3", unit: "pg/mL", type: "builder", role: "The Activator",
    emoji: "🔋", color: "#e74c3c",
    ranges: [
      { min: 0, max: 2.3, zone: "red", label: "Low" },
      { min: 2.3, max: 3.0, zone: "yellow", label: "Suboptimal" },
      { min: 3.0, max: 4.0, zone: "green", label: "Optimal" },
      { min: 4.0, max: 6, zone: "red", label: "High" },
    ],
    optimalMin: 3.0, optimalMax: 4.0, scaleMin: 1, scaleMax: 5,
    whatItDoes: "The active thyroid hormone your cells actually use. Even if TSH looks normal, low T3 means your skin cells aren't getting the fuel they need.",
    greenMsg: "Your active thyroid hormone is in the sweet spot — your cells have the energy they need to build and repair.",
    yellowMsg: "Your T3 is a bit low, which can slow collagen production even if other thyroid markers look normal. Often responds well to selenium, zinc, and stress management.",
    redMsg: "This level needs medical evaluation. Please discuss with your doctor — they may want to look at thyroid conversion more closely.",
    defaultVal: 3.4,
  },
  {
    id: "vitd", name: "Vitamin D", unit: "ng/mL", type: "builder", role: "The Shield",
    emoji: "☀️", color: "#27ae60",
    ranges: [
      { min: 0, max: 20, zone: "red", label: "Deficient" },
      { min: 20, max: 30, zone: "yellow", label: "Insufficient" },
      { min: 30, max: 40, zone: "yellow", label: "Sufficient" },
      { min: 40, max: 60, zone: "green", label: "Optimal" },
      { min: 60, max: 100, zone: "yellow", label: "High" },
      { min: 100, max: 150, zone: "red", label: "Too High" },
    ],
    optimalMin: 40, optimalMax: 60, scaleMin: 0, scaleMax: 100,
    whatItDoes: "Protects your existing collagen from being broken down AND helps build new collagen. It's both your shield and your construction crew.",
    greenMsg: "Beautiful! Your vitamin D is in the optimal anti-aging range. Your collagen is being protected from enzyme breakdown while new collagen is being supported.",
    yellowMsg: "Your vitamin D could be higher for optimal skin protection. This is very common on Long Island, especially October through April. Simple supplementation can make a big difference in 90 days.",
    redMsg: "Your vitamin D needs attention. At this level, collagen is breaking down faster than it's being replaced, and your skin's healing ability is compromised. Talk to your doctor about a loading dose.",
    defaultVal: 28,
  },
  {
    id: "ferritin", name: "Ferritin", unit: "ng/mL", type: "builder", role: "The Welder",
    emoji: "🔩", color: "#e67e22",
    ranges: [
      { min: 0, max: 15, zone: "red", label: "Depleted" },
      { min: 15, max: 40, zone: "yellow", label: "Suboptimal" },
      { min: 40, max: 100, zone: "green", label: "Optimal" },
      { min: 100, max: 200, zone: "yellow", label: "High Normal" },
      { min: 200, max: 500, zone: "red", label: "High" },
    ],
    optimalMin: 40, optimalMax: 100, scaleMin: 0, scaleMax: 200,
    whatItDoes: "Iron is required to fold collagen into its proper shape. Without enough, your body makes collagen but it's structurally weak — like building with wet cardboard.",
    greenMsg: "Your iron stores are solid — your body can properly fold and strengthen the collagen it produces. Great for hair, nails, and skin firmness.",
    yellowMsg: "Your iron stores are a bit low. This is very common in women, especially if you have periods. You might notice dark circles, hair thinning, or pale skin. Easily improvable with the right form of iron.",
    redMsg: "Your iron stores need medical attention. Please discuss with your doctor — this level can cause significant hair loss, chronic fatigue, and impaired healing.",
    defaultVal: 32,
  },
  {
    id: "b12", name: "Vitamin B12", unit: "pg/mL", type: "builder", role: "The Recruiter",
    emoji: "🧬", color: "#3498db",
    ranges: [
      { min: 0, max: 300, zone: "red", label: "Low" },
      { min: 300, max: 500, zone: "yellow", label: "Suboptimal" },
      { min: 500, max: 900, zone: "green", label: "Optimal" },
      { min: 900, max: 2000, zone: "yellow", label: "High" },
    ],
    optimalMin: 500, optimalMax: 900, scaleMin: 0, scaleMax: 1200,
    whatItDoes: "Fuels cell division — including the skin cells (fibroblasts) that manufacture collagen. More B12 = more workers on the production line.",
    greenMsg: "Your B12 is in a great range — your skin cells are dividing and producing at full capacity.",
    yellowMsg: "Your B12 could be better. This can affect skin cell turnover, pigmentation, and energy. Check if any medications (metformin, PPIs, birth control) might be depleting it.",
    redMsg: "Your B12 is low enough to significantly affect skin cell production. Please follow up with your doctor — you may need a different supplementation approach.",
    defaultVal: 420,
  },
  {
    id: "crp", name: "hs-CRP", unit: "mg/L", type: "destroyer", role: "The Arsonist",
    emoji: "🔥", color: "#c0392b",
    ranges: [
      { min: 0, max: 1.0, zone: "green", label: "Low" },
      { min: 1.0, max: 3.0, zone: "yellow", label: "Moderate" },
      { min: 3.0, max: 10, zone: "red", label: "High" },
      { min: 10, max: 50, zone: "red", label: "Acute" },
    ],
    optimalMin: 0, optimalMax: 1.0, scaleMin: 0, scaleMax: 10,
    invertScale: true,
    whatItDoes: "Measures silent inflammation — the kind you can't feel but that's actively destroying collagen and elastin from the inside. This is what researchers call 'inflammaging.'",
    greenMsg: "Low inflammation — your body is in repair mode, not defense mode. Your collagen is being preserved and your treatments will work optimally.",
    yellowMsg: "You have some chronic low-grade inflammation. This is actively breaking down collagen faster than normal and can cause dullness, puffiness, and sensitivity. The good news: this is the marker most responsive to lifestyle changes.",
    redMsg: "Significant inflammation. Please discuss with your doctor to rule out underlying causes. Until this comes down, aggressive skin treatments should be paused — your body is in defense mode, not repair mode.",
    defaultVal: 1.8,
  },
  {
    id: "hba1c", name: "HbA1c", unit: "%", type: "destroyer", role: "The Saboteur",
    emoji: "🍬", color: "#e67e22",
    ranges: [
      { min: 3, max: 5.4, zone: "green", label: "Optimal" },
      { min: 5.4, max: 5.7, zone: "yellow", label: "Suboptimal" },
      { min: 5.7, max: 6.5, zone: "red", label: "Pre-diabetes" },
      { min: 6.5, max: 14, zone: "red", label: "Diabetes" },
    ],
    optimalMin: 4.0, optimalMax: 5.4, scaleMin: 4, scaleMax: 8,
    invertScale: true,
    whatItDoes: "Shows how much sugar has permanently bonded to your blood cells over 90 days. The same process (glycation) happens to your collagen — making it stiff, brittle, and yellowed.",
    greenMsg: "Excellent — minimal glycation damage. Your collagen stays flexible and resilient, and your skin tone stays clear.",
    yellowMsg: "Your blood sugar is slightly elevated. Sugar is starting to bond to collagen and stiffen it — this is what causes sagging and that dull, yellowish tone over time. The damage is slow but cumulative. Dietary changes can reverse this trend.",
    redMsg: "Please discuss this with your doctor. At this level, glycation is significantly affecting collagen quality and your metabolic health needs clinical management.",
    defaultVal: 5.5,
  },
  {
    id: "cortisol", name: "Cortisol", unit: "µg/dL", type: "destroyer", role: "The Brake",
    emoji: "🛑", color: "#8e44ad",
    ranges: [
      { min: 0, max: 5, zone: "red", label: "Low" },
      { min: 5, max: 10, zone: "yellow", label: "Low Normal" },
      { min: 10, max: 18, zone: "green", label: "Optimal" },
      { min: 18, max: 25, zone: "yellow", label: "Elevated" },
      { min: 25, max: 50, zone: "red", label: "High" },
    ],
    optimalMin: 10, optimalMax: 18, scaleMin: 0, scaleMax: 35,
    whatItDoes: "Your stress hormone. When chronically high, it directly blocks collagen production — the same reason steroid medications cause skin thinning. It also steals the hormones your skin needs.",
    greenMsg: "Your stress hormones are balanced — your body can focus on repair and renewal rather than survival mode.",
    yellowMsg: "Your cortisol is slightly off-balance. This can thin skin over time, cause breakouts, and reduce how well your body responds to treatments. Stress management and sleep quality are the biggest levers here.",
    redMsg: "This level needs medical evaluation. Please discuss with your doctor — significantly abnormal cortisol can have serious health implications beyond skin.",
    defaultVal: 21,
  },
  {
    id: "estradiol", name: "Estradiol", unit: "pg/mL", type: "builder", role: "The Queen",
    emoji: "👑", color: "#9b59b6",
    ranges: [
      { min: 0, max: 30, zone: "red", label: "Very Low" },
      { min: 30, max: 60, zone: "yellow", label: "Low" },
      { min: 60, max: 250, zone: "green", label: "Normal Range" },
      { min: 250, max: 500, zone: "yellow", label: "High" },
    ],
    optimalMin: 60, optimalMax: 250, scaleMin: 0, scaleMax: 300,
    whatItDoes: "The #1 hormone for skin youth. Directly tells your skin cells to produce collagen, elastin, AND hyaluronic acid. When it drops, everything drops.",
    greenMsg: "Your estrogen is supporting collagen production beautifully. Your skin has the hormonal signal it needs to stay thick, hydrated, and elastic.",
    yellowMsg: "Your estrogen is on the lower side, which may be affecting skin thickness and hydration. This is natural with age — and exactly why peptide skincare becomes so important as a topical collagen signal.",
    redMsg: "Your estrogen is quite low. If you're experiencing symptoms (hot flashes, dryness, mood changes), please discuss with your gynecologist. For skin, we'll focus heavily on peptide skincare to provide collagen signals from the outside.",
    defaultVal: 45,
  },
  {
    id: "homocysteine", name: "Homocysteine", unit: "µmol/L", type: "destroyer", role: "The Scissor",
    emoji: "✂️", color: "#2c3e50",
    ranges: [
      { min: 0, max: 8, zone: "green", label: "Optimal" },
      { min: 8, max: 12, zone: "yellow", label: "Elevated" },
      { min: 12, max: 30, zone: "red", label: "High" },
    ],
    optimalMin: 0, optimalMax: 8, scaleMin: 0, scaleMax: 20,
    invertScale: true,
    whatItDoes: "When elevated, it weakens the bonds that hold collagen together and damages elastin through oxidative stress. It also impairs blood flow to your skin.",
    greenMsg: "Great — your collagen cross-links are strong and your skin is getting good blood flow and nutrient delivery.",
    yellowMsg: "Slightly elevated. This can weaken collagen structure and reduce blood flow to skin. Often a sign of B-vitamin imbalance — very responsive to methylated B12, folate, and B6.",
    redMsg: "Please discuss with your doctor. Elevated homocysteine affects cardiovascular health as well as skin. This is often correctable with the right B-vitamin protocol under medical guidance.",
    defaultVal: 10,
  },
];

function getZone(marker, value) {
  for (const r of marker.ranges) {
    if (value >= r.min && value < r.max) return r;
  }
  return marker.ranges[marker.ranges.length - 1];
}

function getZoneColor(zone) {
  if (zone === "green") return COLORS.green;
  if (zone === "yellow") return COLORS.yellow;
  return COLORS.red;
}

function getMessage(marker, zone) {
  if (zone === "green") return marker.greenMsg;
  if (zone === "yellow") return marker.yellowMsg;
  return marker.redMsg;
}

function ScaleBar({ marker, value }) {
  const range = marker.scaleMax - marker.scaleMin;
  const pos = Math.max(0, Math.min(100, ((value - marker.scaleMin) / range) * 100));
  const optStart = ((marker.optimalMin - marker.scaleMin) / range) * 100;
  const optWidth = ((marker.optimalMax - marker.optimalMin) / range) * 100;

  return (
    <div style={{ position: "relative", height: 32, marginTop: 8, marginBottom: 4 }}>
      <div style={{
        position: "absolute", top: 10, left: 0, right: 0, height: 12,
        background: "#f0eeeb", borderRadius: 6, overflow: "hidden",
      }}>
        <div style={{
          position: "absolute", left: `${optStart}%`, width: `${optWidth}%`, height: "100%",
          background: `${COLORS.green}30`, borderLeft: `1px dashed ${COLORS.green}60`,
          borderRight: `1px dashed ${COLORS.green}60`,
        }} />
      </div>
      <div style={{
        position: "absolute", top: 4, left: `${pos}%`, transform: "translateX(-50%)",
        width: 24, height: 24, borderRadius: "50%",
        background: getZoneColor(getZone(marker, value).zone),
        border: `3px solid ${COLORS.white}`,
        boxShadow: `0 2px 8px ${getZoneColor(getZone(marker, value).zone)}50`,
        display: "flex", alignItems: "center", justifyContent: "center",
        fontSize: 10, color: COLORS.white, fontWeight: 800,
      }} />
      <div style={{ position: "absolute", top: 10, left: `${optStart}%`, transform: "translateX(-50%)", fontSize: 8, color: COLORS.soft }}>
        {marker.optimalMin}
      </div>
      <div style={{ position: "absolute", top: 10, left: `${optStart + optWidth}%`, transform: "translateX(-50%)", fontSize: 8, color: COLORS.soft }}>
        {marker.optimalMax}
      </div>
    </div>
  );
}

function ResultCard({ marker, value, onChange }) {
  const zone = getZone(marker, value);
  const zoneColor = getZoneColor(zone.zone);
  const [expanded, setExpanded] = useState(false);

  return (
    <div style={{
      background: COLORS.white,
      border: `2px solid ${zoneColor}30`,
      borderLeft: `5px solid ${zoneColor}`,
      borderRadius: 14,
      marginBottom: 10,
      overflow: "hidden",
      boxShadow: "0 2px 8px rgba(0,0,0,0.04)",
    }}>
      <div
        onClick={() => setExpanded(!expanded)}
        style={{ padding: "14px 16px", cursor: "pointer" }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
          <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
            <span style={{ fontSize: 26 }}>{marker.emoji}</span>
            <div>
              <div style={{ fontFamily: "'Georgia', serif", fontSize: 15, fontWeight: 700, color: COLORS.dark }}>
                {marker.name}
              </div>
              <div style={{ fontSize: 10, color: COLORS.soft }}>{marker.role}</div>
            </div>
          </div>
          <div style={{ textAlign: "right" }}>
            <div style={{ fontSize: 22, fontWeight: 800, color: zoneColor }}>
              {value} <span style={{ fontSize: 11, fontWeight: 400 }}>{marker.unit}</span>
            </div>
            <span style={{
              display: "inline-block", background: `${zoneColor}15`, border: `1px solid ${zoneColor}40`,
              borderRadius: 5, padding: "2px 10px", fontSize: 10, fontWeight: 700, color: zoneColor,
            }}>
              {zone.label}
            </span>
          </div>
        </div>

        <ScaleBar marker={marker} value={value} />

        <div style={{
          fontSize: 11.5, color: COLORS.body, lineHeight: 1.6, marginTop: 8,
          padding: "10px 14px", borderRadius: 10,
          background: zone.zone === "green" ? COLORS.greenBg : zone.zone === "yellow" ? COLORS.yellowBg : COLORS.redBg,
        }}>
          {getMessage(marker, zone.zone)}
        </div>

        {expanded && (
          <div style={{ marginTop: 10 }}>
            <div style={{
              background: COLORS.cream, borderRadius: 10, padding: "10px 14px",
              fontSize: 11, color: COLORS.body, lineHeight: 1.6,
            }}>
              <b style={{ color: COLORS.dark }}>What this marker does:</b> {marker.whatItDoes}
            </div>
            <div style={{ marginTop: 8, fontSize: 10, color: COLORS.soft }}>
              <b>Optimal range:</b> {marker.optimalMin}–{marker.optimalMax} {marker.unit} &nbsp;|&nbsp;
              <b>Type:</b> Collagen {marker.type === "builder" ? "Builder 🏗️" : "Destroyer 💥"}
            </div>
          </div>
        )}

        <div style={{ textAlign: "center", marginTop: 4 }}>
          <span style={{ fontSize: 10, color: COLORS.soft }}>
            {expanded ? "tap to collapse ▲" : "tap for details ▼"}
          </span>
        </div>
      </div>

      {onChange && (
        <div style={{ padding: "0 16px 12px", background: "#fafafa" }}>
          <input
            type="range"
            min={marker.scaleMin} max={marker.scaleMax}
            step={marker.scaleMax > 100 ? 5 : marker.scaleMax > 20 ? 0.5 : 0.1}
            value={value}
            onChange={(e) => onChange(Number(e.target.value))}
            style={{ width: "100%" }}
          />
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: 9, color: COLORS.soft }}>
            <span>{marker.scaleMin}</span>
            <span style={{ color: COLORS.green, fontWeight: 700 }}>optimal: {marker.optimalMin}–{marker.optimalMax}</span>
            <span>{marker.scaleMax}</span>
          </div>
        </div>
      )}
    </div>
  );
}

export default function ResultsPage() {
  const [values, setValues] = useState(
    Object.fromEntries(MARKERS_CONFIG.map(m => [m.id, m.defaultVal]))
  );
  const [demoMode, setDemoMode] = useState(false);

  const updateValue = (id, val) => {
    setValues(prev => ({ ...prev, [id]: val }));
  };

  const builders = MARKERS_CONFIG.filter(m => m.type === "builder");
  const destroyers = MARKERS_CONFIG.filter(m => m.type === "destroyer");

  const builderScore = builders.reduce((acc, m) => {
    const z = getZone(m, values[m.id]).zone;
    return acc + (z === "green" ? 2 : z === "yellow" ? 1 : 0);
  }, 0);
  const destroyerScore = destroyers.reduce((acc, m) => {
    const z = getZone(m, values[m.id]).zone;
    return acc + (z === "green" ? 0 : z === "yellow" ? 1 : 2);
  }, 0);
  const maxBuilder = builders.length * 2;
  const maxDestroyer = destroyers.length * 2;
  const builderPct = Math.round((builderScore / maxBuilder) * 100);
  const destroyerPct = Math.round((destroyerScore / maxDestroyer) * 100);
  const netScore = builderPct - destroyerPct;

  const greens = MARKERS_CONFIG.filter(m => getZone(m, values[m.id]).zone === "green").length;
  const yellows = MARKERS_CONFIG.filter(m => getZone(m, values[m.id]).zone === "yellow").length;
  const reds = MARKERS_CONFIG.filter(m => getZone(m, values[m.id]).zone === "red").length;

  let overallColor = COLORS.green;
  let overallLabel = "Your body is in collagen-building mode";
  let overallMsg = "Your builders are outpacing your destroyers. Treatments like microneedling and biostimulators will get excellent results right now.";
  if (reds > 0) {
    overallColor = COLORS.red;
    overallLabel = "Some markers need attention before aggressive treatments";
    overallMsg = "You have markers in the red zone that could limit treatment results. Let's focus on optimizing from the inside first — your skin will respond much better once these improve.";
  } else if (yellows > 3) {
    overallColor = COLORS.yellow;
    overallLabel = "Good foundation — room to optimize";
    overallMsg = "Your markers are mostly in a workable range, but several could be better. Small lifestyle and supplement adjustments over 90 days can shift these into the green and significantly improve how your skin responds.";
  } else if (yellows > 0) {
    overallColor = COLORS.yellow;
    overallLabel = "Strong results — a few tweaks for optimization";
    overallMsg = "You're in good shape overall. A couple of markers could move into the optimal range with minor adjustments, which would maximize your treatment results.";
  }

  return (
    <div style={{ background: COLORS.warmBg, minHeight: "100vh", padding: "20px 16px", fontFamily: "'Helvetica Neue', sans-serif" }}>
      <div style={{ maxWidth: 700, margin: "0 auto" }}>

        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: 6 }}>
          <div style={{ fontSize: 10, color: COLORS.gold, fontWeight: 700, letterSpacing: 2 }}>YOUR RESULTS</div>
          <h1 style={{ fontFamily: "'Georgia', serif", fontSize: 24, color: COLORS.dark, margin: "4px 0" }}>
            Bestie Glow Panel
          </h1>
          <p style={{ color: COLORS.soft, fontSize: 11 }}>Collagen &amp; Elastin Production Report</p>
        </div>

        {/* Demo toggle */}
        <div style={{ textAlign: "center", marginBottom: 14 }}>
          <button
            onClick={() => setDemoMode(!demoMode)}
            style={{
              background: demoMode ? COLORS.purple : COLORS.white,
              color: demoMode ? COLORS.white : COLORS.purple,
              border: `1px solid ${COLORS.purple}`,
              borderRadius: 8, padding: "6px 16px", fontSize: 10, fontWeight: 600, cursor: "pointer",
            }}
          >
            {demoMode ? "✓ Demo Mode — Adjust Values" : "Enable Demo Mode"}
          </button>
        </div>

        {/* Overall Score Card */}
        <div style={{
          background: COLORS.white,
          border: `2px solid ${overallColor}40`,
          borderRadius: 16,
          padding: "18px 20px",
          marginBottom: 16,
          boxShadow: `0 4px 20px ${overallColor}10`,
        }}>
          <div style={{ display: "flex", justifyContent: "center", gap: 24, marginBottom: 14, flexWrap: "wrap" }}>
            <div style={{ textAlign: "center" }}>
              <div style={{
                width: 70, height: 70, borderRadius: "50%",
                background: `conic-gradient(${COLORS.green} ${builderPct * 3.6}deg, #f0eeeb ${builderPct * 3.6}deg)`,
                display: "flex", alignItems: "center", justifyContent: "center",
                margin: "0 auto 4px",
              }}>
                <div style={{ width: 52, height: 52, borderRadius: "50%", background: COLORS.white, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, fontSize: 18, color: COLORS.green }}>
                  {builderPct}%
                </div>
              </div>
              <div style={{ fontSize: 10, fontWeight: 700, color: COLORS.green }}>Builders</div>
            </div>

            <div style={{ display: "flex", alignItems: "center" }}>
              <span style={{ fontSize: 24 }}>⚖️</span>
            </div>

            <div style={{ textAlign: "center" }}>
              <div style={{
                width: 70, height: 70, borderRadius: "50%",
                background: `conic-gradient(${COLORS.red} ${destroyerPct * 3.6}deg, #f0eeeb ${destroyerPct * 3.6}deg)`,
                display: "flex", alignItems: "center", justifyContent: "center",
                margin: "0 auto 4px",
              }}>
                <div style={{ width: 52, height: 52, borderRadius: "50%", background: COLORS.white, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, fontSize: 18, color: COLORS.red }}>
                  {destroyerPct}%
                </div>
              </div>
              <div style={{ fontSize: 10, fontWeight: 700, color: COLORS.red }}>Destroyers</div>
            </div>
          </div>

          <div style={{ textAlign: "center" }}>
            <div style={{ fontFamily: "'Georgia', serif", fontSize: 15, fontWeight: 700, color: overallColor, marginBottom: 4 }}>
              {overallLabel}
            </div>
            <div style={{ fontSize: 11.5, color: COLORS.body, lineHeight: 1.6, maxWidth: 480, margin: "0 auto" }}>
              {overallMsg}
            </div>
          </div>

          <div style={{ display: "flex", justifyContent: "center", gap: 12, marginTop: 12 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
              <div style={{ width: 10, height: 10, borderRadius: "50%", background: COLORS.green }} />
              <span style={{ fontSize: 11, fontWeight: 700, color: COLORS.green }}>{greens} optimal</span>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
              <div style={{ width: 10, height: 10, borderRadius: "50%", background: COLORS.yellow }} />
              <span style={{ fontSize: 11, fontWeight: 700, color: COLORS.yellow }}>{yellows} suboptimal</span>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
              <div style={{ width: 10, height: 10, borderRadius: "50%", background: COLORS.red }} />
              <span style={{ fontSize: 11, fontWeight: 700, color: COLORS.red }}>{reds} attention</span>
            </div>
          </div>
        </div>

        {/* Builders */}
        <div style={{ marginBottom: 16 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 10 }}>
            <div style={{
              background: COLORS.green, color: COLORS.white, borderRadius: 8,
              padding: "4px 12px", fontSize: 12, fontWeight: 800,
            }}>
              🏗️ COLLAGEN BUILDERS
            </div>
            <span style={{ fontSize: 10, color: COLORS.soft }}>
              Markers that help your body produce collagen &amp; elastin
            </span>
          </div>
          {builders.map(m => (
            <ResultCard
              key={m.id} marker={m} value={values[m.id]}
              onChange={demoMode ? (val) => updateValue(m.id, val) : null}
            />
          ))}
        </div>

        {/* Destroyers */}
        <div style={{ marginBottom: 16 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 10 }}>
            <div style={{
              background: COLORS.red, color: COLORS.white, borderRadius: 8,
              padding: "4px 12px", fontSize: 12, fontWeight: 800,
            }}>
              💥 COLLAGEN DESTROYERS
            </div>
            <span style={{ fontSize: 10, color: COLORS.soft }}>
              Markers that break down collagen &amp; elastin when elevated
            </span>
          </div>
          {destroyers.map(m => (
            <ResultCard
              key={m.id} marker={m} value={values[m.id]}
              onChange={demoMode ? (val) => updateValue(m.id, val) : null}
            />
          ))}
        </div>

        {/* Next Steps */}
        <div style={{
          background: COLORS.cream,
          border: `2px solid ${COLORS.gold}`,
          borderRadius: 16,
          padding: "18px 20px",
          marginBottom: 16,
        }}>
          <div style={{ fontSize: 10, color: COLORS.gold, fontWeight: 700, letterSpacing: 1, marginBottom: 8 }}>
            NEXT STEPS
          </div>
          <div style={{ fontFamily: "'Georgia', serif", fontSize: 14, color: COLORS.dark, marginBottom: 10 }}>
            Your Personalized Glow Consultation
          </div>
          <div style={{ fontSize: 11.5, color: COLORS.body, lineHeight: 1.7 }}>
            Now that you can see what's happening inside, let's build your Bestie Blueprint — a personalized plan covering lifestyle, supplements, and skincare tailored to your specific results. We'll retest in 90 days to track your progress.
          </div>
          <div style={{
            marginTop: 12, background: COLORS.white, borderRadius: 10,
            padding: "12px 16px", textAlign: "center",
            border: `1px solid ${COLORS.gold}40`,
          }}>
            <div style={{ fontSize: 12, fontWeight: 700, color: COLORS.purple }}>
              Book Your Glow Consultation
            </div>
            <div style={{ fontSize: 10, color: COLORS.soft, marginTop: 2 }}>
              30 minutes • In-studio or virtual
            </div>
          </div>
        </div>

        {/* Disclaimer */}
        <div style={{
          fontSize: 9, color: COLORS.soft, lineHeight: 1.5, textAlign: "center",
          padding: "12px 16px",
        }}>
          This report is for educational purposes only and does not constitute medical advice.
          Results are reviewed by a licensed physician through our laboratory partner.
          Please consult your healthcare provider before making changes to your health regimen.
          For any markers in the red zone, we recommend following up with your primary care provider.
          <br /><br />
          Bestie Beauty Bar • Wantagh, NY • bestiebeautybar.com
        </div>
      </div>
    </div>
  );
}
