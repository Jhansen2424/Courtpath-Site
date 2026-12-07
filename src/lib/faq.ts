/** A question and its plain-text answer, shown by FaqSection and sent to search engines as FAQPage data. */
export type Faq = { question: string; answer: string };

/** FAQPage structured data for the questions a page shows (the same text FaqSection renders). */
export const faqPageJsonLd = (faqs: Faq[]) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: { "@type": "Answer", text: faq.answer },
  })),
});
