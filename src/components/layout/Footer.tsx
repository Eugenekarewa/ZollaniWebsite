import React from "react";
import Link from "next/link";
import { Logo } from "@/components/ui/Logo";
import { NewsletterSignup } from "@/components/forms/NewsletterSignup";
import {
  Phone,
  MessageCircle,
  MapPin,
  Clock,
  ShieldCheck,
  FileDown,
  CheckCircle2,
} from "lucide-react";

export const Footer = () => {
  return (
    <footer className="bg-brand-dark text-cream-bg border-t-2 border-coral-brand relative print:hidden">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-10 lg:py-20">
        <section
          aria-labelledby="newsletter-heading"
          className="mb-14 grid gap-6 rounded-3xl border border-white/10 bg-white/5 p-6 sm:grid-cols-[1fr_1.1fr] sm:items-center sm:p-8"
        >
          <div>
            <p className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-coral-brand">
              Zollani Tech updates
            </p>
            <h2 id="newsletter-heading" className="mt-2 text-2xl font-black text-white">
              Stay in the loop
            </h2>
            <p className="mt-2 max-w-md text-sm leading-6 text-cream-bg/75">
              Get practical tech tips and news about our repair, IT, and training services.
            </p>
          </div>
          <NewsletterSignup />
        </section>

        <div className="grid grid-cols-1 gap-12 border-b border-teal-brand/30 pb-14 md:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1.1fr] lg:gap-14">
          {/* Column 1: Brand & Promise */}
          <div className="max-w-sm space-y-5">
            <Logo variant="white" size="lg" />
            <p className="pt-2 text-[15px] leading-7 text-cream-bg/85">
              Zollani Tech Limited is a Nairobi-based electronics repair and IT company.
              We restore the devices people depend on every day with honest diagnostics,
              quality components, and board-level precision.
            </p>
            <div className="pt-2">
              <span className="inline-flex items-center gap-1.5 bg-coral-brand/20 text-coral-brand px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                <ShieldCheck className="w-3.5 h-3.5" />
                Repair, Don’t Replace.
              </span>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="space-y-5">
            <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-coral-brand">
              Services & Solutions
            </h3>
            <ul className="space-y-3 text-sm leading-6 text-cream-bg/80">
              <li>
                <Link href="/services#hardware" className="hover:text-white transition-colors">
                  Hardware & Screen Replacement
                </Link>
              </li>
              <li>
                <Link href="/services#motherboard" className="hover:text-white transition-colors">
                  Motherboard Micro-Soldering
                </Link>
              </li>
              <li>
                <Link href="/services#data-services" className="hover:text-white transition-colors">
                  Data Recovery Lab
                </Link>
              </li>
              <li>
                <Link href="/services#virus-security" className="hover:text-white transition-colors">
                  Virus Eradication & Hardening
                </Link>
              </li>
              <li>
                <Link href="/business-it" className="hover:text-white transition-colors">
                  Monthly Business IT Contracts
                </Link>
              </li>
              <li>
                <Link href="/training" className="hover:text-white transition-colors">
                  AI Msingi & Youth Programs
                </Link>
              </li>
              <li>
                <Link href="/shop" className="hover:text-white transition-colors">
                  Ex-UK Grade A Laptops & PC Builds
                </Link>
              </li>
              <li>
                <Link href="/careers" className="hover:text-white transition-colors">
                  Careers & Internships
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Shop & Quick Actions */}
          <div className="space-y-5">
            <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-coral-brand">
              Shop & Quick Links
            </h3>
            <ul className="space-y-3 text-sm leading-6 text-cream-bg/80">
              <li>
                <Link href="/shop" className="hover:text-white transition-colors">
                  Laptops &amp; Computer Accessories
                </Link>
              </li>
              <li>
                <Link href="/shop?category=cables-hubs" className="hover:text-white transition-colors">
                  Chargers, USB-C Hubs &amp; Cables
                </Link>
              </li>
              <li>
                <Link href="/shop?category=upgrade-kit" className="hover:text-white transition-colors">
                  NVMe SSDs &amp; RAM Upgrades
                </Link>
              </li>
              <li>
                <Link href="/track" className="hover:text-white transition-colors">
                  Track Product Order or Repair
                </Link>
              </li>
              <li>
                <Link href="/track?tab=pickup" className="hover:text-white transition-colors">
                  Schedule Nairobi Device Pickup
                </Link>
              </li>
              <li>
                <Link href="/checkout" className="hover:text-white transition-colors">
                  View Cart &amp; Online Checkout
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white transition-colors">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-white transition-colors">
                  About Zollani Tech
                </Link>
              </li>
            </ul>
            <div className="pt-1">
              <p className="text-xs text-cream-bg/70 leading-relaxed">
                Pay online via M-Pesa, Visa/Mastercard, Bank Transfer, or Cash with instant printable receipts.
              </p>
            </div>
          </div>

          {/* Column 4: Contact & Locations */}
          <div className="space-y-5">
            <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-coral-brand">
              Get in Touch
            </h3>
            <ul className="space-y-4 text-sm leading-6 text-cream-bg/85">
              <li className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-coral-brand shrink-0 mt-0.5" />
                <div>
                  <a
                    href="tel:+254768551914"
                    className="font-bold hover:text-coral-brand transition-colors block"
                  >
                    +254 768 551914
                  </a>
                  <span className="text-xs text-cream-bg/70">Calls & SMS</span>
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <MessageCircle className="w-4 h-4 text-coral-brand shrink-0 mt-0.5" />
                <div>
                  <a
                    href="https://wa.me/254768551914?text=Hello%20Zollani%20Tech%2C%20I%20would%20like%20to%20inquire%20about%20a%20service."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-bold hover:text-coral-brand transition-colors block"
                  >
                    WhatsApp Chat (Instant)
                  </a>
                  <span className="text-xs text-cream-bg/70">Typical reply: &lt; 5 mins</span>
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-coral-brand shrink-0 mt-0.5" />
                <div>
                  <span className="font-medium text-white block">Nairobi, Kenya</span>
                  <span className="text-xs text-cream-bg/70">On-site pickups & drop-offs available</span>
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-coral-brand shrink-0 mt-0.5" />
                <div className="text-xs text-cream-bg/75">
                  <span>Mon – Sat: 8:00 AM – 7:00 PM</span>
                  <br />
                  <span>Sunday: Emergency On-Call</span>
                </div>
              </li>
            </ul>

            <div className="pt-2">
              <a
                href="/Zollani-Tech-Company-Profile.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-teal-brand hover:bg-teal-light text-white text-xs font-semibold px-3.5 py-2 rounded-lg transition-colors border border-white/20"
              >
                <FileDown className="w-3.5 h-3.5" />
                <span>Company Profile (PDF)</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Strip */}
        <div className="flex flex-col gap-5 pt-8 text-xs leading-5 text-cream-bg/60 sm:flex-row sm:items-center sm:justify-between">
          <p suppressHydrationWarning>
            © {new Date().getFullYear()} Zollani Tech Limited. All rights reserved. Nairobi, Kenya.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 sm:justify-end">
            <span className="flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5 text-coral-brand" />
              Cisco Certified Ethical Hacker Led
            </span>
            <span className="flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5 text-coral-brand" />
              ISACA CSX Certified
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};
