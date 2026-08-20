import Link from "next/link";
import {
  Heart,
  Mail,
  MapPin,
  Phone,
  ArrowUpRight,
} from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#17221B] text-white">

      {/* ==================================================
          Main Footer
      ================================================== */}

      <div className="mx-auto max-w-[1280px] px-4 py-14 sm:px-6 md:py-18 lg:px-8 lg:py-20">

        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-[1.5fr_0.8fr_0.9fr_1.2fr] lg:gap-14">

          {/* ==================================================
              Brand / About
          ================================================== */}

          <div>

            {/* Logo */}

            <Link
              href="/"
              className="group inline-flex items-center gap-3"
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[13px] bg-[#166534] text-white shadow-[0_6px_18px_rgba(22,101,52,0.25)] transition-transform duration-200 group-hover:scale-105">
                <Heart
                  size={21}
                  strokeWidth={2.2}
                  fill="currentColor"
                />
              </div>

              <div className="leading-none">

                <div className="text-[21px] font-bold tracking-[-0.04em] text-white">
                  Food<span className="text-[#22C55E]">Bridge</span>
                </div>

                <div className="mt-[5px] text-[8px] font-semibold uppercase tracking-[0.16em] text-white/40">
                  Turning Surplus Into Support
                </div>

              </div>
            </Link>

            {/* Description */}

            <p className="mt-6 max-w-[390px] text-[14px] leading-7 text-white/55">
              FoodBridge connects surplus food from restaurants, hotels,
              businesses, NGOs, and volunteers to help ensure good food
              reaches people who need it.
            </p>

            {/* CTA */}

            <Link
              href="/volunteer"
              className="group mt-7 inline-flex items-center gap-2 rounded-xl bg-[#22C55E] px-5 py-3 text-[13px] font-semibold text-white shadow-[0_6px_18px_rgba(34,197,94,0.15)] transition-all duration-200 hover:-translate-y-[1px] hover:bg-[#16A34A] hover:shadow-[0_9px_22px_rgba(34,197,94,0.22)]"
            >
              Become a Volunteer

              <ArrowUpRight
                size={16}
                className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </Link>

            {/* Social Links */}

           <div className="mt-8 flex items-center gap-2.5">

  <a
    href="#"
    aria-label="Facebook"
    className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 text-[12px] font-bold text-white/50 transition-all duration-200 hover:border-[#22C55E]/40 hover:bg-[#22C55E]/10 hover:text-[#22C55E]"
  >
    f
  </a>

  <a
    href="#"
    aria-label="Instagram"
    className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 text-[12px] font-bold text-white/50 transition-all duration-200 hover:border-[#22C55E]/40 hover:bg-[#22C55E]/10 hover:text-[#22C55E]"
  >
    ig
  </a>

  <a
    href="#"
    aria-label="LinkedIn"
    className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 text-[11px] font-bold text-white/50 transition-all duration-200 hover:border-[#22C55E]/40 hover:bg-[#22C55E]/10 hover:text-[#22C55E]"
  >
    in
  </a>

</div>
          </div>


          {/* ==================================================
              Explore
          ================================================== */}

          <div>

            <h3 className="text-[12px] font-bold uppercase tracking-[0.14em] text-white">
              Explore
            </h3>

            <ul className="mt-6 space-y-3.5">

              <li>
                <Link
                  href="/"
                  className="text-[14px] text-white/55 transition-colors duration-200 hover:text-[#22C55E]"
                >
                  Home
                </Link>
              </li>

              <li>
                <Link
                  href="/about"
                  className="text-[14px] text-white/55 transition-colors duration-200 hover:text-[#22C55E]"
                >
                  About Us
                </Link>
              </li>

              <li>
                <Link
                  href="/opportunities"
                  className="text-[14px] text-white/55 transition-colors duration-200 hover:text-[#22C55E]"
                >
                  Opportunities
                </Link>
              </li>

              <li>
                <Link
                  href="/events"
                  className="text-[14px] text-white/55 transition-colors duration-200 hover:text-[#22C55E]"
                >
                  Events
                </Link>
              </li>

              <li>
                <Link
                  href="/volunteer"
                  className="text-[14px] text-white/55 transition-colors duration-200 hover:text-[#22C55E]"
                >
                  Volunteer
                </Link>
              </li>

            </ul>
          </div>


          {/* ==================================================
              Get Involved
          ================================================== */}

          <div>

            <h3 className="text-[12px] font-bold uppercase tracking-[0.14em] text-white">
              Get Involved
            </h3>

            <ul className="mt-6 space-y-3.5">

              <li>
                <Link
                  href="/volunteer"
                  className="text-[14px] text-white/55 transition-colors duration-200 hover:text-[#22C55E]"
                >
                  Become a Volunteer
                </Link>
              </li>

              <li>
                <Link
                  href="/contact"
                  className="text-[14px] text-white/55 transition-colors duration-200 hover:text-[#22C55E]"
                >
                  Donate Food
                </Link>
              </li>

              <li>
                <Link
                  href="/contact"
                  className="text-[14px] text-white/55 transition-colors duration-200 hover:text-[#22C55E]"
                >
                  Partner With Us
                </Link>
              </li>

              <li>
                <Link
                  href="/events"
                  className="text-[14px] text-white/55 transition-colors duration-200 hover:text-[#22C55E]"
                >
                  Join an Event
                </Link>
              </li>

            </ul>
          </div>


          {/* ==================================================
              Contact
          ================================================== */}

          <div>

            <h3 className="text-[12px] font-bold uppercase tracking-[0.14em] text-white">
              Get In Touch
            </h3>

            <div className="mt-6 space-y-5">

              {/* Location */}

              <div className="flex items-start gap-3.5">

                <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#22C55E]/10 text-[#22C55E]">
                  <MapPin size={16} />
                </div>

                <div>
                  <p className="text-[13px] font-medium text-white/80">
                    Our Location
                  </p>

                  <p className="mt-1 text-[13px] leading-5 text-white/45">
                    Mumbai, Maharashtra
                    <br />
                    India
                  </p>
                </div>

              </div>


              {/* Email */}

              <a
                href="mailto:hello@foodbridge.org"
                className="group flex items-center gap-3.5"
              >

                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#22C55E]/10 text-[#22C55E]">
                  <Mail size={16} />
                </div>

                <div>
                  <p className="text-[13px] font-medium text-white/80">
                    Email Us
                  </p>

                  <p className="mt-1 text-[13px] text-white/45 transition-colors group-hover:text-[#22C55E]">
                    hello@foodbridge.org
                  </p>
                </div>

              </a>


              {/* Phone */}

              <a
                href="tel:+910000000000"
                className="group flex items-center gap-3.5"
              >

                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#22C55E]/10 text-[#22C55E]">
                  <Phone size={16} />
                </div>

                <div>
                  <p className="text-[13px] font-medium text-white/80">
                    Call Us
                  </p>

                  <p className="mt-1 text-[13px] text-white/45 transition-colors group-hover:text-[#22C55E]">
                    +91 00000 00000
                  </p>
                </div>

              </a>

            </div>
          </div>

        </div>
      </div>


      {/* ==================================================
          Bottom Bar
      ================================================== */}

      <div className="border-t border-white/[0.08]">

        <div className="mx-auto flex max-w-[1280px] flex-col gap-3 px-4 py-5 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">

          <p className="text-[12px] text-white/35">
            © {currentYear} FoodBridge. All rights reserved.
          </p>

          <div className="flex items-center gap-5">

            <Link
              href="/privacy-policy"
              className="text-[12px] text-white/35 transition-colors hover:text-white/70"
            >
              Privacy Policy
            </Link>

            <Link
              href="/terms-of-service"
              className="text-[12px] text-white/35 transition-colors hover:text-white/70"
            >
              Terms of Service
            </Link>

          </div>

        </div>
      </div>

    </footer>
  );
}