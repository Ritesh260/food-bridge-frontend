"use client";

import Link from "next/link";
import { useState } from "react";
import {
  Menu,
  X,
  Heart,
  Utensils,
  ChevronRight,
  Gift,
} from "lucide-react";

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    {
      name: "Home",
      href: "/",
    },
    {
      name: "About",
      href: "/about",
    },
    {
      name: "How It Works",
      href: "/#how-it-works",
    },
    {
      name: "Opportunities",
      href: "/opportunities",
    },
    {
      name: "Events",
      href: "/events",
    },
    {
      name: "Contact Us",
      href: "/contact",
    },
  ];

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-gray-100 bg-white/95 backdrop-blur-xl">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">

        <div className="flex h-[74px] items-center justify-between">

          {/* =========================
              LOGO
          ========================== */}

          <Link
            href="/"
            onClick={closeMenu}
            className="group flex items-center gap-3"
          >
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[13px] bg-[#166534] text-white shadow-[0_6px_18px_rgba(22,101,52,0.18)] transition-transform duration-200 group-hover:scale-105">
              <Utensils
                size={21}
                strokeWidth={2.3}
              />
            </div>

            <div className="leading-none">
              <div className="text-[21px] font-bold tracking-[-0.04em] text-[#17221B]">
                Food<span className="text-[#166534]">Bridge</span>
              </div>

              <div className="mt-[5px] text-[8px] font-semibold uppercase tracking-[0.16em] text-[#7A857D]">
                Turning Surplus Into Support
              </div>
            </div>
          </Link>

          {/* =========================
              DESKTOP NAVIGATION
          ========================== */}

          <nav className="hidden items-center gap-7 lg:flex">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="group relative py-2 text-[13px] font-medium text-[#536158] transition-colors duration-200 hover:text-[#166534]"
              >
                {link.name}

                <span className="absolute bottom-0 left-1/2 h-[2px] w-0 -translate-x-1/2 rounded-full bg-[#22C55E] transition-all duration-200 group-hover:w-full" />
              </Link>
            ))}
          </nav>

          {/* =========================
              DESKTOP ACTIONS
          ========================== */}

          <div className="hidden items-center gap-2.5 lg:flex">

            {/* Login */}

            <Link
              href="/login"
              className="rounded-xl px-3.5 py-2.5 text-[13px] font-semibold text-[#536158] transition-all duration-200 hover:bg-[#F3F8F4] hover:text-[#166534]"
            >
              Login
            </Link>

            {/* Donate Food */}

            <Link
              href="/donate-food"
              className="group inline-flex items-center gap-2 rounded-xl border border-[#CFE3D2] bg-[#F5FAF6] px-4 py-2.5 text-[13px] font-semibold text-[#166534] transition-all duration-200 hover:-translate-y-[1px] hover:border-[#A9CDAE] hover:bg-[#ECF8EE]"
            >
              <Gift
                size={16}
                strokeWidth={2}
                className="transition-transform duration-200 group-hover:scale-110"
              />

              Donate Food
            </Link>

            {/* Volunteer */}

            <Link
              href="/volunteer"
              className="group inline-flex items-center gap-2 rounded-xl bg-[#166534] px-4.5 py-3 text-[13px] font-semibold text-white shadow-[0_5px_15px_rgba(22,101,52,0.16)] transition-all duration-200 hover:-translate-y-[1px] hover:bg-[#14532D] hover:shadow-[0_8px_20px_rgba(22,101,52,0.22)]"
            >
              <Heart
                size={16}
                strokeWidth={2}
                className="transition-transform duration-200 group-hover:scale-110"
              />

              Become a Volunteer
            </Link>

          </div>

          {/* =========================
              MOBILE MENU BUTTON
          ========================== */}

          <button
            type="button"
            aria-label={
              isMenuOpen
                ? "Close menu"
                : "Open menu"
            }
            aria-expanded={isMenuOpen}
            onClick={() =>
              setIsMenuOpen((prev) => !prev)
            }
            className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#E1E8E2] bg-white text-[#17221B] transition-all duration-200 hover:border-[#C9DCCB] hover:bg-[#F5F9F5] lg:hidden"
          >
            {isMenuOpen ? (
              <X
                size={22}
                strokeWidth={2}
              />
            ) : (
              <Menu
                size={22}
                strokeWidth={2}
              />
            )}
          </button>
        </div>
      </div>

      {/* =========================
          MOBILE MENU
      ========================== */}

      <div
        className={`border-t border-gray-100 bg-white transition-all duration-300 lg:hidden ${
          isMenuOpen
            ? "max-h-[800px] opacity-100"
            : "max-h-0 overflow-hidden opacity-0"
        }`}
      >
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">

          {/* Mobile Links */}

          <nav className="py-2">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={closeMenu}
                className="flex items-center justify-between border-b border-[#EEF2EF] py-4 text-[15px] font-medium text-[#536158] transition-colors duration-200 hover:text-[#166534]"
              >
                <span>{link.name}</span>

                <ChevronRight
                  size={18}
                  className="text-[#9AA59D]"
                />
              </Link>
            ))}
          </nav>

          {/* Mobile Actions */}

          <div className="flex flex-col gap-3 py-5">

            {/* Login */}

            <Link
              href="/login"
              onClick={closeMenu}
              className="flex h-12 items-center justify-center rounded-xl border border-[#DCE5DE] bg-white text-[14px] font-semibold text-[#17221B] transition-all duration-200 hover:bg-[#F5F9F5]"
            >
              Login
            </Link>

            {/* Donate Food */}

            <Link
              href="/donate-food"
              onClick={closeMenu}
              className="flex h-12 items-center justify-center gap-2 rounded-xl border border-[#CFE3D2] bg-[#F5FAF6] text-[14px] font-semibold text-[#166534] transition-all duration-200 hover:bg-[#ECF8EE]"
            >
              <Gift size={17} />

              Donate Surplus Food
            </Link>

            {/* Volunteer */}

            <Link
              href="/volunteer"
              onClick={closeMenu}
              className="flex h-12 items-center justify-center gap-2 rounded-xl bg-[#166534] text-[14px] font-semibold text-white transition-colors duration-200 hover:bg-[#14532D]"
            >
              <Heart size={17} />

              Become a Volunteer
            </Link>

          </div>
        </div>
      </div>
    </header>
  );
}