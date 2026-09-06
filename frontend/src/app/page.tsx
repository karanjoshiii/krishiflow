"use client";

import { Sprout, ArrowRight } from "lucide-react";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#F7F8F3] text-[#173B2A]">

      {/* Header */}
      <header className="border-b border-[#DDE5DC] bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">

          <div className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#176B45] text-white">
              <Sprout size={23} />
            </div>

            <div>
              <h1 className="text-xl font-bold tracking-tight">
                Krishi<span className="text-[#C58A18]">flow</span>
              </h1>
              <p className="text-[10px] font-medium uppercase tracking-wider text-gray-500">
                Smart Agricultural Procurement
              </p>
            </div>
          </div>

          <button className="rounded-lg border border-[#CBD8CE] px-4 py-2 text-sm font-medium hover:bg-[#F2F6F1]">
            English
          </button>

        </div>
      </header>


      {/* Hero */}
      <section className="mx-auto flex min-h-[calc(100vh-73px)] max-w-7xl items-center px-5 py-16">

        <div className="grid w-full gap-14 lg:grid-cols-2 lg:items-center">

          {/* Left */}
          <div>

            <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-[#E5F1E9] px-4 py-2 text-sm font-semibold text-[#176B45]">
              <span className="h-2 w-2 rounded-full bg-[#2E8B57]" />
              Smart Procurement • Real-Time Queue
            </div>

            <h2 className="max-w-3xl text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              Intelligent Crop Procurement &
              <span className="text-[#176B45]"> Real-Time Queue Management</span>
            </h2>

            <p className="mt-6 max-w-2xl text-lg leading-8 text-gray-600">
              Book your procurement slot, receive a digital token, track your
              queue in real time, get instant notifications, and monitor your
              DBT payment — all from one farmer-friendly platform.
            </p>

            {/* Journey */}
            <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-5">

              {[
                "Book Slot",
                "Digital Token",
                "Live Queue",
                "Notifications",
                "DBT Payment",
              ].map((item, index) => (
                <div
                  key={item}
                  className="rounded-xl border border-[#DDE5DC] bg-white p-3"
                >
                  <div className="mb-2 flex h-7 w-7 items-center justify-center rounded-full bg-[#176B45] text-xs font-bold text-white">
                    {index + 1}
                  </div>

                  <p className="text-xs font-semibold text-gray-700">
                    {item}
                  </p>
                </div>
              ))}

            </div>

            {/* Buttons */}
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">

              <button className="flex items-center justify-center gap-2 rounded-xl bg-[#176B45] px-7 py-4 font-bold text-white shadow-sm transition hover:bg-[#125638]">
                Get Started
                <ArrowRight size={19} />
              </button>

              <button className="rounded-xl border border-[#176B45] bg-white px-7 py-4 font-bold text-[#176B45] transition hover:bg-[#F0F6F2]">
                Check Mandi Status
              </button>

            </div>

          </div>


          {/* Right - Login Card */}
          <div className="mx-auto w-full max-w-md">

            <div className="rounded-3xl border border-[#DDE5DC] bg-white p-7 shadow-xl">

              <div className="mb-7">
                <p className="text-sm font-semibold text-[#C58A18]">
                  WELCOME TO KRISHIFLOW
                </p>

                <h3 className="mt-2 text-3xl font-bold">
                  Login to continue
                </h3>

                <p className="mt-2 text-sm text-gray-500">
                  Access your procurement dashboard securely.
                </p>
              </div>


              <div className="space-y-5">

                <div>
                  <label className="mb-2 block text-sm font-semibold">
                    Mobile Number
                  </label>

                  <input
                    type="tel"
                    placeholder="Enter mobile number"
                    className="w-full rounded-xl border border-gray-300 px-4 py-3.5 outline-none transition focus:border-[#176B45] focus:ring-2 focus:ring-[#176B45]/20"
                  />
                </div>


                <div>
                  <label className="mb-2 block text-sm font-semibold">
                    Password
                  </label>

                  <input
                    type="password"
                    placeholder="Enter password"
                    className="w-full rounded-xl border border-gray-300 px-4 py-3.5 outline-none transition focus:border-[#176B45] focus:ring-2 focus:ring-[#176B45]/20"
                  />
                </div>


                <button className="w-full rounded-xl bg-[#176B45] py-4 font-bold text-white transition hover:bg-[#125638]">
                  Login
                </button>

              </div>


              <div className="my-6 flex items-center gap-3">
                <div className="h-px flex-1 bg-gray-200" />
                <span className="text-xs text-gray-400">OR</span>
                <div className="h-px flex-1 bg-gray-200" />
              </div>


              <button className="w-full rounded-xl border border-[#C58A18] py-3.5 font-semibold text-[#8A620F] hover:bg-[#FFF9EA]">
                Create New Account
              </button>

            </div>

          </div>

        </div>

      </section>

    </main>
  );
}