import type { Metadata } from "next";
import Link from "next/link";
import SectionHeading from "@/components/ui/SectionHeading";
import HubMasthead from "@/components/ui/HubMasthead";
import type { ReviewRating } from "@/lib/types";
import { reviews } from "@/lib/reviews-data";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Supplement Reviews — Evidence-Rated, Formula-First",
  description: "Independent supplement reviews rated via the Fitlab Scoring Protocol. Each covers formula quality, label transparency, third-party testing, and value.",
  alternates: { canonical: "/reviews" },
};


const categoryGroups: { label: string; categories: string[] }[] = [
  { label: "Protein & Gainers", categories: ["Protein Powder", "Mass Gainer"] },
  { label: "Performance", categories: ["Creatine", "Pre-Workout", "Amino Acids"] },
  { label: "Health & Wellness", categories: ["Wellness", "Vitamins", "Adaptogens", "Digestive Enzymes", "Gut Health", "Probiotic / Synbiotic", "Pediatric Probiotic", "Multivitamin", "Nootropic / Energy Supplement", "Eye Health"] },
  { label: "Body Composition", categories: ["Fat Loss", "Thermogenics"] },
  { label: "Organ Supplements", categories: ["Organ Supplements"] },
];

const ratingColor = (r: ReviewRating): string => {
  if (r >= 9) return "#1A6B3A";
  if (r >= 7) return "#0f7a5a";
  return "#8A4020";
};

const ratingBg = (r: ReviewRating): string => {
  if (r >= 9) return "rgba(26,107,58,0.08)";
  if (r >= 7) return "rgba(15,122,90,0.08)";
  return "rgba(138,64,32,0.08)";
};

const stats = [
  { label: "Reviews Published", value: reviews.length.toString() },
  { label: "Avg FSP Score", value: (reviews.reduce((a, r) => a + r.rating, 0) / reviews.length).toFixed(1) },
  { label: "3rd-Party Verified", value: `${reviews.filter(r => r.thirdParty).length}` },
  { label: "Categories Covered", value: new Set(reviews.map(r => r.category)).size.toString() },
];

export default function ReviewsHubPage() {
  return (
    <div style={{ backgroundColor: "#FFFFFF" }}>

      {/* Breadcrumb */}
      <div style={{ borderBottom: "1px solid #e4e8e5", backgroundColor: "#f6f8f6" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "12px 24px", display: "flex", gap: 8 }}>
          <Link href="/" style={{ fontSize: 12, color: "#6b7770", fontFamily: "var(--font-hanken), sans-serif", fontWeight: 600, letterSpacing: "0.12em", textDecoration: "none" }}>Home</Link>
          <span style={{ color: "#e4e8e5" }}>/</span>
          <span style={{ fontSize: 12, color: "#586259", fontFamily: "var(--font-hanken), sans-serif", fontWeight: 600, letterSpacing: "0.12em" }}>Reviews</span>
        </div>
      </div>

      {/* Hero */}
      <HubMasthead
        eyebrow={`Review Index · ${reviews.length} Reviews`}
        kicker="Fitlab Scoring Protocol"
        title="Supplement"
        titleAccent="Reviews"
        subtitle="Every review is scored on five pillars: formula integrity, label transparency, third-party verification, value efficiency, and practical quality. No affiliate influence on verdicts."
        stats={stats}
      />

      <div style={{ maxWidth: 1280, margin: "0 auto" }} className="pad-section-sm px-page">

        {/* Category jump links */}
        <div style={{ marginBottom: 40, display: "flex", flexWrap: "wrap", gap: 8 }}>
          {categoryGroups.map((g) => (
            <a
              key={g.label}
              href={`#${g.label.toLowerCase().replace(/\s+/g, "-").replace(/&/g, "and")}`}
              style={{ padding: "5px 14px", border: "1px solid #e4e8e5", borderRadius: 20, fontSize: 11, color: "#586259", fontFamily: "var(--font-hanken), sans-serif", fontWeight: 600, letterSpacing: "0.12em", textDecoration: "none", backgroundColor: "#FFFFFF" }}
            >
              {g.label}
            </a>
          ))}
          <Link href="/category" style={{ padding: "5px 14px", border: "1px solid rgba(15,122,90,0.3)", borderRadius: 20, fontSize: 11, color: "#0f7a5a", fontFamily: "var(--font-hanken), sans-serif", fontWeight: 600, letterSpacing: "0.12em", textDecoration: "none", backgroundColor: "rgba(15,122,90,0.04)" }}>
            Browse by Category →
          </Link>
        </div>

        {/* Grouped review sections */}
        {categoryGroups.map((group) => {
          const groupReviews = reviews.filter(r => group.categories.includes(r.category));
          if (groupReviews.length === 0) return null;
          const anchorId = group.label.toLowerCase().replace(/\s+/g, "-").replace(/&/g, "and");
          return (
            <section key={group.label} id={anchorId} style={{ marginBottom: 56 }}>
              <SectionHeading
                label={group.label}
                figure="§"
                title={group.label.split(" ")[0]}
                titleItalic={group.label.split(" ").slice(1).join(" ")}
                size="sm"
              />
              <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                {groupReviews.map((review) => (
                  <div
                    key={review.slug}
                    style={{ display: "grid", gridTemplateColumns: "4px 1fr auto", border: "1px solid #e4e8e5", borderRadius: 14, overflow: "hidden", backgroundColor: "#FFFFFF", boxShadow: "0 1px 3px rgba(0,0,0,0.04)", alignItems: "stretch" }}
                  >
                    {/* Accent bar */}
                    <div style={{ backgroundColor: review.accent }} />

                    {/* Content — clickable area */}
                    <Link href={`/reviews/${review.slug}`} className="hub-row-link" style={{ display: "flex", flexDirection: "column", gap: 8, padding: "18px 20px", textDecoration: "none" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
                        <span style={{ fontFamily: "var(--font-hanken), sans-serif", fontWeight: 600, fontSize: 9, letterSpacing: "0.15em", color: "#6b7770", textTransform: "uppercase" }}>{review.figure}</span>
                        <span style={{ fontFamily: "var(--font-hanken), sans-serif", fontWeight: 600, fontSize: 9, letterSpacing: "0.12em", color: "#6b7770", textTransform: "uppercase", padding: "2px 7px", backgroundColor: "#f6f8f6", border: "1px solid #e4e8e5", borderRadius: 4 }}>{review.category}</span>
                        {review.thirdParty && (
                          <span style={{ padding: "2px 7px", borderRadius: 4, fontSize: 9, fontFamily: "var(--font-hanken), sans-serif", fontWeight: 600, letterSpacing: "0.1em", color: "#2D6A4F", backgroundColor: "rgba(45,106,79,0.08)", border: "1px solid rgba(45,106,79,0.2)", textTransform: "uppercase" }}>3P Tested</span>
                        )}
                      </div>
                      <div>
                        <h2 style={{ fontFamily: "var(--font-newsreader), Georgia, serif", fontSize: "1.1rem", fontWeight: 700, color: "#17211c", margin: 0, letterSpacing: "-0.01em" }}>{review.title}</h2>
                        <p style={{ fontSize: 12, color: "#6b7770", fontFamily: "var(--font-hanken), sans-serif", fontWeight: 600, letterSpacing: "0.12em", marginTop: 2 }}>{review.brand}</p>
                      </div>
                      <p style={{ fontSize: 13, color: "#586259", lineHeight: 1.6, margin: 0 }}>{review.verdict}</p>
                      <div style={{ display: "flex", gap: 5, flexWrap: "wrap" }}>
                        {review.tags.map((tag) => (
                          <span key={tag} style={{ padding: "2px 7px", backgroundColor: "rgba(15,122,90,0.06)", border: "1px solid rgba(15,122,90,0.15)", borderRadius: 4, fontSize: 9, color: "#0f7a5a", fontFamily: "var(--font-hanken), sans-serif", fontWeight: 600, letterSpacing: "0.07em" }}>{tag}</span>
                        ))}
                      </div>
                    </Link>

                    {/* Score + CTA */}
                    <div style={{ padding: "18px 20px", display: "flex", flexDirection: "column", alignItems: "flex-end", justifyContent: "space-between", borderLeft: "1px solid #eef1ef", minWidth: 110, gap: 12 }}>
                      <div style={{ textAlign: "right" }}>
                        {review.image && (
                          <div style={{ width: 54, height: 66, backgroundColor: "#f6f8f6", border: "1px solid #e4e8e5", borderRadius: 8, overflow: "hidden", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 8, marginLeft: "auto" }}>
                            <img src={review.image} alt={review.title} style={{ width: "100%", height: "100%", objectFit: "contain" }} />
                          </div>
                        )}
                        <div style={{ display: "inline-flex", alignItems: "baseline", gap: 2, padding: "6px 12px", backgroundColor: ratingBg(review.rating), border: `1px solid ${ratingColor(review.rating)}30`, borderRadius: 8 }}>
                          <span style={{ fontFamily: "var(--font-newsreader), Georgia, serif", fontSize: "1.8rem", fontWeight: 800, color: ratingColor(review.rating), lineHeight: 1 }}>{review.rating}</span>
                          <span style={{ fontFamily: "var(--font-hanken), sans-serif", fontWeight: 600, letterSpacing: "0.12em", fontSize: 10, color: ratingColor(review.rating) }}>/10</span>
                        </div>
                        <p style={{ fontFamily: "var(--font-hanken), sans-serif", fontWeight: 600, fontSize: 8, letterSpacing: "0.15em", color: "#6b7770", textTransform: "uppercase", marginTop: 4 }}>FSP Score</p>
                      </div>
                      <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 6 }}>
                        {review.buyUrl && (
                          <a href={review.buyUrl} target="_blank" rel="nofollow noopener noreferrer" style={{ display: "inline-flex", alignItems: "center", gap: 4, padding: "5px 10px", backgroundColor: "#0f7a5a", color: "#F9FAFB", fontSize: 10, fontWeight: 600, borderRadius: 5, fontFamily: "var(--font-hanken), sans-serif", textDecoration: "none", whiteSpace: "nowrap" }}>
                            Buy ↗
                          </a>
                        )}
                        <Link href={`/reviews/${review.slug}`} style={{ fontSize: 11, color: "#0f7a5a", fontWeight: 600, fontFamily: "var(--font-hanken), sans-serif", textDecoration: "none", whiteSpace: "nowrap" }}>
                          Read →
                        </Link>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          );
        })}

        {/* All reviews fallback — any not in a group */}
        {(() => {
          const groupedSlugs = categoryGroups.flatMap(g =>
            reviews.filter(r => g.categories.includes(r.category)).map(r => r.slug)
          );
          const ungrouped = reviews.filter(r => !groupedSlugs.includes(r.slug));
          if (ungrouped.length === 0) return null;
          return (
            <section style={{ marginBottom: 56 }}>
              <SectionHeading label="Other Reviews" figure="§" title="Other" titleItalic="reviews" size="sm" />
              <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                {ungrouped.map((review) => (
                  <Link
                    key={review.slug}
                    href={`/reviews/${review.slug}`}
                    className="hub-row-link"
                    style={{ display: "grid", gridTemplateColumns: "4px 1fr auto", border: "1px solid #e4e8e5", borderRadius: 14, overflow: "hidden", textDecoration: "none", backgroundColor: "#FFFFFF", boxShadow: "0 1px 3px rgba(0,0,0,0.04)", alignItems: "stretch" }}
                  >
                    <div style={{ backgroundColor: review.accent }} />
                    <div style={{ padding: "18px 20px", display: "flex", flexDirection: "column", gap: 8 }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
                        <span style={{ fontFamily: "var(--font-hanken), sans-serif", fontWeight: 600, fontSize: 9, letterSpacing: "0.15em", color: "#6b7770", textTransform: "uppercase" }}>{review.figure}</span>
                        <span style={{ fontFamily: "var(--font-hanken), sans-serif", fontWeight: 600, fontSize: 9, letterSpacing: "0.12em", color: "#6b7770", textTransform: "uppercase", padding: "2px 7px", backgroundColor: "#f6f8f6", border: "1px solid #e4e8e5", borderRadius: 4 }}>{review.category}</span>
                      </div>
                      <h2 style={{ fontFamily: "var(--font-newsreader), Georgia, serif", fontSize: "1.1rem", fontWeight: 700, color: "#17211c", margin: 0 }}>{review.title}</h2>
                      <p style={{ fontSize: 13, color: "#586259", lineHeight: 1.6, margin: 0 }}>{review.verdict}</p>
                    </div>
                    <div style={{ padding: "18px 24px", display: "flex", flexDirection: "column", alignItems: "flex-end", justifyContent: "space-between", borderLeft: "1px solid #eef1ef", minWidth: 120 }}>
                      <div style={{ display: "inline-flex", alignItems: "baseline", gap: 2, padding: "6px 12px", backgroundColor: ratingBg(review.rating), border: `1px solid ${ratingColor(review.rating)}30`, borderRadius: 8 }}>
                        <span style={{ fontFamily: "var(--font-newsreader), Georgia, serif", fontSize: "1.8rem", fontWeight: 800, color: ratingColor(review.rating), lineHeight: 1 }}>{review.rating}</span>
                        <span style={{ fontFamily: "var(--font-hanken), sans-serif", fontWeight: 600, letterSpacing: "0.12em", fontSize: 10, color: ratingColor(review.rating) }}>/10</span>
                      </div>
                      <span style={{ fontSize: 12, color: "#0f7a5a", fontWeight: 600, fontFamily: "var(--font-hanken), sans-serif" }}>Read Review →</span>
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          );
        })()}

        {/* Scoring methodology note */}
        <div style={{ marginTop: 16, padding: "24px 28px", backgroundColor: "#17211c", borderRadius: 12 }}>
          <p style={{ fontFamily: "var(--font-hanken), sans-serif", fontWeight: 600, fontSize: 9, letterSpacing: "0.2em", textTransform: "uppercase", color: "#586259", marginBottom: 10 }}>How We Score</p>
          <p style={{ fontSize: 14, color: "#6b7770", lineHeight: 1.75, marginBottom: 12 }}>
            Every product is rated on the Fitlab Scoring Protocol (FSP): formula integrity (30%), label transparency (20%), third-party verification (20%), value efficiency (15%), and practical quality (15%). No score is influenced by affiliate revenue or brand relationships.
          </p>
          <Link href="/methodology" style={{ fontSize: 13, color: "#0f7a5a", fontWeight: 600, fontFamily: "var(--font-hanken), sans-serif", textDecoration: "none" }}>
            Read the full scoring methodology →
          </Link>
        </div>

      </div>
    </div>
  );
}
