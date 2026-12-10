import FaqSection from "@/components/FaqSection";
import { HOME_FAQS } from "@/content/home-faqs";

/** The homepage's questions about e-filing in California and Utah; app/page.tsx sends the same ones as FAQPage data. */
export default function HomeFAQ() {
  return <FaqSection faqs={HOME_FAQS} id="faq" heading="E-filing questions" />;
}
