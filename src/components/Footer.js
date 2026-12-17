import React from "react";
import Link from "next/link";
import { Compass, Mail, MapPin } from "lucide-react";
import { siteConfig } from "@/config/site";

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
    <footer className="bg-[#862f46] text-[#f2e8d8] mt-12 sm:mt-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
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
