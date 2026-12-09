import Link from "next/link";
import Image from "next/image";
import PhoneLink from "@/components/PhoneLink";
import { getPublishedPosts } from "@/content/blog";
import PrivacyChoicesLink from "@/components/PrivacyChoicesLink";
import { CA_HUB_PATH } from "@/lib/californiaCourts";

const quickLinks = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Plans & Pricing", href: "/pricing" },
  { name: "Frequently Asked Questions", href: "/pricing#faq" },
  { name: "Tutorial Videos", href: "/tutorials" },
  { name: "E-Filing in Utah District Courts", href: "/utah-district-court-e-filing" },
  { name: "E-Filing in Utah Justice Courts", href: "/utah-justice-court-e-filing" },
  { name: "Utah E-Filing Providers Compared", href: "/utah-e-filing-providers" },
  { name: "E-Filing in California Superior Courts", href: CA_HUB_PATH },
  // The blog link appears once at least one post is published.
  ...(getPublishedPosts().length > 0 ? [{ name: "Blog", href: "/blog" }] : []),
  { name: "Contact", href: "/contact" },
];

export default function Footer() {
  return (
    <footer className="relative bg-gray-50 border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 lg:gap-16">
          {/* Left - Logo and Contact Info */}
          <div>
            <Link href="/" className="inline-block mb-8">
              <div className="relative w-64 h-20">
                <Image
                  src="/images/courtlogo.png"
                  alt="Courtpath Incorporated"
                  fill
                  className="object-contain object-left"
                  sizes="256px"
                />
              </div>
            </Link>

            <div className="space-y-4 text-gray-600">
              <div>
                <span className="font-semibold text-gray-900">Phone:</span>{" "}
                <PhoneLink
                  href="tel:+18017973119"
                  className="hover:text-accent transition-colors"
                  location="footer"
                  adsConversion={false}
                >
                  (801) 797-3119
                </PhoneLink>
              </div>
              <div>
                <span className="font-semibold text-gray-900">Email:</span>{" "}
                <a
                  href="mailto:support@courtpath.com"
                  className="hover:text-accent transition-colors"
                >
                  support@courtpath.com
                </a>
              </div>
              <div>
                <span className="font-semibold text-gray-900">LinkedIn:</span>{" "}
                <a
                  href="https://www.linkedin.com/company/courtpath"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-accent transition-colors"
                >
                  Courtpath
                </a>
              </div>
            </div>
          </div>

          {/* Middle - About Courtpath */}
          <div>
            <h3 className="text-lg font-bold text-gray-900 mb-6">About Courtpath</h3>
            <div className="space-y-4 text-gray-600 text-sm leading-relaxed">
              <p>
                <span className="font-semibold text-gray-900">Courtpath</span> is an
                environmentally conscious electronic court filing application that values sound
                judgment, respect for clients, low environmental impact while having a high impact
                on the efficiency of court filing.
              </p>
              <p>
                Through its advanced online application and mobile optimization, help take your
                practice to the next level.
              </p>
            </div>
          </div>

          {/* Right - Quick Links */}
          <div>
            <h3 className="text-lg font-bold text-gray-900 mb-6">Quick Links</h3>
            <nav className="space-y-3">
              {quickLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="block text-gray-600 hover:text-accent transition-colors"
                >
                  {link.name}
                </Link>
              ))}
            </nav>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-8 border-t border-gray-200">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-gray-600">
            <p>&copy; {new Date().getFullYear()} Courtpath Incorporated. All rights reserved.</p>
            <nav aria-label="Legal" className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
              <Link href="/terms" className="hover:text-primary underline-offset-2 hover:underline">Terms of Service</Link>
              <Link href="/privacy" className="hover:text-primary underline-offset-2 hover:underline">Privacy Policy</Link>
              <Link href="/accessibility" className="hover:text-primary underline-offset-2 hover:underline">Accessibility</Link>
              <PrivacyChoicesLink className="hover:text-primary underline-offset-2 hover:underline" />
            </nav>
            <div className="flex items-center gap-6">
              <a
                href="https://www.linkedin.com/company/courtpath"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-accent transition-colors"
                aria-label="Courtpath on LinkedIn"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
