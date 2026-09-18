"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  CheckCircle2,
  CreditCard,
  IndianRupee,
  Loader2,
  ShieldCheck,
  User,
  Wallet,
  Copy,
} from "lucide-react";

type Booking = {
  id?: string;
  token?: string;
  confirmationCode?: string;

  farmerName?: string;
  mobile?: string;
  email?: string;

  crop?: string;
  quantity?: number | string;
  unit?: string;

  mandi?: string;
  center?: string;
  city?: string;
  state?: string;

  actualWeight?: number | string;
  moisture?: number | string;
  qualityGrade?: string;

  mandiPrice?: number | string;
  grossAmount?: number | string;
  deductions?: number | string;
  finalAmount?: number | string;

  stallNumber?: string;
  gateNumber?: string;

  status?: string;
  paymentStatus?: string;
  paymentId?: string;
  paidAt?: string;
};

export default function PaymentPage() {
  const router = useRouter();

  const [booking, setBooking] = useState<Booking | null>(null);
  const [paymentMethod, setPaymentMethod] = useState("DBT");
  const [processing, setProcessing] = useState(false);
  const [success, setSuccess] = useState(false);
  const [paymentId, setPaymentId] = useState("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("krishiflow_payment_booking");

      if (!saved) {
        router.replace("/buyer/settlement");
        return;
      }

      const parsed: Booking = JSON.parse(saved);
      setBooking(parsed);

      if (parsed.paymentStatus === "PAID" && parsed.paymentId) {
        setPaymentId(parsed.paymentId);
        setSuccess(true);
      }
    } catch (error) {
      console.error("Payment booking load error:", error);
      router.replace("/buyer/settlement");
    }
  }, [router]);

  const getNumber = (value: number | string | undefined) => {
    const numberValue = Number(value);
    return Number.isFinite(numberValue) ? numberValue : 0;
  };

  const finalAmount = getNumber(booking?.finalAmount);

  const processPayment = async () => {
    if (!booking) {
      return;
    }

    if (finalAmount <= 0) {
      alert("Invalid payment amount.");
      return;
    }

    if (processing) {
      return;
    }

    setProcessing(true);

    try {
      await new Promise((resolve) => setTimeout(resolve, 1500));

      const generatedPaymentId =
        "KF-PAY-" + Math.floor(100000 + Math.random() * 900000);

      const updatedBooking: Booking = {
        ...booking,
        status: "PAID",
        paymentStatus: "PAID",
        paymentId: generatedPaymentId,
        paidAt: new Date().toISOString(),
      };

      localStorage.setItem(
        "krishiflow_payment_booking",
        JSON.stringify(updatedBooking)
      );

      localStorage.setItem(
        "krishiflow_settlement_booking",
        JSON.stringify(updatedBooking)
      );

      localStorage.setItem(
        "krishiflow_booking",
        JSON.stringify(updatedBooking)
      );

      const notification = {
        id: Date.now().toString(),
        type: "PAYMENT_COMPLETED",
        title: "Payment Completed",
        message: `Payment of ₹${finalAmount.toLocaleString(
          "en-IN"
        )} completed successfully.`,
        token: booking.token || "",
        paymentId: generatedPaymentId,
        recipients: ["FARMER", "BUYER"],
        createdAt: new Date().toISOString(),
      };

      localStorage.setItem(
        "krishiflow_payment_notification",
        JSON.stringify(notification)
      );

      window.dispatchEvent(
        new Event("krishiflow-booking-updated")
      );

      setBooking(updatedBooking);
      setPaymentId(generatedPaymentId);
      setSuccess(true);
    } catch (error) {
      console.error("Payment error:", error);
      alert("Payment could not be completed.");
    } finally {
      setProcessing(false);
    }
  };

  const copyPaymentId = async () => {
    if (!paymentId) {
      return;
    }

    try {
      await navigator.clipboard.writeText(paymentId);
      setCopied(true);

      setTimeout(() => {
        setCopied(false);
      }, 1500);
    } catch (error) {
      console.error("Copy error:", error);
    }
  };

  if (!booking) {
    return (
      <main className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="flex items-center gap-3 text-slate-600">
          <Loader2 className="h-5 w-5 animate-spin" />
          Loading payment details...
        </div>
      </main>
    );
  }

  if (success) {
    return (
      <main className="min-h-screen bg-slate-50 px-4 py-8">
        <div className="mx-auto max-w-3xl">
          <div className="rounded-3xl border border-emerald-200 bg-white shadow-xl overflow-hidden">
            <div className="bg-emerald-600 px-6 py-10 text-center text-white">
              <div className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-white/20">
                <CheckCircle2 className="h-12 w-12" />
              </div>

              <h1 className="text-3xl font-bold">
                Payment Successful
              </h1>

              <p className="mt-2 text-emerald-50">
                Farmer payment has been successfully recorded.
              </p>
            </div>

            <div className="p-6 md:p-8">
              <div className="rounded-2xl bg-emerald-50 border border-emerald-100 p-6 text-center">
                <p className="text-sm font-medium text-emerald-700">
                  Amount Paid
                </p>

                <div className="mt-2 flex items-center justify-center gap-1 text-4xl font-bold text-emerald-700">
                  <IndianRupee className="h-8 w-8" />
                  {finalAmount.toLocaleString("en-IN")}
                </div>
              </div>

              <div className="mt-6 grid gap-4 md:grid-cols-2">
                <div className="rounded-2xl border bg-white p-5">
                  <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                    Farmer
                  </p>

                  <p className="mt-2 font-semibold text-slate-900">
                    {booking.farmerName || "Farmer"}
                  </p>

                  <p className="mt-1 text-sm text-slate-500">
                    {booking.mobile || "Mobile not available"}
                  </p>
                </div>

                <div className="rounded-2xl border bg-white p-5">
                  <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                    Crop
                  </p>

                  <p className="mt-2 font-semibold text-slate-900">
                    {booking.crop || "Crop"}
                  </p>

                  <p className="mt-1 text-sm text-slate-500">
                    {booking.actualWeight || booking.quantity || 0}{" "}
                    {booking.unit || "kg"}
                  </p>
                </div>
              </div>

              <div className="mt-6 rounded-2xl border bg-slate-50 p-5">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                      Transaction ID
                    </p>

                    <p className="mt-2 break-all font-mono text-sm font-semibold text-slate-900">
                      {paymentId}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={copyPaymentId}
                    className="shrink-0 rounded-xl border bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100"
                  >
                    <span className="flex items-center gap-2">
                      <Copy className="h-4 w-4" />
                      {copied ? "Copied" : "Copy"}
                    </span>
                  </button>
                </div>
              </div>

              <div className="mt-6 flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-4">
                <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" />

                <div>
                  <p className="font-semibold text-amber-900">
                    Prototype Payment
                  </p>

                  <p className="mt-1 text-sm text-amber-800">
                    This payment is simulated for the Krishiflow
                    prototype. No real bank transaction has been made.
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => router.push("/buyer")}
                className="mt-8 w-full rounded-2xl bg-slate-900 px-6 py-4 font-semibold text-white transition hover:bg-slate-800"
              >
                Finish
              </button>
            </div>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-50">
      <header className="border-b bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
          <button
            type="button"
            onClick={() => router.push("/buyer/settlement")}
            className="flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-slate-900"
          >
            <ArrowLeft className="h-5 w-5" />
            Back
          </button>

          <div className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-600 text-white">
              <Wallet className="h-5 w-5" />
            </div>

            <div>
              <p className="font-bold text-slate-900">
                Krishiflow
              </p>

              <p className="text-xs text-slate-500">
                Procurement Payment
              </p>
            </div>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-6xl px-4 py-8">
        <div className="mb-8">
          <div className="flex flex-wrap items-center gap-2 text-sm">
            <span className="rounded-full bg-emerald-100 px-3 py-1 font-semibold text-emerald-700">
              1. Verify
            </span>

            <span className="text-slate-300">→</span>

            <span className="rounded-full bg-emerald-100 px-3 py-1 font-semibold text-emerald-700">
              2. Weighing
            </span>

            <span className="text-slate-300">→</span>

            <span className="rounded-full bg-emerald-100 px-3 py-1 font-semibold text-emerald-700">
              3. Settlement
            </span>

            <span className="text-slate-300">→</span>

            <span className="rounded-full bg-slate-900 px-3 py-1 font-semibold text-white">
              4. Payment
            </span>
          </div>

          <h1 className="mt-6 text-3xl font-bold text-slate-900">
            Complete Payment
          </h1>

          <p className="mt-2 text-slate-600">
            Transfer the finalized procurement amount to the farmer.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          <section className="lg:col-span-2 space-y-6">
            <div className="rounded-3xl border bg-white p-6 shadow-sm">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700">
                  <User className="h-5 w-5" />
                </div>

                <div>
                  <h2 className="font-bold text-slate-900">
                    Farmer Details
                  </h2>

                  <p className="text-sm text-slate-500">
                    Payment recipient
                  </p>
                </div>
              </div>

              <div className="mt-6 grid gap-4 md:grid-cols-2">
                <div>
                  <p className="text-xs font-semibold uppercase text-slate-500">
                    Name
                  </p>

                  <p className="mt-1 font-semibold text-slate-900">
                    {booking.farmerName || "Farmer"}
                  </p>
                </div>

                <div>
                  <p className="text-xs font-semibold uppercase text-slate-500">
                    Mobile
                  </p>

                  <p className="mt-1 font-semibold text-slate-900">
                    {booking.mobile || "Not available"}
                  </p>
                </div>

                <div>
                  <p className="text-xs font-semibold uppercase text-slate-500">
                    Crop
                  </p>

                  <p className="mt-1 font-semibold text-slate-900">
                    {booking.crop || "Not available"}
                  </p>
                </div>

                <div>
                  <p className="text-xs font-semibold uppercase text-slate-500">
                    Token
                  </p>

                  <p className="mt-1 font-mono font-semibold text-emerald-700">
                    {booking.token || "N/A"}
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-3xl border bg-white p-6 shadow-sm">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-100 text-blue-700">
                  <CreditCard className="h-5 w-5" />
                </div>

                <div>
                  <h2 className="font-bold text-slate-900">
                    Payment Method
                  </h2>

                  <p className="text-sm text-slate-500">
                    Select the settlement method
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setPaymentMethod("DBT")}
                className={`mt-6 w-full rounded-2xl border-2 p-5 text-left transition ${
                  paymentMethod === "DBT"
                    ? "border-emerald-500 bg-emerald-50"
                    : "border-slate-200 bg-white hover:border-slate-300"
                }`}
              >
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700">
                    <IndianRupee className="h-6 w-6" />
                  </div>

                  <div className="flex-1">
                    <p className="font-bold text-slate-900">
                      Direct Benefit Transfer (DBT)
                    </p>

                    <p className="mt-1 text-sm text-slate-500">
                      Direct payment to the farmer&apos;s registered
                      bank account.
                    </p>
                  </div>

                  <div
                    className={`h-5 w-5 rounded-full border-2 ${
                      paymentMethod === "DBT"
                        ? "border-emerald-600 bg-emerald-600"
                        : "border-slate-300"
                    }`}
                  />
                </div>
              </button>
            </div>

            <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4">
              <div className="flex items-start gap-3">
                <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" />

                <div>
                  <p className="font-semibold text-amber-900">
                    Prototype Mode
                  </p>

                  <p className="mt-1 text-sm text-amber-800">
                    Clicking the payment button records a simulated
                    successful payment. No real money is transferred.
                  </p>
                </div>
              </div>
            </div>
          </section>

          <aside>
            <div className="sticky top-6 rounded-3xl border bg-white p-6 shadow-lg">
              <h2 className="text-lg font-bold text-slate-900">
                Payment Summary
              </h2>

              <div className="mt-6 space-y-4">
                <div className="flex justify-between gap-4 text-sm">
                  <span className="text-slate-500">
                    Crop
                  </span>

                  <span className="font-semibold text-slate-900">
                    {booking.crop || "N/A"}
                  </span>
                </div>

                <div className="flex justify-between gap-4 text-sm">
                  <span className="text-slate-500">
                    Actual Weight
                  </span>

                  <span className="font-semibold text-slate-900">
                    {booking.actualWeight || booking.quantity || 0}{" "}
                    {booking.unit || "kg"}
                  </span>
                </div>

                <div className="flex justify-between gap-4 text-sm">
                  <span className="text-slate-500">
                    Procurement Price
                  </span>

                  <span className="font-semibold text-slate-900">
                    ₹{getNumber(booking.mandiPrice).toLocaleString("en-IN")}
                    /unit
                  </span>
                </div>

                <div className="border-t pt-4">
                  <div className="flex justify-between gap-4 text-sm">
                    <span className="text-slate-500">
                      Gross Amount
                    </span>

                    <span className="font-semibold text-slate-900">
                      ₹
                      {getNumber(booking.grossAmount).toLocaleString(
                        "en-IN"
                      )}
                    </span>
                  </div>

                  <div className="mt-3 flex justify-between gap-4 text-sm">
                    <span className="text-slate-500">
                      Deductions
                    </span>

                    <span className="font-semibold text-slate-900">
                      ₹
                      {getNumber(booking.deductions).toLocaleString(
                        "en-IN"
                      )}
                    </span>
                  </div>
                </div>

                <div className="border-t pt-5">
                  <p className="text-sm font-semibold text-slate-500">
                    Final Amount
                  </p>

                  <div className="mt-2 flex items-center gap-1 text-3xl font-bold text-emerald-600">
                    <IndianRupee className="h-7 w-7" />
                    {finalAmount.toLocaleString("en-IN")}
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={processPayment}
                disabled={processing || finalAmount <= 0}
                className="mt-7 flex w-full items-center justify-center gap-2 rounded-2xl bg-emerald-600 px-5 py-4 font-bold text-white transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {processing ? (
                  <>
                    <Loader2 className="h-5 w-5 animate-spin" />
                    Processing Payment...
                  </>
                ) : (
                  <>
                    <IndianRupee className="h-5 w-5" />
                    Pay ₹{finalAmount.toLocaleString("en-IN")}
                  </>
                )}
              </button>

              <p className="mt-3 text-center text-xs text-slate-400">
                Secure prototype transaction
              </p>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}