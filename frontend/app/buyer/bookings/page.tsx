"use client";

import Link from "next/link";
import {
  ArrowLeft,
  CheckCircle2,
  Clock3,
  MapPin,
  Phone,
  Sprout,
  Ticket,
  UserRound,
  XCircle,
  IndianRupee,
  RefreshCw,
  Database,
} from "lucide-react";
import { useEffect, useState } from "react";
import type { ReactNode } from "react";

/* =========================================================
   TYPES
========================================================= */

type BookingStatus =
  | "PENDING"
  | "ACCEPTED"
  | "DECLINED"
  | "REJECTED";

type Booking = {
  id: string;

  farmerName: string;
  farmerMobile: string;
  farmerEmail?: string;

  crop: string;
  quantity: string | number;
  unit: string;

  center: string;
  mandi: string;
  city: string;
  state: string;

  date: string;
  slot: string;
  slotId?: string;

  token: string;
  confirmationCode: string;

  status: BookingStatus;
  buyerStatus: "PENDING" | "ACCEPTED" | "DECLINED";
  governmentStatus: "PENDING" | "ACCEPTED" | "DECLINED";

  buyerName?: string;
  buyerMobile?: string;
  buyerRole?: string;

  stallNumber?: string;
  gateNumber?: string;

  buyerAcceptedAt?: string;

  estimatedValue: number;
  mandiPrice: number;

  qrData?: string;

  createdAt?: string;

  isDemo?: boolean;
};

/* =========================================================
   API
========================================================= */

const API_URL =
  process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, "") ||
  "https://krishiflow-backend.onrender.com";

/* =========================================================
   DEMO BOOKINGS
========================================================= */

const DEMO_BOOKINGS: Booking[] = [
  {
    id: "demo-1001",
    farmerName: "Ramesh Kumar",
    farmerMobile: "9876543210",
    farmerEmail: "ramesh@example.com",

    crop: "Wheat",
    quantity: 42,
    unit: "Quintal",

    center: "Ghaziabad Procurement Centre",
    mandi: "Ghaziabad Mandi",
    city: "Ghaziabad",
    state: "Uttar Pradesh",

    date: "2026-09-20",
    slot: "09:00 AM - 10:00 AM",
    slotId: "SLOT-0900",

    token: "KRF-WHT-1042",
    confirmationCode: "KRF7284",

    status: "PENDING",
    buyerStatus: "PENDING",
    governmentStatus: "PENDING",

    estimatedValue: 105000,
    mandiPrice: 2500,

    qrData: "KRF-WHT-1042",

    createdAt: "2026-09-19T08:30:00",
    isDemo: true,
  },

  {
    id: "demo-1002",
    farmerName: "Suresh Pal",
    farmerMobile: "9812345678",

    crop: "Paddy",
    quantity: 35,
    unit: "Quintal",

    center: "Modinagar Procurement Centre",
    mandi: "Modinagar Mandi",
    city: "Modinagar",
    state: "Uttar Pradesh",

    date: "2026-09-20",
    slot: "10:00 AM - 11:00 AM",
    slotId: "SLOT-1000",

    token: "KRF-PDY-2187",
    confirmationCode: "KRF4192",

    status: "PENDING",
    buyerStatus: "PENDING",
    governmentStatus: "PENDING",

    estimatedValue: 89250,
    mandiPrice: 2550,

    qrData: "KRF-PDY-2187",

    createdAt: "2026-09-19T09:10:00",
    isDemo: true,
  },

  {
    id: "demo-1003",
    farmerName: "Vijay Singh",
    farmerMobile: "9765432109",

    crop: "Mustard",
    quantity: 28,
    unit: "Quintal",

    center: "Loni Procurement Centre",
    mandi: "Loni Mandi",
    city: "Loni",
    state: "Uttar Pradesh",

    date: "2026-09-20",
    slot: "11:00 AM - 12:00 PM",
    slotId: "SLOT-1100",

    token: "KRF-MST-3261",
    confirmationCode: "KRF5638",

    status: "ACCEPTED",
    buyerStatus: "ACCEPTED",
    governmentStatus: "PENDING",

    buyerName: "Rajesh Sharma",
    buyerMobile: "9898989898",
    buyerRole: "Mandi Officer",

    stallNumber: "S-04",
    gateNumber: "G-02",

    buyerAcceptedAt: "2026-09-19T10:15:00",

    estimatedValue: 140000,
    mandiPrice: 5000,

    qrData: "KRF-MST-3261",

    createdAt: "2026-09-19T10:00:00",
    isDemo: true,
  },

  {
    id: "demo-1004",
    farmerName: "Anil Yadav",
    farmerMobile: "9123456780",

    crop: "Maize",
    quantity: 50,
    unit: "Quintal",

    center: "Hapur Procurement Centre",
    mandi: "Hapur Mandi",
    city: "Hapur",
    state: "Uttar Pradesh",

    date: "2026-09-21",
    slot: "09:00 AM - 10:00 AM",
    slotId: "SLOT-0900",

    token: "KRF-MZE-4512",
    confirmationCode: "KRF8317",

    status: "PENDING",
    buyerStatus: "PENDING",
    governmentStatus: "PENDING",

    estimatedValue: 110000,
    mandiPrice: 2200,

    qrData: "KRF-MZE-4512",

    createdAt: "2026-09-19T11:20:00",
    isDemo: true,
  },

  {
    id: "demo-1005",
    farmerName: "Mahesh Verma",
    farmerMobile: "9988776655",

    crop: "Barley",
    quantity: 31,
    unit: "Quintal",

    center: "Bulandshahr Procurement Centre",
    mandi: "Bulandshahr Mandi",
    city: "Bulandshahr",
    state: "Uttar Pradesh",

    date: "2026-09-21",
    slot: "12:00 PM - 01:00 PM",
    slotId: "SLOT-1200",

    token: "KRF-BRL-5920",
    confirmationCode: "KRF2946",

    status: "DECLINED",
    buyerStatus: "DECLINED",
    governmentStatus: "PENDING",

    estimatedValue: 83700,
    mandiPrice: 2700,

    createdAt: "2026-09-19T12:00:00",
    isDemo: true,
  },
];

/* =========================================================
   DATABASE → FRONTEND
========================================================= */

function formatDatabaseBooking(
  booking: Record<string, unknown>
): Booking {
  return {
    id: booking.id
      ? String(booking.id)
      : `booking-${Date.now()}`,

    farmerName:
      booking.farmer_name
        ? String(booking.farmer_name)
        : "Registered Farmer",

    farmerMobile:
      booking.mobile
        ? String(booking.mobile)
        : "Mobile not provided",

    farmerEmail:
      booking.farmer_email
        ? String(booking.farmer_email)
        : undefined,

    crop:
      booking.crop
        ? String(booking.crop)
        : "Agricultural Crop",

    quantity:
      booking.quantity !== undefined &&
      booking.quantity !== null
        ? String(booking.quantity)
        : "10",

    unit:
      booking.unit
        ? String(booking.unit)
        : "Quintal",

    center:
      booking.center
        ? String(booking.center)
        : "Main Procurement Centre",

    mandi:
      booking.mandi
        ? String(booking.mandi)
        : "Krishiflow Mandi",

    city:
      booking.city
        ? String(booking.city)
        : "Ghaziabad",

    state:
      booking.state
        ? String(booking.state)
        : "Uttar Pradesh",

    date:
      booking.booking_date
        ? String(booking.booking_date)
        : "2026-09-20",

    slot:
      booking.slot
        ? String(booking.slot)
        : "09:00 AM - 10:00 AM",

    slotId:
      booking.slot_id
        ? String(booking.slot_id)
        : undefined,

    token:
      booking.token
        ? String(booking.token)
        : `KRF-${String(booking.id || "1000")}`,

    confirmationCode:
      booking.confirmation_code
        ? String(booking.confirmation_code)
        : "KRF0000",

    status:
      booking.status
        ? (String(
            booking.status
          ).toUpperCase() as BookingStatus)
        : "PENDING",

    buyerStatus:
      booking.buyer_status
        ? (String(
            booking.buyer_status
          ).toUpperCase() as Booking["buyerStatus"])
        : "PENDING",

    governmentStatus:
      booking.government_status
        ? (String(
            booking.government_status
          ).toUpperCase() as Booking["governmentStatus"])
        : "PENDING",

    buyerName:
      booking.buyer_name
        ? String(booking.buyer_name)
        : undefined,

    buyerMobile:
      booking.buyer_mobile
        ? String(booking.buyer_mobile)
        : undefined,

    buyerRole:
      booking.buyer_role
        ? String(booking.buyer_role)
        : undefined,

    stallNumber:
      booking.stall_number
        ? String(booking.stall_number)
        : undefined,

    gateNumber:
      booking.gate_number
        ? String(booking.gate_number)
        : undefined,

    buyerAcceptedAt:
      booking.buyer_accepted_at
        ? String(booking.buyer_accepted_at)
        : undefined,

    estimatedValue:
      booking.estimated_value !== undefined &&
      booking.estimated_value !== null
        ? Number(booking.estimated_value)
        : 0,

    mandiPrice:
      booking.mandi_price !== undefined &&
      booking.mandi_price !== null
        ? Number(booking.mandi_price)
        : 0,

    qrData:
      booking.qr_data
        ? String(booking.qr_data)
        : undefined,

    createdAt:
      booking.created_at
        ? String(booking.created_at)
        : undefined,

    isDemo: false,
  };
}

/* =========================================================
   MAIN PAGE
========================================================= */

export default function FarmerBookingsPage() {
  const [bookings, setBookings] =
    useState<Booking[]>([]);

  const [loading, setLoading] =
    useState(true);

  const [actionLoading, setActionLoading] =
    useState<string | null>(null);

  const [error, setError] =
    useState("");

  const [isDemoMode, setIsDemoMode] =
    useState(false);

  /* =========================================================
     LOAD BOOKINGS
  ========================================================= */

  const loadBookings = async () => {
    try {
      setError("");

      const response = await fetch(
        `${API_URL}/api/buyer/bookings`,
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
          },
          cache: "no-store",
        }
      );

      if (!response.ok) {
        throw new Error(
          `Server returned ${response.status}`
        );
      }

      const data =
        await response.json();

      if (!data.success) {
        throw new Error(
          data.message ||
            "Unable to load bookings."
        );
      }

      const databaseBookings =
        Array.isArray(data.bookings)
          ? data.bookings.map(
              (
                booking: Record<string, unknown>
              ) =>
                formatDatabaseBooking(
                  booking
                )
            )
          : [];

      /*
       * If database has no bookings,
       * show demo data for prototype.
       */
      if (databaseBookings.length === 0) {
        setBookings(
          DEMO_BOOKINGS.map((booking) => ({
            ...booking,
          }))
        );

        setIsDemoMode(true);
      } else {
        setBookings(databaseBookings);
        setIsDemoMode(false);
      }
    } catch (err) {
      console.error(
        "Buyer booking API error:",
        err
      );

      /*
       * IMPORTANT:
       * Prototype fallback.
       * The UI remains usable even when
       * Render/backend is temporarily unavailable.
       */

      setBookings(
        DEMO_BOOKINGS.map((booking) => ({
          ...booking,
        }))
      );

      setIsDemoMode(true);

      setError(
        "Live booking service is temporarily unavailable. Showing prototype data."
      );
    } finally {
      setLoading(false);
    }
  };

  /* =========================================================
     INITIAL LOAD
  ========================================================= */

  useEffect(() => {
    loadBookings();

    const handleBookingUpdate = () => {
      loadBookings();
    };

    const handleStorage = () => {
      loadBookings();
    };

    window.addEventListener(
      "storage",
      handleStorage
    );

    window.addEventListener(
      "krishiflow-booking-updated",
      handleBookingUpdate
    );

    return () => {
      window.removeEventListener(
        "storage",
        handleStorage
      );

      window.removeEventListener(
        "krishiflow-booking-updated",
        handleBookingUpdate
      );
    };
  }, []);

  /* =========================================================
     BUYER
  ========================================================= */

  const getLoggedInBuyer = () => {
    try {
      const savedUser =
        localStorage.getItem("user");

      if (!savedUser) {
        return {
          name: "Rajesh Sharma",
          mobile: "9898989898",
          role: "MANDI OFFICER",
        };
      }

      const user =
        JSON.parse(savedUser);

      return {
        name:
          user?.name ||
          "Rajesh Sharma",

        mobile:
          user?.mobile ||
          "9898989898",

        role:
          user?.role ||
          "MANDI OFFICER",
      };
    } catch {
      return {
        name: "Rajesh Sharma",
        mobile: "9898989898",
        role: "MANDI OFFICER",
      };
    }
  };

  /* =========================================================
     STALL / GATE
  ========================================================= */

  const generateStallNumber = () => {
    const number =
      Math.floor(
        Math.random() * 12
      ) + 1;

    return `S-${String(
      number
    ).padStart(2, "0")}`;
  };

  const generateGateNumber = () => {
    const number =
      Math.floor(
        Math.random() * 4
      ) + 1;

    return `G-${String(
      number
    ).padStart(2, "0")}`;
  };

  /* =========================================================
     ACCEPT BOOKING
  ========================================================= */

  const acceptBooking = async (
    bookingId?: string
  ) => {
    if (!bookingId) return;

    const currentBooking =
      bookings.find(
        (booking) =>
          booking.id === bookingId
      );

    if (!currentBooking) return;

    const buyer =
      getLoggedInBuyer();

    try {
      setActionLoading(bookingId);
      setError("");

      const stallNumber =
        currentBooking.stallNumber ||
        generateStallNumber();

      const gateNumber =
        currentBooking.gateNumber ||
        generateGateNumber();

      /* -----------------------------------------
         DEMO BOOKING
      ----------------------------------------- */

      if (currentBooking.isDemo) {
        const updatedBooking = {
          ...currentBooking,

          status: "ACCEPTED" as const,

          buyerStatus:
            "ACCEPTED" as const,

          buyerName:
            buyer.name,

          buyerMobile:
            buyer.mobile,

          buyerRole:
            buyer.role,

          stallNumber,

          gateNumber,

          buyerAcceptedAt:
            new Date().toISOString(),
        };

        setBookings(
          (previous) =>
            previous.map(
              (booking) =>
                booking.id ===
                bookingId
                  ? updatedBooking
                  : booking
            )
        );

        localStorage.setItem(
          "krishiflow_booking",
          JSON.stringify(
            updatedBooking
          )
        );

        localStorage.setItem(
          "krishiflow_booking_notification",
          JSON.stringify({
            type: "BOOKING_ACCEPTED",
            token:
              updatedBooking.token,
            farmerName:
              updatedBooking.farmerName,
            farmerMobile:
              updatedBooking.farmerMobile,
            crop:
              updatedBooking.crop,
            quantity:
              updatedBooking.quantity,
            unit:
              updatedBooking.unit,
            mandi:
              updatedBooking.mandi,
            date:
              updatedBooking.date,
            slot:
              updatedBooking.slot,
            buyerName:
              updatedBooking.buyerName,
            buyerMobile:
              updatedBooking.buyerMobile,
            buyerRole:
              updatedBooking.buyerRole,
            stallNumber,
            gateNumber,
            status: "ACCEPTED",
            acceptedAt:
              new Date().toISOString(),
          })
        );

        window.dispatchEvent(
          new Event(
            "krishiflow-booking-updated"
          )
        );

        return;
      }

      /* -----------------------------------------
         REAL BACKEND BOOKING
      ----------------------------------------- */

      const response =
        await fetch(
          `${API_URL}/api/buyer/bookings/${bookingId}/accept`,
          {
            method: "PATCH",

            headers: {
              "Content-Type":
                "application/json",
            },

            body: JSON.stringify({
              buyerName:
                buyer.name,

              buyerMobile:
                buyer.mobile,

              buyerRole:
                buyer.role,

              stallNumber,

              gateNumber,
            }),
          }
        );

      const data =
        await response.json();

      if (
        !response.ok ||
        !data.success
      ) {
        throw new Error(
          data.message ||
            "Unable to accept booking."
        );
      }

      const updatedBooking =
        formatDatabaseBooking(
          data.booking
        );

      setBookings(
        (previous) =>
          previous.map(
            (booking) =>
              booking.id ===
              bookingId
                ? updatedBooking
                : booking
          )
      );
    } catch (err) {
      console.error(
        "Accept booking error:",
        err
      );

      setError(
        err instanceof Error
          ? err.message
          : "Unable to accept booking."
      );
    } finally {
      setActionLoading(null);
    }
  };

  /* =========================================================
     REJECT BOOKING
  ========================================================= */

  const rejectBooking = async (
    bookingId?: string
  ) => {
    if (!bookingId) return;

    const currentBooking =
      bookings.find(
        (booking) =>
          booking.id === bookingId
      );

    if (!currentBooking) return;

    try {
      setActionLoading(bookingId);
      setError("");

      /* -----------------------------------------
         DEMO BOOKING
      ----------------------------------------- */

      if (currentBooking.isDemo) {
        const updatedBooking = {
          ...currentBooking,

          status: "DECLINED" as const,

          buyerStatus:
            "DECLINED" as const,
        };

        setBookings(
          (previous) =>
            previous.map(
              (booking) =>
                booking.id ===
                bookingId
                  ? updatedBooking
                  : booking
            )
        );

        localStorage.setItem(
          "krishiflow_booking",
          JSON.stringify(
            updatedBooking
          )
        );

        localStorage.setItem(
          "krishiflow_booking_notification",
          JSON.stringify({
            type: "BOOKING_DECLINED",

            token:
              updatedBooking.token,

            farmerName:
              updatedBooking.farmerName,

            crop:
              updatedBooking.crop,

            mandi:
              updatedBooking.mandi,

            status: "DECLINED",

            declinedAt:
              new Date().toISOString(),
          })
        );

        window.dispatchEvent(
          new Event(
            "krishiflow-booking-updated"
          )
        );

        return;
      }

      /* -----------------------------------------
         REAL BACKEND BOOKING
      ----------------------------------------- */

      const response =
        await fetch(
          `${API_URL}/api/buyer/bookings/${bookingId}/decline`,
          {
            method: "PATCH",

            headers: {
              "Content-Type":
                "application/json",
            },
          }
        );

      const data =
        await response.json();

      if (
        !response.ok ||
        !data.success
      ) {
        throw new Error(
          data.message ||
            "Unable to decline booking."
        );
      }

      const updatedBooking =
        formatDatabaseBooking(
          data.booking
        );

      setBookings(
        (previous) =>
          previous.map(
            (booking) =>
              booking.id ===
              bookingId
                ? updatedBooking
                : booking
          )
      );
    } catch (err) {
      console.error(
        "Decline booking error:",
        err
      );

      setError(
        err instanceof Error
          ? err.message
          : "Unable to decline booking."
      );
    } finally {
      setActionLoading(null);
    }
  };

  /* =========================================================
     DATE
  ========================================================= */

  const formatDate = (
    date?: string
  ) => {
    if (!date) {
      return "20 September 2026";
    }

    const parsed =
      new Date(date);

    if (
      Number.isNaN(
        parsed.getTime()
      )
    ) {
      return date;
    }

    return parsed.toLocaleDateString(
      "en-IN",
      {
        day: "2-digit",
        month: "long",
        year: "numeric",
      }
    );
  };

  /* =========================================================
     LOADING
  ========================================================= */

  if (loading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#F5F7F3]">
        <div className="text-center">
          <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-[#DDE5DC] border-t-[#176B45]" />

          <p className="mt-4 text-sm font-semibold text-gray-600">
            Loading farmer bookings...
          </p>
        </div>
      </main>
    );
  }

  /* =========================================================
     MAIN
  ========================================================= */

  return (
    <main className="min-h-screen bg-[#F5F7F3] text-[#173B2A]">

      {/* HEADER */}

      <header className="sticky top-0 z-50 border-b border-[#DDE5DC] bg-white/95 backdrop-blur">
        <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">

          <Link
            href="/buyer"
            className="flex items-center gap-3"
          >
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#176B45] text-white">
              <Sprout size={24} />
            </div>

            <div>
              <h1 className="text-lg font-black sm:text-xl">
                Krishi
                <span className="text-[#C58A18]">
                  flow
                </span>
              </h1>

              <p className="hidden text-[9px] font-bold uppercase tracking-[0.18em] text-gray-400 sm:block">
                Mandi Officer Portal
              </p>
            </div>
          </Link>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={loadBookings}
              className="flex items-center gap-2 rounded-xl border border-[#DDE5DC] px-3 py-2.5 text-sm font-bold transition hover:bg-[#F5F7F3]"
              title="Refresh bookings"
            >
              <RefreshCw size={16} />
              <span className="hidden sm:inline">
                Refresh
              </span>
            </button>

            <Link
              href="/buyer"
              className="flex items-center gap-2 rounded-xl border border-[#DDE5DC] px-4 py-2.5 text-sm font-bold hover:bg-[#F5F7F3]"
            >
              <ArrowLeft size={17} />
              Dashboard
            </Link>
          </div>
        </div>
      </header>

      {/* HERO */}

      <section className="bg-[#176B45]">
        <div className="mx-auto max-w-7xl px-4 py-9 sm:px-6 lg:px-8">

          <Link
            href="/buyer"
            className="inline-flex items-center gap-2 text-sm font-semibold text-white/70 hover:text-white"
          >
            <ArrowLeft size={17} />
            Back to Dashboard
          </Link>

          <div className="mt-7">
            <div className="flex flex-wrap items-center gap-3">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-white/60">
                Procurement Management
              </p>

              {isDemoMode && (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-400 px-3 py-1 text-[10px] font-black uppercase tracking-wider text-[#173B2A]">
                  <Database size={12} />
                  Demo Data
                </span>
              )}
            </div>

            <h2 className="mt-2 text-3xl font-black text-white sm:text-4xl">
              Farmer Bookings
            </h2>

            <p className="mt-3 max-w-2xl text-sm leading-6 text-white/70 sm:text-base">
              Review farmer crop bookings, verify procurement
              requests and manage mandi arrivals from one place.
            </p>
          </div>
        </div>
      </section>

      {/* MAIN */}

      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">

        {/* DEMO NOTICE */}

        {isDemoMode && (
          <div className="mb-6 flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50 px-5 py-4">
            <Database
              size={19}
              className="mt-0.5 shrink-0 text-amber-700"
            />

            <div>
              <p className="text-sm font-black text-amber-800">
                Prototype demonstration mode
              </p>

              <p className="mt-1 text-xs leading-5 text-amber-700">
                Sample farmer bookings are displayed because
                live booking data is currently unavailable.
              </p>
            </div>
          </div>
        )}

        {/* STATS */}

        <div className="grid gap-4 sm:grid-cols-4">

          <MiniStat
            icon={<Ticket size={20} />}
            title="Total Bookings"
            value={String(
              bookings.length
            )}
          />

          <MiniStat
            icon={<Clock3 size={20} />}
            title="Awaiting Action"
            value={String(
              bookings.filter(
                (b) =>
                  b.status ===
                  "PENDING"
              ).length
            )}
          />

          <MiniStat
            icon={<CheckCircle2 size={20} />}
            title="Accepted"
            value={String(
              bookings.filter(
                (b) =>
                  b.status ===
                  "ACCEPTED"
              ).length
            )}
          />

          <MiniStat
            icon={<IndianRupee size={20} />}
            title="Estimated Value"
            value={`₹${bookings
              .reduce(
                (total, booking) =>
                  total +
                  (booking.estimatedValue ||
                    0),
                0
              )
              .toLocaleString("en-IN")}`}
          />

        </div>

        {/* BOOKINGS */}

        <div className="mt-7 space-y-5">

          {bookings.map(
            (booking) => (
              <BookingCard
                key={booking.id}
                booking={booking}
                formatDate={formatDate}
                onAccept={
                  acceptBooking
                }
                onReject={
                  rejectBooking
                }
                actionLoading={
                  actionLoading
                }
              />
            )
          )}

        </div>
      </section>
    </main>
  );
}

/* =========================================================
   BOOKING CARD
========================================================= */

function BookingCard({
  booking,
  formatDate,
  onAccept,
  onReject,
  actionLoading,
}: {
  booking: Booking;

  formatDate: (
    date?: string
  ) => string;

  onAccept: (
    id?: string
  ) => void;

  onReject: (
    id?: string
  ) => void;

  actionLoading: string | null;
}) {
  const status =
    booking.status ||
    "PENDING";

  const isLoading =
    booking.id ===
    actionLoading;

  return (
    <div className="overflow-hidden rounded-3xl border border-[#DDE5DC] bg-white shadow-sm transition hover:shadow-md">

      {/* CARD HEADER */}

      <div className="flex flex-col justify-between gap-4 border-b border-[#E7ECE7] px-5 py-5 sm:flex-row sm:items-center sm:px-7">

        <div className="flex items-center gap-4">

          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#E5F1E9] text-[#176B45]">
            <UserRound size={23} />
          </div>

          <div>
            <div className="flex items-center gap-2">
              <p className="text-xs font-bold uppercase tracking-wider text-gray-400">
                Farmer
              </p>

              {booking.isDemo && (
                <span className="rounded-full bg-amber-100 px-2 py-0.5 text-[9px] font-black uppercase text-amber-700">
                  Demo
                </span>
              )}
            </div>

            <h3 className="mt-1 text-lg font-black">
              {booking.farmerName}
            </h3>

            <div className="mt-1 flex items-center gap-1.5 text-xs text-gray-500">
              <Phone size={13} />
              {booking.farmerMobile}
            </div>
          </div>
        </div>

        <StatusBadge
          status={status}
        />
      </div>

      {/* BODY */}

      <div className="grid gap-6 px-5 py-6 sm:px-7 lg:grid-cols-[1fr_280px]">

        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-[#C58A18]">
            Crop Procurement Request
          </p>

          <div className="mt-5 grid gap-5 sm:grid-cols-2">

            <Info
              icon={
                <Sprout size={18} />
              }
              label="Crop"
              value={
                booking.crop
              }
            />

            <Info
              icon={
                <Sprout size={18} />
              }
              label="Quantity"
              value={`${booking.quantity} ${
                booking.unit
              }`}
            />

            <Info
              icon={
                <MapPin size={18} />
              }
              label="Mandi"
              value={
                booking.center ||
                booking.mandi
              }
            />

            <Info
              icon={
                <MapPin size={18} />
              }
              label="Location"
              value={`${booking.city}, ${booking.state}`}
            />

            <Info
              icon={
                <Clock3 size={18} />
              }
              label="Booking Date"
              value={formatDate(
                booking.date
              )}
            />

            <Info
              icon={
                <Ticket size={18} />
              }
              label="Time Slot"
              value={
                booking.slot
              }
            />

            <Info
              icon={
                <IndianRupee size={18} />
              }
              label="Mandi Price"
              value={`₹${booking.mandiPrice.toLocaleString(
                "en-IN"
              )} / ${booking.unit}`}
            />

            <Info
              icon={
                <IndianRupee size={18} />
              }
              label="Estimated Value"
              value={`₹${booking.estimatedValue.toLocaleString(
                "en-IN"
              )}`}
            />
          </div>

          {/* ACCEPTED ALLOCATION */}

          {status ===
            "ACCEPTED" && (
            <div className="mt-6 grid gap-3 rounded-2xl border border-green-200 bg-green-50 p-4 sm:grid-cols-3">

              <Allocation
                label="Buyer"
                value={
                  booking.buyerName ||
                  "Rajesh Sharma"
                }
              />

              <Allocation
                label="Stall"
                value={
                  booking.stallNumber ||
                  "S-01"
                }
              />

              <Allocation
                label="Gate"
                value={
                  booking.gateNumber ||
                  "G-01"
                }
              />

            </div>
          )}
        </div>

        {/* TOKEN */}

        <div className="rounded-2xl bg-[#F5F7F3] p-5">

          <p className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400">
            Digital Token
          </p>

          <p className="mt-2 break-all text-2xl font-black tracking-wider text-[#176B45]">
            {booking.token}
          </p>

          <div className="mt-5 border-t border-[#DDE5DC] pt-4">
            <p className="text-[10px] font-black uppercase tracking-wider text-gray-400">
              Confirmation Code
            </p>

            <p className="mt-1 text-lg font-black text-[#173B2A]">
              {booking.confirmationCode}
            </p>
          </div>

          <p className="mt-4 text-xs leading-5 text-gray-500">
            Use this digital token to verify the farmer's
            procurement booking at the mandi.
          </p>
        </div>

      </div>

      {/* ACTIONS */}

      {status ===
        "PENDING" && (
        <div className="flex flex-col gap-3 border-t border-[#E7ECE7] bg-[#FAFCFA] px-5 py-5 sm:flex-row sm:justify-end sm:px-7">

          <button
            type="button"
            disabled={
              isLoading
            }
            onClick={() =>
              onReject(
                booking.id
              )
            }
            className="flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-red-200 bg-white px-6 py-3 text-sm font-black text-red-600 transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <XCircle size={18} />

            {isLoading
              ? "Processing..."
              : "Reject Booking"}
          </button>

          <button
            type="button"
            disabled={
              isLoading
            }
            onClick={() =>
              onAccept(
                booking.id
              )
            }
            className="flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[#176B45] px-7 py-3 text-sm font-black text-white transition hover:bg-[#125638] disabled:cursor-not-allowed disabled:opacity-50"
          >
            <CheckCircle2 size={18} />

            {isLoading
              ? "Processing..."
              : "Accept Booking"}
          </button>

        </div>
      )}

      {/* ACCEPTED */}

      {status ===
        "ACCEPTED" && (
        <div className="border-t border-green-100 bg-green-50 px-5 py-4 sm:px-7">

          <div className="flex flex-col gap-2 text-sm font-bold text-green-700 sm:flex-row sm:items-center sm:justify-between">

            <div className="flex items-center gap-2">
              <CheckCircle2
                size={19}
              />

              Booking accepted and allocated.
            </div>

            <div className="text-xs font-semibold text-green-700">
              Stall:{" "}
              {booking.stallNumber ||
                "S-01"}{" "}
              • Gate:{" "}
              {booking.gateNumber ||
                "G-01"}
            </div>

          </div>
        </div>
      )}

      {/* REJECTED */}

      {(status ===
        "REJECTED" ||
        status ===
          "DECLINED") && (
        <div className="border-t border-red-100 bg-red-50 px-5 py-4 sm:px-7">

          <div className="flex items-center gap-2 text-sm font-bold text-red-700">
            <XCircle size={19} />

            Booking rejected by the mandi officer.
          </div>

        </div>
      )}

    </div>
  );
}

/* =========================================================
   ALLOCATION
========================================================= */

function Allocation({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div>
      <p className="text-[9px] font-black uppercase tracking-wider text-green-600">
        {label}
      </p>

      <p className="mt-1 truncate text-sm font-black text-[#173B2A]">
        {value}
      </p>
    </div>
  );
}

/* =========================================================
   INFO
========================================================= */

function Info({
  icon,
  label,
  value,
}: {
  icon: ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-start gap-3">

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
  );
}

/* =========================================================
   STATUS
========================================================= */

function StatusBadge({
  status,
}: {
  status: string;
}) {
  if (
    status ===
    "ACCEPTED"
  ) {
    return (
      <span className="inline-flex items-center gap-1.5 self-start rounded-full bg-green-100 px-3 py-1.5 text-xs font-black text-green-700 sm:self-auto">
        <CheckCircle2 size={14} />
        ACCEPTED
      </span>
    );
  }

  if (
    status ===
      "REJECTED" ||
    status ===
      "DECLINED"
  ) {
    return (
      <span className="inline-flex items-center gap-1.5 self-start rounded-full bg-red-100 px-3 py-1.5 text-xs font-black text-red-700 sm:self-auto">
        <XCircle size={14} />
        REJECTED
      </span>
    );
  }

  return (
    <span className="inline-flex items-center gap-1.5 self-start rounded-full bg-amber-100 px-3 py-1.5 text-xs font-black text-amber-700 sm:self-auto">
      <Clock3 size={14} />
      PENDING
    </span>
  );
}

/* =========================================================
   MINI STAT
========================================================= */

function MiniStat({
  icon,
  title,
  value,
}: {
  icon: ReactNode;
  title: string;
  value: string;
}) {
  return (
    <div className="rounded-2xl border border-[#DDE5DC] bg-white p-5 shadow-sm">

      <div className="flex items-center gap-3">

        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#E5F1E9] text-[#176B45]">
          {icon}
        </div>

        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-gray-400">
            {title}
          </p>

          <p className="mt-1 text-xl font-black sm:text-2xl">
            {value}
          </p>
        </div>

      </div>
    </div>
  );
}