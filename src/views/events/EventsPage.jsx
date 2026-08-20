import Link from "next/link";
import {
  ArrowRight,
  CalendarDays,
  MapPin,
  Users,
  Clock,
  Heart,
  Utensils,
} from "lucide-react";

const events = [
  {
    id: 1,
    title: "Community Meal Drive",
    date: "24",
    month: "AUG",
    day: "Sunday",
    time: "10:00 AM – 2:00 PM",
    location: "Andheri East, Mumbai",
    category: "Food Distribution",
    description:
      "Join us as we distribute rescued meals to local communities and families who need support.",
    attendees: "120+",
  },
  {
    id: 2,
    title: "Food Rescue & Awareness Drive",
    date: "31",
    month: "AUG",
    day: "Sunday",
    time: "9:00 AM – 1:00 PM",
    location: "Bandra, Mumbai",
    category: "Awareness",
    description:
      "Help us spread awareness about food waste while collecting and redirecting surplus food.",
    attendees: "80+",
  },
  {
    id: 3,
    title: "Volunteer Connect Meet",
    date: "07",
    month: "SEP",
    day: "Sunday",
    time: "11:00 AM – 1:30 PM",
    location: "Powai, Mumbai",
    category: "Volunteer",
    description:
      "Meet fellow FoodBridge volunteers, learn how the platform works, and discover new ways to contribute.",
    attendees: "60+",
  },
];

export default function EventsPage() {
  return (
    <main className="overflow-hidden bg-[#F8FAF8]">

      {/* =====================================================
          HERO
      ===================================================== */}

      <section className="relative border-b border-[#E3ECE5] bg-white">

        <div className="pointer-events-none absolute -right-32 -top-32 h-[360px] w-[360px] rounded-full bg-[#DCFCE7]/70 blur-3xl" />

        <div className="pointer-events-none absolute -bottom-40 -left-32 h-[320px] w-[320px] rounded-full bg-[#FEF3C7]/40 blur-3xl" />

        <div className="relative mx-auto max-w-[1280px] px-4 py-16 sm:px-6 md:py-20 lg:px-8 lg:py-24">

          <div className="max-w-[760px]">

            {/* Eyebrow */}

            <div className="inline-flex items-center gap-2 rounded-full border border-[#BBE7C5] bg-[#F5FBF6] px-3.5 py-2">

              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#DCFCE7] text-[#166534]">
                <CalendarDays size={14} />
              </span>

              <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#166534]">
                FoodBridge Events
              </span>

            </div>

            {/* Heading */}

            <h1 className="mt-6 text-[42px] font-bold leading-[1.08] tracking-[-0.045em] text-[#17221B] sm:text-[52px] md:text-[60px]">

              Come together.

              <br />

              <span className="text-[#166534]">
                Make an impact.
              </span>

            </h1>

            <p className="mt-6 max-w-[650px] text-[16px] leading-7 text-[#5D6961] sm:text-[17px]">
              Join FoodBridge events, food drives, awareness campaigns, and
              community activities that help turn surplus food into meaningful
              support.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">

              <Link
                href="/volunteer"
                className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#166534] px-6 text-[14px] font-semibold text-white shadow-[0_8px_20px_rgba(22,101,52,0.14)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#14532D] hover:shadow-[0_12px_25px_rgba(22,101,52,0.2)]"
              >
                Join as a Volunteer

                <ArrowRight
                  size={17}
                  className="transition-transform duration-200 group-hover:translate-x-1"
                />
              </Link>

              <Link
                href="/contact"
                className="inline-flex min-h-12 items-center justify-center rounded-xl border border-[#D5E0D7] bg-white px-6 text-[14px] font-semibold text-[#26352B] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#A9C9AE] hover:bg-[#F7FBF7]"
              >
                Partner With Us
              </Link>

            </div>

          </div>
        </div>
      </section>


      {/* =====================================================
          EVENTS LIST
      ===================================================== */}

      <section className="bg-[#F8FAF8] px-4 py-16 sm:px-6 md:py-20 lg:px-8">

        <div className="mx-auto max-w-[1280px]">

          {/* Section heading */}

          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">

            <div>

              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#166534]">
                Upcoming Events
              </p>

              <h2 className="mt-2 text-[30px] font-bold tracking-[-0.025em] text-[#17221B] sm:text-[36px]">
                Be there. Be part of the change.
              </h2>

            </div>

            <p className="max-w-[430px] text-[13px] leading-6 text-[#69756D] md:text-right">
              Every event is an opportunity to rescue food, meet people, and
              create an impact together.
            </p>

          </div>


          {/* Event Cards */}

          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">

            {events.map((event) => (
              <article
                key={event.id}
                className="group overflow-hidden rounded-[24px] border border-[#E1EAE3] bg-white transition-all duration-300 hover:-translate-y-1 hover:border-[#C7DFC9] hover:shadow-[0_20px_50px_rgba(20,50,28,0.08)]"
              >

                {/* Top */}

                <div className="relative h-[185px] overflow-hidden bg-gradient-to-br from-[#DCFCE7] via-[#EAF8ED] to-[#C5E7CC]">

                  <div className="absolute -right-12 -top-16 h-44 w-44 rounded-full bg-white/30" />

                  <div className="absolute -bottom-20 -left-12 h-48 w-48 rounded-full bg-[#86C995]/20" />

                  {/* Date */}

                  <div className="absolute left-5 top-5 flex w-[68px] flex-col items-center overflow-hidden rounded-2xl bg-white shadow-[0_8px_25px_rgba(20,50,28,0.1)]">

                    <div className="w-full bg-[#166534] py-1.5 text-center text-[9px] font-bold tracking-[0.14em] text-white">
                      {event.month}
                    </div>

                    <div className="py-2 text-[26px] font-bold leading-none text-[#17221B]">
                      {event.date}
                    </div>

                    <div className="pb-2 text-[9px] font-medium text-[#7A857D]">
                      {event.day}
                    </div>

                  </div>

                  {/* Icon */}

                  <div className="absolute bottom-5 right-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/85 text-[#166534] shadow-sm backdrop-blur-md">

                    <CalendarDays size={26} strokeWidth={1.7} />

                  </div>

                </div>


                {/* Content */}

                <div className="p-6">

                  {/* Category */}

                  <span className="inline-flex rounded-full bg-[#DCFCE7] px-3 py-1 text-[9px] font-bold uppercase tracking-[0.12em] text-[#166534]">
                    {event.category}
                  </span>

                  <h3 className="mt-4 text-[20px] font-bold tracking-tight text-[#17221B]">
                    {event.title}
                  </h3>

                  <p className="mt-3 text-[13px] leading-6 text-[#69756D]">
                    {event.description}
                  </p>


                  {/* Event Info */}

                  <div className="mt-5 space-y-3 border-t border-[#EDF1EE] pt-5">

                    <div className="flex items-center gap-2.5 text-[12px] text-[#68746C]">

                      <Clock
                        size={15}
                        className="shrink-0 text-[#166534]"
                      />

                      {event.time}

                    </div>

                    <div className="flex items-center gap-2.5 text-[12px] text-[#68746C]">

                      <MapPin
                        size={15}
                        className="shrink-0 text-[#166534]"
                      />

                      {event.location}

                    </div>

                    <div className="flex items-center gap-2.5 text-[12px] text-[#68746C]">

                      <Users
                        size={15}
                        className="shrink-0 text-[#166534]"
                      />

                      {event.attendees} expected participants

                    </div>

                  </div>


                  {/* CTA */}

                  <Link
                    href="/volunteer"
                    className="group/link mt-6 inline-flex items-center gap-2 text-[13px] font-bold text-[#166534]"
                  >
                    Join This Event

                    <ArrowRight
                      size={16}
                      className="transition-transform duration-200 group-hover/link:translate-x-1"
                    />

                  </Link>

                </div>

              </article>
            ))}

          </div>

        </div>
      </section>


      {/* =====================================================
          WHY JOIN EVENTS
      ===================================================== */}

      <section className="bg-white px-4 py-16 sm:px-6 md:py-20 lg:px-8">

        <div className="mx-auto max-w-[1100px]">

          <div className="grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr]">

            {/* Left */}

            <div>

              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#DCFCE7] text-[#166534]">
                <Heart size={27} fill="currentColor" />
              </div>

              <p className="mt-6 text-[11px] font-bold uppercase tracking-[0.16em] text-[#166534]">
                Why Join?
              </p>

              <h2 className="mt-2 text-[31px] font-bold leading-tight tracking-[-0.03em] text-[#17221B] sm:text-[38px]">
                More than an event.
                <br />
                It is a chance to help.
              </h2>

              <p className="mt-5 text-[14px] leading-7 text-[#69756D]">
                Whether you are helping with a food pickup, distributing
                meals, or spreading awareness, your participation creates a
                direct impact.
              </p>

            </div>


            {/* Right */}

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

              <div className="rounded-[22px] border border-[#E2ECE4] bg-[#F8FAF8] p-6">

                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#DCFCE7] text-[#166534]">
                  <Utensils size={21} />
                </div>

                <h3 className="mt-5 text-[17px] font-bold text-[#17221B]">
                  Rescue More Food
                </h3>

                <p className="mt-2 text-[12px] leading-6 text-[#69756D]">
                  Help move good surplus food away from waste and toward
                  people who need it.
                </p>

              </div>


              <div className="rounded-[22px] border border-[#E8E0C9] bg-[#FFFCF5] p-6">

                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#FEF3C7] text-[#B45309]">
                  <Users size={21} />
                </div>

                <h3 className="mt-5 text-[17px] font-bold text-[#17221B]">
                  Meet the Community
                </h3>

                <p className="mt-2 text-[12px] leading-6 text-[#756F62]">
                  Connect with volunteers, NGOs, businesses, and people who
                  care about the same mission.
                </p>

              </div>


              <div className="rounded-[22px] border border-[#D9E5EC] bg-[#F5FAFF] p-6">

                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#E0F2FE] text-[#0369A1]">
                  <Heart size={21} />
                </div>

                <h3 className="mt-5 text-[17px] font-bold text-[#17221B]">
                  Make Real Impact
                </h3>

                <p className="mt-2 text-[12px] leading-6 text-[#687782]">
                  Every hour you give can help a meal reach someone who needs
                  it.
                </p>

              </div>


              <div className="rounded-[22px] border border-[#E5DCE3] bg-[#FFF8FC] p-6">

                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#FCE7F3] text-[#BE185D]">
                  <CalendarDays size={21} />
                </div>

                <h3 className="mt-5 text-[17px] font-bold text-[#17221B]">
                  Be Part of Something
                </h3>

                <p className="mt-2 text-[12px] leading-6 text-[#756A72]">
                  Join a growing movement working toward a more responsible
                  and caring community.
                </p>

              </div>

            </div>

          </div>

        </div>
      </section>


      {/* =====================================================
          BOTTOM CTA
      ===================================================== */}

      <section className="bg-[#166534] px-4 py-16 sm:px-6 md:py-20 lg:px-8">

        <div className="mx-auto max-w-[900px] text-center">

          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 text-white">
            <CalendarDays size={27} />
          </div>

          <h2 className="mt-6 text-[30px] font-bold tracking-tight text-white sm:text-[40px]">
            Ready to be part of the next one?
          </h2>

          <p className="mx-auto mt-4 max-w-[600px] text-[14px] leading-7 text-white/70">
            Become a FoodBridge volunteer and get involved in upcoming food
            rescue drives, community events, and awareness campaigns.
          </p>

          <Link
            href="/volunteer"
            className="group mt-7 inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-white px-6 text-[14px] font-bold text-[#166534] shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#F5FFF7] hover:shadow-lg"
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