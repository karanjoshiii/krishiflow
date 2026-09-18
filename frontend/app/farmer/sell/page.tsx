"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  Sprout,
  Wheat,
  Scale,
  CalendarDays,
  FileText,
  ChevronDown,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";

import { crops } from "../../../lib/mockData";

export default function SellCropPage() {
  const router = useRouter();

  const [crop, setCrop] = useState("");
  const [quantity, setQuantity] = useState("");
  const [unit, setUnit] = useState("Quintal");
  const [harvestDate, setHarvestDate] = useState("");
  const [description, setDescription] = useState("");

  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setError("");

    // Validation
    if (!crop) {
      setError("Please select your crop.");
      return;
    }

    if (!quantity || Number(quantity) <= 0) {
      setError("Please enter a valid quantity.");
      return;
    }

    if (!harvestDate) {
      setError("Please select the harvest date.");
      return;
    }

    setLoading(true);

    // Save crop information for the next page
    const cropData = {
      crop,
      quantity,
      unit,
      harvestDate,
      description,
    };

    localStorage.setItem(
      "krishiflow_crop",
      JSON.stringify(cropData)
    );

    setSubmitted(true);

    // Move to mandi selection
    setTimeout(() => {
      router.push("/farmer/mandi");
    }, 800);
  };

  return (
    <main className="min-h-screen bg-[#F6F8F4] text-[#173B2A]">

      {/* ================= HEADER ================= */}

      <header className="sticky top-0 z-50 border-b border-[#DDE5DC] bg-white/95 backdrop-blur">
        <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">

          <Link
            href="/farmer"
            className="flex items-center gap-3"
          >
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#176B45] shadow-sm">
              <Sprout className="h-6 w-6 text-white" />
            </div>

            <div>
              <h1 className="text-lg font-black text-[#176B45]">
                Krishi<span className="text-[#C58A18]">flow</span>
              </h1>

              <p className="text-[9px] font-bold uppercase tracking-[0.15em] text-gray-400">
                Farmer Portal
              </p>
            </div>
          </Link>

          <Link
            href="/farmer"
            className="flex items-center gap-2 rounded-xl border border-[#DDE5DC] px-4 py-2.5 text-sm font-bold text-gray-600 transition hover:bg-[#F6F8F4] hover:text-[#176B45]"
          >
            <ArrowLeft size={17} />
            Dashboard
          </Link>

        </div>
      </header>


      {/* ================= MAIN ================= */}

      <section className="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-12">

        {/* Heading */}

        <div className="mb-8">

          <div className="inline-flex items-center gap-2 rounded-full bg-[#E5F1E9] px-4 py-2 text-xs font-black uppercase tracking-wider text-[#176B45]">
            <Wheat size={15} />
            Crop Procurement
          </div>

          <h2 className="mt-5 text-3xl font-black tracking-tight sm:text-4xl">
            Sell Your Crop
          </h2>

          <p className="mt-2 max-w-2xl text-sm leading-6 text-gray-600 sm:text-base">
            Enter your crop details first. We'll then show you
            suitable mandis, crop prices and available procurement
            slots.
          </p>

        </div>


        {/* ================= SUCCESS ================= */}

        {submitted && (
          <div className="mb-6 flex items-start gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 p-5">

            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#176B45]">
              <CheckCircle2 className="h-6 w-6 text-white" />
            </div>

            <div>
              <h3 className="font-bold text-emerald-900">
                Crop details saved successfully!
              </h3>

              <p className="mt-1 text-sm text-emerald-700">
                Taking you to mandi selection...
              </p>
            </div>

          </div>
        )}


        {/* ================= ERROR ================= */}

        {error && (
          <div className="mb-6 rounded-2xl border border-red-200 bg-red-50 p-4">

            <p className="text-sm font-semibold text-red-700">
              ⚠️ {error}
            </p>

          </div>
        )}


        {/* ================= FORM CARD ================= */}

        <div className="overflow-hidden rounded-3xl border border-[#DDE5DC] bg-white shadow-[0_15px_50px_rgba(23,59,42,0.08)]">

          {/* Card Header */}

          <div className="border-b border-[#E5EAE5] bg-gradient-to-r from-[#EAF5ED] to-[#FFF8E7] px-5 py-6 sm:px-8">

            <p className="text-xs font-black uppercase tracking-[0.18em] text-[#C58A18]">
              Step 1
            </p>

            <h3 className="mt-1 text-xl font-black">
              Crop Information
            </h3>

            <p className="mt-1 text-sm text-gray-500">
              Tell us what you want to sell.
            </p>

          </div>


          {/* ================= FORM ================= */}

          <form
            onSubmit={handleSubmit}
            className="space-y-6 p-5 sm:p-8"
          >

            {/* Crop */}

            <div>

              <label className="mb-2 block text-sm font-bold">
                Crop Type
              </label>

              <div className="relative">

                <Wheat
                  className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#176B45]"
                  size={20}
                />

                <select
                  value={crop}
                  onChange={(e) => {
                    setCrop(e.target.value);
                    setError("");
                  }}
                  className="w-full appearance-none rounded-xl border border-gray-300 bg-white py-3.5 pl-12 pr-12 text-sm font-medium outline-none transition focus:border-[#176B45] focus:ring-4 focus:ring-[#176B45]/10"
                >

                  <option value="">
                    Select your crop
                  </option>

                  {crops.map((cropName) => (
                    <option
                      key={cropName}
                      value={cropName}
                    >
                      {cropName}
                    </option>
                  ))}

                </select>

                <ChevronDown
                  className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-gray-400"
                  size={20}
                />

              </div>

            </div>


            {/* Quantity + Unit */}

            <div className="grid gap-5 sm:grid-cols-2">

              {/* Quantity */}

              <div>

                <label className="mb-2 block text-sm font-bold">
                  Quantity
                </label>

                <div className="relative">

                  <Scale
                    className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#176B45]"
                    size={20}
                  />

                  <input
                    type="number"
                    min="1"
                    value={quantity}
                    onChange={(e) => {
                      setQuantity(e.target.value);
                      setError("");
                    }}
                    placeholder="Enter quantity"
                    className="w-full rounded-xl border border-gray-300 py-3.5 pl-12 pr-4 text-sm font-medium outline-none transition focus:border-[#176B45] focus:ring-4 focus:ring-[#176B45]/10"
                  />

                </div>

              </div>


              {/* Unit */}

              <div>

                <label className="mb-2 block text-sm font-bold">
                  Unit
                </label>

                <div className="relative">

                  <select
                    value={unit}
                    onChange={(e) => setUnit(e.target.value)}
                    className="w-full appearance-none rounded-xl border border-gray-300 bg-white px-4 py-3.5 pr-12 text-sm font-medium outline-none transition focus:border-[#176B45] focus:ring-4 focus:ring-[#176B45]/10"
                  >

                    <option value="Quintal">
                      Quintal
                    </option>

                    <option value="Kg">
                      Kilogram (Kg)
                    </option>

                    <option value="Ton">
                      Ton
                    </option>

                  </select>

                  <ChevronDown
                    className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-gray-400"
                    size={20}
                  />

                </div>

              </div>

            </div>


            {/* Harvest Date */}

            <div>

              <label className="mb-2 block text-sm font-bold">
                Harvest Date
              </label>

              <div className="relative">

                <CalendarDays
                  className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#176B45]"
                  size={20}
                />

                <input
                  type="date"
                  value={harvestDate}
                  onChange={(e) => {
                    setHarvestDate(e.target.value);
                    setError("");
                  }}
                  className="w-full rounded-xl border border-gray-300 py-3.5 pl-12 pr-4 text-sm font-medium outline-none transition focus:border-[#176B45] focus:ring-4 focus:ring-[#176B45]/10"
                />

              </div>

            </div>


            {/* Description */}

            <div>

              <label className="mb-2 block text-sm font-bold">
                Additional Details
                <span className="ml-1 font-normal text-gray-400">
                  (Optional)
                </span>
              </label>

              <div className="relative">

                <FileText
                  className="pointer-events-none absolute left-4 top-4 text-[#176B45]"
                  size={20}
                />

                <textarea
                  rows={4}
                  maxLength={500}
                  value={description}
                  onChange={(e) =>
                    setDescription(e.target.value)
                  }
                  placeholder="Add crop variety, quality or other information..."
                  className="w-full resize-none rounded-xl border border-gray-300 py-3.5 pl-12 pr-4 text-sm font-medium outline-none transition focus:border-[#176B45] focus:ring-4 focus:ring-[#176B45]/10"
                />

              </div>

              <p className="mt-1 text-right text-xs text-gray-400">
                {description.length}/500
              </p>

            </div>


            {/* Divider */}

            <div className="border-t border-gray-100" />


            {/* Continue */}

            <button
              type="submit"
              disabled={loading}
              className="group flex min-h-[54px] w-full items-center justify-center gap-2 rounded-xl bg-[#176B45] px-5 py-3.5 text-sm font-black text-white shadow-sm transition hover:bg-[#125638] hover:shadow-md disabled:cursor-not-allowed disabled:opacity-60"
            >

              {loading ? (
                <>
                  <span className="h-5 w-5 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                  Finding Mandis...
                </>
              ) : (
                <>
                  Continue to Mandi Selection
                  <ArrowRight
                    size={19}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </>
              )}

            </button>


            <p className="text-center text-xs text-gray-500">
              Next: Compare mandi prices and choose where to sell.
            </p>

          </form>

        </div>


        {/* ================= STEP INDICATOR ================= */}

        <div className="mt-8 flex items-center justify-center gap-2 text-xs font-bold">

          <div className="flex items-center gap-2 text-[#176B45]">
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#176B45] text-white">
              1
            </span>
            Crop
          </div>

          <div className="h-px w-10 bg-gray-300" />

          <div className="text-gray-400">
            2. Mandi
          </div>

          <div className="h-px w-10 bg-gray-300" />

          <div className="text-gray-400">
            3. Slot
          </div>

          <div className="h-px w-10 bg-gray-300" />

          <div className="text-gray-400">
            4. Ticket
          </div>

        </div>

      </section>

    </main>
  );
}