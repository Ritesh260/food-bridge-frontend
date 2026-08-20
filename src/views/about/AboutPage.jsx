import Link from "next/link";
import {
  ArrowRight,
  Heart,
  Leaf,
  Users,
  Utensils,
  HandHeart,
  Target,
  ShieldCheck,
  Globe2,
  Sparkles,
} from "lucide-react";

export default function AboutPage() {
  return (
    <main className="overflow-hidden bg-[#F8FAF8]">

      {/* =====================================================
          HERO
      ===================================================== */}

      <section className="relative overflow-hidden border-b border-[#E5ECE6] bg-white">

        {/* Decorative Background */}

        <div className="pointer-events-none absolute -right-40 -top-40 h-[450px] w-[450px] rounded-full bg-[#DCFCE7]/60 blur-3xl" />

        <div className="pointer-events-none absolute -bottom-48 -left-40 h-[420px] w-[420px] rounded-full bg-[#FEF3C7]/40 blur-3xl" />

        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">

          <div className="grid min-h-[560px] items-center gap-14 py-16 md:py-20 lg:grid-cols-[1fr_0.9fr] lg:py-24">

            {/* Left */}

            <div className="relative z-10">

              <div className="inline-flex items-center gap-2 rounded-full border border-[#BBE7C5] bg-[#F7FCF8] px-3.5 py-2">

                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#DCFCE7] text-[#166534]">
                  <Heart size={13} fill="currentColor" />
                </span>

                <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#166534]">
                  About FoodBridge
                </span>

              </div>

              <h1 className="mt-6 max-w-[700px] text-[42px] font-bold leading-[1.08] tracking-[-0.045em] text-[#17221B] sm:text-[52px] md:text-[60px]">

                We believe food
                <br />

                <span className="text-[#166534]">
                  can do more.
                </span>

              </h1>

              <p className="mt-6 max-w-[600px] text-[16px] leading-7 text-[#5D6961] sm:text-[17px]">
                FoodBridge is building a simple connection between surplus
                food and people who need it. We bring businesses, NGOs,
                volunteers, and communities together to turn food waste into
                meaningful support.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">

                <Link
                  href="/volunteer"
                  className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#166534] px-6 text-[14px] font-semibold text-white shadow-[0_8px_20px_rgba(22,101,52,0.15)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#14532D] hover:shadow-[0_12px_25px_rgba(22,101,52,0.2)]"
                >
                  Join Our Mission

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


            {/* Right Visual */}

            <div className="relative mx-auto w-full max-w-[500px]">

              <div className="relative rounded-[32px] bg-[#E4F4E7] p-3 shadow-[0_25px_70px_rgba(22,101,52,0.1)]">

                <div className="relative flex aspect-square items-center justify-center overflow-hidden rounded-[26px] bg-gradient-to-br from-[#EAF8ED] via-[#D6F0DC] to-[#B9DFC2]">

                  {/* Decorative circles */}

                  <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-white/30" />

                  <div className="absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-[#86C995]/20" />

                  {/* Main Icon */}

                  <div className="relative flex h-52 w-52 items-center justify-center rounded-full border-[12px] border-white/70 bg-white/45 shadow-[0_25px_60px_rgba(22,101,52,0.12)] backdrop-blur-sm sm:h-60 sm:w-60">

                    <div className="flex h-32 w-32 items-center justify-center rounded-[35px] bg-[#166534] text-white shadow-xl sm:h-36 sm:w-36">

                      <HandHeart
                        size={62}
                        strokeWidth={1.5}
                      />

                    </div>

                    {/* Floating Heart */}

                    <div className="absolute -right-5 top-5 flex h-14 w-14 rotate-12 items-center justify-center rounded-2xl bg-white text-[#16A34A] shadow-lg">

                      <Heart
                        size={25}
                        fill="currentColor"
                      />

                    </div>

                    {/* Floating Leaf */}

                    <div className="absolute -bottom-4 -left-5 flex h-14 w-14 -rotate-12 items-center justify-center rounded-2xl bg-[#FEF3C7] text-[#B45309] shadow-lg">

                      <Leaf
                        size={25}
                        fill="currentColor"
                      />

                    </div>

                  </div>

                  {/* Top Badge */}

                  <div className="absolute left-5 top-5 rounded-xl border border-white/60 bg-white/85 px-3.5 py-2.5 shadow-sm backdrop-blur-md">

                    <div className="flex items-center gap-2">

                      <span className="h-2 w-2 rounded-full bg-[#22C55E]" />

                      <span className="text-[11px] font-bold text-[#31503A]">
                        Making every meal count
                      </span>

                    </div>

                  </div>

                </div>
              </div>


              {/* Floating Impact Card */}

              <div className="absolute -bottom-5 -left-2 rounded-2xl border border-white bg-white p-4 shadow-[0_15px_35px_rgba(20,50,28,0.12)] sm:-left-6 sm:p-5">

                <div className="flex items-center gap-3">

                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#DCFCE7] text-[#166534]">
                    <Leaf size={21} />
                  </div>

                  <div>

                    <p className="text-[20px] font-bold leading-none text-[#17221B]">
                      Less Waste
                    </p>

                    <p className="mt-1 text-[10px] font-medium text-[#7A857D]">
                      More meaningful impact
                    </p>

                  </div>

                </div>

              </div>

            </div>

          </div>
        </div>
      </section>


      {/* =====================================================
          THE PROBLEM
      ===================================================== */}

      <section className="bg-[#F8FAF8] px-4 py-20 sm:px-6 md:py-24 lg:px-8">

        <div className="mx-auto max-w-[1100px]">

          <div className="grid items-center gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">

            {/* Left */}

            <div>

              <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#166534]">
                Why FoodBridge
              </span>

              <h2 className="mt-4 text-[32px] font-bold leading-tight tracking-[-0.035em] text-[#17221B] sm:text-[40px]">
                Good food should
                <br />
                never become waste.
              </h2>

              <div className="mt-6 h-1 w-14 rounded-full bg-[#16A34A]" />

            </div>


            {/* Right */}

            <div>

              <p className="text-[15px] leading-7 text-[#5D6961] sm:text-[16px]">
                Every day, perfectly edible food can be left behind by
                restaurants, hotels, events, and businesses. At the same
                time, communities and people around us may struggle to access
                nutritious meals.
              </p>

              <p className="mt-5 text-[15px] leading-7 text-[#5D6961] sm:text-[16px]">
                FoodBridge exists to close that gap. Instead of letting
                surplus food go unused, we create a reliable bridge between
                those who have extra and those who can put it to good use.
              </p>

              <div className="mt-7 flex items-center gap-3">

                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#DCFCE7] text-[#166534]">
                  <Sparkles size={18} />
                </div>

                <p className="text-[13px] font-semibold text-[#344238]">
                  One connection can create many positive outcomes.
                </p>

              </div>

            </div>

          </div>

        </div>
      </section>


      {/* =====================================================
          MISSION + VISION
      ===================================================== */}

      <section className="bg-white px-4 py-20 sm:px-6 md:py-24 lg:px-8">

        <div className="mx-auto max-w-[1280px]">

          <div className="grid gap-6 md:grid-cols-2">

            {/* Mission */}

            <div className="group rounded-[28px] border border-[#E1EAE3] bg-[#F8FAF8] p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_45px_rgba(20,50,28,0.07)] sm:p-9">

              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#DCFCE7] text-[#166534] transition-transform duration-300 group-hover:scale-105">

                <Target
                  size={27}
                  strokeWidth={1.8}
                />

              </div>

              <span className="mt-7 block text-[11px] font-bold uppercase tracking-[0.14em] text-[#7A857D]">
                Our Mission
              </span>

              <h3 className="mt-2 text-[24px] font-bold tracking-tight text-[#17221B]">
                Make food donation simple.
              </h3>

              <p className="mt-4 text-[14px] leading-7 text-[#69756D]">
                We want businesses to have an easy way to donate surplus
                food, while NGOs and communities can access those donations
                through a trusted and organized network.
              </p>

            </div>


            {/* Vision */}

            <div className="group rounded-[28px] border border-[#E9E1C9] bg-[#FFFCF5] p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_45px_rgba(80,60,20,0.07)] sm:p-9">

              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#FEF3C7] text-[#B45309] transition-transform duration-300 group-hover:scale-105">

                <Globe2
                  size={27}
                  strokeWidth={1.8}
                />

              </div>

              <span className="mt-7 block text-[11px] font-bold uppercase tracking-[0.14em] text-[#9A917D]">
                Our Vision
              </span>

              <h3 className="mt-2 text-[24px] font-bold tracking-tight text-[#17221B]">
                A world where food connects people.
              </h3>

              <p className="mt-4 text-[14px] leading-7 text-[#756F62]">
                We envision communities where surplus food is seen as an
                opportunity to help others instead of something that simply
                gets thrown away.
              </p>

            </div>

          </div>

        </div>
      </section>


      {/* =====================================================
          OUR VALUES
      ===================================================== */}

      <section className="bg-[#F8FAF8] px-4 py-20 sm:px-6 md:py-24 lg:px-8">

        <div className="mx-auto max-w-[1280px]">

          <div className="mx-auto max-w-[650px] text-center">

            <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#166534]">
              What Guides Us
            </span>

            <h2 className="mt-4 text-[32px] font-bold tracking-[-0.035em] text-[#17221B] sm:text-[40px]">
              Values behind every connection.
            </h2>

            <p className="mt-4 text-[14px] leading-7 text-[#69756D] sm:text-[15px]">
              FoodBridge is built around a few simple principles that keep
              our mission focused and our impact meaningful.
            </p>

          </div>


          <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">

            {/* Value 1 */}

            <div className="rounded-[24px] border border-[#E1EAE3] bg-white p-7">

              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#DCFCE7] text-[#166534]">
                <Heart size={23} fill="currentColor" />
              </div>

              <h3 className="mt-6 text-[18px] font-bold text-[#17221B]">
                Compassion
              </h3>

              <p className="mt-3 text-[13px] leading-6 text-[#69756D]">
                We put people and communities at the heart of everything we
                do.
              </p>

            </div>


            {/* Value 2 */}

            <div className="rounded-[24px] border border-[#E1EAE3] bg-white p-7">

              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#E0F2FE] text-[#0369A1]">
                <ShieldCheck size={23} />
              </div>

              <h3 className="mt-6 text-[18px] font-bold text-[#17221B]">
                Trust
              </h3>

              <p className="mt-3 text-[13px] leading-6 text-[#69756D]">
                We believe reliable partnerships and responsible handling
                create lasting impact.
              </p>

            </div>


            {/* Value 3 */}

            <div className="rounded-[24px] border border-[#E1EAE3] bg-white p-7">

              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#FEF3C7] text-[#B45309]">
                <Leaf size={23} />
              </div>

              <h3 className="mt-6 text-[18px] font-bold text-[#17221B]">
                Sustainability
              </h3>

              <p className="mt-3 text-[13px] leading-6 text-[#69756D]">
                We turn food waste into an opportunity for environmental
                and social good.
              </p>

            </div>


            {/* Value 4 */}

            <div className="rounded-[24px] border border-[#E1EAE3] bg-white p-7">

              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#FCE7F3] text-[#BE185D]">
                <Users size={23} />
              </div>

              <h3 className="mt-6 text-[18px] font-bold text-[#17221B]">
                Community
              </h3>

              <p className="mt-3 text-[13px] leading-6 text-[#69756D]">
                Real change happens when businesses, NGOs, volunteers, and
                communities work together.
              </p>

            </div>

          </div>

        </div>
      </section>


      {/* =====================================================
          IMPACT
      ===================================================== */}

      <section className="bg-white px-4 py-20 sm:px-6 md:py-24 lg:px-8">

        <div className="mx-auto max-w-[1280px]">

          <div className="rounded-[32px] bg-[#166534] px-6 py-12 text-white sm:px-10 md:px-14 md:py-14">

            <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">

              <div>

                <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#BBF7D0]">
                  Our Growing Impact
                </span>

                <h2 className="mt-4 max-w-[500px] text-[31px] font-bold leading-tight tracking-[-0.035em] sm:text-[39px]">
                  Small actions can create a much bigger difference.
                </h2>

                <p className="mt-5 max-w-[500px] text-[14px] leading-7 text-white/65 sm:text-[15px]">
                  Every donation, pickup, partnership, and volunteer hour
                  contributes to a stronger food recovery network.
                </p>

              </div>


              <div className="grid grid-cols-2 gap-3 sm:gap-5">

                <div className="rounded-2xl border border-white/10 bg-white/10 p-5 backdrop-blur-sm sm:p-6">

                  <Utensils size={21} className="text-[#BBF7D0]" />

                  <p className="mt-5 text-[27px] font-bold">
                    12.5K+
                  </p>

                  <p className="mt-1 text-[11px] text-white/55">
                    Meals Rescued
                  </p>

                </div>


                <div className="rounded-2xl border border-white/10 bg-white/10 p-5 backdrop-blur-sm sm:p-6">

                  <Users size={21} className="text-[#BBF7D0]" />

                  <p className="mt-5 text-[27px] font-bold">
                    850+
                  </p>

                  <p className="mt-1 text-[11px] text-white/55">
                    Volunteers
                  </p>

                </div>


                <div className="rounded-2xl border border-white/10 bg-white/10 p-5 backdrop-blur-sm sm:p-6">

                  <Heart size={21} className="text-[#BBF7D0]" />

                  <p className="mt-5 text-[27px] font-bold">
                    120+
                  </p>

                  <p className="mt-1 text-[11px] text-white/55">
                    Food Partners
                  </p>

                </div>


                <div className="rounded-2xl border border-white/10 bg-white/10 p-5 backdrop-blur-sm sm:p-6">

                  <HandHeart size={21} className="text-[#BBF7D0]" />

                  <p className="mt-5 text-[27px] font-bold">
                    45+
                  </p>

                  <p className="mt-1 text-[11px] text-white/55">
                    NGO Partners
                  </p>

                </div>

              </div>

            </div>

          </div>

        </div>
      </section>


      {/* =====================================================
          CTA
      ===================================================== */}

      <section className="bg-[#F8FAF8] px-4 py-20 sm:px-6 md:py-24 lg:px-8">

        <div className="mx-auto max-w-[900px] text-center">

          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#DCFCE7] text-[#166534]">
            <HandHeart size={27} />
          </div>

          <h2 className="mt-6 text-[32px] font-bold tracking-[-0.035em] text-[#17221B] sm:text-[42px]">
            Be part of the bridge.
          </h2>

          <p className="mx-auto mt-4 max-w-[620px] text-[14px] leading-7 text-[#69756D] sm:text-[15px]">
            Whether you are a restaurant with surplus food, an NGO serving
            your community, or someone who wants to volunteer, there is a
            meaningful way for you to contribute.
          </p>

          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">

            <Link
              href="/volunteer"
              className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#166534] px-7 text-[14px] font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#14532D] hover:shadow-md"
            >
              Become a Volunteer

              <ArrowRight
                size={17}
                className="transition-transform duration-200 group-hover:translate-x-1"
              />
            </Link>

            <Link
              href="/donate-food"
              className="inline-flex min-h-12 items-center justify-center rounded-xl border border-[#D5E0D7] bg-white px-7 text-[14px] font-semibold text-[#26352B] shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[#A9C9AE]"
            >
              Donate Surplus Food
            </Link>

          </div>

        </div>

      </section>

    </main>
  );
}