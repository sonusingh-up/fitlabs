import type { Metadata } from "next";
import Link from "next/link";
import ReviewCard from "@/components/ui/ReviewCard";
import SectionHeading from "@/components/ui/SectionHeading";
import { supplementCategories, getCategoryBySlug, toCategorySlug } from "@/lib/categories";
import { reviews as staticReviews } from "@/lib/reviews-data";
import { getAllReviews } from "@/lib/sanity";
import type { ReviewRating } from "@/lib/types";

export const revalidate = 3600;

// Only the canonical taxonomy renders — every other /category/* URL is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return supplementCategories.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);
  if (!category) return { title: "Category Not Found" };
  return {
    title: `${category.name} Reviews & Ratings (2026)`,
    description: `Independent ${category.name.toLowerCase()} reviews rated with the Fitlab Scoring Protocol — formula quality, label transparency, third-party verification, and value.`,
    alternates: { canonical: `/category/${slug}` },
  };
}

type CategoryReview = {
  slug: string;
  title: string;
  brand: string;
  category: string;
  rating: ReviewRating;
  verdict: string;
  publishedAt: string;
};

async function getReviewsForCategory(slug: string): Promise<CategoryReview[]> {
  const fromStatic: CategoryReview[] = staticReviews
    .filter((r) => toCategorySlug(r.category) === slug)
    .map(({ slug, title, brand, category, rating, verdict, publishedAt }) => ({
      slug, title, brand, category, rating, verdict, publishedAt,
    }));

  const sanityReviews = await getAllReviews();
  const staticSlugs = new Set(fromStatic.map((r) => r.slug));
  const fromSanity: CategoryReview[] = (sanityReviews as any[])
    .filter((r) => r.slug && !staticSlugs.has(r.slug) && toCategorySlug(r.category ?? "") === slug)
    .map((r) => ({
      slug: r.slug,
      title: r.title ?? r.slug,
      brand: r.brand ?? "",
      category: r.category ?? "",
      rating: (r.editorialScore ?? 5) as ReviewRating,
      verdict: r.verdict ?? "",
      publishedAt: r.publishedAt ?? r._createdAt ?? "",
    }));

  return [...fromStatic, ...fromSanity].sort(
    (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
  );
}

export default async function CategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const category = getCategoryBySlug(slug)!;
  const categoryReviews = await getReviewsForCategory(slug);

  return (
    <div style={{ backgroundColor: "#FFFFFF" }}>
      {/* Breadcrumb */}
      <div style={{ borderBottom: "1px solid #E4E8E5", backgroundColor: "#F2F8F4" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "12px 24px", display: "flex", gap: 8 }}>
          <Link href="/" style={{ fontSize: 12, color: "#6B7770", fontFamily: "var(--font-jetbrains), monospace", textDecoration: "none" }}>Home</Link>
          <span style={{ color: "#E4E8E5" }}>/</span>
          <Link href="/reviews" style={{ fontSize: 12, color: "#6B7770", fontFamily: "var(--font-jetbrains), monospace", textDecoration: "none" }}>Reviews</Link>
          <span style={{ color: "#E4E8E5" }}>/</span>
          <span style={{ fontSize: 12, color: "#3F4B43", fontFamily: "var(--font-jetbrains), monospace" }}>{category.name}</span>
        </div>
      </div>

      {/* Hero */}
      <div style={{ borderBottom: "1px solid #E4E8E5", padding: "60px 24px 48px" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16 }}>
            <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: 9, letterSpacing: "0.2em", color: "#586259", textTransform: "uppercase" }}>CATEGORY</span>
            <span style={{ width: 24, height: 1, backgroundColor: "#E4E8E5", display: "inline-block" }} />
            <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: 9, letterSpacing: "0.2em", color: "#0F7A5A", textTransform: "uppercase" }}>Supplement Reviews</span>
          </div>
          <h1 style={{ fontFamily: "var(--font-newsreader), Georgia, serif", fontSize: "clamp(2rem, 5vw, 3.5rem)", fontWeight: 800, letterSpacing: "-0.025em", color: "#17211C", lineHeight: 1.0, marginBottom: 16 }}>
            {category.name} <em style={{ fontStyle: "italic", fontWeight: 400, color: "#3F4B43" }}>reviews</em>
          </h1>
          <p style={{ fontSize: 16, color: "#3F4B43", lineHeight: 1.7, maxWidth: 620, marginBottom: 24 }}>
            {categoryReviews.length > 0
              ? `${categoryReviews.length} ${categoryReviews.length === 1 ? "product" : "products"} independently reviewed for formula quality, label transparency, and value for money.`
              : "Every product in this category is independently reviewed for formula quality, label transparency, and value for money."}
          </p>
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
            <Link href="/reviews" style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "10px 20px", backgroundColor: "#17211C", color: "#FFFFFF", fontSize: 13, borderRadius: 8, fontFamily: "var(--font-hanken), sans-serif", fontWeight: 600, textDecoration: "none" }}>
              All Reviews →
            </Link>
            <Link href="/category" style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "10px 20px", border: "1px solid #E4E8E5", color: "#3F4B43", fontSize: 13, borderRadius: 8, fontFamily: "var(--font-hanken), sans-serif", fontWeight: 600, textDecoration: "none", backgroundColor: "#F6F8F6" }}>
              Browse Categories
            </Link>
          </div>
        </div>
      </div>

      <div style={{ maxWidth: 1280, margin: "0 auto" }} className="pad-section-sm px-page">
        <section>
          <SectionHeading label="All Reviews" figure="§ 01" title="Reviewed" titleItalic="products" size="sm" />
          {categoryReviews.length > 0 ? (
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 16 }}>
              {categoryReviews.map((r) => (
                <ReviewCard
                  key={r.slug}
                  slug={r.slug}
                  title={r.title}
                  brand={r.brand}
                  category={r.category}
                  rating={r.rating}
                  verdict={r.verdict}
                  publishedAt={r.publishedAt}
                />
              ))}
            </div>
          ) : (
            <div style={{ border: "1px solid #E4E8E5", borderRadius: 12, padding: "32px 24px", backgroundColor: "#F6F8F6" }}>
              <p style={{ fontSize: 15, color: "#3F4B43", lineHeight: 1.7, marginBottom: 12 }}>
                Reviews in this category are in progress and will be published once our testing protocol is complete.
              </p>
              <Link href="/reviews" style={{ fontSize: 13, color: "#0F7A5A", fontFamily: "var(--font-hanken), sans-serif", fontWeight: 600, textDecoration: "none" }}>
                Browse all published reviews →
              </Link>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
