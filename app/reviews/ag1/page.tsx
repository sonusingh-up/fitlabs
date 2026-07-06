import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import ReadingProgress from "@/components/ui/ReadingProgress";
import StickyBuyBar from "@/components/ui/StickyBuyBar";
import AG1Toc from "./AG1Toc";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "AG1 Review (2026): Is Athletic Greens Worth $99?",
  description:
    "AG1 (Athletic Greens) review: NSF-certified quality and 75 ingredients, but proprietary blends hide every dose and it costs $3.30 a serving. Evidence-led verdict: 6.2/10.",
  alternates: { canonical: "/reviews/ag1" },
  openGraph: {
    title: "AG1 Review (2026): Is Athletic Greens Worth It?",
    description:
      "A genuinely well-made, sport-tested greens powder that's hard to fault on quality — and hard to justify on price and transparency.",
    url: "https://fitlabreviews.com/reviews/ag1",
    type: "article",
    images: [{ url: "/products/ag1-pouch.webp", width: 1000, height: 974, alt: "AG1 pouch and bottle" }],
  },
};

// ─────────────────────────────────────────────────────────────────────────────
// Data
// ─────────────────────────────────────────────────────────────────────────────
const OVERALL = 6.2;
const AFFILIATE_URL = "https://drinkag1.com";
const verdictLine =
  "A genuinely well-made, sport-tested greens powder that's hard to fault on quality — and hard to justify on price and transparency.";

const pillars: { label: string; score: number; note: string }[] = [
  { label: "Formula & breadth", score: 7, note: "75 quality ingredients across vitamins, minerals, greens, probiotics and adaptogens. Comprehensive — but kitchen-sink breadth invites underdosing." },
  { label: "Transparency", score: 4, note: "Every dose outside the vitamin/mineral panel is buried in proprietary blends. You cannot verify what you're actually getting." },
  { label: "Third-party testing", score: 9, note: "NSF Certified for Sport — banned-substance screened, purity and potency verified batch to batch. Genuinely rare in this category." },
  { label: "Evidence", score: 6, note: "Real randomized gut-microbiome trials exist, but they're company-funded and modest. Many ingredients are unproven at undisclosed doses." },
  { label: "Value", score: 4, note: "$3.30 a serving is roughly triple the greens-powder average. High quality, priced like a luxury." },
];

const specs: { label: string; value: string }[] = [
  { label: "Form", value: "Greens powder" },
  { label: "Serving", value: "13 g / scoop" },
  { label: "Servings", value: "30 per pouch" },
  { label: "Calories", value: "40 kcal" },
  { label: "Ingredients", value: "75+" },
  { label: "Testing", value: "NSF Cert. for Sport" },
  { label: "Price / serving", value: "$2.63–3.30" },
  { label: "Probiotics", value: "~10 bn CFU" },
];

const toc: { id: string; label: string }[] = [
  { id: "verdict", label: "The 30-second verdict" },
  { id: "score", label: "How we scored it" },
  { id: "whatis", label: "What AG1 is & using it" },
  { id: "ingredients", label: "What's actually in it" },
  { id: "evidence", label: "Does the evidence hold up?" },
  { id: "price", label: "Price & value" },
  { id: "vs", label: "AG1 vs the competition" },
  { id: "proscons", label: "Pros & cons" },
  { id: "faq", label: "FAQ" },
];

const keyFacts: { k: string; v: string }[] = [
  { k: "Best for", v: "Busy people who want one sport-certified daily drink" },
  { k: "Skip if", v: "You're on a budget or want clinical single doses" },
  { k: "Cheapest close rival", v: "Live it Up Super Greens — ~$1.33/serving" },
  { k: "Return policy", v: "90-day money-back on first pouch" },
];

const priceChart: { name: string; value: number; hl?: boolean }[] = [
  { name: "AG1", value: 3.30, hl: true },
  { name: "Live it Up", value: 1.33 },
  { name: "Huel Daily Greens", value: 1.20 },
  { name: "Bloom Greens", value: 1.00 },
  { name: "Amazing Grass", value: 0.85 },
  { name: "Build-your-own", value: 0.65 },
];

const yearCost: { name: string; value: number; note: string; hl?: boolean }[] = [
  { name: "AG1", value: 1188, note: "$99 pouch × 12", hl: true },
  { name: "Live it Up", value: 480, note: "$39.99 sub × 12" },
  { name: "Build-your-own", value: 237, note: "~$0.65/day basics" },
];

const megadoses: { nutrient: string; dv: string; note: string }[] = [
  { nutrient: "Vitamin B12", dv: "16,667%", note: "Water-soluble; the excess is simply excreted in urine." },
  { nutrient: "Biotin (B7)", dv: "1,100%", note: "Deficiency is rare; megadoses can skew some lab blood tests." },
  { nutrient: "Vitamin C", dv: "556%", note: "Absorption plateaus around 200 mg; the rest is largely excreted." },
];

const competitors: {
  name: string; price: string; ingredients: string; nsf: string;
  strength: string; weakness: string; verdict: string;
}[] = [
  {
    name: "Live it Up Super Greens",
    price: "$1.33 / serving",
    ingredients: "20+",
    nsf: "No",
    strength: "Fully transparent, clinically-guided doses at roughly half AG1's price. The closest nutritional match.",
    weakness: "No sport certification, and a shorter 'extras' list (fewer adaptogens and mushrooms).",
    verdict: "The value pick — most of what AG1 does, for half the money.",
  },
  {
    name: "Huel Daily Greens",
    price: "$1.20 / serving",
    ingredients: "91",
    nsf: "No",
    strength: "The most comprehensive label here, fully disclosed, from a large, reputable brand — at a third of AG1's cost.",
    weakness: "Not NSF Certified for Sport, and the earthy taste divides people.",
    verdict: "Comprehensive and far cheaper — but no banned-substance testing.",
  },
  {
    name: "Bloom Greens & Superfoods",
    price: "$1.00 / serving",
    ingredients: "30+",
    nsf: "No",
    strength: "The best-tasting and cheapest of the group, which is why people actually stick with it.",
    weakness: "Lighter on clinical doses; more a pleasant daily greens than a serious nutrient stack.",
    verdict: "Budget and flavour — thinner on substance.",
  },
];

const compareRows: { label: string; ag1: string; liveitup: string; huel: string; bloom: string }[] = [
  { label: "Price / serving", ag1: "$2.63–3.30", liveitup: "$1.33", huel: "$1.20", bloom: "$1.00" },
  { label: "Monthly (sub)", ag1: "$79–99", liveitup: "~$40", huel: "~$36", bloom: "~$30" },
  { label: "Ingredients", ag1: "75+", liveitup: "20+", huel: "91", bloom: "30+" },
  { label: "Doses disclosed", ag1: "Vitamins only", liveitup: "Fully", huel: "Fully", bloom: "Partly" },
  { label: "NSF Cert. for Sport", ag1: "Yes", liveitup: "No", huel: "No", bloom: "No" },
  { label: "Probiotics", ag1: "~10 bn CFU", liveitup: "Yes", huel: "Yes", bloom: "Yes" },
  { label: "Taste", ag1: "Good", liveitup: "Mixed", huel: "Earthy", bloom: "Best" },
];

const pros: string[] = [
  "NSF Certified for Sport — one of the few greens powders with real banned-substance and potency testing.",
  "Covers common micronutrient gaps in a single, genuinely convenient 30-second drink.",
  "Five clinically studied probiotic strains at ~10 billion CFU, with company RCTs showing gut colonisation.",
  "Palatable — a mild tropical-green taste most people tolerate cold, unlike many grassy competitors.",
  "Consistent, well-audited manufacturing and a 90-day money-back guarantee on your first pouch.",
];
const cons: string[] = [
  "Proprietary blends hide the dose of almost everything except the vitamin panel.",
  "At $3.30 a serving it's ~3× the category average — roughly $1,000 a year.",
  "Several water-soluble vitamins are dosed at absurd multiples of the RDA (B12 at 16,667%).",
  "The 'foundational nutrition' pitch oversells: it is not a whole-food or protein replacement.",
  "Much of the marketing rests on podcast sponsorship rather than head-to-head evidence.",
];

const faqs: { q: string; a: string }[] = [
  { q: "Is AG1 actually worth the money?", a: "For most people, no — not on value alone. AG1 is a high-quality, NSF-certified product, but at $3.30 a serving it costs roughly three times the average greens powder and about $1,000 a year. It makes the most sense if you value the sport certification, want one-drink convenience, and aren't chasing clinical doses of any single ingredient. If you are, buying proven basics separately is far cheaper." },
  { q: "Does AG1 replace a multivitamin?", a: "Broadly, yes — it contains 30 vitamins and minerals, most of them synthetically added, at doses that meet or wildly exceed daily targets. But it is not a whole-food replacement and provides negligible protein, fibre or calories. Think of it as a premium multivitamin-plus-probiotic, not a meal or a greens substitute for actual vegetables." },
  { q: "What does 'proprietary blend' mean and why does it matter?", a: "It means AG1 lists groups of ingredients with only a combined weight, not the amount of each one. Outside the vitamin panel, you can't tell whether the ashwagandha, greens, or mushroom extracts are present at researched doses or trace amounts. For a $99 product, that lack of transparency is the single biggest mark against it." },
  { q: "Is AG1 safe, and is it third-party tested?", a: "AG1 is NSF Certified for Sport, which screens for banned substances and verifies label accuracy and purity — a meaningful safeguard most greens powders lack. It's safe for healthy adults, but the vitamin K content can interact with blood thinners, and anyone pregnant, nursing, or on medication should check with a clinician first." },
  { q: "How does AG1 compare to cheaper alternatives?", a: "On nutrition, the gap is far smaller than the price gap. Live it Up (~$1.33/serving) and Huel Daily Greens (~$1.20) deliver comparable or broader, fully-disclosed formulas at a third to a half of AG1's cost. What AG1 adds is the NSF sport certification and a more polished taste — worth it to some buyers, not to most." },
  { q: "Who should skip AG1?", a: "Anyone on a tight budget, anyone who already eats plenty of vegetables and takes a cheap multivitamin, and anyone who wants clinical doses of specific compounds (creatine, omega-3, vitamin D). For those goals, a handful of single-ingredient, third-party-tested supplements delivers more for a fraction of the price." },
];

const references: { text: string; url: string }[] = [
  { text: "Kern M, et al. The effects of AG1 supplementation on the gut microbiome of healthy adults: a randomized, double-blind, placebo-controlled clinical trial. 2024.", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC11445888/" },
  { text: "AG1, a Novel Synbiotic, Maintains Gut Barrier Function following Inflammatory Challenge in a Caco-2/THP1-Blue Co-Culture Model. 2024.", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC11278950/" },
  { text: "NSF Certified for Sport — Athletic Greens AG1 product listing.", url: "https://www.nsfsport.com/certified-products/listing-detail.php?id=1696951" },
  { text: "NIH Office of Dietary Supplements — Vitamin B12 Fact Sheet (on excess water-soluble vitamins).", url: "https://ods.od.nih.gov/factsheets/VitaminB12-Consumer/" },
];

const related: { href: string; label: string }[] = [
  { href: "/blog/electrolytes-do-you-need-them", label: "Electrolytes: Do You Actually Need Them?" },
  { href: "/blog/collagen-skin-joints", label: "Collagen for Skin and Joints: The Evidence" },
  { href: "/reviews/transparent-labs-creatine-hmb", label: "Transparent Labs Creatine HMB — Reviewed" },
];

// Prose (kept as constants to avoid unescaped-entity lint noise)
const intro =
  "AG1 — the greens powder formerly called Athletic Greens — is the most-marketed supplement of the podcast era. One scoop, 75 ingredients, a promise of 'foundational nutrition' in a single daily drink. Strip away the sponsorship reads and you find a genuinely well-made product with two stubborn problems: you can't see most of the doses, and it costs about a thousand dollars a year. This is our evidence-led take on where it earns its price and where it doesn't.";
const quickWho =
  "Buy it if you want a single, sport-certified daily drink that covers micronutrient gaps and you value convenience over cost. Skip it if you're on a budget, already eat your vegetables, or want clinical doses of specific compounds — those are cheaper bought separately.";
const whatisParas = [
  "AG1 launched as Athletic Greens in 2010 and rebranded to AG1 in 2022, riding a wave of podcast and creator sponsorships to become the default 'greens powder' in most people's minds. The pitch is 'Daily Foundational Nutrition': a single 13-gram scoop meant to cover your vitamin, mineral, probiotic and antioxidant bases so you can stop juggling a cabinet of pills.",
  "In practice it's a fine powder you shake into cold water. The taste is a mild, slightly sweet grassy-pineapple — genuinely one of the better-tasting greens formulas, and far easier to stomach than the swamp-water competitors. It clumps if you under-shake it, so a bottle with a whisk ball helps. As a daily habit it's frictionless, which is a real part of what you're paying for.",
];
const evidenceParas = [
  "AG1's best evidence is for the gut. In a company-funded randomized, double-blind, placebo-controlled trial, four weeks of daily AG1 enriched beneficial gut species — including L. acidophilus and B. bifidum — showing the probiotics survive digestion and reach the large intestine. A separate lab (Caco-2 cell) study suggested the synbiotic helps maintain gut-barrier function under an inflammatory challenge.",
  "Take that for what it is: real, randomized, and narrow — and paid for by the manufacturer, which doesn't invalidate it but does warrant caution. The broader promises woven through AG1's marketing — sustained energy, immunity, focus — don't ride on trials of the finished product. They lean on the reputations of individual ingredients, many of which are present at undisclosed and probably sub-clinical doses. Believe the gut data; be skeptical of the halo around it.",
];
const ingredientParas = [
  "AG1 packs 75+ ingredients into a 13-gram scoop: a full spread of vitamins and minerals, a greens and phytonutrient complex, digestive enzymes, mushrooms, adaptogens like ashwagandha, and a probiotic blend. The vitamin panel is transparent and, if anything, aggressive — the rest is where the picture blurs.",
  "The problem isn't quality; it's disclosure. Everything outside the vitamin/mineral table sits inside proprietary blends, so you get a combined weight for a group of ingredients but no individual doses. In a 13-gram scoop shared across dozens of components, plenty of them almost certainly land below the amounts used in research. You're trusting the formula rather than verifying it.",
];
const megadoseIntro =
  "The vitamin panel swings the other way — not too little, but far too much. Several water-soluble vitamins are dosed at multiples of the daily value that the body cannot use and simply excretes:";
const megadoseOutro =
  "None of this is dangerous for healthy adults, but it is a marketing decision as much as a nutritional one: a big '%DV' number reads well on a label even when the excess ends up in the toilet.";
const priceParas = [
  "Here's the math, in USD as of July 2026. A 30-serving pouch is $99 one-off, or about $79 a month on the annual subscription — $2.63 to $3.30 per day, and roughly $950–1,190 a year. The greens-powder category averages closer to $1.50–2.00 a serving, so you're paying a premium of about 60–120% for the brand, the ingredient count, and the NSF certification.",
  "The honest alternative for most goals is to buy the proven basics à la carte: creatine monohydrate (~$0.15/day), vitamin D3 (~$0.05/day), fish oil (~$0.30/day), and a cheap third-party-tested multivitamin (~$0.15/day) comes to about $0.65 a day — a fifth of AG1's cost — with every dose on the label. What you lose is convenience; what you gain is transparency and roughly $800 a year.",
];
const vsParas = [
  "The uncomfortable truth for AG1 is that the nutritional gap between it and a $40 competitor is much smaller than the price gap suggests. Here's how it stacks up against the three alternatives people ask about most.",
];
const bottomLine =
  "AG1 is a quality product sold at a premium that only a specific buyer should pay. If the sport certification, the convenience, and the all-in-one format genuinely matter to you — and the cost doesn't sting — it delivers on what it is. For everyone else, the same nutritional ground is covered by a few transparent, third-party-tested basics, or a cheaper greens powder, at a fraction of the price. Great powder; hard price.";

// ─────────────────────────────────────────────────────────────────────────────
// Styles / helpers
// ─────────────────────────────────────────────────────────────────────────────
const label: React.CSSProperties = { fontFamily: "var(--font-jetbrains), monospace", fontSize: 10, letterSpacing: "0.18em", textTransform: "uppercase" };
const serif: React.CSSProperties = { fontFamily: "var(--font-newsreader), Georgia, serif" };
const h2: React.CSSProperties = { ...serif, fontSize: 26, fontWeight: 800, color: "#17211C", letterSpacing: "-0.02em", margin: "0 0 18px" };
const bodyP: React.CSSProperties = { fontSize: 16, lineHeight: 1.78, color: "#2D2926", margin: "0 0 18px" };
const barColor = (s: number) => (s >= 7 ? "#0F7A5A" : s >= 5 ? "#C98A1E" : "#B4483C");

function Stars({ score, size = 15 }: { score: number; size?: number }) {
  const pct = (score / 10) * 100;
  return (
    <span style={{ position: "relative", display: "inline-block", lineHeight: 1 }} aria-label={`${score} out of 10`}>
      <span style={{ color: "#DCE3DD", fontSize: size, letterSpacing: 2 }}>★★★★★</span>
      <span style={{ position: "absolute", inset: 0, width: `${pct}%`, overflow: "hidden", whiteSpace: "nowrap", color: "#E8A62E", fontSize: size, letterSpacing: 2 }}>★★★★★</span>
    </span>
  );
}

const verdictBand =
  OVERALL >= 8.5 ? { t: "Excellent", c: "#0F7A5A", bg: "#EAF5EF" }
  : OVERALL >= 7 ? { t: "Very good", c: "#0F7A5A", bg: "#EDF6F1" }
  : OVERALL >= 5.5 ? { t: "Good", c: "#0F7A5A", bg: "#F2F8F4" }
  : OVERALL >= 4 ? { t: "Mixed", c: "#C98A1E", bg: "#FBF3E4" }
  : { t: "Poor", c: "#B4483C", bg: "#FBEEEB" };

function ScoreRing({ value, size = 108, stroke = 12 }: { value: number; size?: number; stroke?: number }) {
  const pct = Math.round((value / 10) * 100);
  const inner = size - stroke * 2;
  return (
    <div style={{ width: size, height: size, borderRadius: "50%", background: `conic-gradient(#14A474 ${pct}%, #2C3A32 ${pct}% 100%)`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
      <div style={{ width: inner, height: inner, borderRadius: "50%", background: "#17211C", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
        <span style={{ ...serif, fontSize: size * 0.28, fontWeight: 800, lineHeight: 1, color: "#fff" }}>{value.toFixed(1)}</span>
        <span style={{ ...label, color: "rgba(255,255,255,0.5)", fontSize: 8, marginTop: 2 }}>Out of 10</span>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// JSON-LD
// ─────────────────────────────────────────────────────────────────────────────
const reviewSchema = {
  "@context": "https://schema.org",
  "@type": "Review",
  itemReviewed: {
    "@type": "Product",
    name: "AG1",
    alternateName: "Athletic Greens AG1",
    image: "https://fitlabreviews.com/products/ag1-pouch.webp",
    brand: { "@type": "Brand", name: "AG1 (Athletic Greens)" },
    category: "Greens powder / foundational nutrition supplement",
    offers: { "@type": "Offer", price: "99.00", priceCurrency: "USD", availability: "https://schema.org/InStock" },
  },
  reviewRating: { "@type": "Rating", ratingValue: OVERALL, bestRating: 10, worstRating: 0 },
  name: "AG1 Review (2026): Is Athletic Greens Worth It?",
  author: { "@type": "Organization", name: "Fitlabreviews Editorial", url: "https://fitlabreviews.com/about" },
  publisher: { "@id": "https://fitlabreviews.com/#organization" },
  datePublished: "2026-07-06",
  dateModified: "2026-07-06",
  reviewBody: verdictLine,
};
const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

// ─────────────────────────────────────────────────────────────────────────────
// Page
// ─────────────────────────────────────────────────────────────────────────────
export default function AG1ReviewPage() {
  const priceMax = Math.max(...priceChart.map((d) => d.value));
  const yearMax = Math.max(...yearCost.map((d) => d.value));

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(reviewSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <ReadingProgress />
      <StickyBuyBar productName="AG1 (Athletic Greens)" brand="AG" price="$79–99/mo" url={AFFILIATE_URL} />

      <div style={{ background: "#FFFFFF" }}>
        {/* Affiliate disclosure */}
        <div style={{ background: "#17211C", color: "rgba(255,255,255,0.72)", fontSize: 11.5, textAlign: "center", padding: "7px 16px", lineHeight: 1.5 }}>
          We independently research every product. If you buy through a link on this page we may earn a commission — it never changes our score.
        </div>

        {/* Breadcrumb */}
        <div style={{ borderBottom: "1px solid #E4E8E5", background: "#F6F8F6" }} className="breadcrumb-pad">
          <div style={{ maxWidth: 1180, margin: "0 auto", display: "flex", alignItems: "center", gap: 8, fontSize: 12, color: "#6B7770" }}>
            <Link href="/" style={{ color: "#6B7770", textDecoration: "none" }}>Home</Link><span>›</span>
            <Link href="/reviews" style={{ color: "#6B7770", textDecoration: "none" }}>Reviews</Link><span>›</span>
            <span style={{ color: "#17211C" }}>AG1</span>
          </div>
        </div>

        {/* ── HERO ─────────────────────────────────────────────────────── */}
        <header style={{ borderBottom: "1px solid #E4E8E5", background: "linear-gradient(180deg,#F4FAF7 0%, #FFFFFF 100%)" }}>
          <div style={{ maxWidth: 1180, margin: "0 auto", display: "grid", gap: 44, alignItems: "center" }} className="ag1-hero container-pad">
            <div style={{ minWidth: 0 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 18, flexWrap: "wrap" }}>
                <span style={{ ...label, color: "#0F7A5A" }}>Greens Powder</span>
                <span style={{ width: 4, height: 4, borderRadius: 99, background: "#C6D2CB" }} />
                <span style={{ ...label, color: "#6B7770" }}>Foundational Nutrition</span>
                <span style={{ ...label, color: "#6B7770" }}>· REV-2026-046</span>
              </div>
              <h1 style={{ ...serif, fontSize: "clamp(2.2rem, 5.5vw, 3.4rem)", fontWeight: 800, letterSpacing: "-0.025em", color: "#17211C", lineHeight: 1.02, margin: "0 0 18px" }}>
                AG1 Review <span style={{ color: "#0F7A5A" }}>(2026)</span>
              </h1>
              <p style={{ fontSize: 18, lineHeight: 1.6, color: "#3F4B43", maxWidth: 560, margin: "0 0 22px" }}>{verdictLine}</p>
              <div style={{ display: "flex", alignItems: "center", gap: 12, flexWrap: "wrap", fontSize: 12.5, color: "#6B7770" }}>
                <span style={{ display: "inline-flex", alignItems: "center", gap: 6, background: "#F2F8F4", border: "1px solid #CFE6DB", color: "#0F7A5A", padding: "4px 10px", borderRadius: 99, fontWeight: 700, fontSize: 11 }}>✓ Evidence-based</span>
                <span>By <strong style={{ color: "#17211C" }}>Fitlab Research Team</strong></span>
                <span style={{ color: "#C6D2CB" }}>·</span>
                <span>Reviewed by Pankaj Singh, B. Pharm</span>
                <span style={{ color: "#C6D2CB" }}>·</span>
                <span>Updated July 2026</span>
              </div>
            </div>

            {/* Hero product image with score badge */}
            <div style={{ position: "relative" }}>
              <div style={{ borderRadius: 22, overflow: "hidden", border: "1px solid #E4E8E5", background: "#FFFFFF", boxShadow: "0 30px 60px -34px rgba(15,122,90,0.4)" }}>
                <Image src="/products/ag1-pouch.webp" alt="AG1 (Athletic Greens) pouch, mixing bottle and scoop" width={1000} height={974} priority style={{ width: "100%", height: "auto", display: "block" }} />
              </div>
              <div style={{ position: "absolute", bottom: -18, left: -18, background: "#17211C", borderRadius: 16, padding: "12px 16px", display: "flex", alignItems: "center", gap: 12, boxShadow: "0 16px 34px -18px rgba(0,0,0,0.6)" }} className="hidden sm:flex">
                <ScoreRing value={OVERALL} size={62} stroke={7} />
                <div>
                  <div style={{ ...label, color: "#7FD6B4", fontSize: 9, marginBottom: 3 }}>FitLab Score</div>
                  <div style={{ ...serif, color: "#fff", fontSize: 15, fontWeight: 700, lineHeight: 1.1 }}>Premium quality,<br />premium price</div>
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* ── TWO-COLUMN BODY ──────────────────────────────────────────── */}
        <div style={{ maxWidth: 1180, margin: "0 auto" }} className="container-pad">
          <div className="ag1-layout">

            {/* MAIN ARTICLE */}
            <article style={{ minWidth: 0 }}>

              {/* Mobile mini product card */}
              <div className="lg:hidden" style={{ border: "1px solid #E4E8E5", borderRadius: 16, padding: 18, marginBottom: 28, display: "flex", gap: 16, alignItems: "center", background: "#FBFCFB" }}>
                <ScoreRing value={OVERALL} size={72} stroke={8} />
                <div style={{ flex: 1 }}>
                  <div style={{ ...serif, fontSize: 18, fontWeight: 800, color: "#17211C" }}>AG1 (Athletic Greens)</div>
                  <div style={{ fontSize: 13, color: "#6B7770", margin: "2px 0 10px" }}>$79–99 / month · 30 servings</div>
                  <a href={AFFILIATE_URL} target="_blank" rel="sponsored nofollow noopener noreferrer" style={{ display: "inline-block", background: "#14A474", color: "#06120C", fontWeight: 800, padding: "9px 16px", borderRadius: 10, textDecoration: "none", fontSize: 13.5 }}>Check price →</a>
                </div>
              </div>

              {/* 30-second verdict */}
              <section id="verdict" style={{ scrollMarginTop: 88 }}>
                <p style={{ ...bodyP, fontSize: 17, color: "#2D2926" }}>{intro}</p>
                <div style={{ background: "#FFF5EB", border: "1px solid #EBD8C3", borderLeft: "4px solid #C98A1E", borderRadius: 12, padding: "20px 24px", marginBottom: 30 }}>
                  <div style={{ ...label, color: "#7A5A0A", marginBottom: 8 }}>The verdict in 30 seconds</div>
                  <p style={{ fontSize: 15, lineHeight: 1.7, color: "#3D2E22", margin: 0 }}>{quickWho}</p>
                </div>

                {/* Spec strip */}
                <div className="ag1-specs" style={{ display: "grid", gap: 1, background: "#E4E8E5", border: "1px solid #E4E8E5", borderRadius: 14, overflow: "hidden", marginBottom: 8 }}>
                  {specs.map((s) => (
                    <div key={s.label} style={{ background: "#FBFCFB", padding: "14px 14px" }}>
                      <div style={{ ...label, color: "#8A938C", fontSize: 9, marginBottom: 6 }}>{s.label}</div>
                      <div style={{ ...serif, fontSize: 16, fontWeight: 700, color: "#17211C", lineHeight: 1.15 }}>{s.value}</div>
                    </div>
                  ))}
                </div>
              </section>

              {/* SCORECARD */}
              <section id="score" style={{ paddingTop: 40, scrollMarginTop: 88 }}>
                <h2 style={h2}>How we scored it</h2>
                <p style={{ fontSize: 14, color: "#6B7770", margin: "0 0 24px" }}>Five weighted pillars — quality and testing pull the score up; transparency and value drag it down.</p>
                <div style={{ display: "grid", gap: 16 }}>
                  {pillars.map((p) => {
                    const pct = Math.round((p.score / 10) * 100);
                    return (
                      <div key={p.label} style={{ borderBottom: "1px solid #F0F2F0", paddingBottom: 16 }}>
                        <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", gap: 12, marginBottom: 8 }}>
                          <span style={{ ...serif, fontSize: 18, fontWeight: 700, color: "#17211C" }}>{p.label}</span>
                          <span style={{ ...serif, fontSize: 18, fontWeight: 800, color: barColor(p.score) }}>{p.score}<span style={{ fontSize: 13, color: "#9CA3AF", fontWeight: 600 }}>/10</span></span>
                        </div>
                        <div style={{ height: 8, borderRadius: 99, background: "#E9EEE9", overflow: "hidden", marginBottom: 8 }}>
                          <div style={{ width: `${pct}%`, height: "100%", background: barColor(p.score), borderRadius: 99 }} />
                        </div>
                        <p style={{ fontSize: 14, lineHeight: 1.65, color: "#3F4B43", margin: 0 }}>{p.note}</p>
                      </div>
                    );
                  })}
                </div>
              </section>

              {/* WHAT IS AG1 + lifestyle image */}
              <section id="whatis" style={{ paddingTop: 40, scrollMarginTop: 88 }}>
                <h2 style={h2}>What AG1 is — and what using it is like</h2>
                <p style={bodyP}>{whatisParas[0]}</p>
                <figure style={{ margin: "8px 0 22px" }}>
                  <div style={{ borderRadius: 16, overflow: "hidden", border: "1px solid #E4E8E5" }}>
                    <Image src="/reviews/ag1-lifestyle.webp" alt="AG1 pouch in its shipping box beside a mixing bottle and a scoop of green powder" width={1400} height={1050} style={{ width: "100%", height: "auto", display: "block" }} />
                  </div>
                  <figcaption style={{ fontSize: 12, color: "#8A938C", marginTop: 8, textAlign: "center" }}>AG1&apos;s subscription box, mixing bottle and single-scoop serving — the frictionless daily ritual is a real part of the pitch.</figcaption>
                </figure>
                <p style={{ ...bodyP, marginBottom: 0 }}>{whatisParas[1]}</p>
              </section>

              {/* INGREDIENTS */}
              <section id="ingredients" style={{ paddingTop: 40, scrollMarginTop: 88 }}>
                <h2 style={h2}>What&apos;s actually in it</h2>
                {ingredientParas.map((t, i) => <p key={i} style={bodyP}>{t}</p>)}
                <p style={{ ...bodyP, marginBottom: 14 }}>{megadoseIntro}</p>
                <div className="review-table-wrap" style={{ marginBottom: 16 }}>
                  <table style={{ borderCollapse: "collapse", minWidth: 520, width: "100%" }}>
                    <thead>
                      <tr style={{ background: "#F6F8F6" }}>
                        {["Nutrient", "% Daily Value", "Reality check"].map((h) => (
                          <th key={h} style={{ textAlign: "left", padding: "11px 14px", ...label, fontSize: 11, color: "#3F4B43" }}>{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {megadoses.map((m) => (
                        <tr key={m.nutrient} style={{ borderTop: "1px solid #EDEFED" }}>
                          <td style={{ padding: "12px 14px", fontSize: 14, fontWeight: 700, color: "#17211C" }}>{m.nutrient}</td>
                          <td style={{ padding: "12px 14px", fontSize: 14, fontWeight: 700, color: "#B4483C", whiteSpace: "nowrap" }}>{m.dv}</td>
                          <td style={{ padding: "12px 14px", fontSize: 13.5, color: "#3F4B43", lineHeight: 1.55 }}>{m.note}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <p style={{ ...bodyP, marginBottom: 0 }}>{megadoseOutro}</p>
              </section>

              {/* EVIDENCE */}
              <section id="evidence" style={{ paddingTop: 40, scrollMarginTop: 88 }}>
                <h2 style={h2}>Does the evidence hold up?</h2>
                {evidenceParas.map((t, i) => <p key={i} style={bodyP}>{t}</p>)}
                <div style={{ background: "#F2F8F4", border: "1px solid #CFE6DB", borderLeft: "4px solid #0F7A5A", borderRadius: 12, padding: "18px 22px" }}>
                  <div style={{ ...label, color: "#0F7A5A", marginBottom: 8 }}>What this means</div>
                  <p style={{ fontSize: 15, lineHeight: 1.7, color: "#17211C", margin: 0 }}>Trust the gut-microbiome result — it&apos;s a real randomized trial. Treat the wider &quot;energy, immunity, focus&quot; halo as marketing until independent trials of the finished product exist.</p>
                </div>
              </section>

              {/* PRICE & VALUE + charts */}
              <section id="price" style={{ paddingTop: 40, scrollMarginTop: 88 }}>
                <h2 style={h2}>Price &amp; value</h2>
                {priceParas.map((t, i) => <p key={i} style={bodyP}>{t}</p>)}

                {/* Price-per-serving bar chart */}
                <div style={{ border: "1px solid #E4E8E5", borderRadius: 16, padding: "22px 24px", margin: "6px 0 20px", background: "#FBFCFB" }}>
                  <div style={{ ...label, color: "#6B7770", marginBottom: 4 }}>Cost per serving · USD, July 2026</div>
                  <div style={{ ...serif, fontSize: 18, fontWeight: 800, color: "#17211C", marginBottom: 18 }}>AG1 vs. the alternatives</div>
                  <div style={{ display: "grid", gap: 12 }}>
                    {priceChart.map((d) => (
                      <div key={d.name} style={{ display: "grid", gridTemplateColumns: "110px 1fr 52px", alignItems: "center", gap: 10 }}>
                        <span style={{ fontSize: 12.5, color: d.hl ? "#17211C" : "#3F4B43", fontWeight: d.hl ? 800 : 600 }}>{d.name}</span>
                        <div style={{ height: 22, borderRadius: 6, background: "#EEF2EF", overflow: "hidden" }}>
                          <div style={{ width: `${(d.value / priceMax) * 100}%`, height: "100%", borderRadius: 6, background: d.hl ? "#B4483C" : "#0F7A5A" }} />
                        </div>
                        <span style={{ fontSize: 13, fontWeight: 800, color: d.hl ? "#B4483C" : "#17211C", textAlign: "right" }}>${d.value.toFixed(2)}</span>
                      </div>
                    ))}
                  </div>
                  <p style={{ fontSize: 11.5, color: "#8A938C", margin: "16px 0 0" }}>AG1 costs roughly 2.5–3× the closest quality rivals and about 5× a build-your-own basics stack.</p>
                </div>

                {/* Cost per year cards */}
                <div style={{ ...label, color: "#6B7770", marginBottom: 12 }}>What it costs over a year</div>
                <div className="ag1-vs" style={{ display: "grid", gap: 12 }}>
                  {yearCost.map((y) => (
                    <div key={y.name} style={{ border: y.hl ? "1px solid #EAD7D3" : "1px solid #E4E8E5", background: y.hl ? "#FCF6F4" : "#FBFCFB", borderRadius: 14, padding: "18px 20px" }}>
                      <div style={{ fontSize: 12.5, fontWeight: 700, color: "#3F4B43", marginBottom: 6 }}>{y.name}</div>
                      <div style={{ ...serif, fontSize: 30, fontWeight: 800, color: y.hl ? "#B4483C" : "#0F7A5A", lineHeight: 1 }}>${y.value.toLocaleString()}</div>
                      <div style={{ height: 5, borderRadius: 99, background: "#EEF2EF", overflow: "hidden", margin: "10px 0 8px" }}>
                        <div style={{ width: `${(y.value / yearMax) * 100}%`, height: "100%", borderRadius: 99, background: y.hl ? "#B4483C" : "#0F7A5A" }} />
                      </div>
                      <div style={{ fontSize: 11.5, color: "#8A938C" }}>{y.note}</div>
                    </div>
                  ))}
                </div>
              </section>

              {/* VS COMPETITION */}
              <section id="vs" style={{ paddingTop: 40, scrollMarginTop: 88 }}>
                <h2 style={h2}>AG1 vs. the competition</h2>
                {vsParas.map((t, i) => <p key={i} style={bodyP}>{t}</p>)}

                <div className="ag1-vs" style={{ display: "grid", gap: 14, marginBottom: 24 }}>
                  {competitors.map((c) => (
                    <div key={c.name} style={{ border: "1px solid #E4E8E5", borderRadius: 16, padding: "20px 20px", display: "flex", flexDirection: "column", background: "#FFFFFF" }}>
                      <div style={{ ...serif, fontSize: 17, fontWeight: 800, color: "#17211C", lineHeight: 1.2, marginBottom: 6 }}>{c.name}</div>
                      <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 14 }}>
                        <span style={{ fontSize: 11, fontWeight: 700, color: "#0F7A5A", background: "#F2F8F4", border: "1px solid #CFE6DB", padding: "3px 8px", borderRadius: 99 }}>{c.price}</span>
                        <span style={{ fontSize: 11, fontWeight: 700, color: "#3F4B43", background: "#F6F8F6", border: "1px solid #E4E8E5", padding: "3px 8px", borderRadius: 99 }}>{c.ingredients} ingredients</span>
                        <span style={{ fontSize: 11, fontWeight: 700, color: c.nsf === "Yes" ? "#0F7A5A" : "#8A938C", background: "#F6F8F6", border: "1px solid #E4E8E5", padding: "3px 8px", borderRadius: 99 }}>NSF: {c.nsf}</span>
                      </div>
                      <div style={{ fontSize: 13, color: "#20302A", lineHeight: 1.55, marginBottom: 8, display: "flex", gap: 8 }}><span style={{ color: "#0F7A5A", fontWeight: 800 }}>+</span>{c.strength}</div>
                      <div style={{ fontSize: 13, color: "#3A2A26", lineHeight: 1.55, marginBottom: 14, display: "flex", gap: 8 }}><span style={{ color: "#B4483C", fontWeight: 800 }}>−</span>{c.weakness}</div>
                      <div style={{ marginTop: "auto", borderTop: "1px solid #EDEFED", paddingTop: 12, fontSize: 13, fontWeight: 700, color: "#17211C", fontStyle: "italic" }}>{c.verdict}</div>
                    </div>
                  ))}
                </div>

                {/* Full comparison table */}
                <div className="review-table-wrap">
                  <table style={{ borderCollapse: "collapse", minWidth: 660, width: "100%" }}>
                    <thead>
                      <tr style={{ background: "#17211C", color: "#fff" }}>
                        <th style={{ textAlign: "left", padding: "12px 14px", ...label, fontSize: 10, color: "rgba(255,255,255,0.6)" }}></th>
                        <th style={{ textAlign: "left", padding: "12px 14px", fontSize: 13, fontWeight: 800, color: "#7FD6B4" }}>AG1</th>
                        <th style={{ textAlign: "left", padding: "12px 14px", fontSize: 13, fontWeight: 700 }}>Live it Up</th>
                        <th style={{ textAlign: "left", padding: "12px 14px", fontSize: 13, fontWeight: 700 }}>Huel Greens</th>
                        <th style={{ textAlign: "left", padding: "12px 14px", fontSize: 13, fontWeight: 700 }}>Bloom</th>
                      </tr>
                    </thead>
                    <tbody>
                      {compareRows.map((r, i) => (
                        <tr key={r.label} style={{ background: i % 2 ? "#F9FBF9" : "#FFFFFF", borderTop: "1px solid #EDEFED" }}>
                          <td style={{ padding: "11px 14px", fontSize: 13, fontWeight: 700, color: "#3F4B43" }}>{r.label}</td>
                          <td style={{ padding: "11px 14px", fontSize: 13, fontWeight: 700, color: "#0F7A5A" }}>{r.ag1}</td>
                          <td style={{ padding: "11px 14px", fontSize: 13, color: "#3F4B43" }}>{r.liveitup}</td>
                          <td style={{ padding: "11px 14px", fontSize: 13, color: "#3F4B43" }}>{r.huel}</td>
                          <td style={{ padding: "11px 14px", fontSize: 13, color: "#3F4B43" }}>{r.bloom}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>

              {/* PROS & CONS */}
              <section id="proscons" style={{ paddingTop: 40, scrollMarginTop: 88 }}>
                <h2 style={h2}>Pros &amp; cons</h2>
                <div className="ag1-proscons" style={{ display: "grid", gap: 18 }}>
                  <div style={{ border: "1px solid #CFE6DB", background: "#F4FAF7", borderRadius: 16, padding: "22px 24px" }}>
                    <div style={{ ...label, color: "#0F7A5A", marginBottom: 16 }}>✓ What we liked</div>
                    <ul style={{ margin: 0, padding: 0, listStyle: "none", display: "flex", flexDirection: "column", gap: 13 }}>
                      {pros.map((t, i) => <li key={i} style={{ display: "flex", gap: 11, fontSize: 14.5, lineHeight: 1.6, color: "#20302A" }}><span style={{ color: "#0F7A5A", fontWeight: 800, flexShrink: 0 }}>+</span>{t}</li>)}
                    </ul>
                  </div>
                  <div style={{ border: "1px solid #EAD7D3", background: "#FCF6F4", borderRadius: 16, padding: "22px 24px" }}>
                    <div style={{ ...label, color: "#B4483C", marginBottom: 16 }}>✕ What held it back</div>
                    <ul style={{ margin: 0, padding: 0, listStyle: "none", display: "flex", flexDirection: "column", gap: 13 }}>
                      {cons.map((t, i) => <li key={i} style={{ display: "flex", gap: 11, fontSize: 14.5, lineHeight: 1.6, color: "#3A2A26" }}><span style={{ color: "#B4483C", fontWeight: 800, flexShrink: 0 }}>−</span>{t}</li>)}
                    </ul>
                  </div>
                </div>
              </section>

              {/* BOTTOM LINE */}
              <section style={{ paddingTop: 40 }}>
                <div style={{ background: "linear-gradient(135deg, #17211C 0%, #0F3A2C 100%)", borderRadius: 20, padding: "34px 32px", color: "#fff" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 14, flexWrap: "wrap" }}>
                    <span style={{ ...serif, fontSize: 40, fontWeight: 800, lineHeight: 1 }}>{OVERALL.toFixed(1)}</span>
                    <span style={{ ...label, color: "#7FD6B4", fontSize: 11 }}>/ 10 · FitLab Score</span>
                  </div>
                  <h2 style={{ ...serif, fontSize: 24, fontWeight: 800, letterSpacing: "-0.02em", margin: "0 0 14px" }}>The bottom line</h2>
                  <p style={{ fontSize: 16, lineHeight: 1.75, color: "rgba(255,255,255,0.86)", maxWidth: 720, margin: "0 0 24px" }}>{bottomLine}</p>
                  <a href={AFFILIATE_URL} target="_blank" rel="sponsored nofollow noopener noreferrer" className="btn-primary" style={{ fontSize: 14.5 }}>Check current price at AG1 →</a>
                </div>
              </section>

              {/* FAQ */}
              <section id="faq" style={{ paddingTop: 40, scrollMarginTop: 88 }}>
                <h2 style={h2}>Frequently asked questions</h2>
                <div style={{ border: "1px solid #E4E8E5", borderRadius: 14, overflow: "hidden" }}>
                  {faqs.map((f, i) => (
                    <details key={i} className="faq-item">
                      <summary>{f.q}</summary>
                      <p className="faq-answer">{f.a}</p>
                    </details>
                  ))}
                </div>
              </section>

              {/* SOURCES */}
              <section style={{ paddingTop: 32 }}>
                <details style={{ border: "1px solid #E4E8E5", borderRadius: 12, overflow: "hidden" }}>
                  <summary style={{ padding: "14px 16px", cursor: "pointer", fontWeight: 700, color: "#17211C", fontSize: 14, background: "#F6F8F6" }}>Sources &amp; references ({references.length})</summary>
                  <ol style={{ padding: "14px 16px 14px 34px", display: "flex", flexDirection: "column", gap: 8, margin: 0 }}>
                    {references.map((r, i) => (
                      <li key={i} style={{ fontSize: 12.5, color: "#3F4B43", lineHeight: 1.6, fontFamily: "var(--font-jetbrains), monospace" }}>
                        {r.text}{" "}<a href={r.url} target="_blank" rel="noopener noreferrer" style={{ color: "#0F7A5A", fontWeight: 600, textDecoration: "none" }}>Source ↗</a>
                      </li>
                    ))}
                  </ol>
                </details>
              </section>

              {/* READ NEXT */}
              <section style={{ paddingTop: 40 }}>
                <div style={{ ...label, color: "#0F7A5A", marginBottom: 16 }}>Read next</div>
                <div className="ag1-related" style={{ display: "grid", gap: 12 }}>
                  {related.map((r) => (
                    <Link key={r.href} href={r.href} style={{ display: "block", border: "1px solid #E4E8E5", borderRadius: 12, padding: "18px 20px", textDecoration: "none", color: "#17211C", fontWeight: 600, fontSize: 15, lineHeight: 1.4 }}>
                      {r.label} <span style={{ color: "#0F7A5A" }}>→</span>
                    </Link>
                  ))}
                </div>
              </section>
            </article>

            {/* STICKY SIDEBAR (desktop) */}
            <aside className="ag1-sidebar hidden lg:block">
              <div className="ag1-side-scroll" style={{ display: "flex", flexDirection: "column", gap: 14 }}>

                {/* Product card */}
                <div style={{ border: "1px solid #E4E8E5", borderRadius: 18, overflow: "hidden", background: "#FFFFFF", boxShadow: "0 18px 44px -32px rgba(15,122,90,0.5)" }}>
                  <div style={{ position: "relative", background: "linear-gradient(160deg,#F4FAF7 0%, #E7F1EC 100%)", padding: "18px 16px 12px", display: "flex", justifyContent: "center" }}>
                    <span style={{ position: "absolute", top: 12, right: 12, display: "inline-flex", alignItems: "center", gap: 5, background: "#17211C", color: "#fff", fontSize: 9, fontWeight: 700, letterSpacing: "0.08em", padding: "4px 8px", borderRadius: 99 }}>
                      <span style={{ width: 6, height: 6, borderRadius: 99, background: "#7FD6B4" }} />NSF · SPORT
                    </span>
                    <Image src="/products/ag1-pouch.webp" alt="AG1 pouch" width={1000} height={974} style={{ width: "100%", maxWidth: 168, height: "auto" }} />
                  </div>

                  <div style={{ padding: "16px 18px 18px" }}>
                    <div style={{ ...serif, fontSize: 18, fontWeight: 800, color: "#17211C", lineHeight: 1.2 }}>AG1 (Athletic Greens)</div>
                    <div style={{ fontSize: 12, color: "#8A938C", margin: "2px 0 12px" }}>Daily foundational nutrition</div>

                    {/* rating row */}
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10, marginBottom: 12 }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                        <Stars score={OVERALL} size={15} />
                        <span style={{ ...serif, fontSize: 17, fontWeight: 800, color: "#17211C", lineHeight: 1 }}>{OVERALL.toFixed(1)}<span style={{ fontSize: 11, color: "#9CA3AF", fontWeight: 600 }}>/10</span></span>
                      </div>
                      <span style={{ fontSize: 10.5, fontWeight: 800, letterSpacing: "0.06em", textTransform: "uppercase", color: verdictBand.c, background: verdictBand.bg, padding: "4px 9px", borderRadius: 99 }}>{verdictBand.t}</span>
                    </div>

                    {/* price */}
                    <div style={{ display: "flex", alignItems: "baseline", gap: 7, marginBottom: 2 }}>
                      <span style={{ ...serif, fontSize: 26, fontWeight: 800, color: "#17211C", lineHeight: 1 }}>$79<span style={{ fontSize: 16, color: "#6B7770" }}>–99</span></span>
                      <span style={{ fontSize: 12.5, color: "#6B7770" }}>/ month</span>
                    </div>
                    <div style={{ fontSize: 11.5, color: "#8A938C", marginBottom: 14 }}>$2.63–3.30 per serving · 30 servings</div>

                    <a href={AFFILIATE_URL} target="_blank" rel="sponsored nofollow noopener noreferrer" style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 6, background: "linear-gradient(135deg,#14A474,#0F7A5A)", color: "#fff", fontWeight: 800, padding: "13px 16px", borderRadius: 12, textDecoration: "none", fontSize: 14, boxShadow: "0 10px 22px -12px rgba(15,122,90,0.8)" }}>
                      Check price at AG1 <span aria-hidden style={{ fontSize: 12 }}>↗</span>
                    </a>

                    <div style={{ display: "flex", flexWrap: "wrap", gap: "6px 14px", marginTop: 12 }}>
                      <span style={{ fontSize: 11, color: "#3F4B43", display: "inline-flex", alignItems: "center", gap: 4 }}><span style={{ color: "#0F7A5A", fontWeight: 800 }}>✓</span> NSF Certified</span>
                      <span style={{ fontSize: 11, color: "#3F4B43", display: "inline-flex", alignItems: "center", gap: 4 }}><span style={{ color: "#0F7A5A", fontWeight: 800 }}>✓</span> 90-day guarantee</span>
                    </div>
                  </div>
                </div>

                {/* TOC card (scroll-spy) */}
                <div style={{ border: "1px solid #E4E8E5", borderRadius: 16, padding: "14px 12px 12px", background: "#FFFFFF" }}>
                  <div style={{ ...label, color: "#6B7770", margin: "0 6px 8px" }}>In this review</div>
                  <AG1Toc items={toc} />
                </div>

                {/* Key facts card */}
                <div style={{ border: "1px solid #E4E8E5", borderRadius: 16, padding: "16px 18px", background: "#FFFFFF" }}>
                  <div style={{ ...label, color: "#6B7770", marginBottom: 12 }}>Key facts</div>
                  <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                    {keyFacts.map((f) => (
                      <div key={f.k} style={{ display: "flex", flexDirection: "column", gap: 3 }}>
                        <div style={{ ...label, color: "#9CA3AF", fontSize: 9 }}>{f.k}</div>
                        <div style={{ fontSize: 13, color: "#17211C", lineHeight: 1.45 }}>{f.v}</div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Budget nudge */}
                <a href="#vs" style={{ display: "block", border: "1px solid #CFE6DB", borderRadius: 16, padding: "16px 18px", textDecoration: "none", background: "linear-gradient(135deg,#F4FAF7,#EAF5EF)" }}>
                  <div style={{ ...label, color: "#0F7A5A", marginBottom: 6 }}>On a budget?</div>
                  <div style={{ fontSize: 13.5, color: "#17211C", fontWeight: 600, lineHeight: 1.45 }}>See 3 cheaper greens that get close for a third of the price <span style={{ color: "#0F7A5A" }}>→</span></div>
                </a>

              </div>
            </aside>

          </div>
        </div>
      </div>
    </>
  );
}
