import React from "react";
import Link from "next/link";
import { Compass, Mail, MapPin, Phone } from "lucide-react";
import { siteConfig } from "@/config/site";

function WhatsAppIcon({ className = "w-4 h-4" }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M12.03 2a9.97 9.97 0 0 0-8.49 15.22L2 22l4.93-1.48A9.97 9.97 0 1 0 12.03 2Zm0 18.23a8.23 8.23 0 0 1-4.2-1.15l-.3-.18-2.92.88.89-2.85-.2-.31a8.24 8.24 0 1 1 6.73 3.61Zm4.52-6.17c-.25-.12-1.47-.72-1.7-.8-.23-.09-.39-.13-.56.12-.16.25-.64.8-.79.97-.14.16-.29.18-.54.06-.25-.13-1.05-.39-2-1.23-.74-.66-1.24-1.47-1.39-1.72-.14-.25-.02-.38.11-.5.11-.11.25-.29.37-.43.12-.15.17-.25.25-.42.08-.16.04-.31-.02-.43-.06-.13-.56-1.35-.77-1.85-.2-.49-.41-.42-.56-.43h-.48c-.16 0-.43.06-.66.31-.23.25-.87.85-.87 2.07s.89 2.4 1.01 2.57c.13.16 1.75 2.67 4.24 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.08.15-1.18-.06-.11-.23-.17-.48-.29Z" />
    </svg>
  );
}

function InstagramIcon({ className = "w-4 h-4" }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function FacebookIcon({ className = "w-4 h-4" }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M13.5 22v-8h2.7l.4-3h-3.1V9.1c0-.87.24-1.46 1.5-1.46h1.6V4.95c-.28-.04-1.24-.12-2.35-.12-2.33 0-3.92 1.42-3.92 4.03V11H7.6v3h2.73v8h3.17Z" />
    </svg>
  );
}

export default function Footer() {
  return (
    <footer className="bg-[#862f46] text-[#f2e8d8] mt-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Brand */}
        <div className="md:col-span-1">
          <img
            src="/images/brand/khaythub-horizontal-cream.svg"
            alt="KhaytHUB"
            className="h-10 w-auto mb-3"
          />
          <p className="text-xs tracking-[0.2em] uppercase text-[#cd7786] mb-3">
            {siteConfig.brand.tagline}
          </p>
          <p className="text-xs leading-relaxed text-[#f2e8d8]/85 mb-3">
            {siteConfig.brand.description}
          </p>
          <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.18em] text-[#f2e8d8]/90">
            <Compass className="w-3.5 h-3.5 text-[#cd7786]" />
            <span>
              {siteConfig.brand.subBrand} · {siteConfig.brand.locationShort}
            </span>
          </div>
        </div>

        {/* Navigation */}
        <div>
          <h3 className="text-xs uppercase tracking-[0.2em] text-[#f2e8d8] font-semibold mb-4">
            Navigation
          </h3>
          <ul className="space-y-2.5 text-sm text-[#f2e8d8]/85">
            <li>
              <Link href="/" className="hover:text-white transition-colors">
                Home
              </Link>
            </li>
            <li>
              <Link href="/shop" className="hover:text-white transition-colors">
                Shop Collection
              </Link>
            </li>
            <li>
              <Link href="/cart" className="hover:text-white transition-colors">
                Shopping Cart
              </Link>
            </li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-xs uppercase tracking-[0.2em] text-[#f2e8d8] font-semibold mb-4">
            Contact
          </h3>
          <ul className="space-y-3 text-sm text-[#f2e8d8]/85">
            <li className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-[#cd7786] shrink-0 mt-0.5" />
              <span className="text-xs leading-relaxed">
                {siteConfig.contact.address}
              </span>
            </li>
            <li className="flex items-center gap-2.5">
              <Phone className="w-4 h-4 text-[#cd7786] shrink-0" />
              <a
                href={siteConfig.social.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs hover:text-white transition-colors"
              >
                {siteConfig.contact.phoneDisplay}
              </a>
            </li>
            <li className="flex items-center gap-2.5">
              <Mail className="w-4 h-4 text-[#cd7786] shrink-0" />
              <a
                href={`mailto:${siteConfig.contact.email}`}
                className="text-xs hover:text-white transition-colors"
              >
                {siteConfig.contact.email}
              </a>
            </li>
          </ul>
        </div>

        {/* Social Media */}
        <div>
          <h3 className="text-xs uppercase tracking-[0.2em] text-[#f2e8d8] font-semibold mb-4">
            Connect With Us
          </h3>
          <div className="flex flex-col gap-3">
            <a
              href={siteConfig.social.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 text-sm text-[#f2e8d8]/90 hover:text-white transition-colors"
            >
              <WhatsAppIcon className="w-4 h-4 text-[#cd7786]" />
              <span>WhatsApp</span>
            </a>
            <a
              href={siteConfig.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 text-sm text-[#f2e8d8]/90 hover:text-white transition-colors"
            >
              <InstagramIcon className="w-4 h-4 text-[#cd7786]" />
              <span>Instagram</span>
            </a>
            <a
              href={siteConfig.social.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 text-sm text-[#f2e8d8]/90 hover:text-white transition-colors"
            >
              <FacebookIcon className="w-4 h-4 text-[#cd7786]" />
              <span>Facebook</span>
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-[#f2e8d8]/15 py-5 px-4 sm:px-6 bg-[#351a24]">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] tracking-[0.18em] uppercase text-[#f2e8d8]/75">
          <p>{siteConfig.brand.copyright}</p>
          <p>khaythub.com</p>
        </div>
      </div>
    </footer>
  );
}
