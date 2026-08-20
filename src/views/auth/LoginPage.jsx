"use client";

import Link from "next/link";
import { Mail, Lock, ArrowRight, Heart, Eye, EyeOff } from "lucide-react";
import { useState } from "react";

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <main className="min-h-[calc(100vh-76px)] bg-[#F8FAF8] px-4 py-10 sm:px-6 md:py-16 lg:px-8">

      <div className="mx-auto grid w-full max-w-[1050px] overflow-hidden rounded-[28px] border border-[#E1EAE3] bg-white shadow-[0_20px_60px_rgba(20,50,28,0.07)] lg:grid-cols-[0.9fr_1.1fr]">

        {/* =====================================================
            LEFT SIDE
        ===================================================== */}

        <div className="relative hidden overflow-hidden bg-[#166534] p-10 text-white lg:block">

          <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-white/10" />
          <div className="absolute -bottom-24 -left-20 h-72 w-72 rounded-full bg-[#22C55E]/20" />

          <div className="relative z-10 flex h-full flex-col">

            <Link href="/" className="inline-flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10">
                <Heart size={21} fill="currentColor" />
              </div>

              <div>
                <p className="text-xl font-bold">
                  Food<span className="text-[#BBF7D0]">Bridge</span>
                </p>

                <p className="mt-0.5 text-[8px] font-semibold uppercase tracking-[0.15em] text-white/50">
                  Turning Surplus Into Support
                </p>
              </div>
            </Link>

            <div className="my-auto py-16">

              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#BBF7D0]">
                Welcome Back
              </p>

              <h1 className="mt-4 text-[42px] font-bold leading-[1.08] tracking-[-0.04em]">
                Good to see
                <br />
                you again.
              </h1>

              <p className="mt-5 max-w-sm text-sm leading-7 text-white/65">
                Sign in to continue making an impact and help connect surplus
                food with communities that need it.
              </p>

            </div>

            <div className="flex items-center gap-2 text-xs text-white/50">
              <Heart size={14} fill="currentColor" />
              <span>Every meal matters.</span>
            </div>

          </div>
        </div>


        {/* =====================================================
            RIGHT SIDE - FORM
        ===================================================== */}

        <div className="p-6 sm:p-9 md:p-12">

          {/* Mobile Logo */}

          <div className="mb-8 lg:hidden">
            <Link href="/" className="inline-flex items-center gap-3">

              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#166534] text-white">
                <Heart size={19} fill="currentColor" />
              </div>

              <div>
                <p className="text-lg font-bold text-[#17221B]">
                  Food<span className="text-[#166534]">Bridge</span>
                </p>

                <p className="text-[8px] font-semibold uppercase tracking-[0.12em] text-[#89958C]">
                  Turning Surplus Into Support
                </p>
              </div>

            </Link>
          </div>


          <div className="mx-auto max-w-[430px]">

            <div>
              <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#166534]">
                Account Login
              </span>

              <h2 className="mt-3 text-[30px] font-bold tracking-tight text-[#17221B]">
                Welcome back!
              </h2>

              <p className="mt-2 text-sm leading-6 text-[#69756D]">
                Enter your details to access your FoodBridge account.
              </p>
            </div>


            <form className="mt-8 space-y-5">

              {/* Email */}

              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block text-[12px] font-bold text-[#344239]"
                >
                  Email Address
                </label>

                <div className="relative">
                  <Mail
                    size={17}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-[#8B978F]"
                  />

                  <input
                    id="email"
                    type="email"
                    placeholder="you@example.com"
                    className="h-12 w-full rounded-xl border border-[#DCE6DE] bg-[#FBFDFC] pl-11 pr-4 text-sm text-[#17221B] outline-none transition-all placeholder:text-[#A0AAA3] focus:border-[#86B88E] focus:ring-4 focus:ring-[#DCFCE7]/60"
                  />
                </div>
              </div>


              {/* Password */}

              <div>
                <div className="mb-2 flex items-center justify-between">

                  <label
                    htmlFor="password"
                    className="text-[12px] font-bold text-[#344239]"
                  >
                    Password
                  </label>

                  <Link
                    href="#"
                    className="text-[11px] font-semibold text-[#166534] hover:underline"
                  >
                    Forgot password?
                  </Link>

                </div>

                <div className="relative">

                  <Lock
                    size={17}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-[#8B978F]"
                  />

                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password"
                    className="h-12 w-full rounded-xl border border-[#DCE6DE] bg-[#FBFDFC] pl-11 pr-12 text-sm text-[#17221B] outline-none transition-all placeholder:text-[#A0AAA3] focus:border-[#86B88E] focus:ring-4 focus:ring-[#DCFCE7]/60"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-lg text-[#7A857D] transition hover:bg-[#F0F5F1] hover:text-[#166534]"
                    aria-label={
                      showPassword ? "Hide password" : "Show password"
                    }
                  >
                    {showPassword ? (
                      <EyeOff size={17} />
                    ) : (
                      <Eye size={17} />
                    )}
                  </button>

                </div>
              </div>


              {/* Remember */}

              <label className="flex cursor-pointer items-center gap-2.5">
                <input
                  type="checkbox"
                  className="h-4 w-4 rounded border-[#CBD8CE] accent-[#166534]"
                />

                <span className="text-xs text-[#69756D]">
                  Remember me
                </span>
              </label>


              {/* Submit */}

              <button
                type="submit"
                className="group flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#166534] px-6 text-sm font-bold text-white shadow-[0_8px_20px_rgba(22,101,52,0.14)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#14532D] hover:shadow-[0_12px_25px_rgba(22,101,52,0.2)]"
              >
                Sign In

                <ArrowRight
                  size={17}
                  className="transition-transform duration-200 group-hover:translate-x-1"
                />
              </button>

            </form>


            {/* Register */}

            <div className="mt-8 border-t border-[#E7EDE8] pt-6 text-center">

              <p className="text-sm text-[#69756D]">
                Don&apos;t have an account?{" "}

                <Link
                  href="/register"
                  className="font-bold text-[#166534] hover:underline"
                >
                  Create one
                </Link>
              </p>

            </div>

          </div>

        </div>

      </div>

    </main>
  );
}