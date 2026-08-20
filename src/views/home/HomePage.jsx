import Link from "next/link";
import {
  ArrowRight,
  Heart,
  Utensils,
  Users,
  Leaf,
  HandHeart,
} from "lucide-react";

import SectionTitle from "@/components/SectionTitle";

import Opportinities from "@/views/home/sections/Opportinities";
import Testimonials from "@/views/home/sections/Testimonials";
import FinalCTA from "@/views/home/sections/FinalCTA";

export default function HomePage() {
  return (
    <main className="overflow-hidden bg-[#F8FAF8]">

      {/* =====================================================
          HERO SECTION
      ===================================================== */}

      <section className="relative">
        <div className="pointer-events-none absolute -right-40 -top-40 h-[420px] w-[420px] rounded-full bg-[#DCFCE7]/60 blur-3xl" />

        <div className="pointer-events-none absolute -bottom-40 -left-40 h-[380px] w-[380px] rounded-full bg-[#FEF3C7]/50 blur-3xl" />

        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">

          <div className="grid min-h-[650px] items-center gap-12 py-14 md:py-20 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:py-24">

            {/* LEFT CONTENT */}

            <div className="relative z-10">

              <div className="inline-flex items-center gap-2 rounded-full border border-[#BBE7C5] bg-white px-3.5 py-2 shadow-sm">

                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#DCFCE7] text-[#166534]">
                  <Heart size={13} fill="currentColor" />
                </span>

                <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#166534]">
                  Food should never go to waste
                </span>

              </div>

              <h1 className="mt-6 max-w-[700px] text-[42px] font-bold leading-[1.08] tracking-[-0.045em] text-[#17221B] sm:text-[52px] md:text-[60px] lg:text-[64px]">
                Good Food.
                <br />
                <span className="text-[#166534]">
                  Better Purpose.
                </span>
              </h1>

              <p className="mt-6 max-w-[590px] text-[16px] leading-7 text-[#5D6961] sm:text-[17px]">
                FoodBridge helps restaurants, hotels, and businesses give
                their surplus food a second purpose by connecting it with
                NGOs, volunteers, and people who need it most.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">

                <Link
                  href="/volunteer"
                  className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#166534] px-6 text-[14px] font-semibold text-white shadow-[0_8px_20px_rgba(22,101,52,0.16)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#14532D] hover:shadow-[0_12px_25px_rgba(22,101,52,0.22)]"
                >
                  Become a Volunteer

                  <ArrowRight
                    size={17}
                    className="transition-transform duration-200 group-hover:translate-x-1"
                  />
                </Link>

                <Link
                  href="/opportunities"
                  className="inline-flex min-h-12 items-center justify-center rounded-xl border border-[#D5E0D7] bg-white px-6 text-[14px] font-semibold text-[#26352B] shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[#A9C9AE] hover:bg-[#F7FBF7]"
                >
                  Explore Opportunities
                </Link>

              </div>

              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">

                <div className="flex items-center gap-2">

                  <div className="flex -space-x-2">
                    <div className="h-7 w-7 rounded-full border-2 border-[#F8FAF8] bg-[#BBF7D0]" />
                    <div className="h-7 w-7 rounded-full border-2 border-[#F8FAF8] bg-[#86EFAC]" />
                    <div className="h-7 w-7 rounded-full border-2 border-[#F8FAF8] bg-[#4ADE80]" />

                    <div className="flex h-7 w-7 items-center justify-center rounded-full border-2 border-[#F8FAF8] bg-[#166534] text-[9px] font-bold text-white">
                      +
                    </div>
                  </div>

                  <span className="text-[12px] font-medium text-[#69756D]">
                    People making a difference
                  </span>

                </div>

                <div className="hidden h-5 w-px bg-[#D8E2DA] sm:block" />

                <div className="flex items-center gap-1.5">

                  <Heart
                    size={14}
                    className="text-[#16A34A]"
                    fill="currentColor"
                  />

                  <span className="text-[12px] font-semibold text-[#536158]">
                    Every meal matters
                  </span>

                </div>

              </div>

            </div>


            {/* RIGHT VISUAL */}

            <div className="relative mx-auto w-full max-w-[540px] lg:max-w-none">

              <div className="relative overflow-hidden rounded-[30px] bg-[#DDF3E2] p-3 shadow-[0_25px_70px_rgba(22,101,52,0.12)]">

                <div className="relative aspect-[4/4.1] overflow-hidden rounded-[24px] bg-gradient-to-br from-[#EAF8ED] via-[#D6F0DC] to-[#BFE3C7]">

                  <div className="absolute -right-16 -top-16 h-52 w-52 rounded-full bg-white/30" />

                  <div className="absolute -bottom-20 -left-16 h-60 w-60 rounded-full bg-[#86C995]/20" />

                  <div className="absolute inset-0 flex items-center justify-center">

                    <div className="relative">

                      <div className="flex h-48 w-48 items-center justify-center rounded-full border-[10px] border-white/80 bg-white/60 shadow-[0_25px_50px_rgba(22,101,52,0.12)] backdrop-blur-sm sm:h-56 sm:w-56">

                        <div className="flex h-32 w-32 items-center justify-center rounded-full bg-[#F4E5C1] shadow-inner sm:h-38 sm:w-38">

                          <Utensils
                            size={62}
                            strokeWidth={1.4}
                            className="text-[#166534]"
                          />

                        </div>

                      </div>

                      <div className="absolute -right-7 top-2 flex h-14 w-14 rotate-12 items-center justify-center rounded-2xl bg-white shadow-lg">

                        <Leaf
                          size={25}
                          className="text-[#16A34A]"
                          fill="currentColor"
                        />

                      </div>

                      <div className="absolute -bottom-5 -left-7 flex h-14 w-14 -rotate-12 items-center justify-center rounded-2xl bg-[#166534] text-white shadow-lg">

                        <Heart
                          size={24}
                          fill="currentColor"
                        />

                      </div>

                    </div>

                  </div>

                  <div className="absolute left-5 top-5 rounded-xl border border-white/60 bg-white/85 px-3.5 py-2.5 shadow-sm backdrop-blur-md">

                    <div className="flex items-center gap-2">

                      <span className="h-2 w-2 rounded-full bg-[#22C55E]" />

                      <span className="text-[11px] font-bold text-[#31503A]">
                        Food rescued today
                      </span>

                    </div>

                  </div>

                </div>

              </div>


              {/* MEALS CARD */}

              <div className="absolute -bottom-5 -left-2 rounded-2xl border border-white bg-white p-4 shadow-[0_15px_35px_rgba(20,50,28,0.12)] sm:-left-7 sm:p-5">

                <div className="flex items-center gap-3">

                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#DCFCE7] text-[#166534]">
                    <HandHeart size={21} />
                  </div>

                  <div>
                    <p className="text-[20px] font-bold leading-none text-[#17221B]">
                      12.5K+
                    </p>

                    <p className="mt-1 text-[10px] font-medium text-[#7A857D]">
                      Meals rescued
                    </p>
                  </div>

                </div>

              </div>


              {/* VOLUNTEERS CARD */}

              <div className="absolute -right-2 top-10 rounded-2xl border border-white bg-white p-3.5 shadow-[0_15px_35px_rgba(20,50,28,0.12)] sm:-right-5">

                <div className="flex items-center gap-2.5">

                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#FEF3C7] text-[#B45309]">
                    <Users size={17} />
                  </div>

                  <div>
                    <p className="text-[13px] font-bold text-[#17221B]">
                      850+
                    </p>

                    <p className="text-[9px] text-[#7A857D]">
                      Volunteers
                    </p>
                  </div>

                </div>

              </div>

            </div>

          </div>

        </div>
      </section>


      {/* =====================================================
          IMPACT STATS
      ===================================================== */}

      <section className="border-y border-[#E4ECE5] bg-white">

        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">

          <div className="grid grid-cols-2 divide-x divide-[#E6ECE7] md:grid-cols-4">

            <div className="flex items-center gap-3 px-4 py-6 sm:px-6 md:py-7">

              <div className="hidden h-10 w-10 items-center justify-center rounded-xl bg-[#DCFCE7] text-[#166534] sm:flex">
                <Utensils size={19} />
              </div>

              <div>
                <p className="text-[20px] font-bold tracking-tight text-[#17221B] sm:text-[23px]">
                  12.5K+
                </p>

                <p className="mt-0.5 text-[10px] font-medium text-[#7A857D] sm:text-[11px]">
                  Meals Rescued
                </p>
              </div>

            </div>

            <div className="flex items-center gap-3 px-4 py-6 sm:px-6 md:py-7">

              <div className="hidden h-10 w-10 items-center justify-center rounded-xl bg-[#DCFCE7] text-[#166534] sm:flex">
                <Users size={19} />
              </div>

              <div>
                <p className="text-[20px] font-bold tracking-tight text-[#17221B] sm:text-[23px]">
                  850+
                </p>

                <p className="mt-0.5 text-[10px] font-medium text-[#7A857D] sm:text-[11px]">
                  Active Volunteers
                </p>
              </div>

            </div>

            <div className="flex items-center gap-3 px-4 py-6 sm:px-6 md:py-7">

              <div className="hidden h-10 w-10 items-center justify-center rounded-xl bg-[#FEF3C7] text-[#B45309] sm:flex">
                <Heart size={19} />
              </div>

              <div>
                <p className="text-[20px] font-bold tracking-tight text-[#17221B] sm:text-[23px]">
                  120+
                </p>

                <p className="mt-0.5 text-[10px] font-medium text-[#7A857D] sm:text-[11px]">
                  Food Partners
                </p>
              </div>

            </div>

            <div className="flex items-center gap-3 px-4 py-6 sm:px-6 md:py-7">

              <div className="hidden h-10 w-10 items-center justify-center rounded-xl bg-[#DCFCE7] text-[#166534] sm:flex">
                <Leaf size={19} />
              </div>

              <div>
                <p className="text-[20px] font-bold tracking-tight text-[#17221B] sm:text-[23px]">
                  45+
                </p>

                <p className="mt-0.5 text-[10px] font-medium text-[#7A857D] sm:text-[11px]">
                  NGO Partners
                </p>
              </div>

            </div>

          </div>

        </div>

      </section>


      {/* =====================================================
          HOW FOODBRIDGE WORKS
      ===================================================== */}

      <section className="bg-[#F8FAF8] px-4 py-20 sm:px-6 md:py-24 lg:px-8">

        <div className="mx-auto max-w-[1280px]">

          <SectionTitle
            eyebrow="How FoodBridge Works"
            title="From surplus food to someone who needs it."
            description="We make food donation simple, transparent, and meaningful by connecting food businesses with NGOs and volunteers."
          />

          <div className="relative mt-14 md:mt-16">

            <div className="absolute left-[12%] right-[12%] top-[47px] hidden h-px bg-[#CDE3D1] lg:block" />

            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">

              {/* STEP 01 */}

              <div className="group relative">

                <div className="relative z-10 mx-auto flex h-24 w-24 items-center justify-center rounded-[28px] border-8 border-[#F8FAF8] bg-[#DCFCE7] text-[#166534] shadow-[0_10px_30px_rgba(22,101,52,0.08)] transition-all duration-300 group-hover:-translate-y-1">

                  <Utensils size={32} strokeWidth={1.8} />

                  <span className="absolute -right-2 -top-2 flex h-7 w-7 items-center justify-center rounded-full bg-[#166534] text-[10px] font-bold text-white">
                    01
                  </span>

                </div>

                <div className="mt-6 text-center">

                  <h3 className="text-[18px] font-bold tracking-tight text-[#17221B]">
                    Donate Surplus Food
                  </h3>

                  <p className="mx-auto mt-3 max-w-[260px] text-[13px] leading-6 text-[#69756D]">
                    Restaurants, hotels, and businesses can quickly share
                    details about their safe, surplus food.
                  </p>

                </div>

              </div>


              {/* STEP 02 */}

              <div className="group relative">

                <div className="relative z-10 mx-auto flex h-24 w-24 items-center justify-center rounded-[28px] border-8 border-[#F8FAF8] bg-[#FEF3C7] text-[#B45309] shadow-[0_10px_30px_rgba(180,83,9,0.07)] transition-all duration-300 group-hover:-translate-y-1">

                  <HandHeart size={32} strokeWidth={1.8} />

                  <span className="absolute -right-2 -top-2 flex h-7 w-7 items-center justify-center rounded-full bg-[#B45309] text-[10px] font-bold text-white">
                    02
                  </span>

                </div>

                <div className="mt-6 text-center">

                  <h3 className="text-[18px] font-bold tracking-tight text-[#17221B]">
                    We Verify & Match
                  </h3>

                  <p className="mx-auto mt-3 max-w-[260px] text-[13px] leading-6 text-[#69756D]">
                    FoodBridge reviews the donation and connects it with a
                    nearby NGO that can put it to good use.
                  </p>

                </div>

              </div>


              {/* STEP 03 */}

              <div className="group relative">

                <div className="relative z-10 mx-auto flex h-24 w-24 items-center justify-center rounded-[28px] border-8 border-[#F8FAF8] bg-[#E0F2FE] text-[#0369A1] shadow-[0_10px_30px_rgba(3,105,161,0.07)] transition-all duration-300 group-hover:-translate-y-1">

                  <Users size={32} strokeWidth={1.8} />

                  <span className="absolute -right-2 -top-2 flex h-7 w-7 items-center justify-center rounded-full bg-[#0369A1] text-[10px] font-bold text-white">
                    03
                  </span>

                </div>

                <div className="mt-6 text-center">

                  <h3 className="text-[18px] font-bold tracking-tight text-[#17221B]">
                    A Volunteer Collects
                  </h3>

                  <p className="mx-auto mt-3 max-w-[260px] text-[13px] leading-6 text-[#69756D]">
                    A nearby FoodBridge volunteer picks up the food and
                    safely transports it to the assigned NGO.
                  </p>

                </div>

              </div>


              {/* STEP 04 */}

              <div className="group relative">

                <div className="relative z-10 mx-auto flex h-24 w-24 items-center justify-center rounded-[28px] border-8 border-[#F8FAF8] bg-[#FCE7F3] text-[#BE185D] shadow-[0_10px_30px_rgba(190,24,93,0.07)] transition-all duration-300 group-hover:-translate-y-1">

                  <Heart
                    size={32}
                    strokeWidth={1.8}
                    fill="currentColor"
                  />

                  <span className="absolute -right-2 -top-2 flex h-7 w-7 items-center justify-center rounded-full bg-[#BE185D] text-[10px] font-bold text-white">
                    04
                  </span>

                </div>

                <div className="mt-6 text-center">

                  <h3 className="text-[18px] font-bold tracking-tight text-[#17221B]">
                    Food Reaches People
                  </h3>

                  <p className="mx-auto mt-3 max-w-[260px] text-[13px] leading-6 text-[#69756D]">
                    NGOs distribute the rescued food to communities and
                    people who need it most.
                  </p>

                </div>

              </div>

            </div>

            <div className="mx-auto mt-14 max-w-[850px] rounded-2xl border border-[#D9E8DC] bg-white px-5 py-5 shadow-[0_8px_30px_rgba(20,50,28,0.05)] sm:px-7">

              <div className="flex flex-col items-center gap-3 text-center sm:flex-row sm:text-left">

                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#DCFCE7] text-[#166534]">

                  <Heart
                    size={21}
                    fill="currentColor"
                  />

                </div>

                <div className="flex-1">

                  <p className="text-[13px] font-bold text-[#26352B]">
                    One simple connection. A real-world impact.
                  </p>

                  <p className="mt-1 text-[12px] leading-5 text-[#7A857D]">
                    Every successful donation helps reduce food waste while
                    putting a meal closer to someone who needs it.
                  </p>

                </div>

              </div>

            </div>

          </div>

        </div>

      </section>


      {/* =====================================================
          OPPORTUNITIES
      ===================================================== */}

      <Opportinities />


      {/* =====================================================
          TESTIMONIALS
      ===================================================== */}

      <Testimonials />


      {/* =====================================================
          FINAL CTA
      ===================================================== */}

      <FinalCTA />

    </main>
  );
}