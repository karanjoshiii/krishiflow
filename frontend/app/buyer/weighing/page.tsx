"use client";

import type { ReactNode } from "react";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  CheckCircle2,
  Scale,
  Sprout,
  User,
  Droplets,
  ShieldCheck,
  IndianRupee,
} from "lucide-react";

type Booking = {
  id?: string;
  token?: string;

  farmerName?: string;
  farmerMobile?: string;

  crop?: string;
  quantity?: string;
  unit?: string;
  harvestDate?: string;

  mandi?: string;
  center?: string;
  city?: string;
  state?: string;

  mandiPrice?: number;
  estimatedValue?: number;

  date?: string;
  slot?: string;

  buyerName?: string;
  buyerMobile?: string;
  buyerRole?: string;

  stallNumber?: string;
  gateNumber?: string;

  buyerStatus?: string;
  governmentStatus?: string;
  status?: string;

  actualWeight?: number;
  moisture?: number;
  qualityGrade?: string;

  weighedAt?: string;
};

export default function WeighingPage() {
  const router = useRouter();

  const [booking, setBooking] = useState<Booking | null>(null);

  const [actualWeight, setActualWeight] = useState("");
  const [moisture, setMoisture] = useState("");
  const [qualityGrade, setQualityGrade] = useState("");

  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("krishiflow_weighing_booking");

    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        setBooking(parsed);
      } catch {
        setBooking(null);
      }
    }
  }, []);

  const procurementPrice = Number(booking?.mandiPrice || 0);

  const calculatedAmount =
    Number(actualWeight || 0) * procurementPrice;

  const confirmWeighing = () => {
    setError("");

    if (!booking) {
      setError("No verified booking found.");
      return;
    }

    if (!actualWeight || Number(actualWeight) <= 0) {
      setError("Please enter the actual weight.");
      return;
    }

    if (!moisture || Number(moisture) < 0) {
      setError("Please enter the moisture percentage.");
      return;
    }

    if (!qualityGrade) {
      setError("Please select the quality grade.");
      return;
    }

    const updatedBooking: Booking = {
      ...booking,
      actualWeight: Number(actualWeight),
      moisture: Number(moisture),
      qualityGrade,
      weighedAt: new Date().toISOString(),
      status: "WEIGHED",
    };

    localStorage.setItem(
      "krishiflow_settlement_booking",
      JSON.stringify(updatedBooking)
    );

    localStorage.setItem(
      "krishiflow_booking",
      JSON.stringify(updatedBooking)
    );

    window.dispatchEvent(new Event("krishiflow-booking-updated"));

    setBooking(updatedBooking);
    setSuccess(true);
  };

  const proceedToSettlement = () => {
    router.push("/buyer/settlement");
  };

  if (!booking) {
    return (
      <main className="min-h-screen bg-slate-50">
        <header className="border-b border-slate-200 bg-white">
          <div className="mx-auto flex max-w-7xl items-center gap-3 px-6 py-5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-600 text-white">
              <Sprout size={22} />
            </div>

            <div>
              <h1 className="text-lg font-bold text-slate-900">
                Krishiflow
              </h1>
              <p className="text-xs text-slate-500">
                Procurement Management
              </p>
            </div>
          </div>
        </header>

        <div className="mx-auto max-w-2xl px-6 py-20 text-center">
          <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-red-50 text-red-600">
            <Scale size={30} />
          </div>

          <h2 className="text-2xl font-bold text-slate-900">
            No Booking Found
          </h2>

          <p className="mt-2 text-slate-500">
            Please verify a farmer's QR/token before starting weighing.
          </p>

          <button
            onClick={() => router.push("/buyer/verify")}
            className="mt-7 rounded-xl bg-emerald-600 px-6 py-3 font-semibold text-white hover:bg-emerald-700"
          >
            Go to Verification
          </button>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-50">
      {/* HEADER */}
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 md:px-8">
          <div className="flex items-center gap-3">
            <button
              onClick={() => router.push("/buyer/verify")}
              className="rounded-xl p-2 text-slate-600 hover:bg-slate-100"
            >
              <ArrowLeft size={20} />
            </button>

            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-600 text-white">
              <Sprout size={22} />
            </div>

            <div>
              <h1 className="font-bold text-slate-900">
                Krishiflow
              </h1>
              <p className="text-xs text-slate-500">
                Government / Mandi Procurement
              </p>
            </div>
          </div>

          <div className="hidden items-center gap-2 rounded-full bg-emerald-50 px-4 py-2 text-sm font-semibold text-emerald-700 md:flex">
            <ShieldCheck size={17} />
            Verified Booking
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-5 py-8 md:px-8">
        {/* PAGE TITLE */}
        <div className="mb-8">
          <p className="text-sm font-semibold uppercase tracking-wider text-emerald-600">
            Procurement Step 03
          </p>

          <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">
            Weighing & Quality Check
          </h2>

          <p className="mt-2 max-w-2xl text-slate-500">
            Record the actual crop weight, moisture level and quality grade
            before settlement.
          </p>
        </div>

        {/* PROGRESS */}
        <div className="mb-8 grid grid-cols-3 gap-2 md:gap-4">
          <ProgressStep
            number="01"
            title="Verify"
            done
          />

          <ProgressStep
            number="02"
            title="Weighing"
            active
          />

          <ProgressStep
            number="03"
            title="Settlement"
          />
        </div>

        <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          {/* LEFT */}
          <div className="space-y-6">
            {/* FARMER DETAILS */}
            <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <SectionTitle
                icon={<User size={19} />}
                title="Farmer & Crop Details"
              />

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <InfoCard
                  label="Farmer Name"
                  value={booking.farmerName || "Farmer"}
                />

                <InfoCard
                  label="Mobile Number"
                  value={booking.farmerMobile || "Not provided"}
                />

                <InfoCard
                  label="Crop"
                  value={booking.crop || "Not specified"}
                />

                <InfoCard
                  label="Booked Quantity"
                  value={`${booking.quantity || "0"} ${
                    booking.unit || "Quintal"
                  }`}
                />

                <InfoCard
                  label="Mandi"
                  value={booking.mandi || booking.center || "Mandi"}
                />

                <InfoCard
                  label="Token"
                  value={booking.token || "Not available"}
                />
              </div>
            </section>

            {/* WEIGHING FORM */}
            <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <SectionTitle
                icon={<Scale size={19} />}
                title="Enter Weighing Details"
              />

              <div className="mt-6 space-y-5">
                {/* ACTUAL WEIGHT */}
                <div>
                  <label className="mb-2 block text-sm font-semibold text-slate-700">
                    Actual Weight
                  </label>

                  <div className="relative">
                    <input
                      type="number"
                      min="0"
                      step="0.01"
                      value={actualWeight}
                      onChange={(e) =>
                        setActualWeight(e.target.value)
                      }
                      placeholder="Enter actual weight"
                      className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3.5 pr-24 text-slate-900 outline-none transition focus:border-emerald-500 focus:ring-4 focus:ring-emerald-100"
                    />

                    <span className="absolute right-4 top-1/2 -translate-y-1/2 text-sm font-semibold text-slate-500">
                      {booking.unit || "Quintal"}
                    </span>
                  </div>
                </div>

                {/* MOISTURE */}
                <div>
                  <label className="mb-2 block text-sm font-semibold text-slate-700">
                    Moisture Percentage
                  </label>

                  <div className="relative">
                    <input
                      type="number"
                      min="0"
                      max="100"
                      step="0.1"
                      value={moisture}
                      onChange={(e) =>
                        setMoisture(e.target.value)
                      }
                      placeholder="Example: 12.5"
                      className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3.5 pr-12 text-slate-900 outline-none transition focus:border-emerald-500 focus:ring-4 focus:ring-emerald-100"
                    />

                    <Droplets
                      size={18}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400"
                    />
                  </div>

                  <p className="mt-2 text-xs text-slate-500">
                    Enter the moisture percentage measured at the mandi.
                  </p>
                </div>

                {/* QUALITY */}
                <div>
                  <label className="mb-2 block text-sm font-semibold text-slate-700">
                    Quality Grade
                  </label>

                  <select
                    value={qualityGrade}
                    onChange={(e) =>
                      setQualityGrade(e.target.value)
                    }
                    className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3.5 text-slate-900 outline-none focus:border-emerald-500 focus:ring-4 focus:ring-emerald-100"
                  >
                    <option value="">Select quality grade</option>
                    <option value="A">Grade A — Premium</option>
                    <option value="B">Grade B — Standard</option>
                    <option value="C">Grade C — Basic</option>
                  </select>
                </div>
              </div>

              {error && (
                <div className="mt-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
                  {error}
                </div>
              )}

              {!success && (
                <button
                  onClick={confirmWeighing}
                  className="mt-7 flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-4 font-bold text-white shadow-sm transition hover:bg-emerald-700"
                >
                  <CheckCircle2 size={19} />
                  Confirm Weighing
                </button>
              )}
            </section>
          </div>

          {/* RIGHT */}
          <div className="space-y-6">
            {/* PRICE CARD */}
            <section className="overflow-hidden rounded-2xl bg-slate-900 text-white shadow-lg">
              <div className="p-6">
                <p className="text-sm font-medium text-slate-300">
                  Procurement Price
                </p>

                <div className="mt-2 flex items-baseline gap-1">
                  <IndianRupee size={25} />

                  <span className="text-4xl font-bold">
                    {procurementPrice.toLocaleString("en-IN")}
                  </span>

                  <span className="text-sm text-slate-400">
                    / {booking.unit || "Quintal"}
                  </span>
                </div>

                <div className="mt-6 border-t border-white/10 pt-5">
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-400">
                      Booked Quantity
                    </span>

                    <span className="font-semibold">
                      {booking.quantity || "0"}{" "}
                      {booking.unit || "Quintal"}
                    </span>
                  </div>

                  <div className="mt-3 flex justify-between text-sm">
                    <span className="text-slate-400">
                      Actual Weight
                    </span>

                    <span className="font-semibold">
                      {actualWeight || "0"}{" "}
                      {booking.unit || "Quintal"}
                    </span>
                  </div>
                </div>
              </div>
            </section>

            {/* CALCULATION */}
            <section className="rounded-2xl border border-emerald-200 bg-emerald-50 p-6">
              <p className="text-sm font-semibold text-emerald-800">
                Estimated Settlement
              </p>

              <div className="mt-3 flex items-end justify-between gap-4">
                <span className="text-sm text-emerald-700">
                  Actual Weight × Procurement Price
                </span>

                <span className="text-2xl font-bold text-emerald-900">
                  ₹{calculatedAmount.toLocaleString("en-IN")}
                </span>
              </div>

              <p className="mt-3 text-xs leading-5 text-emerald-700">
                Final payable amount will be confirmed during settlement.
              </p>
            </section>

            {/* SUCCESS */}
            {success && (
              <section className="rounded-2xl border border-emerald-200 bg-white p-6 shadow-sm">
                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                    <CheckCircle2 size={24} />
                  </div>

                  <div>
                    <h3 className="font-bold text-slate-900">
                      Weighing Confirmed
                    </h3>

                    <p className="mt-1 text-sm leading-6 text-slate-500">
                      The weighing details have been saved successfully.
                      You can now continue to settlement.
                    </p>
                  </div>
                </div>

                <div className="mt-5 grid grid-cols-2 gap-3">
                  <SmallValue
                    label="Weight"
                    value={`${actualWeight} ${
                      booking.unit || "Quintal"
                    }`}
                  />

                  <SmallValue
                    label="Moisture"
                    value={`${moisture}%`}
                  />

                  <SmallValue
                    label="Grade"
                    value={qualityGrade}
                  />

                  <SmallValue
                    label="Amount"
                    value={`₹${calculatedAmount.toLocaleString(
                      "en-IN"
                    )}`}
                  />
                </div>

                <button
                  onClick={proceedToSettlement}
                  className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-4 font-bold text-white hover:bg-emerald-700"
                >
                  Proceed to Settlement
                  <ArrowRightIcon />
                </button>
              </section>
            )}

            {/* ALLOCATION */}
            <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <h3 className="font-bold text-slate-900">
                Procurement Allocation
              </h3>

              <div className="mt-4 grid grid-cols-2 gap-3">
                <SmallValue
                  label="Gate"
                  value={booking.gateNumber || "G-01"}
                />

                <SmallValue
                  label="Stall"
                  value={booking.stallNumber || "S-01"}
                />
              </div>

              <div className="mt-4 rounded-xl bg-slate-50 p-4">
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                  Buyer
                </p>

                <p className="mt-1 font-semibold text-slate-900">
                  {booking.buyerName || "Procurement Officer"}
                </p>

                <p className="mt-1 text-sm text-slate-500">
                  {booking.buyerMobile || "Contact not provided"}
                </p>
              </div>
            </section>
          </div>
        </div>
      </div>
    </main>
  );
}

/* ---------- COMPONENTS ---------- */

function ProgressStep({
  number,
  title,
  active = false,
  done = false,
}: {
  number: string;
  title: string;
  active?: boolean;
  done?: boolean;
}) {
  return (
    <div
      className={`rounded-xl border px-4 py-3 ${
        active
          ? "border-emerald-300 bg-emerald-50"
          : done
          ? "border-emerald-200 bg-white"
          : "border-slate-200 bg-white"
      }`}
    >
      <div className="flex items-center gap-3">
        <div
          className={`flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold ${
            active || done
              ? "bg-emerald-600 text-white"
              : "bg-slate-100 text-slate-500"
          }`}
        >
          {done ? <CheckCircle2 size={16} /> : number}
        </div>

        <span
          className={`text-sm font-semibold ${
            active || done
              ? "text-emerald-800"
              : "text-slate-500"
          }`}
        >
          {title}
        </span>
      </div>
    </div>
  );
}

function SectionTitle({
  icon,
  title,
}: {
  icon: ReactNode;
  title: string;
}) {
  return (
    <div className="flex items-center gap-3">
      <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-100 text-emerald-700">
        {icon}
      </div>

      <h3 className="font-bold text-slate-900">{title}</h3>
    </div>
  );
}

function InfoCard({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-xl bg-slate-50 p-4">
      <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
        {label}
      </p>

      <p className="mt-1 break-words font-semibold text-slate-900">
        {value}
      </p>
    </div>
  );
}

function SmallValue({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-xl bg-slate-50 p-3">
      <p className="text-xs text-slate-400">{label}</p>

      <p className="mt-1 font-bold text-slate-900">
        {value}
      </p>
    </div>
  );
}

function ArrowRightIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </svg>
  );
}