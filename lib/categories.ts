// Canonical supplement-category taxonomy.
//
// /category/[slug] statically generates exactly this set (dynamicParams=false),
// so every slug here MUST have at least one published review — static
// (lib/reviews-data.ts) or Sanity — and every review `category` string must
// slugify (via toCategorySlug) to one of these slugs, or its breadcrumb falls
// back to /reviews.
//
// app/sitemap.ts imports this list directly — no separate copy to keep in sync.

export interface SupplementCategory {
  slug: string;
  name: string;
}

export const supplementCategories: SupplementCategory[] = [
  { slug: "protein-powder", name: "Protein Powder" },
  { slug: "creatine", name: "Creatine" },
  { slug: "pre-workout", name: "Pre-Workout" },
  { slug: "organ-supplements", name: "Organ Supplements" },
  { slug: "sleep-supplement", name: "Sleep Supplements" },
  { slug: "gut-health", name: "Gut Health" },
  { slug: "fat-burner", name: "Fat Burners" },
  { slug: "digestive-enzymes", name: "Digestive Enzymes" },
  { slug: "probiotic-synbiotic", name: "Probiotics & Synbiotics" },
  { slug: "pediatric-probiotic", name: "Pediatric Probiotics" },
  { slug: "oral-probiotic", name: "Oral Probiotics" },
  { slug: "multivitamin", name: "Multivitamins" },
  { slug: "nootropic-energy-supplement", name: "Nootropics & Energy" },
  { slug: "wellness", name: "Wellness" },
  { slug: "eye-health", name: "Eye Health" },
  { slug: "hearing-support", name: "Hearing Support" },
  { slug: "joint-support", name: "Joint Support" },
  { slug: "prostate-health", name: "Prostate Health" },
  { slug: "other", name: "Other Supplements" },
];

/** Slugify a review's `category` string, e.g. "Probiotic / Synbiotic" → "probiotic-synbiotic". */
export function toCategorySlug(categoryName: string): string {
  return categoryName
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function getCategoryBySlug(slug: string): SupplementCategory | undefined {
  return supplementCategories.find((c) => c.slug === slug);
}
