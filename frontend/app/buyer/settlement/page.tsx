"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  IndianRupee,
  Sprout,
  Scale,
  Droplets,
  ShieldCheck,
  User,
  FileCheck2,
} from "lucide-react";

type Booking = {
  id?: string;
  token?: string;
  farmerName?: string;
  farmerMobile?: string;
  crop?: string;
  quantity?: string;
  unit?: string;
  mandi?: string;
  center?: string;
  mandiPrice?: number;
  buyerName?: string;
  buyerMobile?: string;
  stallNumber?: string;
  gateNumber?: string;
  actualWeight?: number;
  moisture?: number;
  qualityGrade?: string;
  status?: string;
  grossAmount?: number;
  deductions?: number;
  finalAmount?: number;
  settledAt?: string;
};

export default function SettlementPage() {
  const router = useRouter();

  const [booking, setBooking] = useState<Booking | null>(null);
  const [deductions, setDeductions] = useState("0");
  const [settled, setSettled] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const saved = localStorage.getItem(
      "krishiflow_settlement_booking"
    );

    if (!saved) {
      return;
    }

    try {
      const data = JSON.parse(saved);
      setBooking(data);
    } catch {
      setBooking(null);
    }
  }, []);

  const actualWeight = Number(booking?.actualWeight || 0);
  const procurementPrice = Number(booking?.mandiPrice || 0);
  const deductionAmount = Number(deductions || 0);

  const grossAmount = actualWeight * procurementPrice;

  const finalAmount = Math.max(
    0,
    grossAmount - deductionAmount
  );

  const confirmSettlement = () => {
    setError("");

    if (!booking) {
      setError("No settlement record found.");
      return;
    }

    if (actualWeight <= 0) {
      setError("Actual weight is missing.");
      return;
    }

    if (procurementPrice <= 0) {
      setError("Procurement price is missing.");
      return;
    }

    if (deductionAmount < 0) {
      setError("Deduction cannot be negative.");
      return;
    }

    if (deductionAmount > grossAmount) {
      setError(
        "Deduction cannot be greater than the gross amount."
      );
      return;
    }

    const updatedBooking: Booking = {
      ...booking,
      grossAmount: grossAmount,
      deductions: deductionAmount,
      finalAmount: finalAmount,
      settledAt: new Date().toISOString(),
      status: "SETTLED",
    };

    localStorage.setItem(
      "krishiflow_settlement_booking",
      JSON.stringify(updatedBooking)
    );

    localStorage.setItem(
      "krishiflow_payment_booking",
      JSON.stringify(updatedBooking)
    );

    localStorage.setItem(
      "krishiflow_booking",
      JSON.stringify(updatedBooking)
    );

    localStorage.setItem(
      "krishiflow_payment_notification",
      JSON.stringify({
        type: "SETTLEMENT_CONFIRMED",
        bookingId: booking.id || "",
        token: booking.token || "",
        farmerName: booking.farmerName || "Farmer",
        amount: finalAmount,
        createdAt: new Date().toISOString(),
      })
    );

    window.dispatchEvent(
      new Event("krishiflow-booking-updated")
    );

    setBooking(updatedBooking);
    setSettled(true);
  };

  const goToPayment = () => {
    router.push("/buyer/payment");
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
              <h1 className="font-bold text-slate-900">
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
            <FileCheck2 size={30} />
          </div>

          <h2 className="text-2xl font-bold text-slate-900">
            No Settlement Record Found
          </h2>

          <p className="mt-2 text-slate-500">
            Complete the weighing step before creating a
            settlement.
          </p>

          <button
            onClick={() => router.push("/buyer/weighing")}
            className="mt-7 rounded-xl bg-emerald-600 px-6 py-3 font-semibold text-white hover:bg-emerald-700"
          >
            Go to Weighing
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
              onClick={() => router.push("/buyer/weighing")}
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
                Procurement Management
              </p>
            </div>
          </div>

          <div className="hidden items-center gap-2 rounded-full bg-emerald-50 px-4 py-2 text-sm font-semibold text-emerald-700 md:flex">
            <ShieldCheck size={17} />
            Verified & Weighed
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-5 py-8 md:px-8">
        {/* TITLE */}
        <div className="mb-8">
          <p className="text-sm font-semibold uppercase tracking-wider text-emerald-600">
            Procurement Step 04
          </p>

          <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">
            Settlement
          </h2>

          <p className="mt-2 max-w-2xl text-slate-500">
            Review the final quantity and payment amount before
            confirming the farmer&apos;s procurement settlement.
          </p>
        </div>

        {/* PROGRESS */}
        <div className="mb-8 grid grid-cols-3 gap-2 md:gap-4">
          <ProgressStep
            number="01"
            title="Verify"
            done={true}
            active={false}
          />

          <ProgressStep
            number="02"
            title="Weighing"
            done={true}
            active={false}
          />

          <ProgressStep
            number="03"
            title="Settlement"
            done={settled}
            active={!settled}
          />
        </div>

        <div className="grid gap-6 lg:grid-cols-[1fr_420px]">
          {/* LEFT SIDE */}
          <div className="space-y-6">
            {/* FARMER DETAILS */}
            <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <SectionTitle
                icon={<User size={19} />}
                title="Farmer & Procurement Details"
              />

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <InfoCard
                  label="Farmer"
                  value={booking.farmerName || "Farmer"}
                />

                <InfoCard
                  label="Mobile"
                  value={
                    booking.farmerMobile || "Not provided"
                  }
                />

                <InfoCard
                  label="Crop"
                  value={booking.crop || "Not specified"}
                />

                <InfoCard
                  label="Token"
                  value={booking.token || "Not available"}
                />

                <InfoCard
                  label="Mandi"
                  value={
                    booking.mandi ||
                    booking.center ||
                    "Mandi"
                  }
                />

                <InfoCard
                  label="Quality Grade"
                  value={
                    booking.qualityGrade ||
                    "Not recorded"
                  }
                />
              </div>
            </section>

            {/* WEIGHING SUMMARY */}
            <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <SectionTitle
                icon={<Scale size={19} />}
                title="Weighing Summary"
              />

              <div className="mt-6 grid gap-4 sm:grid-cols-3">
                <SummaryBox
                  icon={<Scale size={18} />}
                  label="Actual Weight"
                  value={`${actualWeight} ${
                    booking.unit || "Quintal"
                  }`}
                />

                <SummaryBox
                  icon={<Droplets size={18} />}
                  label="Moisture"
                  value={`${booking.moisture ?? 0}%`}
                />

                <SummaryBox
                  icon={<CheckCircle2 size={18} />}
                  label="Quality"
                  value={
                    booking.qualityGrade || "N/A"
                  }
                />
              </div>
            </section>

            {/* DEDUCTIONS */}
            <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <SectionTitle
                icon={<FileCheck2 size={19} />}
                title="Settlement Adjustment"
              />

              <div className="mt-6">
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Deductions / Adjustments
                </label>

                <div className="relative">
                  <IndianRupee
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                  />

                  <input
                    type="number"
                    min="0"
                    step="0.01"
                    value={deductions}
                    onChange={(event) =>
                      setDeductions(event.target.value)
                    }
                    className="w-full rounded-xl border border-slate-300 bg-white py-3.5 pl-11 pr-4 text-slate-900 outline-none focus:border-emerald-500 focus:ring-4 focus:ring-emerald-100"
                    placeholder="0"
                  />
                </div>

                <p className="mt-2 text-xs text-slate-500">
                  Keep this at ₹0 if there are no approved
                  deductions or adjustments.
                </p>
              </div>

              {error && (
                <div className="mt-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
                  {error}
                </div>
              )}

              {!settled && (
                <button
                  onClick={confirmSettlement}
                  className="mt-7 flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-4 font-bold text-white shadow-sm hover:bg-emerald-700"
                >
                  <CheckCircle2 size={19} />
                  Confirm Settlement
                </button>
              )}
            </section>
          </div>

          {/* RIGHT SIDE */}
          <div className="space-y-6">
            {/* AMOUNT */}
            <section className="overflow-hidden rounded-2xl bg-slate-900 text-white shadow-lg">
              <div className="p-6">
                <p className="text-sm font-medium text-slate-400">
                  Final Payable Amount
                </p>

                <div className="mt-3 flex items-center gap-1">
                  <IndianRupee size={28} />

                  <span className="text-4xl font-bold">
                    {finalAmount.toLocaleString("en-IN")}
                  </span>
                </div>

                <p className="mt-2 text-sm text-slate-400">
                  Amount payable to farmer
                </p>

                <div className="mt-6 space-y-3 border-t border-white/10 pt-5">
                  <AmountRow
                    label="Actual Weight"
                    value={`${actualWeight} ${
                      booking.unit || "Quintal"
                    }`}
                  />

                  <AmountRow
                    label="Rate"
                    value={`₹${procurementPrice.toLocaleString(
                      "en-IN"
                    )} / ${
                      booking.unit || "Quintal"
                    }`}
                  />

                  <AmountRow
                    label="Gross Amount"
                    value={`₹${grossAmount.toLocaleString(
                      "en-IN"
                    )}`}
                  />

                  <AmountRow
                    label="Deductions"
                    value={`- ₹${deductionAmount.toLocaleString(
                      "en-IN"
                    )}`}
                  />
                </div>

                <div className="mt-5 border-t border-white/10 pt-5">
                  <div className="flex items-center justify-between">
                    <span className="font-semibold">
                      Net Payable
                    </span>

                    <span className="text-xl font-bold">
                      ₹{finalAmount.toLocaleString("en-IN")}
                    </span>
                  </div>
                </div>
              </div>
            </section>

            {/* SUCCESS */}
            {settled && (
              <section className="rounded-2xl border border-emerald-200 bg-white p-6 shadow-sm">
                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                    <CheckCircle2 size={24} />
                  </div>

                  <div>
                    <h3 className="font-bold text-slate-900">
                      Settlement Confirmed
                    </h3>

                    <p className="mt-1 text-sm leading-6 text-slate-500">
                      The final settlement has been recorded.
                      The next step is farmer payment.
                    </p>
                  </div>
                </div>

                <div className="mt-5 rounded-xl bg-emerald-50 p-4">
                  <p className="text-xs font-semibold uppercase tracking-wide text-emerald-600">
                    Net Payable
                  </p>

                  <p className="mt-1 text-2xl font-bold text-emerald-900">
                    ₹{finalAmount.toLocaleString("en-IN")}
                  </p>
                </div>

                <button
                  onClick={goToPayment}
                  className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-4 font-bold text-white hover:bg-emerald-700"
                >
                  Proceed to Payment
                  <ArrowRight size={18} />
                </button>
              </section>
            )}

            {/* STATUS */}
            <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <h3 className="font-bold text-slate-900">
                Procurement Status
              </h3>

              <div className="mt-5 space-y-4">
                <StatusRow
                  title="QR Verification"
                  done={true}
                  active={false}
                />

                <StatusRow
                  title="Weight & Quality Check"
                  done={true}
                  active={false}
                />

                <StatusRow
                  title="Settlement"
                  done={settled}
                  active={!settled}
                />

                <StatusRow
                  title="Payment / DBT"
                  done={false}
                  active={false}
                />
              </div>
            </section>
          </div>
        </div>
      </div>
    </main>
  );
}

/* PROGRESS STEP */

function ProgressStep({
  number,
  title,
  done,
  active,
}: {
  number: string;
  title: string;
  done: boolean;
  active: boolean;
}) {
  let containerClass =
    "border-slate-200 bg-white";

  if (active) {
    containerClass =
      "border-emerald-300 bg-emerald-50";
  }

  if (done) {
    containerClass =
      "border-emerald-200 bg-white";
  }

  return (
    <div
      className={`rounded-xl border px-4 py-3 ${containerClass}`}
    >
      <div className="flex items-center gap-3">
        <div
          className={`flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold ${
            active || done
              ? "bg-emerald-600 text-white"
              : "bg-slate-100 text-slate-500"
          }`}
        >
          {done ? (
            <CheckCircle2 size={16} />
          ) : (
            number
          )}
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

/* SECTION TITLE */

function SectionTitle({
  icon,
  title,
}: {
  icon: React.ReactNode;
  title: string;
}) {
  return (
    <div className="flex items-center gap-3">
      <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-100 text-emerald-700">
        {icon}
      </div>

      <h3 className="font-bold text-slate-900">
        {title}
      </h3>
    </div>
  );
}

/* INFO CARD */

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

/* SUMMARY BOX */

function SummaryBox({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
      <div className="flex items-center gap-2 text-emerald-600">
        {icon}

        <span className="text-xs font-semibold uppercase tracking-wide">
          {label}
        </span>
      </div>

      <p className="mt-2 font-bold text-slate-900">
        {value}
      </p>
    </div>
  );
}

/* AMOUNT ROW */

function AmountRow({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-center justify-between gap-4 text-sm">
      <span className="text-slate-400">
        {label}
      </span>

      <span className="font-semibold text-white">
        {value}
      </span>
    </div>
  );
}

/* STATUS ROW */

function StatusRow({
  title,
  done,
  active,
}: {
  title: string;
  done: boolean;
  active: boolean;
}) {
  let circleClass =
    "bg-slate-100 text-slate-400";

  let textClass =
    "text-slate-400";

  if (active) {
    circleClass =
      "bg-amber-100 text-amber-600";

    textClass =
      "text-amber-700";
  }

  if (done) {
    circleClass =
      "bg-emerald-100 text-emerald-600";

    textClass =
      "text-emerald-700";
  }

  return (
    <div className="flex items-center gap-3">
      <div
        className={`flex h-8 w-8 items-center justify-center rounded-full ${circleClass}`}
      >
        {done ? (
          <CheckCircle2 size={17} />
        ) : (
          <div className="h-2.5 w-2.5 rounded-full bg-current" />
        )}
      </div>

      <span
        className={`text-sm font-semibold ${textClass}`}
      >
        {title}
      </span>
    </div>
  );
}