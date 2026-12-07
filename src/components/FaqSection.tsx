import type { Faq } from "@/lib/faq";

/**
 * A page's questions and answers. Plain <details>, so every answer is in the page's HTML (for readers without
 * JavaScript and for search engines) while still opening and closing. Pages give search engines the same
 * questions as FAQPage structured data with faqPageJsonLd (lib/faq.ts), so the two always match.
 */
export default function FaqSection({
  faqs,
  id,
  heading,
  eyebrow = "Common Questions",
  className = "bg-gray-50",
}: {
  faqs: Faq[];
  id: string;
  heading: string;
  eyebrow?: string;
  className?: string;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-heading`} className={`scroll-mt-32 py-24 ${className}`}>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="inline-block px-4 py-1.5 bg-accent/10 text-accent-text text-sm font-medium rounded-full mb-4">
            {eyebrow}
          </span>
          <h2 id={`${id}-heading`} className="text-4xl sm:text-5xl font-bold text-gray-900">
            {heading}
          </h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <details
              key={faq.question}
              open={i === 0}
              className="group rounded-2xl border-2 border-gray-200 bg-white shadow-sm open:border-accent open:shadow-lg transition-colors"
            >
              <summary className="flex cursor-pointer list-none items-start justify-between gap-4 px-6 py-5 [&::-webkit-details-marker]:hidden">
                <h3 className="text-lg font-bold text-gray-900 group-open:text-primary">{faq.question}</h3>
                <span className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center bg-gray-100 text-gray-600 group-open:bg-accent group-open:text-primary-dark group-open:rotate-180 transition-transform">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </span>
              </summary>
              <p className="px-6 pb-6 text-gray-600 leading-relaxed">{faq.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
