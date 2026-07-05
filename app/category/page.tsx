import type { Metadata } from "next";
import Link from "next/link";
import SectionHeading from "@/components/ui/SectionHeading";
import HubMasthead from "@/components/ui/HubMasthead";
import { supplementCategories, toCategorySlug } from "@/lib/categories";
import { reviews as staticReviews } from "@/lib/reviews-data";
import { getAllReviews } from "@/lib/sanity";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Supplement Reviews by Category",
  description: "Browse supplement reviews by category. Every category page includes key ingredient analysis, evidence ratings, and independently reviewed products.",
  alternates: { canonical: "/category" },
};

// Editorial cards for the categories with the deepest coverage.
// Every slug here must exist in lib/categories.ts — the card links to
// /category/<slug>, which only renders for the canonical taxonomy.
const featuredCategories = [
  {
    slug: "protein-powder",
    name: "Protein Powder",
    figure: "CAT-01",
    icon: "🥛",
    description: "The most important supplement for muscle protein synthesis. We evaluate protein yield accuracy, amino acid profiles, and label honesty.",
    topIngredients: ["Whey Isolate", "Casein", "Milk Protein"],
    accent: "#0F7A5A",
    bestFor: ["Muscle Gain", "Recovery", "Weight Loss"],
  },
  {
    slug: "creatine",
    name: "Creatine",
    figure: "CAT-02",
    icon: "⚡",
    description: "The most researched ergogenic aid available. Creatine monohydrate is the gold standard — everything else is marketing.",
    topIngredients: ["Creatine Monohydrate", "Creatine HCl", "Micronised Creatine"],
    accent: "#2D6A4F",
    bestFor: ["Strength", "Power", "Muscle Gain"],
  },
  {
    slug: "pre-workout",
    name: "Pre-Workout",
    figure: "CAT-03",
    icon: "🔥",
    description: "The most abused category in sports nutrition. We only score pre-workouts with full label disclosure and clinically effective doses.",
    topIngredients: ["Citrulline", "Beta-Alanine", "Caffeine", "Alpha-GPC"],
    accent: "#D4A96A",
    bestFor: ["Energy", "Focus", "Endurance"],
  },
  {
    slug: "organ-supplements",
    name: "Organ Supplements",
    figure: "CAT-04",
    icon: "🥩",
    description: "Freeze-dried liver, heart, and multi-organ complexes. We rank on sourcing country, processing temperature, and testing documentation — the variables that actually separate brands.",
    topIngredients: ["Beef Liver", "Heart", "Kidney"],
    accent: "#8B4513",
    bestFor: ["Micronutrients", "Carnivore Diet"],
  },
  {
    slug: "sleep-supplement",
    name: "Sleep Supplements",
    figure: "CAT-05",
    icon: "🌙",
    description: "Sleep is the most powerful recovery tool available. We review supplements that genuinely support sleep architecture rather than just causing sedation.",
    topIngredients: ["Magnesium Glycinate", "L-Theanine", "Melatonin"],
    accent: "#6B4E9B",
    bestFor: ["Recovery", "Sleep Quality"],
  },
  {
    slug: "gut-health",
    name: "Gut Health",
    figure: "CAT-06",
    icon: "🫁",
    description: "Digestive enzymes, postbiotics, and herb-based gut supplements. We evaluate ingredient doses against clinical evidence and flag proprietary blends that hide key amounts.",
    topIngredients: ["Bromelain", "Ginger Extract", "Peppermint Leaf"],
    accent: "#0F7A5A",
    bestFor: ["Bloating", "Digestive Comfort"],
  },
  {
    slug: "fat-burner",
    name: "Fat Burners",
    figure: "CAT-07",
    icon: "🔆",
    description: "The most hyped, least effective category. We apply strict criteria — only evidence-backed thermogenics at meaningful doses score above 7.",
    topIngredients: ["Caffeine", "L-Carnitine", "Green Tea Extract"],
    accent: "#B07D2A",
    bestFor: ["Weight Loss", "Metabolism Support"],
  },
];

async function getReviewCounts(): Promise<Map<string, number>> {
  const counts = new Map<string, number>();
  const bump = (slug: string) => counts.set(slug, (counts.get(slug) ?? 0) + 1);

  const seen = new Set<string>();
  for (const r of staticReviews) {
    seen.add(r.slug);
    bump(toCategorySlug(r.category));
  }
  const sanityReviews = await getAllReviews();
  for (const r of sanityReviews as { slug?: string; category?: string }[]) {
    if (r.slug && !seen.has(r.slug)) bump(toCategorySlug(r.category ?? ""));
  }
  return counts;
}

export default async function CategoryHubPage() {
  const counts = await getReviewCounts();
  const totalReviews = [...counts.values()].reduce((a, b) => a + b, 0);
  const moreCategories = supplementCategories.filter(
    (c) => !featuredCategories.some((f) => f.slug === c.slug)
  );

  const stats = [
    { label: "Categories", value: supplementCategories.length.toString() },
    { label: "Total Reviews", value: totalReviews.toString() },
    { label: "3rd-Party Verified", value: staticReviews.filter((r) => r.thirdParty).length.toString() },
    { label: "Updated", value: "July 2026" },
  ];

  return (
    <div style={{ backgroundColor: "#FFFFFF" }}>

      {/* Breadcrumb */}
      <div style={{ borderBottom: "1px solid #e4e8e5", backgroundColor: "#f6f8f6" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "12px 24px", display: "flex", gap: 8 }}>
          <Link href="/" style={{ fontSize: 12, color: "#6b7770", fontFamily: "var(--font-hanken), sans-serif", fontWeight: 600, letterSpacing: "0.12em", textDecoration: "none" }}>Home</Link>
          <span style={{ color: "#e4e8e5" }}>/</span>
          <span style={{ fontSize: 12, color: "#586259", fontFamily: "var(--font-hanken), sans-serif", fontWeight: 600, letterSpacing: "0.12em" }}>Categories</span>
        </div>
      </div>

      {/* Hero */}
      <HubMasthead
        eyebrow={`Category Index · ${supplementCategories.length} Categories`}
        kicker="Independently Reviewed"
        title="Browse by"
        titleAccent="Category"
        subtitle="Every category page gives you the key ingredients to look for, red flags to avoid, and our full reviewed product list — independently scored on formula quality, transparency, and value."
        stats={stats}
      />

      <div style={{ maxWidth: 1280, margin: "0 auto" }} className="pad-section-sm px-page">

        {/* Category grid */}
        <section>
          <SectionHeading label="Main Categories" figure="§ 01" title="Supplement" titleItalic="categories" size="sm" />
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))", gap: 16 }}>
            {featuredCategories.map((cat) => {
              const count = counts.get(cat.slug) ?? 0;
              return (
                <Link
                  key={cat.slug}
                  href={`/category/${cat.slug}`}
                  style={{ display: "flex", flexDirection: "column", border: "1px solid #e4e8e5", borderRadius: 14, overflow: "hidden", textDecoration: "none", backgroundColor: "#FFFFFF", boxShadow: "0 1px 3px rgba(0,0,0,0.04)" }}
                  className="hub-card"
                >
                  {/* Accent bar */}
                  <div style={{ height: 3, backgroundColor: cat.accent }} />

                  <div style={{ padding: "18px 20px 20px", flex: 1, display: "flex", flexDirection: "column", gap: 12 }}>
                    {/* Header */}
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                        <span style={{ fontSize: "1.5rem" }}>{cat.icon}</span>
                        <div>
                          <p style={{ fontFamily: "var(--font-hanken), sans-serif", fontWeight: 600, letterSpacing: "0.12em", fontSize: 9, color: "#6b7770", textTransform: "uppercase", margin: 0, marginBottom: 3 }}>{cat.figure}</p>
                          <h2 style={{ fontFamily: "var(--font-newsreader), Georgia, serif", fontSize: "1.05rem", fontWeight: 700, color: "#17211c", margin: 0, letterSpacing: "-0.01em" }}>{cat.name}</h2>
                        </div>
                      </div>
                      <span style={{ fontFamily: "var(--font-hanken), sans-serif", fontWeight: 600, letterSpacing: "0.12em", fontSize: 9, color: "#6b7770", padding: "4px 10px", border: "1px solid #e4e8e5", borderRadius: 4, backgroundColor: "#f6f8f6", flexShrink: 0 }}>
                        {count} {count === 1 ? "review" : "reviews"}
                      </span>
                    </div>

                    {/* Description */}
                    <p style={{ fontSize: 13, color: "#586259", lineHeight: 1.65, margin: 0 }}>{cat.description}</p>

                    {/* Key ingredients */}
                    <div>
                      <p style={{ fontSize: 9, color: "#6b7770", fontFamily: "var(--font-hanken), sans-serif", fontWeight: 600, letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 6 }}>Key Ingredients</p>
                      <div style={{ display: "flex", flexWrap: "wrap", gap: 5 }}>
                        {cat.topIngredients.slice(0, 3).map((ing) => (
                          <span key={ing} style={{ padding: "3px 8px", backgroundColor: "#f6f8f6", border: "1px solid #e4e8e5", borderRadius: 4, fontSize: 10, color: "#586259", fontFamily: "var(--font-hanken), sans-serif", fontWeight: 600, letterSpacing: "0.06em" }}>{ing}</span>
                        ))}
                      </div>
                    </div>

                    {/* Best for & CTA */}
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderTop: "1px solid #eef1ef", paddingTop: 10, marginTop: "auto" }}>
                      <div style={{ display: "flex", gap: 5, flexWrap: "wrap" }}>
                        {cat.bestFor.slice(0, 2).map((tag) => (
                          <span key={tag} style={{ padding: "2px 7px", borderRadius: 4, fontSize: 9, color: cat.accent, fontFamily: "var(--font-hanken), sans-serif", fontWeight: 600, letterSpacing: "0.07em", backgroundColor: `${cat.accent}0F`, border: `1px solid ${cat.accent}28` }}>{tag}</span>
                        ))}
                      </div>
                      <span style={{ fontSize: 12, color: "#0f7a5a", fontWeight: 600, fontFamily: "var(--font-hanken), sans-serif", flexShrink: 0 }}>Browse →</span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>

        {/* More categories */}
        <section style={{ marginTop: 56 }}>
          <SectionHeading label="More Categories" figure="§ 02" title="Specialised" titleItalic="categories" size="sm" />
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: 12 }}>
            {moreCategories.map((cat) => {
              const count = counts.get(cat.slug) ?? 0;
              return (
                <Link
                  key={cat.slug}
                  href={`/category/${cat.slug}`}
                  className="hub-row-link"
                  style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12, padding: "14px 18px", border: "1px solid #e4e8e5", borderRadius: 10, textDecoration: "none", backgroundColor: "#FFFFFF" }}
                >
                  <span style={{ fontFamily: "var(--font-newsreader), Georgia, serif", fontSize: "0.98rem", fontWeight: 700, color: "#17211c" }}>{cat.name}</span>
                  <span style={{ fontFamily: "var(--font-hanken), sans-serif", fontWeight: 600, letterSpacing: "0.1em", fontSize: 9, color: "#6b7770", padding: "3px 9px", border: "1px solid #e4e8e5", borderRadius: 4, backgroundColor: "#f6f8f6", flexShrink: 0 }}>
                    {count} {count === 1 ? "review" : "reviews"}
                  </span>
                </Link>
              );
            })}
          </div>
        </section>

        {/* Bottom CTA */}
        <div style={{ marginTop: 64, display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 16 }}>
          <Link href="/best" style={{ padding: "24px 28px", backgroundColor: "#17211c", borderRadius: 14, textDecoration: "none", display: "block" }}>
            <p style={{ fontFamily: "var(--font-hanken), sans-serif", fontWeight: 600, letterSpacing: "0.12em", fontSize: 9, textTransform: "uppercase", color: "#586259", marginBottom: 8 }}>Shortcut</p>
            <h3 style={{ fontFamily: "var(--font-newsreader), Georgia, serif", fontSize: "1.2rem", fontWeight: 700, color: "#F9FAFB", marginBottom: 8 }}>View Best-Of Guides →</h3>
            <p style={{ fontSize: 13, color: "#6b7770", lineHeight: 1.6, margin: 0 }}>Top picks per category, ranked and compared head-to-head.</p>
          </Link>
          <Link href="/ingredients" style={{ padding: "24px 28px", backgroundColor: "#FFFFFF", border: "1px solid #e4e8e5", borderRadius: 14, textDecoration: "none", display: "block", boxShadow: "0 1px 3px rgba(0,0,0,0.04)" }}>
            <p style={{ fontFamily: "var(--font-hanken), sans-serif", fontWeight: 600, letterSpacing: "0.12em", fontSize: 9, textTransform: "uppercase", color: "#6b7770", marginBottom: 8 }}>Deep Dive</p>
            <h3 style={{ fontFamily: "var(--font-newsreader), Georgia, serif", fontSize: "1.2rem", fontWeight: 700, color: "#17211c", marginBottom: 8 }}>Browse Ingredients →</h3>
            <p style={{ fontSize: 13, color: "#586259", lineHeight: 1.6, margin: 0 }}>Evidence profiles for every major sports nutrition ingredient.</p>
          </Link>
        </div>

      </div>
    </div>
  );
}
