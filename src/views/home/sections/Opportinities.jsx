"use client"
import {
  ArrowRight,
  Heart,
  Utensils,
  Users,
  Leaf,
  HandHeart,
} from "lucide-react";
import SectionTitle from "@/components/SectionTitle";
import Link from "next/link";
export default function Opportunities() {
    return (
        <>
        {/* =====================================================
    FEATURED OPPORTUNITIES
===================================================== */}

<section className="bg-[#F8FAF8] px-4 py-20 sm:px-6 md:py-24 lg:px-8">
  <div className="mx-auto max-w-[1280px]">

    {/* Section Header */}

    <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">

      <SectionTitle
        eyebrow="Volunteer Opportunities"
        title="Find a way to make a difference."
        description="Join meaningful activities in your community and help us move food from surplus to people who need it."
        align="left"
      />

      <Link
        href="/opportunities"
        className="group inline-flex shrink-0 items-center gap-2 text-[13px] font-bold text-[#166534] transition-all duration-200 hover:gap-3"
      >
        View All Opportunities
        <ArrowRight
          size={17}
          className="transition-transform duration-200 group-hover:translate-x-0.5"
        />
      </Link>

    </div>


    {/* Opportunity Cards */}

    <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">

      {/* =================================================
          OPPORTUNITY 01
      ================================================== */}

      <div className="group overflow-hidden rounded-[24px] border border-[#E1EAE3] bg-white transition-all duration-300 hover:-translate-y-1 hover:border-[#C7DCCB] hover:shadow-[0_18px_45px_rgba(20,50,28,0.08)]">

        {/* Visual */}

        <div className="relative h-[190px] overflow-hidden bg-[#DCFCE7]">

          <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-[#BBF7D0]" />

          <div className="absolute -bottom-16 -left-10 h-44 w-44 rounded-full bg-[#86EFAC]/40" />

          <div className="absolute inset-0 flex items-center justify-center">

            <div className="flex h-24 w-24 items-center justify-center rounded-[28px] bg-white/80 text-[#166534] shadow-[0_15px_30px_rgba(22,101,52,0.10)] backdrop-blur-sm">
              <HandHeart size={42} strokeWidth={1.5} />
            </div>

          </div>

          <span className="absolute left-4 top-4 rounded-full bg-white px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.08em] text-[#166534] shadow-sm">
            Food Distribution
          </span>

        </div>


        {/* Content */}

        <div className="p-6">

          <div className="flex items-center gap-2 text-[11px] font-medium text-[#7A857D]">
            <span>📍</span>
            <span>Andheri East, Mumbai</span>
          </div>

          <h3 className="mt-3 text-[19px] font-bold tracking-tight text-[#17221B]">
            Community Food Distribution
          </h3>

          <p className="mt-2 line-clamp-2 text-[13px] leading-6 text-[#69756D]">
            Help distribute freshly rescued meals to local communities and
            families in need.
          </p>


          {/* Details */}

          <div className="mt-5 flex items-center justify-between border-t border-[#EDF1EE] pt-4">

            <div>
              <p className="text-[10px] font-medium uppercase tracking-[0.08em] text-[#9AA69E]">
                Volunteers Needed
              </p>

              <p className="mt-1 text-[13px] font-bold text-[#26352B]">
                8 Volunteers
              </p>
            </div>

            <Link
              href="/opportunities"
              className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F0FDF4] text-[#166534] transition-all duration-200 group-hover:bg-[#166534] group-hover:text-white"
              aria-label="View opportunity"
            >
              <ArrowRight size={17} />
            </Link>

          </div>

        </div>

      </div>


      {/* =================================================
          OPPORTUNITY 02
      ================================================== */}

      <div className="group overflow-hidden rounded-[24px] border border-[#E1EAE3] bg-white transition-all duration-300 hover:-translate-y-1 hover:border-[#C7DCCB] hover:shadow-[0_18px_45px_rgba(20,50,28,0.08)]">

        <div className="relative h-[190px] overflow-hidden bg-[#E0F2FE]">

          <div className="absolute -left-12 -top-12 h-44 w-44 rounded-full bg-[#BAE6FD]" />

          <div className="absolute -bottom-16 -right-10 h-44 w-44 rounded-full bg-[#7DD3FC]/40" />

          <div className="absolute inset-0 flex items-center justify-center">

            <div className="flex h-24 w-24 items-center justify-center rounded-[28px] bg-white/80 text-[#0369A1] shadow-[0_15px_30px_rgba(3,105,161,0.10)] backdrop-blur-sm">
              <Users size={42} strokeWidth={1.5} />
            </div>

          </div>

          <span className="absolute left-4 top-4 rounded-full bg-white px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.08em] text-[#0369A1] shadow-sm">
            Pickup & Delivery
          </span>

        </div>


        <div className="p-6">

          <div className="flex items-center gap-2 text-[11px] font-medium text-[#7A857D]">
            <span>📍</span>
            <span>Bandra West, Mumbai</span>
          </div>

          <h3 className="mt-3 text-[19px] font-bold tracking-tight text-[#17221B]">
            Food Pickup Volunteer
          </h3>

          <p className="mt-2 line-clamp-2 text-[13px] leading-6 text-[#69756D]">
            Pick up surplus meals from a partner restaurant and safely
            deliver them to a nearby NGO.
          </p>


          <div className="mt-5 flex items-center justify-between border-t border-[#EDF1EE] pt-4">

            <div>
              <p className="text-[10px] font-medium uppercase tracking-[0.08em] text-[#9AA69E]">
                Volunteers Needed
              </p>

              <p className="mt-1 text-[13px] font-bold text-[#26352B]">
                4 Volunteers
              </p>
            </div>

            <Link
              href="/opportunities"
              className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EFF8FE] text-[#0369A1] transition-all duration-200 group-hover:bg-[#0369A1] group-hover:text-white"
              aria-label="View opportunity"
            >
              <ArrowRight size={17} />
            </Link>

          </div>

        </div>

      </div>


      {/* =================================================
          OPPORTUNITY 03
      ================================================== */}

      <div className="group overflow-hidden rounded-[24px] border border-[#E1EAE3] bg-white transition-all duration-300 hover:-translate-y-1 hover:border-[#C7DCCB] hover:shadow-[0_18px_45px_rgba(20,50,28,0.08)]">

        <div className="relative h-[190px] overflow-hidden bg-[#FEF3C7]">

          <div className="absolute -right-12 -bottom-12 h-44 w-44 rounded-full bg-[#FDE68A]" />

          <div className="absolute -left-10 -top-10 h-40 w-40 rounded-full bg-[#FCD34D]/30" />

          <div className="absolute inset-0 flex items-center justify-center">

            <div className="flex h-24 w-24 items-center justify-center rounded-[28px] bg-white/80 text-[#B45309] shadow-[0_15px_30px_rgba(180,83,9,0.10)] backdrop-blur-sm">
              <Leaf size={42} strokeWidth={1.5} />
            </div>

          </div>

          <span className="absolute left-4 top-4 rounded-full bg-white px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.08em] text-[#B45309] shadow-sm">
            Community Support
          </span>

        </div>


        <div className="p-6">

          <div className="flex items-center gap-2 text-[11px] font-medium text-[#7A857D]">
            <span>📍</span>
            <span>Powai, Mumbai</span>
          </div>

          <h3 className="mt-3 text-[19px] font-bold tracking-tight text-[#17221B]">
            Community Outreach
          </h3>

          <p className="mt-2 line-clamp-2 text-[13px] leading-6 text-[#69756D]">
            Support our local outreach team and help connect rescued food
            with people and community centers.
          </p>


          <div className="mt-5 flex items-center justify-between border-t border-[#EDF1EE] pt-4">

            <div>
              <p className="text-[10px] font-medium uppercase tracking-[0.08em] text-[#9AA69E]">
                Volunteers Needed
              </p>

              <p className="mt-1 text-[13px] font-bold text-[#26352B]">
                6 Volunteers
              </p>
            </div>

            <Link
              href="/opportunities"
              className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FFFBEB] text-[#B45309] transition-all duration-200 group-hover:bg-[#B45309] group-hover:text-white"
              aria-label="View opportunity"
            >
              <ArrowRight size={17} />
            </Link>

          </div>

        </div>

      </div>

    </div>

  </div>
</section>
        </>
    )
}