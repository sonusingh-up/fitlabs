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

const SWEAT = [
  { value: "0.5", label: "Light", desc: "Barely sweating" },
  { value: "1.0", label: "Moderate", desc: "Noticeably sweaty" },
  { value: "1.5", label: "Heavy", desc: "Dripping / soaked kit" },
];
const CLIMATE = [
  { value: "1.0", label: "Temperate" },
  { value: "1.25", label: "Hot" },
  { value: "1.5", label: "Very hot / humid" },
];

type Result = {
  dailyMl: number; dailyCups: number;
  sweatLossMl: number; fluidPerHourMl: number;
  needsSodium: boolean; sodiumMg: number; sodiumPerL: number;
  minutes: number; verdict: string;
};

export default function HydrationCalculatorClient() {
  const [unit, setUnit] = useState<Unit>("imperial");
  const [weightLbs, setWeightLbs] = useState("");
  const [weightKg, setWeightKg] = useState("");
  const [minutes, setMinutes] = useState("");
  const [sweat, setSweat] = useState("1.0");
  const [climate, setClimate] = useState("1.0");
  const [salty, setSalty] = useState(false);
  const [res, setRes] = useState<Result | null>(null);
  const [err, setErr] = useState("");

  function calculate() {
    const kg = unit === "imperial" ? Number(weightLbs) * 0.453592 : Number(weightKg);
    if (!kg || kg < 30 || kg > 250) { setErr("Enter a realistic body weight."); setRes(null); return; }
    setErr("");
    const mins = Math.max(0, Number(minutes) || 0);
    const hours = mins / 60;

    const dailyMl = Math.round((35 * kg) / 100) * 100;
    const sweatRate = Number(sweat) * Number(climate); // L/hr
    const sweatLossMl = Math.round(sweatRate * hours * 1000);
    const fluidPerHourMl = Math.round(sweatRate * 1000 * 0.8 / 10) * 10; // ~80% replacement, drink-to-thirst

    // Electrolytes matter for prolonged heavy sweating.
    const heavy = Number(sweat) >= 1.5;
    const hot = Number(climate) >= 1.25;
    const needsSodium = hours >= 1 && (heavy || hot || salty);
    const sodiumPerL = salty ? 900 : 600; // ACSM 500–700 mg/L; salty sweaters higher
    const sodiumMg = needsSodium ? Math.round((sweatLossMl / 1000) * sodiumPerL / 50) * 50 : 0;

    let verdict: string;
    if (mins === 0) {
      verdict = "For everyday hydration, water and a normal diet are all you need. Electrolyte mixes are for heavy, prolonged sweating — not desk days.";
    } else if (needsSodium) {
      verdict = `This is the kind of session where sodium helps. Aim for roughly ${sodiumMg.toLocaleString()} mg of sodium across the workout — from a mix, salted food, or an electrolyte drink — and sip to thirst.`;
    } else {
      verdict = "You likely don't need an electrolyte supplement for this session — plain water and your normal diet cover it. Save the mixes for long, hot, or very sweaty efforts.";
    }
    setRes({ dailyMl, dailyCups: Math.round(dailyMl / 240), sweatLossMl, fluidPerHourMl, needsSodium, sodiumMg, sodiumPerL, minutes: mins, verdict });
  }

  function reset() {
    setWeightLbs(""); setWeightKg(""); setMinutes(""); setSweat("1.0"); setClimate("1.0"); setSalty(false); setRes(null); setErr("");
  }

  const ml = (v: number) => (unit === "imperial" ? `${(v / 29.574).toFixed(0)} oz` : `${(v / 1000).toFixed(1)} L`);

  return (
    <div style={{ background: "#FFFFFF", minHeight: "100vh" }}>
      <div style={{ borderBottom: "1px solid #E4E8E5", backgroundColor: "#F2F8F4" }} className="breadcrumb-pad">
        <div style={{ maxWidth: 760, margin: "0 auto", display: "flex", alignItems: "center", gap: 8, fontSize: 12, color: "#6B7770" }}>
          <Link href="/" style={{ color: "#6B7770" }}>Home</Link><span>›</span>
          <Link href="/tools" style={{ color: "#6B7770" }}>Tools</Link><span>›</span>
          <span style={{ color: "#17211C" }}>Hydration & Electrolytes</span>
        </div>
      </div>

      <div style={{ maxWidth: 760, margin: "0 auto" }} className="container-pad">
        <div style={{ marginBottom: 32, textAlign: "center" }}>
          <span style={{ display: "inline-block", background: "#17211C", color: "#FFFFFF", fontSize: 10, fontWeight: 700, letterSpacing: "0.12em", padding: "4px 10px", borderRadius: 4, marginBottom: 16 }}>FREE TOOL</span>
          <h1 style={{ fontFamily: "var(--font-newsreader),Georgia,serif", fontSize: "clamp(1.75rem,5vw,2.75rem)", fontWeight: 800, color: "#17211C", letterSpacing: "-0.02em", marginBottom: 12, lineHeight: 1.1 }}>Hydration &amp; Electrolyte Calculator</h1>
          <p style={{ fontSize: 16, color: "#3F4B43", maxWidth: 540, margin: "0 auto", lineHeight: 1.6 }}>
            Your daily water target, plus an honest check on whether a given workout actually calls for an electrolyte supplement.
          </p>
        </div>

        <div style={{ display: "inline-flex", border: "1px solid #E4E8E5", borderRadius: 8, overflow: "hidden", marginBottom: 24 }}>
          {(["imperial", "metric"] as Unit[]).map((u) => (
            <button key={u} onClick={() => setUnit(u)} style={{ padding: "8px 18px", fontSize: 13, fontWeight: 600, cursor: "pointer", border: "none", background: unit === u ? "#0F7A5A" : "#FFFFFF", color: unit === u ? "#FFFFFF" : "#3F4B43", fontFamily: "var(--font-hanken),sans-serif" }}>
              {u === "imperial" ? "lbs / oz" : "kg / L"}
            </button>
          ))}
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 18 }}>
          <div>
            <label style={lS}>Body weight ({unit === "imperial" ? "lbs" : "kg"})</label>
            {unit === "imperial"
              ? <input style={iS} inputMode="decimal" value={weightLbs} onChange={(e) => setWeightLbs(e.target.value)} placeholder="170" />
              : <input style={iS} inputMode="decimal" value={weightKg} onChange={(e) => setWeightKg(e.target.value)} placeholder="77" />}
          </div>
          <div>
            <label style={lS}>Workout length (min)</label>
            <input style={iS} inputMode="numeric" value={minutes} onChange={(e) => setMinutes(e.target.value)} placeholder="0 for none" />
          </div>
        </div>

        <div style={{ marginBottom: 18 }}>
          <label style={lS}>Sweat level</label>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 8 }}>
            {SWEAT.map((s) => (
              <button key={s.value} onClick={() => setSweat(s.value)} style={{ textAlign: "left", padding: "10px 12px", borderRadius: 8, cursor: "pointer", border: sweat === s.value ? "2px solid #0F7A5A" : "1px solid #E4E8E5", background: sweat === s.value ? "#F2F8F4" : "#FFFFFF" }}>
                <div style={{ fontSize: 14, fontWeight: 700, color: "#17211C" }}>{s.label}</div>
                <div style={{ fontSize: 11.5, color: "#6B7770" }}>{s.desc}</div>
              </button>
            ))}
          </div>
        </div>

        <div style={{ marginBottom: 18 }}>
          <label style={lS}>Climate</label>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 8 }}>
            {CLIMATE.map((c) => (
              <button key={c.value} onClick={() => setClimate(c.value)} style={{ padding: "10px 12px", borderRadius: 8, cursor: "pointer", fontSize: 13.5, fontWeight: 600, color: "#17211C", border: climate === c.value ? "2px solid #0F7A5A" : "1px solid #E4E8E5", background: climate === c.value ? "#F2F8F4" : "#FFFFFF" }}>{c.label}</button>
            ))}
          </div>
        </div>

        <label style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 24, cursor: "pointer", fontSize: 14, color: "#3F4B43" }}>
          <input type="checkbox" checked={salty} onChange={(e) => setSalty(e.target.checked)} style={{ width: 18, height: 18, accentColor: "#0F7A5A" }} />
          I&apos;m a salty sweater (white residue / gritty skin after workouts)
        </label>

        {err && <p style={{ color: "#B4483C", fontSize: 14, marginBottom: 14 }}>{err}</p>}

        <div style={{ display: "flex", gap: 12, marginBottom: 8 }}>
          <button onClick={calculate} className="btn-primary" style={{ flex: 1, justifyContent: "center" }}>Calculate</button>
          <button onClick={reset} style={{ padding: "12px 22px", border: "1px solid #D7DDD9", borderRadius: 10, background: "#FFFFFF", color: "#3F4B43", fontWeight: 600, cursor: "pointer", fontFamily: "var(--font-hanken),sans-serif" }}>Reset</button>
        </div>

        {res && (
          <div style={{ marginTop: 28, border: "1px solid #E4E8E5", borderRadius: 16, overflow: "hidden" }}>
            <div style={{ display: "grid", gridTemplateColumns: res.minutes > 0 ? "1fr 1fr" : "1fr" }}>
              <div style={{ padding: "22px 24px", background: "#0F7A5A", color: "#FFFFFF" }}>
                <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", opacity: 0.85, marginBottom: 6 }}>Daily water target</div>
                <div style={{ fontFamily: "var(--font-newsreader),Georgia,serif", fontSize: 34, fontWeight: 800, lineHeight: 1 }}>{ml(res.dailyMl)}</div>
                <div style={{ fontSize: 12.5, opacity: 0.85, marginTop: 6 }}>≈ {res.dailyCups} cups, food and drinks included. Adjust up on training days.</div>
              </div>
              {res.minutes > 0 && (
                <div style={{ padding: "22px 24px", background: "#17211C", color: "#FFFFFF" }}>
                  <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", opacity: 0.7, marginBottom: 6 }}>This session</div>
                  <div style={{ fontSize: 14, lineHeight: 1.7 }}>
                    Est. sweat loss: <b>{ml(res.sweatLossMl)}</b><br />
                    Sip target: <b>{ml(res.fluidPerHourMl)}/hr</b><br />
                    Sodium: <b>{res.needsSodium ? `${res.sodiumMg.toLocaleString()} mg` : "not needed"}</b>
                  </div>
                </div>
              )}
            </div>
            <div style={{ padding: "18px 24px", background: "#F6F8F6", fontSize: 14.5, color: "#17211C", lineHeight: 1.65 }}>
              {res.verdict}
            </div>
          </div>
        )}

        <div style={{ marginTop: 28, padding: "18px 20px", background: "#FFF5EB", border: "1px solid #EBD8C3", borderRadius: 12, fontSize: 13.5, color: "#3D2E22", lineHeight: 1.65 }}>
          <strong>One safety note:</strong> more water is not always better. Overdrinking plain fluid during long events can dilute blood sodium and cause <em>exercise-associated hyponatremia</em>. Drinking to thirst is the safest default. See the full breakdown in our{" "}
          <Link href="/blog/electrolytes-do-you-need-them" style={{ color: "#0F7A5A", fontWeight: 600 }}>electrolytes guide</Link>.
        </div>

        <p style={{ marginTop: 20, fontSize: 12, color: "#8A938C", lineHeight: 1.6 }}>
          Estimates use a ~35 ml/kg baseline and ACSM fluid-replacement sodium guidance (~500–700 mg/L). Individual sweat rate and sweat-sodium vary widely; treat outputs as a starting point, not a prescription.
        </p>
      </div>
    </div>
  );
}
