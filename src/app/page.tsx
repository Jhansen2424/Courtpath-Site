import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Features from "@/components/Features";
import CaseAccess from "@/components/CaseAccess";
import AppShowcase from "@/components/AppShowcase";
import StepByStep from "@/components/StepByStep";
import UtahEfiling from "@/components/UtahEfiling";
import HomeFAQ from "@/components/HomeFAQ";
import Footer from "@/components/Footer";
import ProductJsonLd from "@/components/ProductJsonLd";
import { pageMetadata } from "@/lib/site";
import { HOME_FAQS } from "@/content/home-faqs";

export const metadata = pageMetadata({
  title: "Utah Court E-Filing for Attorneys | Courtpath",
  description:
    "Certified Utah e-filing provider since 2019. E-file and serve in Utah district and justice courts from $10 a month. Every plan starts with a free month.",
  path: "/",
});

// The homepage's Utah e-filing questions, as structured data (the same text HomeFAQ shows)
const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: HOME_FAQS.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: { "@type": "Answer", text: faq.answer },
  })),
};

export default function Home() {
  return (
    <main id="main-content">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <ProductJsonLd />
      <Navbar />
      <Hero />
      <UtahEfiling />
      <Features />
      <CaseAccess />
      <AppShowcase />
      <StepByStep />
      <HomeFAQ />
      <Footer />
    </main>
  );
}
