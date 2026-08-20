"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  CalendarClock,
  CheckCircle2,
  Clock3,
  FileImage,
  Heart,
  ImagePlus,
  MapPin,
  Package,
  Phone,
  Send,
  ShieldCheck,
  Utensils,
  Users,
  X,
} from "lucide-react";

export default function DonateFoodPage() {
  const [imagePreview, setImagePreview] = useState(null);

  const handleImageChange = (event) => {
    const file = event.target.files?.[0];

    if (!file) return;

    const imageUrl = URL.createObjectURL(file);
    setImagePreview(imageUrl);
  };

  const removeImage = () => {
    setImagePreview(null);
  };

  return (
    <main className="min-h-screen bg-[#F8FAF8]">

      {/* =====================================================
          PAGE HERO
      ===================================================== */}

      <section className="relative overflow-hidden border-b border-[#E3ECE5] bg-white">

        {/* Decorative Background */}

        <div className="pointer-events-none absolute -right-32 -top-32 h-[360px] w-[360px] rounded-full bg-[#DCFCE7]/70 blur-3xl" />

        <div className="pointer-events-none absolute -bottom-40 -left-32 h-[300px] w-[300px] rounded-full bg-[#FEF3C7]/50 blur-3xl" />

        <div className="relative mx-auto max-w-[1280px] px-4 py-12 sm:px-6 md:py-16 lg:px-8">

          {/* Back */}

          <Link
            href="/"
            className="group inline-flex items-center gap-2 text-[13px] font-semibold text-[#69756D] transition-colors hover:text-[#166534]"
          >
            <ArrowLeft
              size={16}
              className="transition-transform duration-200 group-hover:-translate-x-1"
            />

            Back to Home
          </Link>

          {/* Hero Content */}

          <div className="mt-8 max-w-[760px]">

            <div className="inline-flex items-center gap-2 rounded-full border border-[#BBE7C5] bg-[#F0FDF4] px-3.5 py-2">

              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#DCFCE7] text-[#166534]">
                <Heart size={13} fill="currentColor" />
              </span>

              <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#166534]">
                Give surplus food a second purpose
              </span>

            </div>

            <h1 className="mt-5 text-[38px] font-bold leading-[1.1] tracking-[-0.04em] text-[#17221B] sm:text-[48px] md:text-[56px]">

              Donate your surplus food.

              <br />

              <span className="text-[#166534]">
                Help someone today.
              </span>

            </h1>

            <p className="mt-5 max-w-[680px] text-[15px] leading-7 text-[#69756D] sm:text-[17px]">
              Have safe, surplus food left over from your restaurant, hotel,
              event, or business? Tell us about it and we&apos;ll help connect
              your donation with an NGO that can put it to good use.
            </p>

          </div>

        </div>
      </section>


      {/* =====================================================
          MAIN CONTENT
      ===================================================== */}

      <section className="px-4 py-12 sm:px-6 md:py-16 lg:px-8">

        <div className="mx-auto grid max-w-[1280px] gap-8 lg:grid-cols-[1fr_360px] lg:items-start">

          {/* =================================================
              DONATION FORM
          ================================================= */}

          <div className="rounded-[28px] border border-[#E0E9E2] bg-white p-5 shadow-[0_12px_40px_rgba(20,50,28,0.05)] sm:p-7 md:p-9">

            {/* Form Header */}

            <div className="border-b border-[#E8EEE9] pb-6">

              <div className="flex items-start gap-4">

                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#DCFCE7] text-[#166534]">
                  <Package size={23} />
                </div>

                <div>

                  <h2 className="text-[21px] font-bold tracking-tight text-[#17221B]">
                    Donation Details
                  </h2>

                  <p className="mt-1 text-[13px] leading-6 text-[#7A857D]">
                    Please provide some basic information about your surplus
                    food.
                  </p>

                </div>

              </div>

            </div>


            {/* =================================================
                BUSINESS INFORMATION
            ================================================= */}

            <div className="pt-7">

              <div className="mb-5">

                <h3 className="text-[15px] font-bold text-[#26352B]">
                  Business Information
                </h3>

                <p className="mt-1 text-[12px] text-[#8A958D]">
                  Tell us where the donation is coming from.
                </p>

              </div>

              <div className="grid gap-5 sm:grid-cols-2">

                {/* Business Name */}

                <div>

                  <label
                    htmlFor="businessName"
                    className="mb-2 block text-[12px] font-semibold text-[#425047]"
                  >
                    Business / Restaurant Name
                  </label>

                  <div className="relative">

                    <Building2
                      size={17}
                      className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#94A09A]"
                    />

                    <input
                      id="businessName"
                      type="text"
                      placeholder="e.g. Green Leaf Restaurant"
                      className="h-12 w-full rounded-xl border border-[#DCE6DE] bg-white pl-11 pr-4 text-[13px] text-[#26352B] outline-none transition-all placeholder:text-[#A3ADA6] focus:border-[#7FBA8A] focus:ring-4 focus:ring-[#DCFCE7]/50"
                    />

                  </div>

                </div>


                {/* Contact Person */}

                <div>

                  <label
                    htmlFor="contactPerson"
                    className="mb-2 block text-[12px] font-semibold text-[#425047]"
                  >
                    Contact Person
                  </label>

                  <input
                    id="contactPerson"
                    type="text"
                    placeholder="Your full name"
                    className="h-12 w-full rounded-xl border border-[#DCE6DE] bg-white px-4 text-[13px] text-[#26352B] outline-none transition-all placeholder:text-[#A3ADA6] focus:border-[#7FBA8A] focus:ring-4 focus:ring-[#DCFCE7]/50"
                  />

                </div>


                {/* Phone */}

                <div>

                  <label
                    htmlFor="phone"
                    className="mb-2 block text-[12px] font-semibold text-[#425047]"
                  >
                    Contact Number
                  </label>

                  <div className="relative">

                    <Phone
                      size={17}
                      className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#94A09A]"
                    />

                    <input
                      id="phone"
                      type="tel"
                      placeholder="+91 00000 00000"
                      className="h-12 w-full rounded-xl border border-[#DCE6DE] bg-white pl-11 pr-4 text-[13px] text-[#26352B] outline-none transition-all placeholder:text-[#A3ADA6] focus:border-[#7FBA8A] focus:ring-4 focus:ring-[#DCFCE7]/50"
                    />

                  </div>

                </div>


                {/* Email */}

                <div>

                  <label
                    htmlFor="email"
                    className="mb-2 block text-[12px] font-semibold text-[#425047]"
                  >
                    Email Address
                  </label>

                  <input
                    id="email"
                    type="email"
                    placeholder="you@example.com"
                    className="h-12 w-full rounded-xl border border-[#DCE6DE] bg-white px-4 text-[13px] text-[#26352B] outline-none transition-all placeholder:text-[#A3ADA6] focus:border-[#7FBA8A] focus:ring-4 focus:ring-[#DCFCE7]/50"
                  />

                </div>

              </div>

            </div>


            {/* =================================================
                FOOD INFORMATION
            ================================================= */}

            <div className="mt-9 border-t border-[#E8EEE9] pt-8">

              <div className="mb-5">

                <h3 className="text-[15px] font-bold text-[#26352B]">
                  Food Information
                </h3>

                <p className="mt-1 text-[12px] text-[#8A958D]">
                  Help us understand what food is available.
                </p>

              </div>

              <div className="grid gap-5 sm:grid-cols-2">

                {/* Food Name */}

                <div className="sm:col-span-2">

                  <label
                    htmlFor="foodName"
                    className="mb-2 block text-[12px] font-semibold text-[#425047]"
                  >
                    Food Name
                  </label>

                  <input
                    id="foodName"
                    type="text"
                    placeholder="e.g. Rice, Dal, Chapati, Vegetable Curry"
                    className="h-12 w-full rounded-xl border border-[#DCE6DE] bg-white px-4 text-[13px] text-[#26352B] outline-none transition-all placeholder:text-[#A3ADA6] focus:border-[#7FBA8A] focus:ring-4 focus:ring-[#DCFCE7]/50"
                  />

                </div>


                {/* Food Type */}

                <div>

                  <label
                    htmlFor="foodType"
                    className="mb-2 block text-[12px] font-semibold text-[#425047]"
                  >
                    Food Type
                  </label>

                  <select
                    id="foodType"
                    className="h-12 w-full rounded-xl border border-[#DCE6DE] bg-white px-4 text-[13px] text-[#59655D] outline-none transition-all focus:border-[#7FBA8A] focus:ring-4 focus:ring-[#DCFCE7]/50"
                    defaultValue=""
                  >
                    <option value="" disabled>
                      Select food type
                    </option>

                    <option value="veg">
                      Vegetarian
                    </option>

                    <option value="non-veg">
                      Non-Vegetarian
                    </option>

                    <option value="mixed">
                      Mixed
                    </option>

                    <option value="other">
                      Other
                    </option>

                  </select>

                </div>


                {/* Quantity */}

                <div>

                  <label
                    htmlFor="quantity"
                    className="mb-2 block text-[12px] font-semibold text-[#425047]"
                  >
                    Approximate Quantity
                  </label>

                  <div className="flex gap-2">

                    <input
                      id="quantity"
                      type="number"
                      min="1"
                      placeholder="e.g. 25"
                      className="h-12 min-w-0 flex-1 rounded-xl border border-[#DCE6DE] bg-white px-4 text-[13px] text-[#26352B] outline-none transition-all placeholder:text-[#A3ADA6] focus:border-[#7FBA8A] focus:ring-4 focus:ring-[#DCFCE7]/50"
                    />

                    <select
                      className="h-12 w-[105px] rounded-xl border border-[#DCE6DE] bg-white px-3 text-[12px] text-[#59655D] outline-none focus:border-[#7FBA8A] focus:ring-4 focus:ring-[#DCFCE7]/50"
                      defaultValue="meals"
                    >
                      <option value="meals">Meals</option>
                      <option value="kg">Kg</option>
                      <option value="litres">Litres</option>
                      <option value="packets">Packets</option>
                    </select>

                  </div>

                </div>


                {/* Prepared Date */}

                <div>

                  <label
                    htmlFor="preparedDate"
                    className="mb-2 block text-[12px] font-semibold text-[#425047]"
                  >
                    Prepared Date
                  </label>

                  <div className="relative">

                    <CalendarClock
                      size={17}
                      className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#94A09A]"
                    />

                    <input
                      id="preparedDate"
                      type="date"
                      className="h-12 w-full rounded-xl border border-[#DCE6DE] bg-white pl-11 pr-4 text-[13px] text-[#59655D] outline-none transition-all focus:border-[#7FBA8A] focus:ring-4 focus:ring-[#DCFCE7]/50"
                    />

                  </div>

                </div>


                {/* Best Before */}

                <div>

                  <label
                    htmlFor="bestBefore"
                    className="mb-2 block text-[12px] font-semibold text-[#425047]"
                  >
                    Best Before / Use By
                  </label>

                  <div className="relative">

                    <Clock3
                      size={17}
                      className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#94A09A]"
                    />

                    <input
                      id="bestBefore"
                      type="datetime-local"
                      className="h-12 w-full rounded-xl border border-[#DCE6DE] bg-white pl-11 pr-4 text-[13px] text-[#59655D] outline-none transition-all focus:border-[#7FBA8A] focus:ring-4 focus:ring-[#DCFCE7]/50"
                    />

                  </div>

                </div>

              </div>

            </div>


            {/* =================================================
                PICKUP INFORMATION
            ================================================= */}

            <div className="mt-9 border-t border-[#E8EEE9] pt-8">

              <div className="mb-5">

                <h3 className="text-[15px] font-bold text-[#26352B]">
                  Pickup Information
                </h3>

                <p className="mt-1 text-[12px] text-[#8A958D]">
                  Where and when should the donation be collected?
                </p>

              </div>

              <div className="grid gap-5 sm:grid-cols-2">

                {/* Address */}

                <div className="sm:col-span-2">

                  <label
                    htmlFor="address"
                    className="mb-2 block text-[12px] font-semibold text-[#425047]"
                  >
                    Pickup Address
                  </label>

                  <div className="relative">

                    <MapPin
                      size={17}
                      className="absolute left-3.5 top-4 text-[#94A09A]"
                    />

                    <textarea
                      id="address"
                      rows="3"
                      placeholder="Enter complete pickup address"
                      className="w-full resize-none rounded-xl border border-[#DCE6DE] bg-white py-3.5 pl-11 pr-4 text-[13px] leading-6 text-[#26352B] outline-none transition-all placeholder:text-[#A3ADA6] focus:border-[#7FBA8A] focus:ring-4 focus:ring-[#DCFCE7]/50"
                    />

                  </div>

                </div>


                {/* Pickup Date */}

                <div>

                  <label
                    htmlFor="pickupDate"
                    className="mb-2 block text-[12px] font-semibold text-[#425047]"
                  >
                    Preferred Pickup Date
                  </label>

                  <input
                    id="pickupDate"
                    type="date"
                    className="h-12 w-full rounded-xl border border-[#DCE6DE] bg-white px-4 text-[13px] text-[#59655D] outline-none focus:border-[#7FBA8A] focus:ring-4 focus:ring-[#DCFCE7]/50"
                  />

                </div>


                {/* Pickup Time */}

                <div>

                  <label
                    htmlFor="pickupTime"
                    className="mb-2 block text-[12px] font-semibold text-[#425047]"
                  >
                    Preferred Pickup Time
                  </label>

                  <input
                    id="pickupTime"
                    type="time"
                    className="h-12 w-full rounded-xl border border-[#DCE6DE] bg-white px-4 text-[13px] text-[#59655D] outline-none focus:border-[#7FBA8A] focus:ring-4 focus:ring-[#DCFCE7]/50"
                  />

                </div>

              </div>

            </div>


            {/* =================================================
                FOOD IMAGE
            ================================================= */}

            <div className="mt-9 border-t border-[#E8EEE9] pt-8">

              <div className="mb-5">

                <h3 className="text-[15px] font-bold text-[#26352B]">
                  Food Photo
                  <span className="ml-2 text-[11px] font-medium text-[#A0AAA3]">
                    Optional
                  </span>
                </h3>

                <p className="mt-1 text-[12px] text-[#8A958D]">
                  A photo can help NGOs understand the donation better.
                </p>

              </div>

              {!imagePreview ? (
                <label
                  htmlFor="foodImage"
                  className="group flex min-h-[190px] cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-[#CFE0D2] bg-[#F8FCF9] px-5 text-center transition-all hover:border-[#8FC39A] hover:bg-[#F1FBF3]"
                >

                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#DCFCE7] text-[#166534] transition-transform group-hover:scale-105">
                    <ImagePlus size={25} />
                  </div>

                  <p className="mt-4 text-[13px] font-bold text-[#344239]">
                    Upload a food photo
                  </p>

                  <p className="mt-1 text-[11px] text-[#89958D]">
                    JPG, PNG or WEBP · Max 5MB
                  </p>

                  <input
                    id="foodImage"
                    type="file"
                    accept="image/png,image/jpeg,image/webp"
                    onChange={handleImageChange}
                    className="hidden"
                  />

                </label>
              ) : (
                <div className="relative overflow-hidden rounded-2xl border border-[#DCE6DE]">

                  <img
                    src={imagePreview}
                    alt="Food preview"
                    className="h-[250px] w-full object-cover"
                  />

                  <button
                    type="button"
                    onClick={removeImage}
                    className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-black/60 text-white backdrop-blur-sm transition-colors hover:bg-black/80"
                    aria-label="Remove image"
                  >
                    <X size={17} />
                  </button>

                </div>
              )}

            </div>


            {/* =================================================
                NOTES
            ================================================= */}

            <div className="mt-9 border-t border-[#E8EEE9] pt-8">

              <label
                htmlFor="notes"
                className="mb-2 block text-[12px] font-semibold text-[#425047]"
              >
                Additional Notes
                <span className="ml-2 font-medium text-[#A0AAA3]">
                  Optional
                </span>
              </label>

              <textarea
                id="notes"
                rows="4"
                placeholder="Anything else we should know about the food or pickup?"
                className="w-full resize-none rounded-xl border border-[#DCE6DE] bg-white px-4 py-3.5 text-[13px] leading-6 text-[#26352B] outline-none transition-all placeholder:text-[#A3ADA6] focus:border-[#7FBA8A] focus:ring-4 focus:ring-[#DCFCE7]/50"
              />

            </div>


            {/* =================================================
                SUBMIT
            ================================================= */}

            <div className="mt-9 border-t border-[#E8EEE9] pt-7">

              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

                <div className="flex items-start gap-2.5">

                  <ShieldCheck
                    size={18}
                    className="mt-0.5 shrink-0 text-[#16A34A]"
                  />

                  <p className="max-w-[390px] text-[11px] leading-5 text-[#7A857D]">
                    By submitting this donation, you confirm that the food is
                    safe for consumption and suitable for donation.
                  </p>

                </div>

                <button
                  type="button"
                  className="group inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-xl bg-[#166534] px-6 text-[13px] font-bold text-white shadow-[0_8px_20px_rgba(22,101,52,0.16)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#14532D] hover:shadow-[0_12px_25px_rgba(22,101,52,0.22)]"
                >
                  <Send
                    size={16}
                    className="transition-transform duration-200 group-hover:translate-x-0.5"
                  />

                  Submit Donation
                </button>

              </div>

            </div>

          </div>


          {/* =================================================
              SIDEBAR
          ================================================= */}

          <aside className="space-y-5 lg:sticky lg:top-[100px]">

            {/* How It Works */}

            <div className="rounded-[24px] border border-[#DCE9DF] bg-white p-6 shadow-[0_10px_35px_rgba(20,50,28,0.05)]">

              <div className="flex items-center gap-3">

                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#DCFCE7] text-[#166534]">
                  <Heart size={20} fill="currentColor" />
                </div>

                <div>

                  <h3 className="text-[16px] font-bold text-[#17221B]">
                    What happens next?
                  </h3>

                  <p className="mt-0.5 text-[11px] text-[#89958D]">
                    Your donation journey
                  </p>

                </div>

              </div>


              <div className="mt-6 space-y-5">

                {/* Step */}

                <div className="flex gap-3">

                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#DCFCE7] text-[11px] font-bold text-[#166534]">
                    01
                  </div>

                  <div>

                    <p className="text-[13px] font-bold text-[#344239]">
                      Submit your donation
                    </p>

                    <p className="mt-1 text-[11px] leading-5 text-[#89958D]">
                      Share details about the available surplus food.
                    </p>

                  </div>

                </div>


                <div className="ml-4 h-5 w-px bg-[#DCE9DF]" />


                {/* Step */}

                <div className="flex gap-3">

                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#FEF3C7] text-[11px] font-bold text-[#B45309]">
                    02
                  </div>

                  <div>

                    <p className="text-[13px] font-bold text-[#344239]">
                      We verify & match
                    </p>

                    <p className="mt-1 text-[11px] leading-5 text-[#89958D]">
                      FoodBridge connects your donation with a suitable NGO.
                    </p>

                  </div>

                </div>


                <div className="ml-4 h-5 w-px bg-[#DCE9DF]" />


                {/* Step */}

                <div className="flex gap-3">

                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#E0F2FE] text-[11px] font-bold text-[#0369A1]">
                    03
                  </div>

                  <div>

                    <p className="text-[13px] font-bold text-[#344239]">
                      Volunteer pickup
                    </p>

                    <p className="mt-1 text-[11px] leading-5 text-[#89958D]">
                      A nearby volunteer collects and transports the food.
                    </p>

                  </div>

                </div>


                <div className="ml-4 h-5 w-px bg-[#DCE9DF]" />


                {/* Step */}

                <div className="flex gap-3">

                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#FCE7F3] text-[11px] font-bold text-[#BE185D]">
                    04
                  </div>

                  <div>

                    <p className="text-[13px] font-bold text-[#344239]">
                      Food reaches people
                    </p>

                    <p className="mt-1 text-[11px] leading-5 text-[#89958D]">
                      The NGO distributes the rescued food to people in need.
                    </p>

                  </div>

                </div>

              </div>

            </div>


            {/* Trust Card */}

            <div className="rounded-[24px] border border-[#DCE9DF] bg-[#F0FDF4] p-6">

              <div className="flex items-start gap-3">

                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-[#166534] shadow-sm">
                  <ShieldCheck size={20} />
                </div>

                <div>

                  <h3 className="text-[13px] font-bold text-[#31503A]">
                    Safe & Responsible Donations
                  </h3>

                  <p className="mt-2 text-[11px] leading-5 text-[#637268]">
                    Please donate only food that is safe, hygienically stored,
                    and suitable for consumption.
                  </p>

                </div>

              </div>

            </div>


            {/* Need Help */}

            <div className="rounded-[24px] bg-[#166534] p-6 text-white">

              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10">
                <Phone size={19} />
              </div>

              <h3 className="mt-4 text-[15px] font-bold">
                Need help with your donation?
              </h3>

              <p className="mt-2 text-[11px] leading-5 text-white/65">
                Our team can help you understand the donation process.
              </p>

              <Link
                href="/contact"
                className="mt-4 inline-flex items-center gap-2 text-[12px] font-bold text-white transition-all hover:gap-3"
              >
                Contact FoodBridge
                <ArrowRight size={15} />
              </Link>

            </div>

          </aside>

        </div>

      </section>

    </main>
  );
}