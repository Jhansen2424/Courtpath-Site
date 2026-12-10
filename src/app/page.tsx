import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Features from "@/components/Features";
import CaseAccess from "@/components/CaseAccess";
import AppShowcase from "@/components/AppShowcase";
import StepByStep from "@/components/StepByStep";
import CaliforniaEfiling from "@/components/CaliforniaEfiling";
import UtahEfiling from "@/components/UtahEfiling";
import HomeFAQ from "@/components/HomeFAQ";
import Footer from "@/components/Footer";
import ProductJsonLd from "@/components/ProductJsonLd";
import { pageMetadata } from "@/lib/site";
import { HOME_FAQS } from "@/content/home-faqs";

export const metadata = pageMetadata({
  title: "Court E-Filing for Attorneys in California and Utah | Courtpath",
  description:
    "E-file and serve in every Utah district and justice court, certified since 2019, and in California superior courts on eFileCA, launching now. Every plan starts with a free month.",
  path: "/",
});

// The homepage's e-filing questions (California and Utah), as structured data (the same text HomeFAQ shows)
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
      <Navbar cta={{ href: "#choose-state", label: "Get Started" }} />
      <Hero />
      <CaliforniaEfiling />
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
