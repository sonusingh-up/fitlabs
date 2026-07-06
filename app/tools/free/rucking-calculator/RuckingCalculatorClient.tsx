"use client";

import { useState } from "react";
import Link from "next/link";

type Unit = "imperial" | "metric";

const iS: React.CSSProperties = {
  width: "100%", padding: "11px 14px", borderRadius: 8, border: "1px solid #E4E8E5",
  background: "#FDFAF4", fontSize: 15, color: "#17211C",
  fontFamily: "var(--font-hanken),sans-serif", boxSizing: "border-box",
};
const lS: React.CSSProperties = {
  display: "block", fontSize: 12, fontWeight: 600, color: "#3F4B43",
  marginBottom: 6, letterSpacing: "0.06em", textTransform: "uppercase",
};

// Pandolf terrain coefficients (η)
const TERRAIN = [
  { value: "1.0", label: "Paved road", desc: "Blacktop / treadmill" },
  { value: "1.1", label: "Dirt road", desc: "Packed gravel" },
  { value: "1.2", label: "Light trail", desc: "Grass / firm field" },
  { value: "1.5", label: "Rough trail", desc: "Brush / rocky" },
  { value: "2.1", label: "Sand / snow", desc: "Loose, energy-sapping" },
];

type Result = {
  kcalLoaded: number; kcalUnloaded: number; extra: number;
  perHour: number; distance: string; steps: number;
  ratio: number; heavyFlag: boolean;
};

export default function RuckingCalculatorClient() {
  const [unit, setUnit] = useState<Unit>("imperial");
  const [bw, setBw] = useState("");
  const [ruck, setRuck] = useState("");
  const [minutes, setMinutes] = useState("");
  const [pace, setPace] = useState("");
  const [grade, setGrade] = useState("0");
  const [terrain, setTerrain] = useState("1.0");
  const [res, setRes] = useState<Result | null>(null);
  const [err, setErr] = useState("");

  function calculate() {
    const W = unit === "imperial" ? Number(bw) * 0.453592 : Number(bw);
    const L = unit === "imperial" ? Number(ruck) * 0.453592 : Number(ruck);
    const mins = Number(minutes);
    // pace: imperial mph, metric km/h
    const V = unit === "imperial" ? Number(pace) * 0.44704 : Number(pace) * 0.27778; // m/s
    const G = Number(grade);
    const eta = Number(terrain);

    if (!W || W < 30 || W > 250) { setErr("Enter a realistic body weight."); setRes(null); return; }
    if (L < 0 || L > 100) { setErr("Enter a realistic ruck weight."); setRes(null); return; }
    if (!mins || mins <= 0) { setErr("Enter a workout length in minutes."); setRes(null); return; }
    if (!V || V <= 0) { setErr("Enter your walking pace."); setRes(null); return; }
    setErr("");

    const seconds = mins * 60;
    const gradeTerm = 1.5 * V * V + 0.35 * V * Math.max(0, G);

    // Pandolf 1977 — metabolic rate in watts
    const mLoaded = 1.5 * W + 2.0 * (W + L) * Math.pow(L / W, 2) + eta * (W + L) * gradeTerm;
    const mUnloaded = 1.5 * W + eta * W * gradeTerm;

    const kcalLoaded = Math.round((mLoaded * seconds) / 4184);
    const kcalUnloaded = Math.round((mUnloaded * seconds) / 4184);
    const perHour = Math.round((mLoaded * 3600) / 4184);

    const distM = V * seconds;
    const distance = unit === "imperial"
      ? `${(distM / 1609.34).toFixed(2)} mi`
      : `${(distM / 1000).toFixed(2)} km`;
    const steps = Math.round(distM / 0.71);

    const ratio = kcalUnloaded > 0 ? kcalLoaded / kcalUnloaded : 1;
    const heavyFlag = L / W > 0.3; // >30% bodyweight — Pandolf underpredicts

    setRes({
      kcalLoaded, kcalUnloaded, extra: kcalLoaded - kcalUnloaded,
      perHour, distance, steps, ratio, heavyFlag,
    });
  }

  function reset() {
    setBw(""); setRuck(""); setMinutes(""); setPace(""); setGrade("0"); setTerrain("1.0"); setRes(null); setErr("");
  }

  return (
    <div style={{ background: "#FFFFFF", minHeight: "100vh" }}>
      <div style={{ borderBottom: "1px solid #E4E8E5", backgroundColor: "#F2F8F4" }} className="breadcrumb-pad">
        <div style={{ maxWidth: 760, margin: "0 auto", display: "flex", alignItems: "center", gap: 8, fontSize: 12, color: "#6B7770" }}>
          <Link href="/" style={{ color: "#6B7770" }}>Home</Link><span>›</span>
          <Link href="/tools" style={{ color: "#6B7770" }}>Tools</Link><span>›</span>
          <span style={{ color: "#17211C" }}>Rucking Calories</span>
        </div>
      </div>

      <div style={{ maxWidth: 760, margin: "0 auto" }} className="container-pad">
        <div style={{ marginBottom: 32, textAlign: "center" }}>
          <span style={{ display: "inline-block", background: "#17211C", color: "#FFFFFF", fontSize: 10, fontWeight: 700, letterSpacing: "0.12em", padding: "4px 10px", borderRadius: 4, marginBottom: 16 }}>FREE TOOL</span>
          <h1 style={{ fontFamily: "var(--font-newsreader),Georgia,serif", fontSize: "clamp(1.75rem,5vw,2.75rem)", fontWeight: 800, color: "#17211C", letterSpacing: "-0.02em", marginBottom: 12, lineHeight: 1.1 }}>Rucking Calorie Calculator</h1>
          <p style={{ fontSize: 16, color: "#3F4B43", maxWidth: 560, margin: "0 auto", lineHeight: 1.6 }}>
            How much does the load actually add? This runs the military <strong>Pandolf equation</strong> to estimate calories burned rucking versus the same walk with no pack.
          </p>
        </div>

        <div style={{ display: "inline-flex", border: "1px solid #E4E8E5", borderRadius: 8, overflow: "hidden", marginBottom: 24 }}>
          {(["imperial", "metric"] as Unit[]).map((u) => (
            <button key={u} onClick={() => setUnit(u)} style={{ padding: "8px 18px", fontSize: 13, fontWeight: 600, cursor: "pointer", border: "none", background: unit === u ? "#0F7A5A" : "#FFFFFF", color: unit === u ? "#FFFFFF" : "#3F4B43", fontFamily: "var(--font-hanken),sans-serif" }}>
              {u === "imperial" ? "lbs / mph" : "kg / km-h"}
            </button>
          ))}
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 18 }}>
          <div>
            <label style={lS}>Body weight ({unit === "imperial" ? "lbs" : "kg"})</label>
            <input style={iS} inputMode="decimal" value={bw} onChange={(e) => setBw(e.target.value)} placeholder={unit === "imperial" ? "180" : "82"} />
          </div>
          <div>
            <label style={lS}>Ruck weight ({unit === "imperial" ? "lbs" : "kg"})</label>
            <input style={iS} inputMode="decimal" value={ruck} onChange={(e) => setRuck(e.target.value)} placeholder={unit === "imperial" ? "35" : "16"} />
          </div>
          <div>
            <label style={lS}>Duration (min)</label>
            <input style={iS} inputMode="numeric" value={minutes} onChange={(e) => setMinutes(e.target.value)} placeholder="60" />
          </div>
          <div>
            <label style={lS}>Pace ({unit === "imperial" ? "mph" : "km/h"})</label>
            <input style={iS} inputMode="decimal" value={pace} onChange={(e) => setPace(e.target.value)} placeholder={unit === "imperial" ? "3.5" : "5.6"} />
          </div>
        </div>

        <div style={{ marginBottom: 18 }}>
          <label style={lS}>Grade / incline: {grade}%</label>
          <input type="range" min="0" max="15" step="1" value={grade} onChange={(e) => setGrade(e.target.value)} style={{ width: "100%", accentColor: "#0F7A5A" }} />
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11, color: "#8A938C", marginTop: 2 }}>
            <span>Flat</span><span>Rolling</span><span>Steep climb</span>
          </div>
        </div>

        <div style={{ marginBottom: 24 }}>
          <label style={lS}>Terrain</label>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(120px,1fr))", gap: 8 }}>
            {TERRAIN.map((t) => (
              <button key={t.value} onClick={() => setTerrain(t.value)} style={{ textAlign: "left", padding: "10px 12px", borderRadius: 8, cursor: "pointer", border: terrain === t.value ? "2px solid #0F7A5A" : "1px solid #E4E8E5", background: terrain === t.value ? "#F2F8F4" : "#FFFFFF" }}>
                <div style={{ fontSize: 13.5, fontWeight: 700, color: "#17211C" }}>{t.label}</div>
                <div style={{ fontSize: 11, color: "#6B7770" }}>{t.desc}</div>
              </button>
            ))}
          </div>
        </div>

        {err && <p style={{ color: "#B4483C", fontSize: 14, marginBottom: 14 }}>{err}</p>}

        <div style={{ display: "flex", gap: 12, marginBottom: 8 }}>
          <button onClick={calculate} className="btn-primary" style={{ flex: 1, justifyContent: "center" }}>Calculate burn</button>
          <button onClick={reset} style={{ padding: "12px 22px", border: "1px solid #D7DDD9", borderRadius: 10, background: "#FFFFFF", color: "#3F4B43", fontWeight: 600, cursor: "pointer", fontFamily: "var(--font-hanken),sans-serif" }}>Reset</button>
        </div>

        {res && (
          <div style={{ marginTop: 28, border: "1px solid #E4E8E5", borderRadius: 16, overflow: "hidden" }}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr" }}>
              <div style={{ padding: "22px 24px", background: "#0F7A5A", color: "#FFFFFF" }}>
                <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", opacity: 0.85, marginBottom: 6 }}>Total burn (with ruck)</div>
                <div style={{ fontFamily: "var(--font-newsreader),Georgia,serif", fontSize: 38, fontWeight: 800, lineHeight: 1 }}>{res.kcalLoaded.toLocaleString()}</div>
                <div style={{ fontSize: 12.5, opacity: 0.85, marginTop: 6 }}>kcal · ≈ {res.perHour.toLocaleString()} kcal/hr</div>
              </div>
              <div style={{ padding: "22px 24px", background: "#17211C", color: "#FFFFFF" }}>
                <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", opacity: 0.7, marginBottom: 6 }}>The load added</div>
                <div style={{ fontFamily: "var(--font-newsreader),Georgia,serif", fontSize: 38, fontWeight: 800, lineHeight: 1, color: "#7FD6B4" }}>+{res.extra.toLocaleString()}</div>
                <div style={{ fontSize: 12.5, opacity: 0.75, marginTop: 6 }}>kcal vs. {res.kcalUnloaded.toLocaleString()} unloaded · {res.ratio.toFixed(1)}× the walk</div>
              </div>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", borderTop: "1px solid #E4E8E5" }}>
              <div style={{ padding: "14px 24px", fontSize: 14, color: "#17211C", borderRight: "1px solid #E4E8E5" }}>
                Distance covered: <b>{res.distance}</b>
              </div>
              <div style={{ padding: "14px 24px", fontSize: 14, color: "#17211C" }}>
                Est. steps: <b>{res.steps.toLocaleString()}</b>
              </div>
            </div>
            {res.heavyFlag && (
              <div style={{ padding: "14px 24px", background: "#FFF5EB", borderTop: "1px solid #EBD8C3", fontSize: 13.5, color: "#3D2E22", lineHeight: 1.6 }}>
                Your load is over 30% of body weight. The Pandolf equation <b>underpredicts</b> energy cost at heavy loads — Looney et al. (2019) found gaps of 12–33%. Your real burn is likely higher than shown.
              </div>
            )}
          </div>
        )}

        <div style={{ marginTop: 28, padding: "18px 20px", background: "#FFF5EB", border: "1px solid #EBD8C3", borderRadius: 12, fontSize: 13.5, color: "#3D2E22", lineHeight: 1.65 }}>
          <strong>New to rucking?</strong> Start with 10% of body weight and a flat 30-minute walk before you chase distance or load. Our full guide covers pack fit, progression, and injury-proofing:{" "}
          <Link href="/blog/rucking-for-beginners" style={{ color: "#0F7A5A", fontWeight: 600 }}>the beginner&apos;s guide to rucking</Link>.
        </div>

        <p style={{ marginTop: 20, fontSize: 12, color: "#8A938C", lineHeight: 1.6 }}>
          Estimates use the Pandolf load-carriage equation (Pandolf, Givoni &amp; Goldman, 1977) with standard terrain coefficients. Downhill grades are treated as flat. Actual expenditure varies with fitness, gait, and pack fit; use this as a planning estimate, not a lab measurement.
        </p>
      </div>
    </div>
  );
}
