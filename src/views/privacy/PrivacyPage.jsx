import Link from "next/link";
import {
  ShieldCheck,
  Lock,
  Database,
  UserCheck,
  Mail,
  ArrowLeft,
} from "lucide-react";

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-[#F8FAF8] text-[#17221B]">

      {/* Hero */}

      <section className="border-b border-[#E4ECE5] bg-white">
        <div className="mx-auto max-w-[1100px] px-4 py-16 sm:px-6 md:py-20 lg:px-8">

          <Link
            href="/"
            className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-[#166534] transition-colors hover:text-[#14532D]"
          >
            <ArrowLeft size={16} />
            Back to Home
          </Link>

          <div className="flex items-start gap-4">

            <div className="hidden h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#DCFCE7] text-[#166534] sm:flex">
              <ShieldCheck size={28} />
            </div>

            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#16A34A]">
                FoodBridge
              </p>

              <h1 className="mt-2 text-4xl font-bold tracking-tight sm:text-5xl">
                Privacy Policy
              </h1>

              <p className="mt-4 max-w-2xl text-sm leading-7 text-[#69756D] sm:text-base">
                Your privacy matters to us. This policy explains how
                FoodBridge collects, uses, and protects information when you
                use our platform.
              </p>

              <p className="mt-4 text-xs font-medium text-[#8A958D]">
                Last updated: August 2026
              </p>
            </div>

          </div>
        </div>
      </section>


      {/* Content */}

      <section className="px-4 py-14 sm:px-6 md:py-20 lg:px-8">
        <div className="mx-auto max-w-[900px]">

          <div className="space-y-6">

            {/* 01 */}

            <article className="rounded-2xl border border-[#E1EAE3] bg-white p-6 shadow-sm sm:p-8">

              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#DCFCE7] text-sm font-bold text-[#166534]">
                  01
                </div>

                <h2 className="text-xl font-bold">
                  Information We Collect
                </h2>
              </div>

              <p className="mt-5 text-sm leading-7 text-[#69756D]">
                When you use FoodBridge, we may collect information that you
                voluntarily provide to us, such as your name, email address,
                phone number, organization details, location, and information
                related to food donations or volunteer activities.
              </p>

            </article>


            {/* 02 */}

            <article className="rounded-2xl border border-[#E1EAE3] bg-white p-6 shadow-sm sm:p-8">

              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#DCFCE7] text-sm font-bold text-[#166534]">
                  02
                </div>

                <h2 className="text-xl font-bold">
                  How We Use Your Information
                </h2>
              </div>

              <p className="mt-5 text-sm leading-7 text-[#69756D]">
                We use collected information to operate FoodBridge, connect
                restaurants with NGOs and volunteers, coordinate donations,
                communicate with users, improve our services, and maintain
                platform security.
              </p>

            </article>


            {/* 03 */}

            <article className="rounded-2xl border border-[#E1EAE3] bg-white p-6 shadow-sm sm:p-8">

              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#DCFCE7] text-sm font-bold text-[#166534]">
                  03
                </div>

                <h2 className="text-xl font-bold">
                  Food Donation Information
                </h2>
              </div>

              <p className="mt-5 text-sm leading-7 text-[#69756D]">
                Information submitted about surplus food may be shared with
                relevant FoodBridge partners, NGOs, and volunteers when
                necessary to coordinate a donation, pickup, or delivery.
              </p>

            </article>


            {/* 04 */}

            <article className="rounded-2xl border border-[#E1EAE3] bg-white p-6 shadow-sm sm:p-8">

              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#FEF3C7] text-sm font-bold text-[#B45309]">
                  04
                </div>

                <h2 className="text-xl font-bold">
                  Data Protection
                </h2>
              </div>

              <p className="mt-5 text-sm leading-7 text-[#69756D]">
                We take reasonable measures to protect personal information
                from unauthorized access, misuse, alteration, or disclosure.
                However, no online service can guarantee complete security.
              </p>

            </article>


            {/* 05 */}

            <article className="rounded-2xl border border-[#E1EAE3] bg-white p-6 shadow-sm sm:p-8">

              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#E0F2FE] text-sm font-bold text-[#0369A1]">
                  05
                </div>

                <h2 className="text-xl font-bold">
                  Your Choices
                </h2>
              </div>

              <p className="mt-5 text-sm leading-7 text-[#69756D]">
                You may contact us to ask about the personal information we
                hold about you, request corrections, or raise concerns about
                how your information is being used.
              </p>

            </article>


            {/* 06 */}

            <article className="rounded-2xl border border-[#E1EAE3] bg-white p-6 shadow-sm sm:p-8">

              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#FCE7F3] text-sm font-bold text-[#BE185D]">
                  06
                </div>

                <h2 className="text-xl font-bold">
                  Contact Us
                </h2>
              </div>

              <p className="mt-5 text-sm leading-7 text-[#69756D]">
                If you have questions about this Privacy Policy or how your
                information is handled, please contact the FoodBridge team.
              </p>

              <a
                href="mailto:hello@foodbridge.org"
                className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#166534] hover:underline"
              >
                <Mail size={16} />
                hello@foodbridge.org
              </a>

            </article>

          </div>


          {/* Bottom */}

          <div className="mt-10 rounded-2xl border border-[#D9E8DC] bg-[#EFFAF1] p-6 text-center">
            <Lock
              size={24}
              className="mx-auto text-[#166534]"
            />

            <p className="mt-3 text-sm font-semibold text-[#26352B]">
              We believe trust is the foundation of every connection.
            </p>

            <p className="mt-1 text-xs leading-5 text-[#69756D]">
              FoodBridge is committed to handling user information responsibly.
            </p>
          </div>

        </div>
      </section>

    </main>
  );
}