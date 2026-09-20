"use client";

import Link from "next/link";
import {
  ArrowLeft,
  CalendarDays,
  CheckCircle2,
  Clock3,
  Copy,
  Download,
  Home,
  MapPin,
  Phone,
  Sprout,
  Ticket,
  Weight,
  User,
  Building2,
  DoorOpen,
  ShieldCheck,
  IndianRupee,
  QrCode,
  XCircle,
} from "lucide-react";
import { useEffect, useState } from "react";
import { QRCodeSVG } from "qrcode.react";

const API_URL =
  process.env.NEXT_PUBLIC_API_URL ||
  "https://krishiflow-backend.onrender.com";

type Booking = {
  id?: string | number;

  farmerName?: string;
  farmerMobile?: string;

  crop?: string;
  quantity?: string | number;
  unit?: string;
  description?: string;

  mandi?: string;
  center?: string;
  city?: string;
  state?: string;
  distance?: number;

  mandiPrice?: number;
  estimatedValue?: number;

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

  stallNumber?: string;
  gateNumber?: string;
  buyerAcceptedAt?: string;

  qrData?: string;
  createdAt?: string;
};

export default function TicketPage() {
  const [booking, setBooking] = useState<Booking | null>(null);
  const [copied, setCopied] = useState(false);
  const [refreshing, setRefreshing] = useState(false);

  /* =========================================================
     LOAD LOCAL BOOKING
  ========================================================= */

  const loadLocalBooking = (): Booking | null => {
    const savedBooking = localStorage.getItem("krishiflow_booking");

    if (!savedBooking) {
      return null;
    }

    try {
      return JSON.parse(savedBooking);
    } catch {
      console.error("Invalid booking data.");
      return null;
    }
  };

  /* =========================================================
     FETCH LATEST BOOKING FROM BACKEND
  ========================================================= */

  const refreshBookingFromBackend = async () => {
    const localBooking = loadLocalBooking();

    if (!localBooking) {
      setBooking(null);
      return;
    }

    // First show local data immediately
    setBooking(localBooking);

    if (!localBooking.id) {
      return;
    }

    try {
      setRefreshing(true);

      const response = await fetch(
        `${API_URL}/api/buyer/bookings`,
        {
          method: "GET",
          cache: "no-store",
        }
      );

      const data = await response.json();

      if (!response.ok || !data.success) {
        return;
      }

      const latestRows = Array.isArray(data.bookings)
        ? data.bookings
        : [];

      const latestBooking = latestRows.find(
        (item: any) =>
          String(item.id) === String(localBooking.id)
      );

      if (!latestBooking) {
        return;
      }

      /*
       * Convert backend database fields into the same
       * format already used by the Farmer Ticket.
       */
      const updatedBooking: Booking = {
        ...localBooking,

        id: latestBooking.id,

        farmerName:
          latestBooking.farmer_name ??
          localBooking.farmerName,

        farmerMobile:
          latestBooking.mobile ??
          localBooking.farmerMobile,

        crop:
          latestBooking.crop ??
          localBooking.crop,

        quantity:
          latestBooking.quantity ??
          localBooking.quantity,

        unit:
          latestBooking.unit ??
          localBooking.unit,

        mandi:
          latestBooking.mandi ??
          localBooking.mandi,

        center:
          latestBooking.center ??
          localBooking.center,

        city:
          latestBooking.city ??
          localBooking.city,

        state:
          latestBooking.state ??
          localBooking.state,

        mandiPrice:
          latestBooking.mandi_price ??
          localBooking.mandiPrice,

        estimatedValue:
          latestBooking.estimated_value ??
          localBooking.estimatedValue,

        date:
          latestBooking.booking_date ??
          localBooking.date,

        slot:
          latestBooking.slot ??
          localBooking.slot,

        token:
          latestBooking.token ??
          localBooking.token,

        confirmationCode:
          latestBooking.confirmation_code ??
          localBooking.confirmationCode,

        status:
          latestBooking.status ??
          localBooking.status,

        buyerStatus:
          latestBooking.buyer_status ??
          localBooking.buyerStatus,

        governmentStatus:
          latestBooking.government_status ??
          localBooking.governmentStatus,

        buyerName:
          latestBooking.buyer_name ??
          localBooking.buyerName,

        buyerMobile:
          latestBooking.buyer_mobile ??
          localBooking.buyerMobile,

        buyerRole:
          latestBooking.buyer_role ??
          localBooking.buyerRole,

        stallNumber:
          latestBooking.stall_number ??
          localBooking.stallNumber,

        gateNumber:
          latestBooking.gate_number ??
          localBooking.gateNumber,

        qrData:
          latestBooking.qr_data ??
          localBooking.qrData,

        createdAt:
          latestBooking.created_at ??
          localBooking.createdAt,
      };

      setBooking(updatedBooking);

      /*
       * IMPORTANT:
       * Save the latest database status back into localStorage.
       * This prevents the old PENDING booking from coming back
       * after a refresh.
       */
      localStorage.setItem(
        "krishiflow_booking",
        JSON.stringify(updatedBooking)
      );
    } catch (error) {
      console.error(
        "Unable to refresh booking status:",
        error
      );
    } finally {
      setRefreshing(false);
    }
  };

  /* =========================================================
     INITIAL LOAD + AUTO REFRESH
  ========================================================= */

  useEffect(() => {
    refreshBookingFromBackend();

    /*
     * Refresh every 3 seconds so when the Mandi Buyer
     * accepts the booking, Farmer Portal updates automatically.
     */
    const interval = setInterval(() => {
      refreshBookingFromBackend();
    }, 3000);

    const handleStorage = () => {
      refreshBookingFromBackend();
    };

    window.addEventListener("storage", handleStorage);

    return () => {
      clearInterval(interval);
      window.removeEventListener(
        "storage",
        handleStorage
      );
    };
  }, []);

  /* =========================================================
     COPY TOKEN
  ========================================================= */

  const copyToken = async () => {
    if (!booking?.token) return;

    try {
      await navigator.clipboard.writeText(
        booking.token
      );

      setCopied(true);

      setTimeout(() => {
        setCopied(false);
      }, 2000);
    } catch {
      alert("Unable to copy token.");
    }
  };

  /* =========================================================
     PRINT
  ========================================================= */

  const downloadTicket = () => {
    window.print();
  };

  /* =========================================================
     DATE
  ========================================================= */

  const formatDate = (date?: string) => {
    if (!date) return "Not available";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) {
      return date;
    }

    return parsedDate.toLocaleDateString(
      "en-IN",
      {
        day: "2-digit",
        month: "long",
        year: "numeric",
      }
    );
  };

  /* =========================================================
     ARRIVAL WINDOW
  ========================================================= */

  const getArrivalWindow = (slot?: string) => {
    if (!slot) {
      return "As per selected slot";
    }

    const value = slot.toLowerCase();

    if (value.includes("morning")) {
      return "08:00 AM – 12:00 PM";
    }

    if (value.includes("afternoon")) {
      return "12:00 PM – 04:00 PM";
    }

    if (value.includes("evening")) {
      return "04:00 PM – 08:00 PM";
    }

    return slot;
  };

  /* =========================================================
     NO BOOKING
  ========================================================= */

  if (!booking) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#F6F8F4] px-4">
        <div className="w-full max-w-md rounded-3xl border border-[#DDE5DC] bg-white p-8 text-center shadow-sm">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#FFF4D8] text-[#C58A18]">
            <Ticket size={30} />
          </div>

          <h1 className="mt-5 text-2xl font-black text-[#173B2A]">
            No Booking Found
          </h1>

          <p className="mt-2 text-sm leading-6 text-gray-500">
            We could not find a booking on this device.
          </p>

          <Link
            href="/farmer/booking"
            className="mt-6 flex min-h-[52px] items-center justify-center gap-2 rounded-xl bg-[#176B45] px-5 py-3 text-sm font-black text-white transition hover:bg-[#125638]"
          >
            <CalendarDays size={18} />
            Book a Slot
          </Link>
        </div>
      </main>
    );
  }

  /* =========================================================
     STATUS
  ========================================================= */

  const buyerStatus =
    String(booking.buyerStatus || "PENDING").toUpperCase();

  const governmentStatus =
    String(
      booking.governmentStatus || "PENDING"
    ).toUpperCase();

  const buyerAccepted =
    buyerStatus === "ACCEPTED";

  const buyerDeclined =
    buyerStatus === "DECLINED";

  const governmentAccepted =
    governmentStatus === "ACCEPTED";

  const governmentDeclined =
    governmentStatus === "DECLINED";

  /*
   * Overall status:
   *
   * Government approved
   * ↓
   * Government declined
   * ↓
   * Buyer accepted
   * ↓
   * Buyer declined
   * ↓
   * Pending
   */

  let currentStatus = "PENDING";

  if (governmentAccepted) {
    currentStatus = "GOVERNMENT APPROVED";
  } else if (governmentDeclined) {
    currentStatus = "GOVERNMENT DECLINED";
  } else if (buyerAccepted) {
    currentStatus = "BUYER ACCEPTED";
  } else if (buyerDeclined) {
    currentStatus = "BUYER DECLINED";
  }

  const qrValue =
    booking.qrData ||
    JSON.stringify({
      token: booking.token,
      confirmationCode:
        booking.confirmationCode,
      crop: booking.crop,
      quantity: booking.quantity,
      mandi: booking.mandi,
      date: booking.date,
      slot: booking.slot,
    });

  /* =========================================================
     HERO COLORS
  ========================================================= */

  const heroClass =
    governmentAccepted
      ? "bg-[#176B45]"
      : governmentDeclined || buyerDeclined
        ? "bg-red-700"
        : buyerAccepted
          ? "bg-[#176B45]"
          : "bg-[#0F172A]";

  return (
    <main className="min-h-screen bg-[#F6F8F4] text-[#173B2A]">

      {/* HEADER */}

      <header className="sticky top-0 z-50 border-b border-[#DDE5DC] bg-white/95 backdrop-blur print:hidden">
        <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">

          <Link
            href="/farmer"
            className="flex items-center gap-3"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#176B45] text-white">
              <Sprout size={21} />
            </div>

            <div>
              <p className="font-extrabold">
                Krishi
                <span className="text-[#C58A18]">
                  flow
                </span>
              </p>

              <p className="text-[9px] uppercase tracking-wider text-gray-400">
                Farmer Portal
              </p>
            </div>
          </Link>

          <div className="flex items-center gap-2">

            {refreshing && (
              <div className="hidden items-center gap-2 rounded-xl bg-[#F1F5F1] px-3 py-2 text-xs font-bold text-gray-500 sm:flex">
                <Clock3
                  size={14}
                  className="animate-spin"
                />
                Updating...
              </div>
            )}

            <Link
              href="/farmer"
              className="flex items-center gap-2 rounded-xl border border-[#DDE5DC] px-4 py-2.5 text-sm font-bold text-gray-600 transition hover:bg-[#F6F8F4]"
            >
              <Home size={16} />
              <span className="hidden sm:inline">
                Dashboard
              </span>
            </Link>

          </div>
        </div>
      </header>

      {/* HERO */}

      <section
        className={`print:hidden ${heroClass}`}
      >
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">

          <Link
            href="/farmer"
            className="inline-flex items-center gap-2 text-sm font-semibold text-white/75 hover:text-white"
          >
            <ArrowLeft size={17} />
            Back to Dashboard
          </Link>

          <div className="mt-7">

            <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-white">

              {governmentAccepted || buyerAccepted ? (
                <CheckCircle2 size={14} />
              ) : governmentDeclined || buyerDeclined ? (
                <XCircle size={14} />
              ) : (
                <Clock3 size={14} />
              )}

              {governmentAccepted
                ? "Government Approved"
                : governmentDeclined
                  ? "Government Declined"
                  : buyerAccepted
                    ? "Mandi Buyer Accepted"
                    : buyerDeclined
                      ? "Mandi Buyer Declined"
                      : "Awaiting Mandi Buyer"}

            </div>

            <h1 className="mt-5 text-3xl font-black text-white sm:text-4xl lg:text-5xl">

              {governmentAccepted
                ? "Procurement Fully Approved"
                : governmentDeclined
                  ? "Government Approval Declined"
                  : buyerAccepted
                    ? "Mandi Buyer Accepted"
                    : buyerDeclined
                      ? "Booking Declined"
                      : "Your Digital Entry Ticket"}

            </h1>

            <p className="mt-3 max-w-2xl text-sm leading-6 text-white/70 sm:text-base">

              {governmentAccepted
                ? "Your booking has been accepted by the Mandi Buyer and approved by the Government Officer."
                : governmentDeclined
                  ? "The Mandi Buyer accepted your booking, but the Government Officer declined the procurement request."
                  : buyerAccepted
                    ? "The Mandi Buyer has accepted your booking. Government verification is still pending."
                    : buyerDeclined
                      ? "The Mandi Buyer has declined this procurement booking."
                      : "Your procurement slot has been booked and is waiting for Mandi Buyer approval."}

            </p>

          </div>

        </div>
      </section>

      {/* MAIN */}

      <section className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">

        {/* OVERALL STATUS */}

        <div
          className={`mb-6 flex items-center gap-3 rounded-2xl border px-5 py-4 print:hidden ${
            governmentAccepted
              ? "border-green-200 bg-green-50"
              : governmentDeclined || buyerDeclined
                ? "border-red-200 bg-red-50"
                : buyerAccepted
                  ? "border-blue-200 bg-blue-50"
                  : "border-yellow-200 bg-yellow-50"
          }`}
        >

          <div
            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${
              governmentAccepted
                ? "bg-green-100 text-green-700"
                : governmentDeclined || buyerDeclined
                  ? "bg-red-100 text-red-700"
                  : buyerAccepted
                    ? "bg-blue-100 text-blue-700"
                    : "bg-yellow-100 text-yellow-700"
            }`}
          >
            {governmentAccepted || buyerAccepted ? (
              <CheckCircle2 size={21} />
            ) : governmentDeclined || buyerDeclined ? (
              <XCircle size={21} />
            ) : (
              <Clock3 size={21} />
            )}
          </div>

          <div>

            <p
              className={`font-extrabold ${
                governmentAccepted
                  ? "text-green-800"
                  : governmentDeclined || buyerDeclined
                    ? "text-red-800"
                    : buyerAccepted
                      ? "text-blue-800"
                      : "text-yellow-800"
              }`}
            >
              Overall Status: {currentStatus}
            </p>

            <p
              className={`text-xs ${
                governmentAccepted
                  ? "text-green-700"
                  : governmentDeclined || buyerDeclined
                    ? "text-red-700"
                    : buyerAccepted
                      ? "text-blue-700"
                      : "text-yellow-700"
              }`}
            >
              {governmentAccepted
                ? "Both Mandi Buyer and Government approval are complete."
                : governmentDeclined
                  ? "Government approval was declined."
                  : buyerAccepted
                    ? "Mandi Buyer accepted. Waiting for Government approval."
                    : buyerDeclined
                      ? "Mandi Buyer declined this booking."
                      : "Waiting for Mandi Buyer approval."}
            </p>

          </div>
        </div>

        {/* APPROVAL PIPELINE */}

        <div className="mb-6 grid gap-4 sm:grid-cols-2 print:hidden">

          {/* BUYER STATUS */}

          <div
            className={`rounded-2xl border p-5 ${
              buyerAccepted
                ? "border-green-200 bg-green-50"
                : buyerDeclined
                  ? "border-red-200 bg-red-50"
                  : "border-yellow-200 bg-yellow-50"
            }`}
          >

            <div className="flex items-center gap-3">

              <div
                className={`flex h-11 w-11 items-center justify-center rounded-xl ${
                  buyerAccepted
                    ? "bg-green-100 text-green-700"
                    : buyerDeclined
                      ? "bg-red-100 text-red-700"
                      : "bg-yellow-100 text-yellow-700"
                }`}
              >
                {buyerAccepted ? (
                  <CheckCircle2 size={22} />
                ) : buyerDeclined ? (
                  <XCircle size={22} />
                ) : (
                  <Clock3 size={22} />
                )}
              </div>

              <div>

                <p className="text-[10px] font-black uppercase tracking-[0.15em] text-gray-400">
                  STEP 1
                </p>

                <h3 className="font-black text-[#173B2A]">
                  Mandi Buyer
                </h3>

                <p
                  className={`text-xs font-bold ${
                    buyerAccepted
                      ? "text-green-700"
                      : buyerDeclined
                        ? "text-red-700"
                        : "text-yellow-700"
                  }`}
                >
                  {buyerAccepted
                    ? "Accepted"
                    : buyerDeclined
                      ? "Declined"
                      : "Pending"}
                </p>

              </div>

            </div>

          </div>

          {/* GOVERNMENT STATUS */}

          <div
            className={`rounded-2xl border p-5 ${
              governmentAccepted
                ? "border-green-200 bg-green-50"
                : governmentDeclined
                  ? "border-red-200 bg-red-50"
                  : "border-yellow-200 bg-yellow-50"
            }`}
          >

            <div className="flex items-center gap-3">

              <div
                className={`flex h-11 w-11 items-center justify-center rounded-xl ${
                  governmentAccepted
                    ? "bg-green-100 text-green-700"
                    : governmentDeclined
                      ? "bg-red-100 text-red-700"
                      : "bg-yellow-100 text-yellow-700"
                }`}
              >
                {governmentAccepted ? (
                  <CheckCircle2 size={22} />
                ) : governmentDeclined ? (
                  <XCircle size={22} />
                ) : (
                  <Clock3 size={22} />
                )}
              </div>

              <div>

                <p className="text-[10px] font-black uppercase tracking-[0.15em] text-gray-400">
                  STEP 2
                </p>

                <h3 className="font-black text-[#173B2A]">
                  Government Officer
                </h3>

                <p
                  className={`text-xs font-bold ${
                    governmentAccepted
                      ? "text-green-700"
                      : governmentDeclined
                        ? "text-red-700"
                        : "text-yellow-700"
                  }`}
                >
                  {governmentAccepted
                    ? "Approved"
                    : governmentDeclined
                      ? "Declined"
                      : "Pending"}
                </p>

              </div>

            </div>

          </div>

        </div>

        {/* DIGITAL TICKET */}

        <div
          id="ticket"
          className="overflow-hidden rounded-[28px] border border-[#DDE5DC] bg-white shadow-xl"
        >

          {/* TICKET HEADER */}

          <div className="bg-[#0F172A] px-6 py-7 text-white sm:px-10">

            <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">

              <div className="flex items-center gap-4">

                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#176B45]">
                  <Sprout size={28} />
                </div>

                <div>
                  <p className="text-xl font-black">
                    Krishi
                    <span className="text-[#C58A18]">
                      flow
                    </span>
                  </p>

                  <p className="text-xs text-white/50">
                    Intelligent Agricultural Procurement
                  </p>
                </div>

              </div>

              <div className="sm:text-right">

                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#C58A18]">
                  DIGITAL ENTRY PASS
                </p>

                <p className="mt-1 text-xs text-white/60">
                  Farmer Procurement Ticket
                </p>

              </div>

            </div>

          </div>

          {/* TOKEN + QR */}

          <div className="border-b border-dashed border-[#DDE5DC] px-6 py-8 sm:px-10">

            <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">

              <div>

                <p className="text-xs font-black uppercase tracking-[0.2em] text-[#C58A18]">
                  Procurement Token
                </p>

                <div className="mt-4 flex flex-wrap items-center gap-3">

                  <div className="inline-flex items-center gap-3 rounded-2xl bg-[#E5F1E9] px-5 py-4">

                    <Ticket
                      size={25}
                      className="shrink-0 text-[#176B45]"
                    />

                    <span className="break-all text-3xl font-black tracking-[0.08em] text-[#176B45] sm:text-4xl">
                      {booking.token || "KF-XXXX"}
                    </span>

                  </div>

                  <button
                    onClick={copyToken}
                    className="inline-flex min-h-[48px] items-center gap-2 rounded-xl border border-[#176B45] px-4 py-3 text-sm font-bold text-[#176B45] transition hover:bg-[#E5F1E9] print:hidden"
                  >
                    <Copy size={16} />
                    {copied ? "Copied!" : "Copy"}
                  </button>

                </div>

                <div className="mt-6">

                  <p className="text-[10px] font-bold uppercase tracking-wider text-gray-400">
                    Confirmation Code
                  </p>

                  <p className="mt-1 text-2xl font-black tracking-[0.18em] text-[#173B2A]">
                    {booking.confirmationCode || "------"}
                  </p>

                </div>

              </div>

              <div className="flex justify-center">

                <div className="rounded-3xl border-2 border-[#176B45] bg-white p-4">

                  <QRCodeSVG
                    value={qrValue}
                    size={170}
                    bgColor="#FFFFFF"
                    fgColor="#0F172A"
                    level="H"
                    includeMargin
                  />

                  <div className="mt-2 flex items-center justify-center gap-1 text-[10px] font-bold uppercase tracking-wider text-gray-400">
                    <QrCode size={12} />
                    Scan to Verify
                  </div>

                </div>

              </div>

            </div>

          </div>

          {/* FARMER + MANDI */}

          <div className="grid border-b border-[#DDE5DC] lg:grid-cols-2">

            <div className="border-b border-[#DDE5DC] p-6 lg:border-b-0 lg:border-r sm:p-8">

              <SectionTitle
                icon={<User size={19} />}
                eyebrow="FARMER"
                title="Farmer Details"
              />

              <div className="mt-6 space-y-4">

                <DetailRow
                  icon={<User size={18} />}
                  label="Farmer Name"
                  value={
                    booking.farmerName ||
                    "Not provided"
                  }
                />

                <DetailRow
                  icon={<Phone size={18} />}
                  label="Mobile Number"
                  value={
                    booking.farmerMobile ||
                    "Not provided"
                  }
                />

                <DetailRow
                  icon={<Sprout size={18} />}
                  label="Crop"
                  value={
                    booking.crop ||
                    "Not provided"
                  }
                />

                <DetailRow
                  icon={<Weight size={18} />}
                  label="Quantity"
                  value={`${booking.quantity || "0"} ${
                    booking.unit || "Quintal"
                  }`}
                />

              </div>

            </div>

            <div className="p-6 sm:p-8">

              <SectionTitle
                icon={<Building2 size={19} />}
                eyebrow="PROCUREMENT CENTER"
                title="Mandi Details"
              />

              <div className="mt-6 space-y-4">

                <DetailRow
                  icon={<Building2 size={18} />}
                  label="Mandi"
                  value={
                    booking.mandi ||
                    "Not provided"
                  }
                />

                <DetailRow
                  icon={<MapPin size={18} />}
                  label="Location"
                  value={
                    [booking.city, booking.state]
                      .filter(Boolean)
                      .join(", ") || "India"
                  }
                />

                <DetailRow
                  icon={<CalendarDays size={18} />}
                  label="Date"
                  value={formatDate(booking.date)}
                />

                <DetailRow
                  icon={<Clock3 size={18} />}
                  label="Time Slot"
                  value={
                    booking.slot ||
                    "Not provided"
                  }
                />

              </div>

            </div>

          </div>

          {/* BUYER APPROVAL */}

          {buyerAccepted && (
            <div className="border-b border-[#DDE5DC] bg-[#F2FAF4] px-6 py-8 sm:px-10">

              <div className="flex items-center gap-3">

                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#176B45] text-white">
                  <CheckCircle2 size={21} />
                </div>

                <div>

                  <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-[#176B45]">
                    MANDI BUYER APPROVAL
                  </p>

                  <h2 className="text-xl font-black text-[#173B2A]">
                    Procurement Accepted by Mandi Buyer
                  </h2>

                </div>

              </div>

              <div className="mt-6 grid gap-4 sm:grid-cols-3">

                <AcceptedCard
                  icon={<User size={20} />}
                  label="Buyer Name"
                  value={
                    booking.buyerName ||
                    "Mandi Buyer"
                  }
                />

                <AcceptedCard
                  icon={<Phone size={20} />}
                  label="Buyer Mobile"
                  value={
                    booking.buyerMobile ||
                    "Not provided"
                  }
                />

                <AcceptedCard
                  icon={<ShieldCheck size={20} />}
                  label="Role"
                  value={
                    booking.buyerRole ||
                    "MANDI BUYER"
                  }
                />

              </div>

              <div className="mt-5">

                <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-gray-400">
                  MANDI ACCESS
                </p>

                <div className="mt-3 grid gap-4 sm:grid-cols-3">

                  <AcceptedCard
                    icon={<DoorOpen size={20} />}
                    label="Stall Number"
                    value={
                      booking.stallNumber ||
                      "S-01"
                    }
                  />

                  <AcceptedCard
                    icon={<MapPin size={20} />}
                    label="Gate Number"
                    value={
                      booking.gateNumber ||
                      "G-01"
                    }
                  />

                  <AcceptedCard
                    icon={<Clock3 size={20} />}
                    label="Arrival Window"
                    value={getArrivalWindow(booking.slot)}
                  />

                </div>

              </div>

            </div>
          )}

          {/* BUYER PENDING */}

          {!buyerAccepted && !buyerDeclined && (
            <div className="border-b border-[#DDE5DC] px-6 py-7 sm:px-10">

              <div className="rounded-2xl border border-yellow-200 bg-yellow-50 p-5">

                <div className="flex items-start gap-3">

                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-yellow-100 text-yellow-700">
                    <Clock3 size={20} />
                  </div>

                  <div>

                    <h3 className="font-extrabold text-yellow-800">
                      Waiting for Mandi Buyer
                    </h3>

                    <p className="mt-1 text-xs leading-5 text-yellow-700">
                      Your booking has been sent to the
                      Mandi Buyer. Government review will
                      become active after buyer acceptance.
                    </p>

                  </div>

                </div>

              </div>

            </div>
          )}

          {/* BUYER DECLINED */}

          {buyerDeclined && (
            <div className="border-b border-[#DDE5DC] px-6 py-7 sm:px-10">

              <div className="rounded-2xl border border-red-200 bg-red-50 p-5">

                <div className="flex items-start gap-3">

                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-red-100 text-red-600">
                    <XCircle size={20} />
                  </div>

                  <div>

                    <h3 className="font-extrabold text-red-800">
                      Mandi Buyer Declined
                    </h3>

                    <p className="mt-1 text-xs leading-5 text-red-700">
                      The Mandi Buyer has declined this
                      procurement request.
                    </p>

                  </div>

                </div>

              </div>

            </div>
          )}

          {/* GOVERNMENT STATUS */}

          {buyerAccepted && (
            <div className="border-b border-[#DDE5DC] px-6 py-8 sm:px-10">

              <div
                className={`rounded-2xl border p-5 ${
                  governmentAccepted
                    ? "border-green-200 bg-green-50"
                    : governmentDeclined
                      ? "border-red-200 bg-red-50"
                      : "border-yellow-200 bg-yellow-50"
                }`}
              >

                <div className="flex items-start gap-3">

                  <div
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${
                      governmentAccepted
                        ? "bg-green-100 text-green-700"
                        : governmentDeclined
                          ? "bg-red-100 text-red-700"
                          : "bg-yellow-100 text-yellow-700"
                    }`}
                  >
                    {governmentAccepted ? (
                      <CheckCircle2 size={22} />
                    ) : governmentDeclined ? (
                      <XCircle size={22} />
                    ) : (
                      <Clock3 size={22} />
                    )}
                  </div>

                  <div>

                    <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-gray-400">
                      GOVERNMENT VERIFICATION
                    </p>

                    <h2
                      className={`text-xl font-black ${
                        governmentAccepted
                          ? "text-green-800"
                          : governmentDeclined
                            ? "text-red-800"
                            : "text-yellow-800"
                      }`}
                    >
                      {governmentAccepted
                        ? "Government Approved"
                        : governmentDeclined
                          ? "Government Declined"
                          : "Government Approval Pending"}
                    </h2>

                    <p
                      className={`mt-1 text-xs leading-5 ${
                        governmentAccepted
                          ? "text-green-700"
                          : governmentDeclined
                            ? "text-red-700"
                            : "text-yellow-700"
                      }`}
                    >
                      {governmentAccepted
                        ? "Your procurement booking has been approved by the Government Officer."
                        : governmentDeclined
                          ? "The Government Officer has declined this procurement booking."
                          : "The Mandi Buyer has accepted your booking. It is now waiting for Government verification."}
                    </p>

                  </div>

                </div>

              </div>

            </div>
          )}

          {/* PROCUREMENT VALUE */}

          {booking.estimatedValue !== undefined && (
            <div className="border-b border-[#DDE5DC] px-6 py-7 sm:px-10">

              <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">

                <div>

                  <p className="text-xs font-bold uppercase tracking-wider text-gray-400">
                    Estimated Procurement Value
                  </p>

                  <p className="mt-1 text-xs text-gray-500">
                    Prototype estimate based on the selected mandi price.
                  </p>

                </div>

                <div className="flex items-center gap-2">

                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#FFF4D8] text-[#C58A18]">
                    <IndianRupee size={20} />
                  </div>

                  <p className="text-2xl font-black text-[#173B2A]">
                    ₹
                    {Number(
                      booking.estimatedValue
                    ).toLocaleString("en-IN")}
                  </p>

                </div>

              </div>

            </div>
          )}

          {/* IMPORTANT */}

          <div className="mx-6 my-8 rounded-2xl bg-[#FFF9EA] p-5 sm:mx-10">

            <div className="flex gap-3">

              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#C58A18] text-white">
                <Ticket size={19} />
              </div>

              <div>

                <h3 className="font-extrabold text-[#6E4D0B]">
                  Important Instructions
                </h3>

                <ul className="mt-2 space-y-1.5 text-xs leading-5 text-[#7C6330]">

                  <li>
                    • Keep your QR code and token ready at the mandi.
                  </li>

                  <li>
                    • Arrive within your selected time window.
                  </li>

                  <li>
                    • Carry required farmer and vehicle documents.
                  </li>

                  {buyerAccepted && (
                    <>
                      <li>
                        • Proceed through Gate{" "}
                        {booking.gateNumber || "G-01"}.
                      </li>

                      <li>
                        • Report to Stall{" "}
                        {booking.stallNumber || "S-01"}.
                      </li>
                    </>
                  )}

                  <li>
                    • Show the QR code to the mandi officer.
                  </li>

                </ul>

              </div>

            </div>

          </div>

        </div>

        {/* ACTION BUTTONS */}

        <div className="mt-6 grid gap-3 sm:grid-cols-3 print:hidden">

          <button
            onClick={downloadTicket}
            className="flex min-h-[54px] items-center justify-center gap-2 rounded-xl bg-[#176B45] px-5 py-3 text-sm font-black text-white transition hover:bg-[#125638]"
          >
            <Download size={18} />
            Download / Print
          </button>

          <button
            onClick={copyToken}
            className="flex min-h-[54px] items-center justify-center gap-2 rounded-xl border border-[#DDE5DC] bg-white px-5 py-3 text-sm font-bold text-[#173B2A] transition hover:bg-[#F6F8F4]"
          >
            <Copy size={18} />
            {copied ? "Copied!" : "Copy Token"}
          </button>

          <Link
            href="/farmer"
            className="flex min-h-[54px] items-center justify-center gap-2 rounded-xl border border-[#DDE5DC] bg-white px-5 py-3 text-sm font-bold text-[#173B2A] transition hover:bg-[#F6F8F4]"
          >
            <Home size={18} />
            Dashboard
          </Link>

        </div>

        {/* FOOTER */}

        <div className="mt-8 text-center print:hidden">

          <p className="text-xs leading-5 text-gray-400">
            Krishiflow • Intelligent Agricultural Procurement Platform
          </p>

          <p className="mt-1 text-[11px] text-gray-400">
            Prototype mode • Procurement data is simulated for demonstration.
          </p>

        </div>

      </section>

    </main>
  );
}

/* =========================================================
   SECTION TITLE
========================================================= */

function SectionTitle({
  icon,
  eyebrow,
  title,
}: {
  icon: React.ReactNode;
  eyebrow: string;
  title: string;
}) {
  return (
    <div className="flex items-center gap-3">

      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#E5F1E9] text-[#176B45]">
        {icon}
      </div>

      <div>

        <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-gray-400">
          {eyebrow}
        </p>

        <h2 className="mt-0.5 font-extrabold text-[#173B2A]">
          {title}
        </h2>

      </div>

    </div>
  );
}

/* =========================================================
   DETAIL ROW
========================================================= */

function DetailRow({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-center gap-3">

      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#F1F5F1] text-[#176B45]">
        {icon}
      </div>

      <div className="min-w-0 flex-1">

        <p className="text-[10px] font-bold uppercase tracking-wider text-gray-400">
          {label}
        </p>

        <p className="mt-0.5 break-words text-sm font-extrabold text-[#173B2A]">
          {value}
        </p>

      </div>

    </div>
  );
}

/* =========================================================
   ACCEPTED CARD
========================================================= */

function AcceptedCard({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-2xl border border-green-200 bg-white p-4">

      <div className="flex items-center gap-3">

        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E5F1E9] text-[#176B45]">
          {icon}
        </div>

        <div className="min-w-0">

          <p className="text-[10px] font-bold uppercase tracking-wider text-gray-400">
            {label}
          </p>

          <p className="mt-1 break-words text-sm font-black text-[#173B2A]">
            {value}
          </p>

        </div>

      </div>

    </div>
  );
}