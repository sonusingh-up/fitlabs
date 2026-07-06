import type { Metadata } from "next";
import HydrationCalculatorClient from "./HydrationCalculatorClient";

export const metadata: Metadata = {
  title: "Hydration & Electrolyte Calculator (2026)",
  description:
    "Estimate your daily water target and whether you actually need electrolyte supplements for a workout — based on body weight, sweat rate, climate, and duration. Free, no sign-up.",
  alternates: { canonical: "/tools/free/hydration-calculator" },
  openGraph: {
    title: "Hydration & Electrolyte Calculator",
    description:
      "Daily water target plus a session-specific electrolyte check based on ACSM sodium guidance. Free and instant.",
    url: "https://fitlabreviews.com/tools/free/hydration-calculator",
  },
};

const toolSchema = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Hydration & Electrolyte Calculator",
  url: "https://fitlabreviews.com/tools/free/hydration-calculator",
  applicationCategory: "HealthApplication",
  description:
    "Estimate daily water needs and session electrolyte requirements from body weight, sweat rate, climate, and exercise duration.",
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  publisher: { "@id": "https://fitlabreviews.com/#organization" },
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Do I need an electrolyte supplement every day?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "For most people, no. A normal diet already supplies plenty of sodium and potassium, and water covers day-to-day hydration. Electrolyte supplements matter mainly for prolonged heavy sweating — sessions over about an hour in the heat, salty sweaters, and endurance athletes.",
      },
    },
    {
      "@type": "Question",
      name: "How much sodium should I replace during exercise?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "ACSM fluid-replacement guidance suggests roughly 500–700 mg of sodium per litre of fluid for long-duration exercise. Salty sweaters (visible white residue) may need more. This calculator applies that range to your estimated sweat loss.",
      },
    },
    {
      "@type": "Question",
      name: "Can I drink too much water?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. Exercise-associated hyponatremia is caused by overdrinking plain water, which dilutes blood sodium below 135 mmol/L. Drinking to thirst — rather than forcing fluids on a schedule — is the safest default for most people.",
      },
    },
  ],
};

export default function HydrationCalculatorPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(toolSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <HydrationCalculatorClient />
    </>
  );
}
