"use client";

import Link from "next/link";
import {
  ArrowRight,
  Heart,
  Users,
  MapPin,
  Clock,
  CheckCircle2,
  HandHeart,
  Utensils,
  Truck,
  CalendarDays,
  ShieldCheck,
} from "lucide-react";
import { useState } from "react";

export default function VolunteerPage() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <main className="overflow-hidden bg-[#F8FAF8]">

      {/* =====================================================
          HERO
      ===================================================== */}

      <section className="relative bg-white">

        <div className="pointer-events-none absolute -right-40 -top-32 h-[400px] w-[400px] rounded-full bg-[#DCFCE7]/70 blur-3xl" />

        <div className="pointer-events-none absolute -bottom-40 -left-32 h-[350px] w-[350px] rounded-full bg-[#FEF3C7]/40 blur-3xl" />

        <div className="relative mx-auto max-w-[1280px] px-4 py-16 sm:px-6 md:py-20 lg:px-8 lg:py-24">

          <div className="grid items-center gap-12 lg:grid-cols-[1fr_0.85fr] lg:gap-20">

            {/* LEFT */}

            <div>

              <div className="inline-flex items-center gap-2 rounded-full border border-[#BBE7C5] bg-[#F5FBF6] px-3.5 py-2">

                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#DCFCE7] text-[#166534]">
                  <Heart size={14} fill="currentColor" />
                </span>

                <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#166534]">
                  Join the FoodBridge Community
                </span>

              </div>

              <h1 className="mt-6 text-[42px] font-bold leading-[1.08] tracking-[-0.045em] text-[#17221B] sm:text-[52px] md:text-[60px]">

                Your time can

                <br />

                <span className="text-[#166534]">
                  feed someone.
                </span>

              </h1>

              <p className="mt-6 max-w-[610px] text-[16px] leading-7 text-[#5D6961] sm:text-[17px]">
                Become a FoodBridge volunteer and help rescue surplus food,
                coordinate pickups, support NGOs, and bring meals closer to
                people who need them.
              </p>

              <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3">

                <div className="flex items-center gap-2 text-[12px] font-medium text-[#536158]">
                  <CheckCircle2
                    size={16}
                    className="text-[#16A34A]"
                  />
                  Flexible volunteering
                </div>

                <div className="flex items-center gap-2 text-[12px] font-medium text-[#536158]">
                  <CheckCircle2
                    size={16}
                    className="text-[#16A34A]"
                  />
                  Community impact
                </div>

                <div className="flex items-center gap-2 text-[12px] font-medium text-[#536158]">
                  <CheckCircle2
                    size={16}
                    className="text-[#16A34A]"
                  />
                  No experience required
                </div>

              </div>

            </div>


            {/* RIGHT VISUAL */}

            <div className="relative mx-auto w-full max-w-[500px]">

              <div className="relative overflow-hidden rounded-[30px] bg-[#DDF3E2] p-3 shadow-[0_25px_70px_rgba(22,101,52,0.12)]">

                <div className="relative flex min-h-[390px] items-center justify-center overflow-hidden rounded-[24px] bg-gradient-to-br from-[#EAF8ED] via-[#D6F0DC] to-[#BFE3C7] sm:min-h-[440px]">

                  <div className="absolute -right-20 -top-20 h-56 w-56 rounded-full bg-white/30" />

                  <div className="absolute -bottom-24 -left-20 h-64 w-64 rounded-full bg-[#86C995]/20" />

                  <div className="relative">

                    <div className="flex h-48 w-48 items-center justify-center rounded-full border-[10px] border-white/70 bg-white/50 shadow-[0_25px_50px_rgba(22,101,52,0.1)] backdrop-blur-sm sm:h-56 sm:w-56">

                      <div className="flex h-32 w-32 items-center justify-center rounded-full bg-[#DCFCE7] text-[#166534] sm:h-36 sm:w-36">
                        <HandHeart
                          size={65}
                          strokeWidth={1.5}
                        />
                      </div>

                    </div>

                    <div className="absolute -right-7 top-2 flex h-14 w-14 rotate-12 items-center justify-center rounded-2xl bg-white text-[#166534] shadow-lg">
                      <Users size={25} />
                    </div>

                    <div className="absolute -bottom-5 -left-7 flex h-14 w-14 -rotate-12 items-center justify-center rounded-2xl bg-[#166534] text-white shadow-lg">
                      <Heart size={24} fill="currentColor" />
                    </div>

                  </div>

                  <div className="absolute left-5 top-5 rounded-xl border border-white/60 bg-white/85 px-3.5 py-2.5 shadow-sm backdrop-blur-md">

                    <div className="flex items-center gap-2">

                      <span className="h-2 w-2 rounded-full bg-[#22C55E]" />

                      <span className="text-[11px] font-bold text-[#31503A]">
                        850+ volunteers
                      </span>

                    </div>

                  </div>

                </div>

              </div>

              <div className="absolute -bottom-5 -right-2 rounded-2xl border border-white bg-white p-4 shadow-[0_15px_35px_rgba(20,50,28,0.12)] sm:-right-5">

                <div className="flex items-center gap-3">

                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#DCFCE7] text-[#166534]">
                    <Heart size={19} fill="currentColor" />
                  </div>

                  <div>
                    <p className="text-[18px] font-bold leading-none text-[#17221B]">
                      12.5K+
                    </p>

                    <p className="mt-1 text-[9px] text-[#7A857D]">
                      Meals rescued
                    </p>
                  </div>

                </div>

              </div>

            </div>

          </div>

        </div>
      </section>


      {/* =====================================================
          VOLUNTEER ROLES
      ===================================================== */}

      <section className="bg-[#F8FAF8] px-4 py-16 sm:px-6 md:py-20 lg:px-8">

        <div className="mx-auto max-w-[1280px]">

          <div className="text-center">

            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#166534]">
              Ways To Help
            </p>

            <h2 className="mt-2 text-[30px] font-bold tracking-[-0.03em] text-[#17221B] sm:text-[38px]">
              Find a role that fits you.
            </h2>

            <p className="mx-auto mt-4 max-w-[650px] text-[14px] leading-7 text-[#69756D]">
              You don't need to do everything. Choose the kind of contribution
              that works best for you.
            </p>

          </div>


          <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">

            {/* Food Pickup */}

            <div className="group rounded-[24px] border border-[#E1EAE3] bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#C7DFC9] hover:shadow-[0_18px_45px_rgba(20,50,28,0.08)]">

              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#DCFCE7] text-[#166534] transition-transform group-hover:scale-105">
                <Truck size={27} />
              </div>

              <h3 className="mt-6 text-[19px] font-bold text-[#17221B]">
                Food Pickup
              </h3>

              <p className="mt-3 text-[13px] leading-6 text-[#69756D]">
                Pick up surplus food from restaurants and safely deliver it to
                the assigned NGO.
              </p>

            </div>


            {/* Distribution */}

            <div className="group rounded-[24px] border border-[#E8E0C9] bg-[#FFFCF5] p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_45px_rgba(80,60,20,0.07)]">

              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#FEF3C7] text-[#B45309] transition-transform group-hover:scale-105">
                <HandHeart size={27} />
              </div>

              <h3 className="mt-6 text-[19px] font-bold text-[#17221B]">
                Meal Distribution
              </h3>

              <p className="mt-3 text-[13px] leading-6 text-[#756F62]">
                Support NGOs and community groups while distributing rescued
                meals to people who need them.
              </p>

            </div>


            {/* Events */}

            <div className="group rounded-[24px] border border-[#D9E5EC] bg-[#F5FAFF] p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_45px_rgba(20,60,90,0.07)]">

              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#E0F2FE] text-[#0369A1] transition-transform group-hover:scale-105">
                <CalendarDays size={27} />
              </div>

              <h3 className="mt-6 text-[19px] font-bold text-[#17221B]">
                Events & Drives
              </h3>

              <p className="mt-3 text-[13px] leading-6 text-[#687782]">
                Take part in food drives, awareness campaigns, and community
                events.
              </p>

            </div>


            {/* Community */}

            <div className="group rounded-[24px] border border-[#E5DCE3] bg-[#FFF8FC] p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_45px_rgba(100,30,70,0.07)]">

              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#FCE7F3] text-[#BE185D] transition-transform group-hover:scale-105">
                <Users size={27} />
              </div>

              <h3 className="mt-6 text-[19px] font-bold text-[#17221B]">
                Community Support
              </h3>

              <p className="mt-3 text-[13px] leading-6 text-[#756A72]">
                Help with outreach, coordination, communication, and other
                community activities.
              </p>

            </div>

          </div>

        </div>
      </section>


      {/* =====================================================
          HOW IT WORKS
      ===================================================== */}

      <section className="bg-white px-4 py-16 sm:px-6 md:py-20 lg:px-8">

        <div className="mx-auto max-w-[1100px]">

          <div className="text-center">

            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#166534]">
              Simple Process
            </p>

            <h2 className="mt-2 text-[30px] font-bold tracking-[-0.03em] text-[#17221B] sm:text-[38px]">
              Start volunteering in three steps.
            </h2>

          </div>


          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">

            <div className="relative text-center">

              <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-[24px] bg-[#DCFCE7] text-[#166534]">
                <Users size={30} />
              </div>

              <span className="mt-5 inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#166534] text-[9px] font-bold text-white">
                01
              </span>

              <h3 className="mt-3 text-[18px] font-bold text-[#17221B]">
                Register
              </h3>

              <p className="mx-auto mt-2 max-w-[260px] text-[13px] leading-6 text-[#69756D]">
                Fill out the volunteer form and tell us how you'd like to
                contribute.
              </p>

            </div>


            <div className="relative text-center">

              <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-[24px] bg-[#FEF3C7] text-[#B45309]">
                <CalendarDays size={30} />
              </div>

              <span className="mt-5 inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#B45309] text-[9px] font-bold text-white">
                02
              </span>

              <h3 className="mt-3 text-[18px] font-bold text-[#17221B]">
                Choose Opportunities
              </h3>

              <p className="mx-auto mt-2 max-w-[260px] text-[13px] leading-6 text-[#69756D]">
                Find pickups, events, and volunteer opportunities that suit
                your availability.
              </p>

            </div>


            <div className="relative text-center">

              <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-[24px] bg-[#E0F2FE] text-[#0369A1]">
                <Heart size={30} fill="currentColor" />
              </div>

              <span className="mt-5 inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#0369A1] text-[9px] font-bold text-white">
                03
              </span>

              <h3 className="mt-3 text-[18px] font-bold text-[#17221B]">
                Make an Impact
              </h3>

              <p className="mx-auto mt-2 max-w-[260px] text-[13px] leading-6 text-[#69756D]">
                Show up, help out, and become part of a community creating
                real change.
              </p>

            </div>

          </div>

        </div>
      </section>


      {/* =====================================================
          VOLUNTEER FORM
      ===================================================== */}

      <section className="bg-[#F8FAF8] px-4 py-16 sm:px-6 md:py-20 lg:px-8">

        <div className="mx-auto max-w-[1000px]">

          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">

            {/* LEFT */}

            <div>

              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#166534] text-white">
                <HandHeart size={27} />
              </div>

              <p className="mt-6 text-[11px] font-bold uppercase tracking-[0.16em] text-[#166534]">
                Become a Volunteer
              </p>

              <h2 className="mt-2 text-[30px] font-bold leading-tight tracking-[-0.03em] text-[#17221B] sm:text-[36px]">
                Ready to lend a hand?
              </h2>

              <p className="mt-5 text-[14px] leading-7 text-[#69756D]">
                Tell us a little about yourself. Our team can connect you with
                opportunities based on your location, availability, and
                interests.
              </p>


              <div className="mt-7 space-y-4">

                <div className="flex items-start gap-3">

                  <MapPin
                    size={18}
                    className="mt-0.5 shrink-0 text-[#166534]"
                  />

                  <div>
                    <p className="text-[13px] font-bold text-[#26352B]">
                      Local Opportunities
                    </p>

                    <p className="mt-1 text-[12px] leading-5 text-[#7A857D]">
                      Find volunteering opportunities near you.
                    </p>
                  </div>

                </div>


                <div className="flex items-start gap-3">

                  <Clock
                    size={18}
                    className="mt-0.5 shrink-0 text-[#166534]"
                  />

                  <div>
                    <p className="text-[13px] font-bold text-[#26352B]">
                      Flexible Time
                    </p>

                    <p className="mt-1 text-[12px] leading-5 text-[#7A857D]">
                      Volunteer when your schedule allows.
                    </p>
                  </div>

                </div>


                <div className="flex items-start gap-3">

                  <ShieldCheck
                    size={18}
                    className="mt-0.5 shrink-0 text-[#166534]"
                  />

                  <div>
                    <p className="text-[13px] font-bold text-[#26352B]">
                      Meaningful Impact
                    </p>

                    <p className="mt-1 text-[12px] leading-5 text-[#7A857D]">
                      Help create a direct impact in your community.
                    </p>
                  </div>

                </div>

              </div>

            </div>


            {/* FORM */}

            <div className="rounded-[26px] border border-[#E1EAE3] bg-white p-6 shadow-[0_15px_45px_rgba(20,50,28,0.06)] sm:p-8">

              {submitted ? (

                <div className="flex min-h-[430px] flex-col items-center justify-center text-center">

                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#DCFCE7] text-[#166534]">
                    <CheckCircle2 size={32} />
                  </div>

                  <h3 className="mt-6 text-[24px] font-bold text-[#17221B]">
                    Thank you for volunteering!
                  </h3>

                  <p className="mt-3 max-w-[400px] text-[13px] leading-6 text-[#69756D]">
                    Your interest has been received. Our team will connect
                    with you soon.
                  </p>

                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="mt-6 text-[13px] font-bold text-[#166534] hover:underline"
                  >
                    Submit another response
                  </button>

                </div>

              ) : (

                <form
                  onSubmit={handleSubmit}
                  className="space-y-5"
                >

                  <div className="grid gap-5 sm:grid-cols-2">

                    <div>
                      <label className="mb-2 block text-[12px] font-semibold text-[#26352B]">
                        First Name
                      </label>

                      <input
                        type="text"
                        required
                        placeholder="Your first name"
                        className="h-12 w-full rounded-xl border border-[#DDE7DF] bg-[#FBFDFC] px-4 text-[13px] text-[#17221B] outline-none transition focus:border-[#8FBE98] focus:ring-2 focus:ring-[#DCFCE7]"
                      />
                    </div>


                    <div>
                      <label className="mb-2 block text-[12px] font-semibold text-[#26352B]">
                        Last Name
                      </label>

                      <input
                        type="text"
                        required
                        placeholder="Your last name"
                        className="h-12 w-full rounded-xl border border-[#DDE7DF] bg-[#FBFDFC] px-4 text-[13px] text-[#17221B] outline-none transition focus:border-[#8FBE98] focus:ring-2 focus:ring-[#DCFCE7]"
                      />
                    </div>

                  </div>


                  <div>

                    <label className="mb-2 block text-[12px] font-semibold text-[#26352B]">
                      Email Address
                    </label>

                    <input
                      type="email"
                      required
                      placeholder="you@example.com"
                      className="h-12 w-full rounded-xl border border-[#DDE7DF] bg-[#FBFDFC] px-4 text-[13px] text-[#17221B] outline-none transition focus:border-[#8FBE98] focus:ring-2 focus:ring-[#DCFCE7]"
                    />

                  </div>


                  <div>

                    <label className="mb-2 block text-[12px] font-semibold text-[#26352B]">
                      Phone Number
                    </label>

                    <input
                      type="tel"
                      required
                      placeholder="+91 00000 00000"
                      className="h-12 w-full rounded-xl border border-[#DDE7DF] bg-[#FBFDFC] px-4 text-[13px] text-[#17221B] outline-none transition focus:border-[#8FBE98] focus:ring-2 focus:ring-[#DCFCE7]"
                    />

                  </div>


                  <div className="grid gap-5 sm:grid-cols-2">

                    <div>

                      <label className="mb-2 block text-[12px] font-semibold text-[#26352B]">
                        City
                      </label>

                      <input
                        type="text"
                        required
                        placeholder="Mumbai"
                        className="h-12 w-full rounded-xl border border-[#DDE7DF] bg-[#FBFDFC] px-4 text-[13px] text-[#17221B] outline-none transition focus:border-[#8FBE98] focus:ring-2 focus:ring-[#DCFCE7]"
                      />

                    </div>


                    <div>

                      <label className="mb-2 block text-[12px] font-semibold text-[#26352B]">
                        Preferred Role
                      </label>

                      <select
                        required
                        defaultValue=""
                        className="h-12 w-full rounded-xl border border-[#DDE7DF] bg-[#FBFDFC] px-4 text-[13px] text-[#17221B] outline-none transition focus:border-[#8FBE98] focus:ring-2 focus:ring-[#DCFCE7]"
                      >
                        <option value="" disabled>
                          Select a role
                        </option>

                        <option value="pickup">
                          Food Pickup
                        </option>

                        <option value="distribution">
                          Meal Distribution
                        </option>

                        <option value="events">
                          Events & Drives
                        </option>

                        <option value="community">
                          Community Support
                        </option>

                      </select>

                    </div>

                  </div>


                  <div>

                    <label className="mb-2 block text-[12px] font-semibold text-[#26352B]">
                      Why would you like to volunteer?
                    </label>

                    <textarea
                      rows={4}
                      placeholder="Tell us a little about yourself..."
                      className="w-full resize-none rounded-xl border border-[#DDE7DF] bg-[#FBFDFC] px-4 py-3 text-[13px] leading-6 text-[#17221B] outline-none transition focus:border-[#8FBE98] focus:ring-2 focus:ring-[#DCFCE7]"
                    />

                  </div>


                  <button
                    type="submit"
                    className="group inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#166534] px-6 text-[14px] font-semibold text-white shadow-[0_8px_20px_rgba(22,101,52,0.14)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#14532D] hover:shadow-[0_12px_25px_rgba(22,101,52,0.2)]"
                  >
                    Submit Volunteer Application

                    <ArrowRight
                      size={17}
                      className="transition-transform duration-200 group-hover:translate-x-1"
                    />
                  </button>

                  <p className="text-center text-[10px] leading-5 text-[#8A958D]">
                    By submitting this form, you agree to be contacted by the
                    FoodBridge team regarding volunteer opportunities.
                  </p>

                </form>

              )}

            </div>

          </div>

        </div>
      </section>


      {/* =====================================================
          CTA
      ===================================================== */}

      <section className="bg-[#166534] px-4 py-16 sm:px-6 md:py-20 lg:px-8">

        <div className="mx-auto max-w-[850px] text-center">

          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 text-white">
            <Heart size={27} fill="currentColor" />
          </div>

          <h2 className="mt-6 text-[30px] font-bold tracking-tight text-white sm:text-[40px]">
            Small effort. Big difference.
          </h2>

          <p className="mx-auto mt-4 max-w-[600px] text-[14px] leading-7 text-white/70">
            Every pickup, every hour, and every helping hand brings us one
            step closer to a world where good food reaches good people.
          </p>

          <Link
            href="/events"
            className="group mt-7 inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-white px-6 text-[14px] font-bold text-[#166534] shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#F5FFF7] hover:shadow-lg"
          >
            Explore Events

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