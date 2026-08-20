import Link from "next/link";
import {
  ArrowRight,
  Heart,
  Utensils,
  Users,
  HandHeart,
} from "lucide-react";

export default function FinalCTA() {
  return (
    <section className="bg-white px-4 py-20 sm:px-6 md:py-24 lg:px-8">
      <div className="mx-auto max-w-[1280px]">

        <div className="relative overflow-hidden rounded-[30px] bg-[#166534] px-6 py-12 shadow-[0_25px_60px_rgba(22,101,52,0.16)] sm:px-10 md:px-14 md:py-14 lg:px-16">

          {/* Background Decorations */}

          <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-white/10 blur-2xl" />

          <div className="pointer-events-none absolute -bottom-32 -left-20 h-80 w-80 rounded-full bg-[#4ADE80]/10 blur-3xl" />

          <div className="pointer-events-none absolute right-[25%] top-10 h-20 w-20 rounded-full border border-white/10" />

          {/* Content */}

          <div className="relative z-10 grid items-center gap-10 lg:grid-cols-[1fr_auto] lg:gap-16">

            {/* Left */}

            <div className="max-w-[700px]">

              {/* Badge */}

              <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-2 backdrop-blur-sm">

                <Heart
                  size={14}
                  fill="currentColor"
                  className="text-[#BBF7D0]"
                />

                <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-white/85">
                  Be Part Of The Change
                </span>

              </div>

              {/* Heading */}

              <h2 className="mt-6 text-[34px] font-bold leading-[1.1] tracking-[-0.035em] text-white sm:text-[42px] md:text-[48px]">
                Have surplus food?
                <br />
                <span className="text-[#BBF7D0]">
                  Let&apos;s put it to good use.
                </span>
              </h2>

              {/* Description */}

              <p className="mt-5 max-w-[620px] text-[14px] leading-7 text-white/70 sm:text-[15px]">
                Whether you are a restaurant, hotel, caterer, or business,
                your extra food can become someone&apos;s much-needed meal.
                Donate it through FoodBridge and help us build a community
                where good food reaches the people who need it.
              </p>

              {/* Buttons */}

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">

                <Link
                  href="/donate-food"
                  className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-white px-6 text-[13px] font-bold text-[#166534] shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#F0FDF4] hover:shadow-lg"
                >
                  Donate Surplus Food

                  <ArrowRight
                    size={17}
                    className="transition-transform duration-200 group-hover:translate-x-1"
                  />
                </Link>

                <Link
                  href="/volunteer"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/10 px-6 text-[13px] font-semibold text-white backdrop-blur-sm transition-all duration-200 hover:bg-white/15"
                >
                  <Users size={16} />
                  Become a Volunteer
                </Link>

              </div>

            </div>

            {/* Right Visual */}

            <div className="relative mx-auto hidden w-[260px] lg:block">

              {/* Main Card */}

              <div className="relative rounded-[26px] border border-white/15 bg-white/10 p-5 backdrop-blur-md">

                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white text-[#166534] shadow-lg">
                  <Utensils size={30} strokeWidth={1.8} />
                </div>

                <p className="mt-5 text-[13px] font-semibold text-white/60">
                  One donation can become
                </p>

                <p className="mt-1 text-[27px] font-bold text-white">
                  Many meals.
                </p>

                <div className="mt-5 h-px bg-white/10" />

                <div className="mt-4 flex items-center gap-3">

                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#DCFCE7] text-[#166534]">
                    <HandHeart size={17} />
                  </div>

                  <div>
                    <p className="text-[12px] font-bold text-white">
                      Every meal matters
                    </p>

                    <p className="mt-0.5 text-[10px] text-white/50">
                      Together we can reduce waste.
                    </p>
                  </div>

                </div>

              </div>

              {/* Floating Card */}

              <div className="absolute -bottom-5 -left-7 flex items-center gap-2 rounded-2xl border border-white/10 bg-white px-4 py-3 shadow-xl">

                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#DCFCE7] text-[#166534]">
                  <Users size={16} />
                </div>

                <div>
                  <p className="text-[12px] font-bold text-[#17221B]">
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

        {/* Small Supporting Links */}

        <div className="mt-8 flex flex-col items-center justify-center gap-4 text-center sm:flex-row sm:gap-8">

          <Link
            href="/contact"
            className="text-[12px] font-semibold text-[#69756D] transition-colors hover:text-[#166534]"
          >
            Want to partner with us?
          </Link>

          <span className="hidden h-4 w-px bg-[#D8E2DA] sm:block" />

          <Link
            href="/opportunities"
            className="text-[12px] font-semibold text-[#69756D] transition-colors hover:text-[#166534]"
          >
            Explore opportunities
          </Link>

          <span className="hidden h-4 w-px bg-[#D8E2DA] sm:block" />

          <Link
            href="/contact"
            className="text-[12px] font-semibold text-[#69756D] transition-colors hover:text-[#166534]"
          >
            Contact FoodBridge
          </Link>

        </div>

      </div>
    </section>
  );
}