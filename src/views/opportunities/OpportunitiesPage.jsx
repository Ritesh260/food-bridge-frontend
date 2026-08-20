"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  ArrowRight,
  CalendarDays,
  Clock3,
  MapPin,
  Users,
  Heart,
  Utensils,
  Truck,
  HandHeart,
  Search,
  Filter,
  ChevronDown,
  Sparkles,
} from "lucide-react";

const opportunities = [
  {
    id: 1,
    title: "Surplus Food Pickup",
    organization: "FoodBridge Community",
    category: "Food Pickup",
    location: "Andheri East, Mumbai",
    date: "Aug 24, 2026",
    time: "6:00 PM – 8:00 PM",
    volunteers: "2 of 4 spots filled",
    spots: 2,
    icon: Truck,
    color: "green",
    description:
      "Help collect surplus meals from a restaurant and deliver them to a nearby NGO.",
  },
  {
    id: 2,
    title: "Community Meal Distribution",
    organization: "FoodBridge NGO Network",
    category: "Food Distribution",
    location: "Kurla, Mumbai",
    date: "Aug 25, 2026",
    time: "11:00 AM – 2:00 PM",
    volunteers: "8 of 12 spots filled",
    spots: 4,
    icon: HandHeart,
    color: "yellow",
    description:
      "Support the distribution of rescued meals to families and communities in need.",
  },
  {
    id: 3,
    title: "Restaurant Food Rescue Drive",
    organization: "FoodBridge Partners",
    category: "Food Pickup",
    location: "Bandra West, Mumbai",
    date: "Aug 26, 2026",
    time: "7:00 PM – 9:00 PM",
    volunteers: "1 of 3 spots filled",
    spots: 2,
    icon: Utensils,
    color: "blue",
    description:
      "Assist with collecting safe surplus food from local restaurants and coordinating delivery.",
  },
  {
    id: 4,
    title: "Weekend Meal Distribution",
    organization: "Community Care Network",
    category: "Food Distribution",
    location: "Sion, Mumbai",
    date: "Aug 29, 2026",
    time: "12:00 PM – 3:00 PM",
    volunteers: "5 of 10 spots filled",
    spots: 5,
    icon: Heart,
    color: "pink",
    description:
      "Join a weekend food distribution drive and help serve rescued meals to the community.",
  },
  {
    id: 5,
    title: "Food Donation Awareness Drive",
    organization: "FoodBridge Volunteers",
    category: "Awareness",
    location: "Powai, Mumbai",
    date: "Aug 30, 2026",
    time: "10:00 AM – 1:00 PM",
    volunteers: "6 of 10 spots filled",
    spots: 4,
    icon: Sparkles,
    color: "purple",
    description:
      "Help spread awareness about responsible food donation and reducing food waste.",
  },
  {
    id: 6,
    title: "NGO Distribution Support",
    organization: "Helping Hands Foundation",
    category: "Food Distribution",
    location: "Goregaon, Mumbai",
    date: "Sep 2, 2026",
    time: "5:00 PM – 7:30 PM",
    volunteers: "3 of 6 spots filled",
    spots: 3,
    icon: Users,
    color: "green",
    description:
      "Support an NGO team with sorting, organizing, and distributing donated food.",
  },
];

const categories = [
  "All Opportunities",
  "Food Pickup",
  "Food Distribution",
  "Awareness",
];

const colorStyles = {
  green: {
    icon: "bg-[#DCFCE7] text-[#166534]",
    badge: "bg-[#ECFDF3] text-[#166534]",
  },
  yellow: {
    icon: "bg-[#FEF3C7] text-[#B45309]",
    badge: "bg-[#FFFBEB] text-[#B45309]",
  },
  blue: {
    icon: "bg-[#E0F2FE] text-[#0369A1]",
    badge: "bg-[#F0F9FF] text-[#0369A1]",
  },
  pink: {
    icon: "bg-[#FCE7F3] text-[#BE185D]",
    badge: "bg-[#FDF2F8] text-[#BE185D]",
  },
  purple: {
    icon: "bg-[#F3E8FF] text-[#7E22CE]",
    badge: "bg-[#FAF5FF] text-[#7E22CE]",
  },
};

export default function OpportunitiesPage() {
  const [activeCategory, setActiveCategory] = useState("All Opportunities");
  const [search, setSearch] = useState("");

  const filteredOpportunities = useMemo(() => {
    return opportunities.filter((item) => {
      const categoryMatch =
        activeCategory === "All Opportunities" ||
        item.category === activeCategory;

      const searchMatch =
        item.title.toLowerCase().includes(search.toLowerCase()) ||
        item.location.toLowerCase().includes(search.toLowerCase()) ||
        item.organization.toLowerCase().includes(search.toLowerCase());

      return categoryMatch && searchMatch;
    });
  }, [activeCategory, search]);

  return (
    <main className="overflow-hidden bg-[#F8FAF8]">

      {/* =====================================================
          HERO
      ===================================================== */}

      <section className="relative overflow-hidden border-b border-[#E3ECE5] bg-white">

        <div className="pointer-events-none absolute -right-40 -top-40 h-[430px] w-[430px] rounded-full bg-[#DCFCE7]/60 blur-3xl" />

        <div className="pointer-events-none absolute -bottom-40 -left-40 h-[380px] w-[380px] rounded-full bg-[#FEF3C7]/40 blur-3xl" />

        <div className="relative mx-auto max-w-[1280px] px-4 py-16 sm:px-6 md:py-20 lg:px-8 lg:py-24">

          <div className="mx-auto max-w-[760px] text-center">

            <div className="inline-flex items-center gap-2 rounded-full border border-[#BBE7C5] bg-[#F7FCF8] px-3.5 py-2">

              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#DCFCE7] text-[#166534]">
                <Heart size={13} fill="currentColor" />
              </span>

              <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#166534]">
                Make A Difference
              </span>

            </div>

            <h1 className="mt-6 text-[40px] font-bold leading-[1.08] tracking-[-0.045em] text-[#17221B] sm:text-[52px] md:text-[58px]">
              Find an opportunity to
              <br />
              <span className="text-[#166534]">make an impact.</span>
            </h1>

            <p className="mx-auto mt-5 max-w-[650px] text-[15px] leading-7 text-[#657168] sm:text-[16px]">
              Discover food rescue drives, pickup missions, distribution
              activities, and community events where your time can help turn
              surplus food into support.
            </p>

          </div>

        </div>
      </section>


      {/* =====================================================
          SEARCH + FILTERS
      ===================================================== */}

      <section className="border-b border-[#E4ECE5] bg-white">

        <div className="mx-auto max-w-[1280px] px-4 py-5 sm:px-6 lg:px-8">

          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">

            {/* Search */}

            <div className="relative w-full lg:max-w-[360px]">

              <Search
                size={18}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-[#8A968E]"
              />

              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search opportunities..."
                className="h-12 w-full rounded-xl border border-[#DCE5DE] bg-[#F9FBF9] pl-11 pr-4 text-[13px] text-[#26352B] outline-none transition-all placeholder:text-[#9AA59E] focus:border-[#8FBD98] focus:bg-white focus:ring-4 focus:ring-[#DCFCE7]/50"
              />

            </div>


            {/* Category */}

            <div className="flex gap-2 overflow-x-auto pb-1 lg:pb-0">

              {categories.map((category) => (

                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`whitespace-nowrap rounded-xl px-4 py-2.5 text-[12px] font-semibold transition-all duration-200 ${
                    activeCategory === category
                      ? "bg-[#166534] text-white shadow-sm"
                      : "border border-[#DCE5DE] bg-white text-[#5D6961] hover:border-[#AFCDB5] hover:bg-[#F7FBF7]"
                  }`}
                >
                  {category}
                </button>

              ))}

            </div>

          </div>

        </div>
      </section>


      {/* =====================================================
          OPPORTUNITIES
      ===================================================== */}

      <section className="px-4 py-16 sm:px-6 md:py-20 lg:px-8">

        <div className="mx-auto max-w-[1280px]">

          {/* Heading */}

          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">

            <div>

              <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#166534]">
                Volunteer Opportunities
              </span>

              <h2 className="mt-2 text-[28px] font-bold tracking-[-0.035em] text-[#17221B] sm:text-[34px]">
                Ways you can help
              </h2>

              <p className="mt-2 max-w-[600px] text-[13px] leading-6 text-[#69756D]">
                Choose an opportunity that fits your time, location, and
                interests.
              </p>

            </div>

            <div className="flex items-center gap-2 text-[12px] font-medium text-[#7A857D]">
              <Filter size={15} />
              {filteredOpportunities.length} opportunities found
            </div>

          </div>


          {/* Cards */}

          {filteredOpportunities.length > 0 ? (

            <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">

              {filteredOpportunities.map((item) => {

                const Icon = item.icon;
                const styles = colorStyles[item.color];

                return (

                  <article
                    key={item.id}
                    className="group flex flex-col rounded-[24px] border border-[#E0E9E2] bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#C5DCC9] hover:shadow-[0_18px_45px_rgba(20,50,28,0.08)]"
                  >

                    {/* Card Top */}

                    <div className="flex items-start justify-between gap-4">

                      <div
                        className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl ${styles.icon}`}
                      >
                        <Icon size={23} strokeWidth={1.8} />
                      </div>

                      <span
                        className={`rounded-full px-3 py-1.5 text-[10px] font-bold ${styles.badge}`}
                      >
                        {item.category}
                      </span>

                    </div>


                    {/* Content */}

                    <div className="mt-6">

                      <h3 className="text-[19px] font-bold tracking-tight text-[#17221B]">
                        {item.title}
                      </h3>

                      <p className="mt-1 text-[11px] font-semibold text-[#166534]">
                        {item.organization}
                      </p>

                      <p className="mt-4 text-[13px] leading-6 text-[#69756D]">
                        {item.description}
                      </p>

                    </div>


                    {/* Details */}

                    <div className="mt-6 space-y-3 border-t border-[#EDF1ED] pt-5">

                      <div className="flex items-center gap-2.5 text-[12px] text-[#66736A]">

                        <MapPin
                          size={15}
                          className="shrink-0 text-[#166534]"
                        />

                        <span>{item.location}</span>

                      </div>

                      <div className="flex items-center gap-2.5 text-[12px] text-[#66736A]">

                        <CalendarDays
                          size={15}
                          className="shrink-0 text-[#166534]"
                        />

                        <span>{item.date}</span>

                      </div>

                      <div className="flex items-center gap-2.5 text-[12px] text-[#66736A]">

                        <Clock3
                          size={15}
                          className="shrink-0 text-[#166534]"
                        />

                        <span>{item.time}</span>

                      </div>

                    </div>


                    {/* Volunteer Progress */}

                    <div className="mt-5">

                      <div className="flex items-center justify-between">

                        <div className="flex items-center gap-2 text-[11px] font-medium text-[#69756D]">

                          <Users size={14} />

                          {item.volunteers}

                        </div>

                        <span className="text-[11px] font-bold text-[#166534]">
                          {item.spots} spots left
                        </span>

                      </div>

                      <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-[#E8EEE9]">

                        <div
                          className="h-full rounded-full bg-[#22C55E]"
                          style={{
                            width: `${100 - (item.spots / 12) * 100}%`,
                          }}
                        />

                      </div>

                    </div>


                    {/* CTA */}

                    <Link
                      href="/volunteer"
                      className="group/btn mt-6 inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-[#166534] text-[12px] font-semibold text-white transition-all duration-200 hover:bg-[#14532D]"
                    >
                      Join This Opportunity

                      <ArrowRight
                        size={15}
                        className="transition-transform duration-200 group-hover/btn:translate-x-1"
                      />

                    </Link>

                  </article>

                );
              })}

            </div>

          ) : (

            /* Empty State */

            <div className="mt-10 rounded-[24px] border border-dashed border-[#C9D8CC] bg-white px-6 py-16 text-center">

              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#DCFCE7] text-[#166534]">
                <Search size={25} />
              </div>

              <h3 className="mt-5 text-[19px] font-bold text-[#17221B]">
                No opportunities found
              </h3>

              <p className="mx-auto mt-2 max-w-[420px] text-[13px] leading-6 text-[#69756D]">
                Try changing your search or selecting another opportunity
                category.
              </p>

              <button
                type="button"
                onClick={() => {
                  setSearch("");
                  setActiveCategory("All Opportunities");
                }}
                className="mt-5 rounded-xl bg-[#166534] px-5 py-2.5 text-[12px] font-semibold text-white transition hover:bg-[#14532D]"
              >
                Clear Filters
              </button>

            </div>

          )}

        </div>
      </section>


      {/* =====================================================
          HOW VOLUNTEERING WORKS
      ===================================================== */}

      <section className="border-y border-[#E4ECE5] bg-white px-4 py-20 sm:px-6 md:py-24 lg:px-8">

        <div className="mx-auto max-w-[1100px]">

          <div className="mx-auto max-w-[650px] text-center">

            <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#166534]">
              Simple Process
            </span>

            <h2 className="mt-3 text-[30px] font-bold tracking-[-0.035em] text-[#17221B] sm:text-[38px]">
              Volunteering made simple.
            </h2>

            <p className="mt-4 text-[14px] leading-7 text-[#69756D]">
              Find an opportunity, show up, and help move food where it is
              needed most.
            </p>

          </div>


          <div className="mt-14 grid grid-cols-1 gap-8 sm:grid-cols-3">

            {/* Step 1 */}

            <div className="text-center">

              <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-[24px] bg-[#DCFCE7] text-[#166534]">
                <Search size={28} />
              </div>

              <div className="mt-5">

                <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#16A34A]">
                  Step 01
                </span>

                <h3 className="mt-2 text-[18px] font-bold text-[#17221B]">
                  Find an Opportunity
                </h3>

                <p className="mt-2 text-[13px] leading-6 text-[#69756D]">
                  Browse available food rescue and community activities.
                </p>

              </div>

            </div>


            {/* Step 2 */}

            <div className="text-center">

              <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-[24px] bg-[#FEF3C7] text-[#B45309]">
                <CalendarDays size={28} />
              </div>

              <div className="mt-5">

                <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#B45309]">
                  Step 02
                </span>

                <h3 className="mt-2 text-[18px] font-bold text-[#17221B]">
                  Register & Show Up
                </h3>

                <p className="mt-2 text-[13px] leading-6 text-[#69756D]">
                  Pick a time that works for you and confirm your participation.
                </p>

              </div>

            </div>


            {/* Step 3 */}

            <div className="text-center">

              <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-[24px] bg-[#E0F2FE] text-[#0369A1]">
                <HandHeart size={28} />
              </div>

              <div className="mt-5">

                <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#0369A1]">
                  Step 03
                </span>

                <h3 className="mt-2 text-[18px] font-bold text-[#17221B]">
                  Make An Impact
                </h3>

                <p className="mt-2 text-[13px] leading-6 text-[#69756D]">
                  Help rescue food and support people in your community.
                </p>

              </div>

            </div>

          </div>

        </div>
      </section>


      {/* =====================================================
          CTA
      ===================================================== */}

      <section className="bg-[#F8FAF8] px-4 py-20 sm:px-6 md:py-24 lg:px-8">

        <div className="mx-auto max-w-[850px] text-center">

          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#DCFCE7] text-[#166534]">
            <HandHeart size={27} />
          </div>

          <h2 className="mt-6 text-[31px] font-bold tracking-[-0.035em] text-[#17221B] sm:text-[40px]">
            Your time can become someone&apos;s meal.
          </h2>

          <p className="mx-auto mt-4 max-w-[600px] text-[14px] leading-7 text-[#69756D]">
            Join FoodBridge volunteers and help build a community where good
            food reaches people instead of going to waste.
          </p>

          <Link
            href="/volunteer"
            className="group mt-8 inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#166534] px-7 text-[14px] font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#14532D] hover:shadow-md"
          >
            Become a Volunteer

            <ArrowRight
              size={17}
              className="transition-transform duration-200 group-hover:translate-x-1"
            />
          </Link>

        </div>

      </section>

    </main>
  );
}