"use client";

import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  MapPin,
  Package,
  QrCode,
  ShieldCheck,
  Sprout,
  User,
  XCircle,
} from "lucide-react";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

type Booking = {
  id?: string;
  farmerName?: string;
  farmerMobile?: string;
  farmerEmail?: string;
  crop?: string;
  quantity?: string;
  unit?: string;
  harvestDate?: string;
  mandi?: string;
  center?: string;
  city?: string;
  state?: string;
  date?: string;
  slot?: string;
  token?: string;
  confirmationCode?: string;
  status?: string;
  buyerStatus?: string;
  governmentStatus?: string;
  buyerName?: string;
  buyerMobile?: string;
  buyerRole?: string;
  governmentName?: string;
  governmentMobile?: string;
  stallNumber?: string;
  gateNumber?: string;
  estimatedValue?: number;
  mandiPrice?: number;
  qrData?: string;
  createdAt?: string;
};

export default function VerifyPage() {
  const router = useRouter();

  const [booking, setBooking] = useState<Booking | null>(null);
  const [tokenInput, setTokenInput] = useState("");
  const [verified, setVerified] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    loadBooking();
  }, []);

  function loadBooking() {
    const verificationData = localStorage.getItem(
      "krishiflow_verification_booking"
    );

    const normalData = localStorage.getItem(
      "krishiflow_booking"
    );

    const savedData = verificationData || normalData;

    if (!savedData) {
      return;
    }

    try {
      const data = JSON.parse(savedData);

      setBooking(data);

      if (verificationData) {
        setVerified(true);
      }
    } catch {
      setBooking(null);
    }
  }

  function verifyToken() {
    setError("");

    if (!booking) {
      setError("No booking found.");
      return;
    }

    const enteredToken = tokenInput.trim().toLowerCase();
    const actualToken = (booking.token || "").trim().toLowerCase();

    if (!enteredToken) {
      setError("Please enter the farmer token.");
      return;
    }

    if (enteredToken === actualToken) {
      setVerified(true);

      localStorage.setItem(
        "krishiflow_verification_booking",
        JSON.stringify(booking)
      );

      window.dispatchEvent(
        new Event("krishiflow-booking-updated")
      );
    } else {
      setVerified(false);
      setError("Invalid token. Please check the farmer entry pass.");
    }
  }

  function proceedToWeighing() {
    if (!booking) {
      return;
    }

    localStorage.setItem(
      "krishiflow_weighing_booking",
      JSON.stringify(booking)
    );

    router.push("/buyer/weighing");
  }

  return (
    <main className="min-h-screen bg-[#f6f8f7] text-slate-900">

      {/* HEADER */}
      <header className="sticky top-0 z-40 border-b border-slate-200 bg-white">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">

          <div className="flex items-center gap-3">

            <button
              onClick={() => router.back()}
              className="rounded-xl p-2 text-slate-500 transition hover:bg-slate-100"
            >
              <ArrowLeft size={19} />
            </button>

            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-600 text-white">
              <Sprout size={21} />
            </div>

            <div>
              <h1 className="text-base font-black">
                Krishiflow
              </h1>

              <p className="text-[10px] font-medium text-slate-400">
                QR Verification
              </p>
            </div>

          </div>

          <div className="flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs font-black text-emerald-700">
            <ShieldCheck size={15} />
            Officer Portal
          </div>

        </div>
      </header>

      {/* CONTENT */}
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">

        {/* PAGE TITLE */}
        <div className="mb-7">

          <div className="mb-2 flex items-center gap-2 text-xs font-black text-emerald-600">
            <QrCode size={15} />
            ENTRY PASS VERIFICATION
          </div>

          <h2 className="text-2xl font-black tracking-tight sm:text-3xl">
            Verify Farmer Entry Pass
          </h2>

          <p className="mt-2 max-w-2xl text-sm text-slate-500">
            Verify the farmer's digital token before starting the
            procurement and weighing process.
          </p>

        </div>

        {!booking ? (

          /* NO BOOKING */
          <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center shadow-sm">

            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-slate-100 text-slate-400">
              <QrCode size={30} />
            </div>

            <h3 className="mt-5 text-lg font-black">
              No Booking Found
            </h3>

            <p className="mx-auto mt-2 max-w-md text-sm text-slate-500">
              Accept a farmer booking first, then open QR verification
              from the procurement dashboard.
            </p>

            <button
              onClick={() => router.push("/government/procurement")}
              className="mt-6 inline-flex h-11 items-center gap-2 rounded-xl bg-emerald-600 px-5 text-xs font-black text-white hover:bg-emerald-700"
            >
              Open Procurement
              <ArrowRight size={16} />
            </button>

          </div>

        ) : (

          /* VERIFICATION AREA */
          <div className="grid gap-6 lg:grid-cols-[360px_1fr]">

            {/* LEFT CARD */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">

              <div className="flex justify-center">

                <div className="flex h-52 w-52 items-center justify-center rounded-2xl border-4 border-slate-900 bg-white">

                  <div className="text-center">

                    <QrCode
                      size={125}
                      strokeWidth={1.4}
                      className="mx-auto text-slate-900"
                    />

                    <p className="mt-2 text-[9px] font-black tracking-[0.25em] text-slate-400">
                      KRISHIFLOW
                    </p>

                  </div>

                </div>

              </div>

              <div className="mt-6">

                <label className="text-xs font-black text-slate-700">
                  Farmer Entry Token
                </label>

                <input
                  type="text"
                  value={tokenInput}
                  onChange={(e) => {
                    setTokenInput(e.target.value);
                    setError("");
                  }}
                  placeholder={
                    booking.token || "Enter token"
                  }
                  className="mt-2 h-11 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 text-sm font-black uppercase outline-none transition focus:border-emerald-500 focus:bg-white"
                />

                <button
                  onClick={verifyToken}
                  className="mt-3 flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 text-xs font-black text-white transition hover:bg-emerald-700"
                >
                  <ShieldCheck size={16} />
                  Verify Token
                </button>

                {error && (
                  <div className="mt-3 flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 p-3">

                    <XCircle
                      size={16}
                      className="mt-0.5 shrink-0 text-red-600"
                    />

                    <p className="text-[11px] font-bold leading-5 text-red-700">
                      {error}
                    </p>

                  </div>
                )}

              </div>

              {verified && (
                <div className="mt-5 flex items-center gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4">

                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-emerald-100">
                    <CheckCircle2
                      size={20}
                      className="text-emerald-600"
                    />
                  </div>

                  <div>
                    <p className="text-xs font-black text-emerald-800">
                      FARMER VERIFIED
                    </p>

                    <p className="mt-0.5 text-[10px] text-emerald-700">
                      Digital entry pass is valid.
                    </p>
                  </div>

                </div>
              )}

            </div>

            {/* RIGHT DETAILS CARD */}
            <div className="rounded-2xl border border-slate-200 bg-white shadow-sm">

              {/* DETAILS HEADER */}
              <div className="border-b border-slate-200 p-5 sm:p-6">

                <div className="flex items-center justify-between gap-4">

                  <div>

                    <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                      Farmer Details
                    </p>

                    <h3 className="mt-1 text-lg font-black">
                      {booking.farmerName || "Farmer"}
                    </h3>

                    <p className="mt-1 text-xs text-slate-400">
                      {booking.farmerMobile || "Mobile not provided"}
                    </p>

                  </div>

                  <div
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${
                      verified
                        ? "bg-emerald-50 text-emerald-600"
                        : "bg-amber-50 text-amber-600"
                    }`}
                  >
                    {verified ? (
                      <CheckCircle2 size={22} />
                    ) : (
                      <ShieldCheck size={22} />
                    )}
                  </div>

                </div>

              </div>

              {/* DETAILS */}
              <div className="grid gap-3 p-5 sm:grid-cols-2 sm:p-6">

                <InfoCard
                  icon={<User size={17} />}
                  label="Farmer"
                  value={booking.farmerName || "—"}
                />

                <InfoCard
                  icon={<User size={17} />}
                  label="Mobile"
                  value={booking.farmerMobile || "—"}
                />

                <InfoCard
                  icon={<Sprout size={17} />}
                  label="Crop"
                  value={booking.crop || "—"}
                />

                <InfoCard
                  icon={<Package size={17} />}
                  label="Quantity"
                  value={`${booking.quantity || "—"} ${
                    booking.unit || ""
                  }`}
                />

                <InfoCard
                  icon={<MapPin size={17} />}
                  label="Mandi"
                  value={
                    booking.mandi ||
                    booking.center ||
                    "—"
                  }
                />

                <InfoCard
                  icon={<QrCode size={17} />}
                  label="Token"
                  value={booking.token || "—"}
                />

                <InfoCard
                  label="Arrival Date"
                  value={booking.date || "—"}
                />

                <InfoCard
                  label="Arrival Slot"
                  value={booking.slot || "—"}
                />

                <InfoCard
                  label="Gate"
                  value={booking.gateNumber || "Not assigned"}
                />

                <InfoCard
                  label="Stall"
                  value={booking.stallNumber || "Not assigned"}
                />

              </div>

              {/* ACTION */}
              {verified && (
                <div className="border-t border-slate-200 p-5 sm:p-6">

                  <div className="mb-4 rounded-xl bg-emerald-50 p-4">

                    <div className="flex items-center gap-2">
                      <CheckCircle2
                        size={17}
                        className="text-emerald-600"
                      />

                      <p className="text-xs font-black text-emerald-800">
                        Entry Pass Verified Successfully
                      </p>
                    </div>

                    <p className="mt-1 text-[10px] leading-5 text-emerald-700/80">
                      The farmer can now proceed to the weighing
                      stage.
                    </p>

                  </div>

                  <button
                    onClick={proceedToWeighing}
                    className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-slate-900 text-sm font-black text-white transition hover:bg-slate-800"
                  >
                    Proceed to Weighing
                    <ArrowRight size={17} />
                  </button>

                </div>
              )}

            </div>

          </div>
        )}

      </div>
    </main>
  );
}


/* =====================================================
   INFO CARD
===================================================== */

function InfoCard({
  icon,
  label,
  value,
}: {
  icon?: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-xl bg-slate-50 p-3">

      <div className="flex items-center gap-2 text-slate-400">

        {icon}

        <p className="text-[9px] font-black uppercase tracking-wider">
          {label}
        </p>

      </div>

      <p className="mt-2 truncate text-xs font-black text-slate-800">
        {value}
      </p>

    </div>
  );
}