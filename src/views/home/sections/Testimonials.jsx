import {
  Quote,
  Star,
  Heart,
} from "lucide-react";

import SectionTitle from "@/components/SectionTitle";
import { testimonials } from "@/data/testimonials";

export default function Testimonials() {
  return (
    <section className="bg-[#F8FAF8] px-4 py-20 sm:px-6 md:py-24 lg:px-8">
      <div className="mx-auto max-w-[1280px]">

        <SectionTitle
          eyebrow="Stories From The Community"
          title="Small actions. Real people. Meaningful impact."
          description="FoodBridge brings together people and organizations who believe that good food should reach people, not land in the bin."
        />

        {/* Testimonials */}

        <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">

          {testimonials.map((testimonial) => (
            <article
              key={testimonial.id}
              className="group relative rounded-[24px] border border-[#E2EAE3] bg-white p-7 shadow-[0_8px_30px_rgba(20,50,28,0.04)] transition-all duration-300 hover:-translate-y-1 hover:border-[#C8DEC9] hover:shadow-[0_18px_45px_rgba(20,50,28,0.08)] sm:p-8"
            >

              {/* Quote Icon */}

              <div className="flex items-center justify-between">

                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#DCFCE7] text-[#166534]">
                  <Quote size={20} strokeWidth={2} />
                </div>

                {/* Stars */}

                <div className="flex items-center gap-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star
                      key={star}
                      size={14}
                      className="text-[#F59E0B]"
                      fill="currentColor"
                    />
                  ))}
                </div>

              </div>

              {/* Message */}

              <p className="mt-7 min-h-[145px] text-[14px] leading-7 text-[#5F6C63]">
                “{testimonial.message}”
              </p>

              {/* Divider */}

              <div className="my-6 h-px bg-[#E9EFEB]" />

              {/* Person */}

              <div className="flex items-center gap-3">

                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#166534] text-[12px] font-bold text-white">
                  {testimonial.initials}
                </div>

                <div className="min-w-0">
                  <h3 className="truncate text-[14px] font-bold text-[#17221B]">
                    {testimonial.name}
                  </h3>

                  <p className="mt-0.5 text-[11px] font-medium text-[#7A857D]">
                    {testimonial.role}
                  </p>

                  <p className="mt-0.5 truncate text-[10px] text-[#9AA69E]">
                    {testimonial.organization}
                  </p>
                </div>

              </div>

              {/* Decorative Heart */}

              <div className="pointer-events-none absolute bottom-6 right-7 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <Heart
                  size={18}
                  className="text-[#DCFCE7]"
                  fill="currentColor"
                />
              </div>

            </article>
          ))}

        </div>

        {/* Bottom CTA */}

        <div className="mt-12 flex flex-col items-center justify-between gap-5 rounded-[24px] border border-[#D9E8DC] bg-white px-6 py-6 shadow-[0_8px_30px_rgba(20,50,28,0.04)] sm:flex-row sm:px-8">

          <div className="flex items-center gap-4">

            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#DCFCE7] text-[#166534]">
              <Heart size={20} fill="currentColor" />
            </div>

            <div>
              <p className="text-[14px] font-bold text-[#26352B]">
                Your story could be next.
              </p>

              <p className="mt-1 text-[12px] text-[#7A857D]">
                Join the FoodBridge community and make a difference.
              </p>
            </div>

          </div>

          <a
            href="/volunteer"
            className="inline-flex min-h-11 items-center justify-center rounded-xl bg-[#166534] px-5 text-[13px] font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#14532D]"
          >
            Join FoodBridge
          </a>

        </div>

      </div>
    </section>
  );
}