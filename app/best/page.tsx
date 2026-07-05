import type { Metadata } from "next";
import Link from "next/link";
import SectionHeading from "@/components/ui/SectionHeading";
import HubMasthead from "@/components/ui/HubMasthead";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Best Supplement Picks — Ranked Roundups",
  description: "Evidence-ranked best-of lists for every major supplement category. Each roundup compares top products on formula quality, value, and third-party verification.",
  alternates: { canonical: "/best" },
};

// Only guides with a live page belong here — each slug must resolve to a
// static route under app/best/<slug>/page.tsx. The /best/[slug] dynamic route
// is a demo template that 404s for unknown slugs (dynamicParams=false).
const roundups = [
  {
    slug: "beef-organ-supplements",
    title: "Best Beef Organ Supplements",
    subtitle: "Multi-Organ Complexes — 2026",
    figure: "RND-009",
    productCount: 9,
    lastUpdated: "May 2026",
    topPick: "Ancestral Supplements",
    topPickScore: 9,
    budgetPick: "Left Coast Performance",
    budgetScore: 8,
    category: "Organ Supplements",
    summary: "We ranked 9 beef organ supplements on organ diversity, sourcing transparency, processing method, and third-party testing. Grass-fed, pasture-raised sourcing and New Zealand origin dominate the top tier.",
    tags: ["Whole Food Nutrition", "Grass-Fed", "Nutrient Density"],
    accent: "#8B4513",
  },
  {
    slug: "beef-organ-supplements-for-women",
    title: "Best Beef Organ Supplements for Women",
    subtitle: "Female-Specific Formulas — 2026",
    figure: "RND-010",
    productCount: 5,
    lastUpdated: "May 2026",
    topPick: "Ancestral Supplements",
    topPickScore: 9,
    budgetPick: "Happee Beef Organs",
    budgetScore: 7,
    category: "Organ Supplements",
    summary: "Female-focused organ formulas prioritise liver and spleen for iron, heart for CoQ10, and in some cases uterine tissue for female-specific peptides. We cover safety, sourcing, and what the evidence actually shows.",
    tags: ["Women's Health", "Iron", "Hormonal Support"],
    accent: "#A0522D",
  },
  {
    slug: "beef-organ-supplements-carnivore-diet",
    title: "Best Beef Organs for Carnivore Diet",
    subtitle: "Whole-Animal Nutrition — 2026",
    figure: "RND-011",
    productCount: 5,
    lastUpdated: "May 2026",
    topPick: "Ancestral Supplements",
    topPickScore: 9,
    budgetPick: "Left Coast Performance",
    budgetScore: 8,
    category: "Organ Supplements",
    summary: "For carnivore dieters eating muscle-meat only, organ supplements fill critical micronutrient gaps. We rank the top picks for strict, lion diet, and athletic carnivore protocols.",
    tags: ["Carnivore", "Micronutrients", "Whole Animal"],
    accent: "#6B3A2A",
  },
  {
    slug: "glp-1-telehealth",
    title: "Best GLP-1 Telehealth Providers",
    subtitle: "Compounded Semaglutide & Tirzepatide — 2026",
    figure: "RND-012",
    productCount: 5,
    lastUpdated: "June 2026",
    topPick: "WellMedr",
    topPickScore: 8,
    budgetPick: "SkinnyRx",
    budgetScore: 6,
    category: "Telehealth",
    summary: "Five GLP-1 telehealth platforms ranked on price, medication type, microdosing availability, and consultation speed. WellMedr's $88/mo compounded tirzepatide programme leads on price and clinical evidence.",
    tags: ["Weight Loss", "Tirzepatide", "Telehealth"],
    accent: "#185FA5",
  },
];

const categoryGroups = [
  { label: "Organ Supplements", slugs: ["beef-organ-supplements", "beef-organ-supplements-for-women", "beef-organ-supplements-carnivore-diet"] },
  { label: "Weight Loss & Telehealth", slugs: ["glp-1-telehealth"] },
];

export default function BestHubPage() {
  return (
    <div style={{ backgroundColor: "#FFFFFF" }}>

      {/* Breadcrumb */}
      <div style={{ borderBottom: "1px solid #e4e8e5", backgroundColor: "#f6f8f6" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "12px 24px", display: "flex", gap: 8 }}>
          <Link href="/" style={{ fontSize: 12, color: "#6b7770", fontFamily: "var(--font-hanken), sans-serif", fontWeight: 600, letterSpacing: "0.12em", textDecoration: "none" }}>Home</Link>
          <span style={{ color: "#e4e8e5" }}>/</span>
          <span style={{ fontSize: 12, color: "#586259", fontFamily: "var(--font-hanken), sans-serif", fontWeight: 600, letterSpacing: "0.12em" }}>Best Of</span>
        </div>
      </div>

      {/* Hero */}
      <HubMasthead
        eyebrow={`Roundup Index · ${roundups.length} Guides`}
        kicker="Tested & Ranked · 2026"
        title="Best"
        titleAccent="Supplement Guides"
        subtitle="Every roundup covers 5–9 products, ranked on formula quality, label transparency, price efficiency, and real-world results. Updated when formulas or prices change significantly."
      />

      <div style={{ maxWidth: 1280, margin: "0 auto" }} className="pad-section-sm px-page">

        {/* Jump links by category */}
        <div style={{ marginBottom: 40, display: "flex", flexWrap: "wrap", gap: 8 }}>
          {categoryGroups.map((g) => (
            <a key={g.label} href={`#${g.label.toLowerCase().replace(/\s+/g, "-")}`} style={{ padding: "5px 14px", border: "1px solid #e4e8e5", borderRadius: 20, fontSize: 11, color: "#586259", fontFamily: "var(--font-hanken), sans-serif", fontWeight: 600, letterSpacing: "0.12em", textDecoration: "none", backgroundColor: "#FFFFFF" }}>
              {g.label}
            </a>
          ))}
        </div>

        {/* Roundup cards — grouped by category */}
        {categoryGroups.map((group) => {
          const groupRoundups = roundups.filter(r => group.slugs.includes(r.slug));
          return (
            <section key={group.label} id={group.label.toLowerCase().replace(/\s+/g, "-")} style={{ marginBottom: 56 }}>
              <SectionHeading label={group.label} figure="§" title={group.label.split(" ")[0]} titleItalic={group.label.split(" ").slice(1).join(" ")} size="sm" />
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))", gap: 16 }}>
                {groupRoundups.map((r) => (
                  <Link
                    key={r.slug}
                    href={`/best/${r.slug}`}
                    style={{ display: "flex", flexDirection: "column", border: "1px solid #e4e8e5", borderRadius: 14, overflow: "hidden", textDecoration: "none", backgroundColor: "#FFFFFF", boxShadow: "0 1px 3px rgba(0,0,0,0.04)" }}
                    className="hub-card"
                  >
                    {/* Accent header */}
                    <div style={{ height: 4, backgroundColor: r.accent }} />

                    {/* Card content */}
                    <div style={{ padding: "18px 20px", flex: 1, display: "flex", flexDirection: "column", gap: 12 }}>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                        <div>
                          <p style={{ fontFamily: "var(--font-hanken), sans-serif", fontWeight: 600, letterSpacing: "0.12em", fontSize: 9, color: "#6b7770", textTransform: "uppercase", marginBottom: 6 }}>{r.figure} · {r.lastUpdated}</p>
                          <h2 style={{ fontFamily: "var(--font-newsreader), Georgia, serif", fontSize: "1.15rem", fontWeight: 700, color: "#17211c", margin: 0, lineHeight: 1.15 }}>{r.title}</h2>
                          <p style={{ fontSize: 12, color: "#6b7770", fontFamily: "var(--font-hanken), sans-serif", fontWeight: 600, letterSpacing: "0.12em", marginTop: 4 }}>{r.subtitle}</p>
                        </div>
                        <span style={{ flexShrink: 0, fontFamily: "var(--font-hanken), sans-serif", fontWeight: 600, letterSpacing: "0.12em", fontSize: 9, color: "#6b7770", textTransform: "uppercase", padding: "4px 10px", border: "1px solid #e4e8e5", borderRadius: 4, backgroundColor: "#f6f8f6" }}>{r.productCount} products</span>
                      </div>

                      <p style={{ fontSize: 13, color: "#586259", lineHeight: 1.65, margin: 0 }}>{r.summary}</p>

                      {/* Top pick & budget pick */}
                      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
                        <div style={{ padding: "10px 12px", backgroundColor: "#f6f8f6", border: "1px solid #e4e8e5", borderRadius: 8 }}>
                          <p style={{ fontFamily: "var(--font-hanken), sans-serif", fontWeight: 600, letterSpacing: "0.12em", fontSize: 8, textTransform: "uppercase", color: "#6b7770", marginBottom: 4 }}>Top Pick</p>
                          <p style={{ fontSize: 12, fontWeight: 600, color: "#17211c", margin: 0, fontFamily: "var(--font-hanken), sans-serif", lineHeight: 1.3 }}>{r.topPick}</p>
                          <p style={{ fontFamily: "var(--font-newsreader), Georgia, serif", fontSize: 16, fontWeight: 800, color: r.accent, margin: 0 }}>{r.topPickScore}/10</p>
                        </div>
                        <div style={{ padding: "10px 12px", backgroundColor: "#f6f8f6", border: "1px solid #e4e8e5", borderRadius: 8 }}>
                          <p style={{ fontFamily: "var(--font-hanken), sans-serif", fontWeight: 600, letterSpacing: "0.12em", fontSize: 8, textTransform: "uppercase", color: "#6b7770", marginBottom: 4 }}>Budget Pick</p>
                          <p style={{ fontSize: 12, fontWeight: 600, color: "#17211c", margin: 0, fontFamily: "var(--font-hanken), sans-serif", lineHeight: 1.3 }}>{r.budgetPick}</p>
                          <p style={{ fontFamily: "var(--font-newsreader), Georgia, serif", fontSize: 16, fontWeight: 800, color: "#586259", margin: 0 }}>{r.budgetScore}/10</p>
                        </div>
                      </div>

                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderTop: "1px solid #eef1ef", paddingTop: 10 }}>
                        <div style={{ display: "flex", gap: 5, flexWrap: "wrap" }}>
                          {r.tags.map((tag) => (
                            <span key={tag} style={{ padding: "2px 7px", backgroundColor: "rgba(15,122,90,0.06)", border: "1px solid rgba(15,122,90,0.15)", borderRadius: 4, fontSize: 9, color: "#0f7a5a", fontFamily: "var(--font-hanken), sans-serif", fontWeight: 600, letterSpacing: "0.12em" }}>{tag}</span>
                          ))}
                        </div>
                        <span style={{ fontSize: 12, color: "#0f7a5a", fontWeight: 600, fontFamily: "var(--font-hanken), sans-serif", flexShrink: 0 }}>Read Guide →</span>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          );
        })}

        {/* Methodology note */}
        <div style={{ marginTop: 16, padding: "24px 28px", backgroundColor: "#17211c", borderRadius: 12 }}>
          <p style={{ fontFamily: "var(--font-hanken), sans-serif", fontWeight: 600, letterSpacing: "0.12em", fontSize: 9, textTransform: "uppercase", color: "#586259", marginBottom: 10 }}>How We Build Roundups</p>
          <p style={{ fontSize: 14, color: "#6b7770", lineHeight: 1.75, marginBottom: 12 }}>
            Roundups are built from our full review database — every product ranked here has a full individual review. Top picks are determined by composite FSP score, not editorial preference or affiliate value.
          </p>
          <Link href="/methodology" style={{ fontSize: 13, color: "#0f7a5a", fontWeight: 600, fontFamily: "var(--font-hanken), sans-serif", textDecoration: "none" }}>
            Read the Fitlab Scoring Protocol →
          </Link>
        </div>

      </div>
    </div>
  );
}
