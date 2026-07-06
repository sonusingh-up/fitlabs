import type { Metadata } from "next";
import RuckingCalculatorClient from "./RuckingCalculatorClient";

export const metadata: Metadata = {
  title: "Rucking Calorie Calculator (2026) — Pandolf Equation",
  description:
    "Estimate calories burned rucking with load, using the military Pandolf equation. Enter body weight, ruck weight, pace, grade and terrain for a per-session and per-hour burn.",
  alternates: { canonical: "/tools/free/rucking-calculator" },
  openGraph: {
    title: "Rucking Calorie Calculator",
    description:
      "How many calories does rucking actually burn? A load-carriage estimate built on the Pandolf equation — free and instant.",
    url: "https://fitlabreviews.com/tools/free/rucking-calculator",
  },
};

const toolSchema = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Rucking Calorie Calculator",
  url: "https://fitlabreviews.com/tools/free/rucking-calculator",
  applicationCategory: "HealthApplication",
  description:
    "Estimate energy expenditure while rucking (walking under load) using the Pandolf load-carriage equation, based on body weight, ruck weight, pace, grade, and terrain.",
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  publisher: { "@id": "https://fitlabreviews.com/#organization" },
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "How many calories does rucking burn?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "It depends on your body weight, ruck weight, pace, and terrain, but rucking typically burns 2–3 times the calories of unloaded walking at the same speed. A 180 lb person carrying 35 lb at a brisk 3.5 mph on flat ground burns roughly 500–600 calories per hour.",
      },
    },
    {
      "@type": "Question",
      name: "What is the Pandolf equation?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "The Pandolf equation is a military metabolic model published in 1977 that predicts the energy cost of walking while carrying a load. It accounts for body weight, load weight, walking speed, grade, and a terrain coefficient. It is the standard formula behind most rucking calorie estimates.",
      },
    },
    {
      "@type": "Question",
      name: "Is the Pandolf equation accurate for heavy loads?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "It is a good estimate for moderate loads but tends to underpredict energy cost at very heavy loads and slow speeds. Looney et al. (2019) found the classic equation can underestimate metabolic cost by 12–33% with heavy backpacks, so treat the output as a floor, not a ceiling.",
      },
    },
  ],
};

export default function RuckingCalculatorPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(toolSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <RuckingCalculatorClient />
    </>
  );
}
