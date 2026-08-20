import Link from "next/link";
import {
  FileText,
  CheckCircle2,
  ShieldCheck,
  AlertCircle,
  Users,
  Mail,
  ArrowLeft,
} from "lucide-react";

export default function TermsPage() {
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
              <FileText size={28} />
            </div>

            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#16A34A]">
                FoodBridge
              </p>

              <h1 className="mt-2 text-4xl font-bold tracking-tight sm:text-5xl">
                Terms of Service
              </h1>

              <p className="mt-4 max-w-2xl text-sm leading-7 text-[#69756D] sm:text-base">
                These terms describe the rules and responsibilities that apply
                when using the FoodBridge platform.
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
                  Acceptance of Terms
                </h2>
              </div>

              <p className="mt-5 text-sm leading-7 text-[#69756D]">
                By accessing or using FoodBridge, you agree to follow these
                Terms of Service and any applicable laws and regulations. If
                you do not agree with these terms, please do not use the
                platform.
              </p>

            </article>


            {/* 02 */}

            <article className="rounded-2xl border border-[#E1EAE3] bg-white p-6 shadow-sm sm:p-8">

              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#DCFCE7] text-sm font-bold text-[#166534]">
                  02
                </div>

                <h2 className="text-xl font-bold">
                  Using FoodBridge
                </h2>
              </div>

              <p className="mt-5 text-sm leading-7 text-[#69756D]">
                Users agree to provide accurate information and use the
                platform only for legitimate food donation, volunteering,
                community, and partnership activities.
              </p>

            </article>


            {/* 03 */}

            <article className="rounded-2xl border border-[#E1EAE3] bg-white p-6 shadow-sm sm:p-8">

              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#FEF3C7] text-sm font-bold text-[#B45309]">
                  03
                </div>

                <h2 className="text-xl font-bold">
                  Food Donations
                </h2>
              </div>

              <p className="mt-5 text-sm leading-7 text-[#69756D]">
                Food donors are responsible for providing truthful information
                about donated food, including its condition, quantity,
                availability, and pickup details. Donated food should be safe
                and suitable for its intended recipients.
              </p>

            </article>


            {/* 04 */}

            <article className="rounded-2xl border border-[#E1EAE3] bg-white p-6 shadow-sm sm:p-8">

              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#E0F2FE] text-sm font-bold text-[#0369A1]">
                  04
                </div>

                <h2 className="text-xl font-bold">
                  Volunteers & Partners
                </h2>
              </div>

              <p className="mt-5 text-sm leading-7 text-[#69756D]">
                Volunteers and partner organizations are expected to act
                responsibly, communicate clearly, follow agreed pickup or
                delivery arrangements, and treat other FoodBridge users with
                respect.
              </p>

            </article>


            {/* 05 */}

            <article className="rounded-2xl border border-[#E1EAE3] bg-white p-6 shadow-sm sm:p-8">

              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#FCE7F3] text-sm font-bold text-[#BE185D]">
                  05
                </div>

                <h2 className="text-xl font-bold">
                  Prohibited Activities
                </h2>
              </div>

              <p className="mt-5 text-sm leading-7 text-[#69756D]">
                Users must not misuse the platform, submit false information,
                impersonate another person or organization, interfere with the
                platform, or use FoodBridge for unlawful activities.
              </p>

            </article>


            {/* 06 */}

            <article className="rounded-2xl border border-[#E1EAE3] bg-white p-6 shadow-sm sm:p-8">

              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#FEF3C7] text-sm font-bold text-[#B45309]">
                  06
                </div>

                <h2 className="text-xl font-bold">
                  Platform Availability
                </h2>
              </div>

              <p className="mt-5 text-sm leading-7 text-[#69756D]">
                We aim to keep FoodBridge available and reliable, but we do
                not guarantee uninterrupted access. Services may occasionally
                be changed, updated, suspended, or unavailable due to
                maintenance or circumstances beyond our control.
              </p>

            </article>


            {/* 07 */}

            <article className="rounded-2xl border border-[#E1EAE3] bg-white p-6 shadow-sm sm:p-8">

              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#E0F2FE] text-sm font-bold text-[#0369A1]">
                  07
                </div>

                <h2 className="text-xl font-bold">
                  Changes to These Terms
                </h2>
              </div>

              <p className="mt-5 text-sm leading-7 text-[#69756D]">
                FoodBridge may update these Terms of Service from time to time.
                Updated terms will be published on this page with a revised
                effective date.
              </p>

            </article>


            {/* 08 */}

            <article className="rounded-2xl border border-[#E1EAE3] bg-white p-6 shadow-sm sm:p-8">

              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#DCFCE7] text-sm font-bold text-[#166534]">
                  08
                </div>

                <h2 className="text-xl font-bold">
                  Contact Us
                </h2>
              </div>

              <p className="mt-5 text-sm leading-7 text-[#69756D]">
                If you have any questions regarding these Terms of Service,
                please contact the FoodBridge team.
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


          {/* Bottom Notice */}

          <div className="mt-10 rounded-2xl border border-[#D9E8DC] bg-[#EFFAF1] p-6">

            <div className="flex flex-col items-center gap-4 text-center sm:flex-row sm:text-left">

              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#DCFCE7] text-[#166534]">
                <CheckCircle2 size={21} />
              </div>

              <div>
                <p className="text-sm font-bold text-[#26352B]">
                  Use FoodBridge responsibly.
                </p>

                <p className="mt-1 text-xs leading-5 text-[#69756D]">
                  Together, we can make food redistribution safer, simpler,
                  and more impactful.
                </p>
              </div>

            </div>

          </div>

        </div>
      </section>

    </main>
  );
}