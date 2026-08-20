import Link from "next/link";
import {
  Mail,
  Phone,
  MapPin,
  Send,
  MessageCircle,
  Clock,
} from "lucide-react";

export default function ContactPage() {
  return (
    <main className="bg-[#F8FAF8] text-[#17221B]">

      {/* =====================================================
          HERO
      ===================================================== */}

      <section className="relative overflow-hidden border-b border-[#E4ECE5] bg-white">
        <div className="pointer-events-none absolute -right-32 -top-32 h-80 w-80 rounded-full bg-[#DCFCE7]/70 blur-3xl" />

        <div className="pointer-events-none absolute -bottom-32 -left-32 h-72 w-72 rounded-full bg-[#FEF3C7]/50 blur-3xl" />

        <div className="relative mx-auto max-w-[1280px] px-4 py-16 sm:px-6 md:py-20 lg:px-8 lg:py-24">
          <div className="max-w-3xl">
            <span className="inline-flex items-center rounded-full border border-[#BBE7C5] bg-[#F0FDF4] px-4 py-2 text-[11px] font-bold uppercase tracking-[0.14em] text-[#166534]">
              Get In Touch
            </span>

            <h1 className="mt-5 text-[42px] font-bold leading-[1.08] tracking-[-0.04em] sm:text-[52px] md:text-[60px]">
              Let&apos;s make a difference{" "}
              <span className="text-[#166534]">
                together.
              </span>
            </h1>

            <p className="mt-5 max-w-2xl text-[16px] leading-7 text-[#69756D] sm:text-[17px]">
              Have a question, want to donate surplus food, or interested in
              partnering with FoodBridge? We&apos;d love to hear from you.
            </p>
          </div>
        </div>
      </section>


      {/* =====================================================
          CONTACT CONTENT
      ===================================================== */}

      <section className="px-4 py-16 sm:px-6 md:py-20 lg:px-8">
        <div className="mx-auto max-w-[1280px]">

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-[0.85fr_1.15fr]">

            {/* =================================================
                CONTACT INFO
            ================================================= */}

            <div className="rounded-[28px] bg-[#166534] p-7 text-white shadow-[0_20px_50px_rgba(22,101,52,0.12)] sm:p-9">

              <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#BBF7D0]">
                Contact Information
              </span>

              <h2 className="mt-4 text-[28px] font-bold tracking-tight sm:text-[32px]">
                We&apos;re here to help.
              </h2>

              <p className="mt-4 text-[14px] leading-7 text-white/70">
                Whether you&apos;re a restaurant with surplus food, an NGO
                looking for support, or someone who wants to volunteer,
                reach out to us.
              </p>


              {/* Contact Items */}

              <div className="mt-9 space-y-6">

                {/* Email */}

                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10">
                    <Mail size={19} />
                  </div>

                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-white/50">
                      Email
                    </p>

                    <a
                      href="mailto:hello@foodbridge.org"
                      className="mt-1 block text-sm font-medium text-white transition-colors hover:text-[#BBF7D0]"
                    >
                      hello@foodbridge.org
                    </a>
                  </div>
                </div>


                {/* Phone */}

                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10">
                    <Phone size={19} />
                  </div>

                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-white/50">
                      Phone
                    </p>

                    <a
                      href="tel:+910000000000"
                      className="mt-1 block text-sm font-medium text-white transition-colors hover:text-[#BBF7D0]"
                    >
                      +91 00000 00000
                    </a>
                  </div>
                </div>


                {/* Location */}

                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10">
                    <MapPin size={19} />
                  </div>

                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-white/50">
                      Location
                    </p>

                    <p className="mt-1 text-sm font-medium leading-6 text-white">
                      Mumbai, Maharashtra
                      <br />
                      India
                    </p>
                  </div>
                </div>


                {/* Working Hours */}

                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10">
                    <Clock size={19} />
                  </div>

                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-white/50">
                      Working Hours
                    </p>

                    <p className="mt-1 text-sm font-medium leading-6 text-white">
                      Monday – Saturday
                      <br />
                      10:00 AM – 6:00 PM
                    </p>
                  </div>
                </div>

              </div>


              {/* Volunteer CTA */}

              <div className="mt-10 border-t border-white/10 pt-7">
                <p className="text-[13px] text-white/60">
                  Want to contribute your time?
                </p>

                <Link
                  href="/volunteer"
                  className="mt-3 inline-flex items-center gap-2 text-sm font-bold text-[#BBF7D0] transition-all hover:gap-3"
                >
                  Become a Volunteer
                  <MessageCircle size={16} />
                </Link>
              </div>

            </div>


            {/* =================================================
                CONTACT FORM
            ================================================= */}

            <div className="rounded-[28px] border border-[#E1EAE3] bg-white p-7 shadow-[0_15px_40px_rgba(20,50,28,0.05)] sm:p-9">

              <div>
                <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#166534]">
                  Send A Message
                </span>

                <h2 className="mt-3 text-[27px] font-bold tracking-tight sm:text-[30px]">
                  How can we help?
                </h2>

                <p className="mt-2 text-sm leading-6 text-[#69756D]">
                  Fill out the form and our team will get back to you.
                </p>
              </div>


              <form className="mt-8 space-y-5">

                {/* Name + Email */}

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

                  <div>
                    <label
                      htmlFor="name"
                      className="mb-2 block text-[12px] font-bold text-[#344239]"
                    >
                      Your Name
                    </label>

                    <input
                      id="name"
                      type="text"
                      placeholder="Enter your name"
                      className="h-12 w-full rounded-xl border border-[#DCE6DE] bg-[#FBFDFC] px-4 text-sm text-[#17221B] outline-none transition-all placeholder:text-[#A0AAA3] focus:border-[#86B88E] focus:ring-4 focus:ring-[#DCFCE7]/60"
                    />
                  </div>


                  <div>
                    <label
                      htmlFor="email"
                      className="mb-2 block text-[12px] font-bold text-[#344239]"
                    >
                      Email Address
                    </label>

                    <input
                      id="email"
                      type="email"
                      placeholder="you@example.com"
                      className="h-12 w-full rounded-xl border border-[#DCE6DE] bg-[#FBFDFC] px-4 text-sm text-[#17221B] outline-none transition-all placeholder:text-[#A0AAA3] focus:border-[#86B88E] focus:ring-4 focus:ring-[#DCFCE7]/60"
                    />
                  </div>

                </div>


                {/* Subject */}

                <div>
                  <label
                    htmlFor="subject"
                    className="mb-2 block text-[12px] font-bold text-[#344239]"
                  >
                    I&apos;m interested in
                  </label>

                  <select
                    id="subject"
                    defaultValue=""
                    className="h-12 w-full rounded-xl border border-[#DCE6DE] bg-[#FBFDFC] px-4 text-sm text-[#536158] outline-none transition-all focus:border-[#86B88E] focus:ring-4 focus:ring-[#DCFCE7]/60"
                  >
                    <option value="" disabled>
                      Select an option
                    </option>
                    <option value="donate">
                      Donating Surplus Food
                    </option>
                    <option value="ngo">
                      NGO Partnership
                    </option>
                    <option value="volunteer">
                      Volunteering
                    </option>
                    <option value="business">
                      Business Partnership
                    </option>
                    <option value="other">
                      General Enquiry
                    </option>
                  </select>
                </div>


                {/* Message */}

                <div>
                  <label
                    htmlFor="message"
                    className="mb-2 block text-[12px] font-bold text-[#344239]"
                  >
                    Message
                  </label>

                  <textarea
                    id="message"
                    rows={6}
                    placeholder="Tell us a little about how we can help..."
                    className="w-full resize-none rounded-xl border border-[#DCE6DE] bg-[#FBFDFC] px-4 py-3 text-sm leading-6 text-[#17221B] outline-none transition-all placeholder:text-[#A0AAA3] focus:border-[#86B88E] focus:ring-4 focus:ring-[#DCFCE7]/60"
                  />
                </div>


                {/* Submit */}

                <button
                  type="submit"
                  className="group inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#166534] px-6 text-sm font-bold text-white shadow-[0_8px_20px_rgba(22,101,52,0.14)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#14532D] hover:shadow-[0_12px_25px_rgba(22,101,52,0.2)]"
                >
                  Send Message

                  <Send
                    size={16}
                    className="transition-transform duration-200 group-hover:translate-x-0.5"
                  />
                </button>

              </form>

            </div>

          </div>

        </div>
      </section>


      {/* =====================================================
          BOTTOM CTA
      ===================================================== */}

      <section className="px-4 pb-16 sm:px-6 md:pb-20 lg:px-8">
        <div className="mx-auto max-w-[1000px] rounded-[28px] border border-[#D9E8DC] bg-white px-6 py-10 text-center shadow-[0_12px_35px_rgba(20,50,28,0.05)] sm:px-10">

          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-[#DCFCE7] text-[#166534]">
            <HeartIcon />
          </div>

          <h2 className="mt-5 text-2xl font-bold tracking-tight sm:text-3xl">
            Every conversation can create an impact.
          </h2>

          <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-[#69756D]">
            From one meal to thousands, your support can help us build a
            stronger bridge between surplus food and communities in need.
          </p>

          <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              href="/donate-food"
              className="inline-flex min-h-11 items-center justify-center rounded-xl bg-[#166534] px-5 text-sm font-bold text-white transition hover:bg-[#14532D]"
            >
              Donate Surplus Food
            </Link>

            <Link
              href="/volunteer"
              className="inline-flex min-h-11 items-center justify-center rounded-xl border border-[#D5E0D7] bg-white px-5 text-sm font-bold text-[#26352B] transition hover:bg-[#F7FBF7]"
            >
              Join as Volunteer
            </Link>
          </div>

        </div>
      </section>

    </main>
  );
}


/* Small local icon component */

function HeartIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className="h-6 w-6"
      aria-hidden="true"
    >
      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78L12 21.23l8.84-8.84a5.5 5.5 0 0 0 0-7.78Z" />
    </svg>
  );
}