"use client";

import {
  ArrowRight,
  Menu,
  Mic,
  Sprout,
  X,
} from "lucide-react";
import { useState } from "react";

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <main className="min-h-screen overflow-x-hidden bg-[#F7F8F3] text-[#173B2A]">

      {/* ================= HEADER ================= */}
      <header className="sticky top-0 z-50 border-b border-[#DDE5DC] bg-white/95 backdrop-blur">
        <div className="mx-auto flex min-h-[72px] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">

          {/* Logo */}
          <div className="flex min-w-0 items-center gap-2.5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#176B45] text-white sm:h-11 sm:w-11">
              <Sprout size={23} />
            </div>

            <div className="min-w-0">
              <h1 className="text-lg font-bold tracking-tight sm:text-xl">
                Krishi<span className="text-[#C58A18]">flow</span>
              </h1>

              <p className="hidden truncate text-[9px] font-medium uppercase tracking-wider text-gray-500 sm:block">
                Smart Agricultural Procurement
              </p>
            </div>
          </div>

          {/* Desktop navigation */}
          <div className="hidden items-center gap-3 md:flex">
            <button className="rounded-lg border border-[#CBD8CE] bg-white px-4 py-2 text-sm font-medium transition hover:bg-[#F2F6F1]">
              English
            </button>

            <button className="rounded-lg bg-[#176B45] px-5 py-2.5 text-sm font-bold text-white transition hover:bg-[#125638]">
              Login
            </button>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Open menu"
            className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#CBD8CE] md:hidden"
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div className="border-t border-[#DDE5DC] bg-white px-4 py-4 md:hidden">
            <div className="flex flex-col gap-3">
              <button className="w-full rounded-xl border border-[#CBD8CE] px-4 py-3 text-left font-medium">
                English
              </button>

              <button className="w-full rounded-xl bg-[#176B45] px-4 py-3 font-bold text-white">
                Login
              </button>
            </div>
          </div>
        )}
      </header>


      {/* ================= HERO ================= */}
      <section className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-20">

        <div className="grid w-full gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:gap-16">

          {/* ================= LEFT ================= */}
          <div className="min-w-0">

            {/* Badge */}
            <div className="mb-5 inline-flex max-w-full items-center gap-2 rounded-full bg-[#E5F1E9] px-3 py-2 text-xs font-semibold text-[#176B45] sm:px-4 sm:text-sm">
              <span className="h-2 w-2 shrink-0 rounded-full bg-[#2E8B57]" />
              <span className="truncate">
                Smart Procurement • Real-Time Queue
              </span>
            </div>

            {/* Heading */}
            <h2 className="text-3xl font-extrabold leading-[1.1] tracking-tight sm:text-4xl md:text-5xl lg:text-6xl">
              Intelligent Crop Procurement{" "}
              <span className="text-[#176B45]">
                & Real-Time Queue Management
              </span>
            </h2>

            {/* Description */}
            <p className="mt-5 max-w-2xl text-base leading-7 text-gray-600 sm:mt-6 sm:text-lg sm:leading-8">
              Book your procurement slot, receive a digital token, track your
              queue in real time, get instant notifications, and monitor your
              DBT payment — all from one farmer-friendly platform.
            </p>


            {/* ================= JOURNEY ================= */}
            <div className="mt-7 grid grid-cols-2 gap-2.5 sm:mt-8 sm:grid-cols-5 sm:gap-3">

              {[
                "Book Slot",
                "Digital Token",
                "Live Queue",
                "Notifications",
                "DBT Payment",
              ].map((item, index) => (
                <div
                  key={item}
                  className="rounded-xl border border-[#DDE5DC] bg-white p-3 shadow-sm sm:p-3.5"
                >
                  <div className="mb-2 flex h-7 w-7 items-center justify-center rounded-full bg-[#176B45] text-xs font-bold text-white">
                    {index + 1}
                  </div>

                  <p className="text-xs font-semibold leading-4 text-gray-700 sm:text-sm">
                    {item}
                  </p>
                </div>
              ))}

            </div>


            {/* ================= BUTTONS ================= */}
            <div className="mt-7 flex flex-col gap-3 sm:mt-9 sm:flex-row">

              <button className="flex min-h-[52px] w-full items-center justify-center gap-2 rounded-xl bg-[#176B45] px-6 py-3.5 font-bold text-white shadow-sm transition hover:bg-[#125638] sm:w-auto sm:px-7">
                Get Started
                <ArrowRight size={19} />
              </button>

              <button className="min-h-[52px] w-full rounded-xl border border-[#176B45] bg-white px-6 py-3.5 font-bold text-[#176B45] transition hover:bg-[#F0F6F2] sm:w-auto sm:px-7">
                Check Mandi Status
              </button>

            </div>

          </div>


          {/* ================= LOGIN CARD ================= */}
          <div className="w-full lg:mx-auto lg:max-w-md">

            <div className="rounded-2xl border border-[#DDE5DC] bg-white p-5 shadow-lg sm:rounded-3xl sm:p-7">

              <div className="mb-6 sm:mb-7">
                <p className="text-xs font-bold tracking-wide text-[#C58A18] sm:text-sm">
                  WELCOME TO KRISHIFLOW
                </p>

                <h3 className="mt-2 text-2xl font-bold sm:text-3xl">
                  Login to continue
                </h3>

                <p className="mt-2 text-sm leading-6 text-gray-500">
                  Access your procurement dashboard securely.
                </p>
              </div>


              <div className="space-y-4 sm:space-y-5">

                {/* Mobile */}
                <div>
                  <label className="mb-2 block text-sm font-semibold">
                    Mobile Number
                  </label>

                  <input
                    type="tel"
                    inputMode="numeric"
                    placeholder="Enter mobile number"
                    className="min-h-[50px] w-full rounded-xl border border-gray-300 px-4 py-3 text-base outline-none transition focus:border-[#176B45] focus:ring-2 focus:ring-[#176B45]/20"
                  />
                </div>


                {/* Password */}
                <div>
                  <label className="mb-2 block text-sm font-semibold">
                    Password
                  </label>

                  <input
                    type="password"
                    placeholder="Enter password"
                    className="min-h-[50px] w-full rounded-xl border border-gray-300 px-4 py-3 text-base outline-none transition focus:border-[#176B45] focus:ring-2 focus:ring-[#176B45]/20"
                  />
                </div>


                <div className="text-right">
                  <button className="text-sm font-semibold text-[#176B45] hover:underline">
                    Forgot password?
                  </button>
                </div>


                <button className="min-h-[52px] w-full rounded-xl bg-[#176B45] py-3.5 font-bold text-white transition hover:bg-[#125638]">
                  Login
                </button>

              </div>


              {/* Divider */}
              <div className="my-5 flex items-center gap-3 sm:my-6">
                <div className="h-px flex-1 bg-gray-200" />
                <span className="text-xs text-gray-400">OR</span>
                <div className="h-px flex-1 bg-gray-200" />
              </div>


              {/* Register */}
              <button className="min-h-[50px] w-full rounded-xl border border-[#C58A18] py-3 font-semibold text-[#8A620F] transition hover:bg-[#FFF9EA]">
                Create New Account
              </button>


              {/* Voice */}
              <button className="mt-3 flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[#F3F7F3] py-3 text-sm font-semibold text-[#176B45] transition hover:bg-[#E8F0E9]">
                <Mic size={18} />
                Login with Voice Assistance
              </button>

            </div>

          </div>

        </div>
      </section>


      {/* ================= IMPACT ================= */}
      <section className="border-y border-[#DDE5DC] bg-white">
        <div className="mx-auto grid max-w-7xl grid-cols-1 divide-y divide-[#DDE5DC] px-4 py-2 sm:grid-cols-3 sm:divide-x sm:divide-y-0 sm:px-6 lg:px-8">

          <div className="px-4 py-5 text-center">
            <p className="text-2xl font-extrabold text-[#176B45] sm:text-3xl">
              70%
            </p>
            <p className="mt-1 text-xs font-medium text-gray-500 sm:text-sm">
              Queue Reduction
            </p>
          </div>

          <div className="px-4 py-5 text-center">
            <p className="text-2xl font-extrabold text-[#176B45] sm:text-3xl">
              Zero
            </p>
            <p className="mt-1 text-xs font-medium text-gray-500 sm:text-sm">
              Post-Harvest Spoilage
            </p>
          </div>

          <div className="px-4 py-5 text-center">
            <p className="text-2xl font-extrabold text-[#176B45] sm:text-3xl">
              100%
            </p>
            <p className="mt-1 text-xs font-medium text-gray-500 sm:text-sm">
              Direct DBT Transfers
            </p>
          </div>

        </div>
      </section>


      {/* ================= FLOATING VOICE BUTTON ================= */}
      <button
        aria-label="Voice assistance"
        className="fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#176B45] text-white shadow-xl transition hover:scale-105 hover:bg-[#125638] sm:bottom-7 sm:right-7"
      >
        <Mic size={23} />
      </button>

    </main>
  );
}