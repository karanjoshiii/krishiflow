"use client";

import Link from "next/link";
import {
  ArrowRight,
  Bell,
  CheckCircle2,
  Clock3,
  LogOut,
  Menu,
  Sprout,
  Ticket,
  UserRound,
  Users,
  X,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";

/* =========================================================
   API
========================================================= */

const API_URL =
  process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, "") ||
  "https://krishiflow-backend.onrender.com";

/* =========================================================
   TYPES
========================================================= */

type User = {
  id?: string;
  name?: string;
  mobile?: string;
  email?: string;
  role?: string;
};

type BookingStatus =
  | "PENDING"
  | "ACCEPTED"
  | "DECLINED"
  | "CONFIRMED";

type Booking = {
  id: string;
  farmerName: string;
  mobile?: string;
  crop: string;
  quantity: number;
  unit: string;
  mandi: string;
  center?: string;
  city?: string;
  state?: string;
  bookingDate: string;
  slot: string;
  token: string;
  status: BookingStatus;
  buyerStatus?: string;
  mandiPrice?: number;
  estimatedValue?: number;
};

/* =========================================================
   DEMO DATA
========================================================= */

const DEMO_BOOKINGS: Booking[] = [
  {
    id: "demo-1001",
    farmerName: "Ramesh Kumar",
    mobile: "9876543210",
    crop: "Wheat",
    quantity: 42,
    unit: "Quintal",
    mandi: "Ghaziabad Mandi",
    center: "Main Procurement Center",
    city: "Ghaziabad",
    state: "Uttar Pradesh",
    bookingDate: "2026-09-19",
    slot: "09:00 AM - 10:00 AM",
    token: "KRF-WHT-1042",
    status: "PENDING",
    mandiPrice: 2500,
    estimatedValue: 105000,
  },
  {
    id: "demo-1002",
    farmerName: "Suresh Pal",
    mobile: "9812345678",
    crop: "Paddy",
    quantity: 35,
    unit: "Quintal",
    mandi: "Ghaziabad Mandi",
    center: "North Procurement Center",
    city: "Ghaziabad",
    state: "Uttar Pradesh",
    bookingDate: "2026-09-19",
    slot: "10:00 AM - 11:00 AM",
    token: "KRF-PDY-2187",
    status: "PENDING",
    mandiPrice: 2550,
    estimatedValue: 89250,
  },
  {
    id: "demo-1003",
    farmerName: "Vijay Singh",
    mobile: "9765432109",
    crop: "Mustard",
    quantity: 28,
    unit: "Quintal",
    mandi: "Ghaziabad Mandi",
    center: "Main Procurement Center",
    city: "Ghaziabad",
    state: "Uttar Pradesh",
    bookingDate: "2026-09-19",
    slot: "11:00 AM - 12:00 PM",
    token: "KRF-MST-3261",
    status: "ACCEPTED",
    mandiPrice: 5000,
    estimatedValue: 140000,
  },
  {
    id: "demo-1004",
    farmerName: "Anil Yadav",
    mobile: "9898989898",
    crop: "Maize",
    quantity: 50,
    unit: "Quintal",
    mandi: "Ghaziabad Mandi",
    center: "South Procurement Center",
    city: "Hapur",
    state: "Uttar Pradesh",
    bookingDate: "2026-09-20",
    slot: "09:00 AM - 10:00 AM",
    token: "KRF-MZE-4512",
    status: "PENDING",
    mandiPrice: 2200,
    estimatedValue: 110000,
  },
  {
    id: "demo-1005",
    farmerName: "Mahesh Verma",
    mobile: "9876501234",
    crop: "Barley",
    quantity: 31,
    unit: "Quintal",
    mandi: "Ghaziabad Mandi",
    center: "Main Procurement Center",
    city: "Bulandshahr",
    state: "Uttar Pradesh",
    bookingDate: "2026-09-20",
    slot: "12:00 PM - 01:00 PM",
    token: "KRF-BRL-5920",
    status: "DECLINED",
    mandiPrice: 2700,
    estimatedValue: 83700,
  },
];

/* =========================================================
   FORMAT DATABASE BOOKING
========================================================= */

function formatDatabaseBooking(
  booking: Record<string, unknown>
): Booking {
  const rawStatus = String(
    booking.status ||
      booking.buyer_status ||
      "PENDING"
  ).toUpperCase();

  const status: BookingStatus =
    rawStatus === "ACCEPTED"
      ? "ACCEPTED"
      : rawStatus === "DECLINED"
      ? "DECLINED"
      : rawStatus === "CONFIRMED"
      ? "CONFIRMED"
      : "PENDING";

  return {
    id: String(
      booking.id ??
        booking.token ??
        `db-${Date.now()}`
    ),

    farmerName: String(
      booking.farmer_name ??
        booking.farmerName ??
        "Farmer"
    ),

    mobile: booking.mobile
      ? String(booking.mobile)
      : undefined,

    crop: String(
      booking.crop ?? "Crop"
    ),

    quantity: Number(
      booking.quantity ?? 0
    ),

    unit: String(
      booking.unit ?? "Quintal"
    ),

    mandi: String(
      booking.mandi ??
        booking.center ??
        "Ghaziabad Mandi"
    ),

    center: booking.center
      ? String(booking.center)
      : undefined,

    city: booking.city
      ? String(booking.city)
      : undefined,

    state: booking.state
      ? String(booking.state)
      : undefined,

    bookingDate: String(
      booking.booking_date ??
        booking.bookingDate ??
        new Date().toISOString()
    ),

    slot: String(
      booking.slot ?? "10:00 AM - 11:00 AM"
    ),

    token: String(
      booking.token ??
        `KRF-${String(
          booking.crop ?? "CRP"
        ).slice(0, 3).toUpperCase()}-${String(
          booking.id ?? "0000"
        )}`
    ),

    status,

    buyerStatus: booking.buyer_status
      ? String(booking.buyer_status)
      : undefined,

    mandiPrice:
      booking.mandi_price !== undefined &&
      booking.mandi_price !== null
        ? Number(booking.mandi_price)
        : undefined,

    estimatedValue:
      booking.estimated_value !== undefined &&
      booking.estimated_value !== null
        ? Number(booking.estimated_value)
        : undefined,
  };
}

/* =========================================================
   LOCAL FARMER BOOKING
========================================================= */

function getLocalFarmerBooking(): Booking | null {
  try {
    const saved =
      localStorage.getItem(
        "krishiflow_booking"
      );

    if (!saved) return null;

    const booking = JSON.parse(saved);

    if (!booking) return null;

    return {
      id: `local-${booking.token || Date.now()}`,

      farmerName:
        booking.farmerName ||
        booking.name ||
        "Registered Farmer",

      mobile: booking.mobile,

      crop:
        booking.crop ||
        "Wheat",

      quantity: Number(
        booking.quantity || 0
      ),

      unit:
        booking.unit ||
        "Quintal",

      mandi:
        booking.mandi ||
        "Ghaziabad Mandi",

      center:
        booking.center,

      city:
        booking.city,

      state:
        booking.state,

      bookingDate:
        booking.bookingDate ||
        booking.date ||
        new Date().toISOString(),

      slot:
        booking.slot ||
        "10:00 AM - 11:00 AM",

      token:
        booking.token ||
        `KRF-LOCAL-${Date.now()}`,

      status:
        String(
          booking.status ||
            "CONFIRMED"
        ).toUpperCase() as BookingStatus,

      estimatedValue:
        booking.estimatedValue
          ? Number(
              booking.estimatedValue
            )
          : undefined,
    };
  } catch (error) {
    console.error(
      "Unable to read local booking:",
      error
    );

    return null;
  }
}

/* =========================================================
   DATE
========================================================= */

function formatDate(date: string) {
  const parsed = new Date(date);

  if (Number.isNaN(parsed.getTime())) {
    return date;
  }

  return parsed.toLocaleDateString(
    "en-IN",
    {
      day: "2-digit",
      month: "short",
      year: "numeric",
    }
  );
}

/* =========================================================
   STATUS
========================================================= */

function statusLabel(
  status: BookingStatus
) {
  switch (status) {
    case "ACCEPTED":
      return "Accepted";

    case "DECLINED":
      return "Declined";

    case "CONFIRMED":
      return "Confirmed";

    default:
      return "Pending";
  }
}

/* =========================================================
   STATUS COLOR
========================================================= */

function statusClass(
  status: BookingStatus
) {
  switch (status) {
    case "ACCEPTED":
    case "CONFIRMED":
      return "bg-[#E5F1E9] text-[#176B45]";

    case "DECLINED":
      return "bg-red-50 text-red-600";

    default:
      return "bg-[#FFF5D9] text-[#8A620B]";
  }
}

/* =========================================================
   MAIN PAGE
========================================================= */

export default function BuyerDashboard() {
  const [user, setUser] =
    useState<User | null>(null);

  const [menuOpen, setMenuOpen] =
    useState(false);

  const [bookings, setBookings] =
    useState<Booking[]>([]);

  const [loading, setLoading] =
    useState(true);

  const [demoMode, setDemoMode] =
    useState(false);

  /* =======================================================
     LOAD USER
  ======================================================= */

  useEffect(() => {
    const savedUser =
      localStorage.getItem("user");

    if (savedUser) {
      try {
        setUser(
          JSON.parse(savedUser)
        );
      } catch {
        console.error(
          "Invalid user data."
        );
      }
    }
  }, []);

  /* =======================================================
     LOAD BOOKINGS
  ======================================================= */

  const loadBookings = async () => {
    try {
      setLoading(true);

      const response =
        await fetch(
          `${API_URL}/api/buyer/bookings`,
          {
            method: "GET",
            headers: {
              "Content-Type":
                "application/json",
            },
            cache: "no-store",
          }
        );

      const data =
        await response.json();

      if (
        response.ok &&
        data.success &&
        Array.isArray(data.bookings) &&
        data.bookings.length > 0
      ) {
        const databaseBookings =
          data.bookings.map(
            (
              booking: Record<
                string,
                unknown
              >
            ) =>
              formatDatabaseBooking(
                booking
              )
          );

        setBookings(
          databaseBookings
        );

        setDemoMode(false);

        return;
      }

      /* ---------------------------------------------------
         Backend works but no bookings yet
      --------------------------------------------------- */

      const localBooking =
        getLocalFarmerBooking();

      if (localBooking) {
        setBookings([
          localBooking,
          ...DEMO_BOOKINGS,
        ]);

        setDemoMode(true);
      } else {
        setBookings(
          DEMO_BOOKINGS
        );

        setDemoMode(true);
      }
    } catch (error) {
      console.error(
        "Unable to load buyer dashboard bookings:",
        error
      );

      /* ---------------------------------------------------
         FALLBACK TO DEMO DATA
      --------------------------------------------------- */

      const localBooking =
        getLocalFarmerBooking();

      if (localBooking) {
        setBookings([
          localBooking,
          ...DEMO_BOOKINGS,
        ]);
      } else {
        setBookings(
          DEMO_BOOKINGS
        );
      }

      setDemoMode(true);
    } finally {
      setLoading(false);
    }
  };

  /* =======================================================
     INITIAL LOAD
  ======================================================= */

  useEffect(() => {
    loadBookings();

    const handleBookingUpdate =
      () => {
        loadBookings();
      };

    const handleStorage =
      () => {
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

  /* =======================================================
     STATISTICS
  ======================================================= */

  const totalBookings =
    bookings.length;

  const pendingBookings =
    bookings.filter(
      (booking) =>
        booking.status ===
        "PENDING"
    ).length;

  const acceptedBookings =
    bookings.filter(
      (booking) =>
        booking.status ===
          "ACCEPTED" ||
        booking.status ===
          "CONFIRMED"
    ).length;

  /* =======================================================
     TODAY'S CROP
  ======================================================= */

  const todayCrop =
    useMemo(() => {
      const today =
        new Date()
          .toISOString()
          .split("T")[0];

      return bookings
        .filter((booking) => {
          const bookingDate =
            new Date(
              booking.bookingDate
            )
              .toISOString()
              .split("T")[0];

          return (
            bookingDate === today
          );
        })
        .reduce(
          (total, booking) =>
            total +
            Number(
              booking.quantity || 0
            ),
          0
        );
    }, [bookings]);

  /* =======================================================
     RECENT BOOKINGS
  ======================================================= */

  const recentBookings =
    useMemo(() => {
      return [...bookings]
        .sort(
          (a, b) =>
            new Date(
              b.bookingDate
            ).getTime() -
            new Date(
              a.bookingDate
            ).getTime()
        )
        .slice(0, 3);
    }, [bookings]);

  /* =======================================================
     LOGOUT
  ======================================================= */

  const logout = () => {
    localStorage.removeItem(
      "token"
    );

    localStorage.removeItem(
      "user"
    );

    window.location.replace(
      "/login"
    );
  };

  const officerName =
    user?.name ||
    "Mandi Officer";

  /* =======================================================
     LOADING
  ======================================================= */

  if (loading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#F5F7F3]">
        <div className="text-center">
          <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-[#DDE5DC] border-t-[#176B45]" />

          <p className="mt-4 text-sm font-semibold text-gray-600">
            Loading mandi dashboard...
          </p>
        </div>
      </main>
    );
  }

  /* =======================================================
     MAIN
  ======================================================= */

  return (
    <main className="min-h-screen bg-[#F5F7F3] text-[#173B2A]">

      {/* =================================================
          HEADER
      ================================================= */}

      <header className="sticky top-0 z-50 border-b border-[#DDE5DC] bg-white/95 backdrop-blur">

        <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">

          {/* LOGO */}

          <Link
            href="/buyer"
            className="flex items-center gap-3"
          >
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#176B45] text-white shadow-sm">
              <Sprout size={24} />
            </div>

            <div>
              <h1 className="text-lg font-black tracking-tight sm:text-xl">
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

          {/* DESKTOP NAV */}

          <div className="hidden items-center gap-3 sm:flex">

            <Link
              href="/buyer/bookings"
              className="flex items-center gap-2 rounded-xl border border-[#DDE5DC] px-4 py-2.5 text-sm font-bold transition hover:bg-[#F5F7F3]"
            >
              <Ticket size={17} />
              Farmer Bookings
            </Link>

            <button
              onClick={logout}
              className="flex items-center gap-2 rounded-xl bg-[#176B45] px-4 py-2.5 text-sm font-bold text-white transition hover:bg-[#125638]"
            >
              <LogOut size={17} />
              Logout
            </button>

          </div>

          {/* MOBILE MENU */}

          <button
            onClick={() =>
              setMenuOpen(
                !menuOpen
              )
            }
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#DDE5DC] sm:hidden"
          >
            {menuOpen ? (
              <X size={20} />
            ) : (
              <Menu size={20} />
            )}
          </button>

        </div>

        {menuOpen && (
          <div className="border-t border-[#DDE5DC] bg-white p-4 sm:hidden">

            <Link
              href="/buyer/bookings"
              className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-bold hover:bg-[#F5F7F3]"
            >
              <Ticket size={18} />
              Farmer Bookings
            </Link>

            <button
              onClick={logout}
              className="mt-2 flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left text-sm font-bold text-red-600 hover:bg-red-50"
            >
              <LogOut size={18} />
              Logout
            </button>

          </div>
        )}

      </header>

      {/* =================================================
          MAIN CONTENT
      ================================================= */}

      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">

        {/* WELCOME */}

        <div className="rounded-3xl bg-[#176B45] p-6 text-white shadow-sm sm:p-8">

          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">

            <div>

              <p className="text-xs font-bold uppercase tracking-[0.18em] text-white/60">
                Mandi Officer Dashboard
              </p>

              <h2 className="mt-2 text-3xl font-black sm:text-4xl">
                Welcome, {officerName}
              </h2>

              <p className="mt-3 max-w-xl text-sm leading-6 text-white/70">
                Manage farmer procurement bookings,
                review crop requests and keep mandi
                operations running smoothly.
              </p>

            </div>

            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-white/10">
              <UserRound size={32} />
            </div>

          </div>

        </div>

        {/* =================================================
            DEMO MODE INDICATOR
        ================================================= */}

        {demoMode && (
          <div className="mt-4 flex items-center gap-2 rounded-2xl border border-[#E7D39C] bg-[#FFF9EA] px-4 py-3 text-xs font-semibold text-[#7C5B13]">
            <Bell size={15} />
            Prototype demonstration data is being shown.
            Real database bookings will replace this data automatically.
          </div>
        )}

        {/* =================================================
            STATS
        ================================================= */}

        <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">

          <StatCard
            icon={<Users size={21} />}
            title="Total Bookings"
            value={String(
              totalBookings
            )}
            description="Farmer bookings"
          />

          <StatCard
            icon={<Clock3 size={21} />}
            title="Pending"
            value={String(
              pendingBookings
            )}
            description="Waiting for approval"
          />

          <StatCard
            icon={<CheckCircle2 size={21} />}
            title="Accepted"
            value={String(
              acceptedBookings
            )}
            description="Approved bookings"
          />

          <StatCard
            icon={<Sprout size={21} />}
            title="Today's Crop"
            value={`${todayCrop} Qtl`}
            description="Today's procurement activity"
          />

        </div>

        {/* =================================================
            CONTENT
        ================================================= */}

        <div className="mt-7 grid gap-7 lg:grid-cols-[1fr_350px]">

          {/* =================================================
              RECENT BOOKINGS
          ================================================= */}

          <div className="rounded-3xl border border-[#DDE5DC] bg-white shadow-sm">

            <div className="flex items-center justify-between border-b border-[#E7ECE7] px-5 py-5 sm:px-7">

              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#C58A18]">
                  Procurement
                </p>

                <h3 className="mt-1 text-xl font-black">
                  Recent Farmer Bookings
                </h3>
              </div>

              <Link
                href="/buyer/bookings"
                className="flex items-center gap-1 text-xs font-bold text-[#176B45] hover:underline"
              >
                View All
                <ArrowRight size={14} />
              </Link>

            </div>

            {/* BOOKINGS */}

            <div className="divide-y divide-[#E7ECE7]">

              {recentBookings.map(
                (booking) => (
                  <div
                    key={booking.id}
                    className="p-5 transition hover:bg-[#FAFCF9] sm:p-6"
                  >

                    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

                      {/* FARMER */}

                      <div className="flex min-w-0 items-center gap-4">

                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#E5F1E9] text-[#176B45]">
                          <UserRound size={21} />
                        </div>

                        <div className="min-w-0">

                          <div className="flex flex-wrap items-center gap-2">

                            <h4 className="font-black">
                              {booking.farmerName}
                            </h4>

                            <span
                              className={`rounded-full px-2.5 py-1 text-[10px] font-black uppercase ${statusClass(
                                booking.status
                              )}`}
                            >
                              {statusLabel(
                                booking.status
                              )}
                            </span>

                          </div>

                          <p className="mt-1 text-xs text-gray-500">
                            {booking.crop} •{" "}
                            {booking.quantity}{" "}
                            {booking.unit}
                          </p>

                        </div>

                      </div>

                      {/* BOOKING DETAILS */}

                      <div className="grid grid-cols-2 gap-x-6 gap-y-2 text-xs sm:text-right">

                        <div>
                          <p className="text-gray-400">
                            Date
                          </p>

                          <p className="mt-0.5 font-bold text-gray-700">
                            {formatDate(
                              booking.bookingDate
                            )}
                          </p>
                        </div>

                        <div>
                          <p className="text-gray-400">
                            Slot
                          </p>

                          <p className="mt-0.5 font-bold text-gray-700">
                            {booking.slot}
                          </p>
                        </div>

                        <div>
                          <p className="text-gray-400">
                            Token
                          </p>

                          <p className="mt-0.5 font-bold text-[#176B45]">
                            {booking.token}
                          </p>
                        </div>

                        <div>
                          <p className="text-gray-400">
                            Mandi
                          </p>

                          <p className="mt-0.5 font-bold text-gray-700">
                            {booking.mandi}
                          </p>
                        </div>

                      </div>

                    </div>

                  </div>
                )
              )}

            </div>

            {/* FOOTER ACTION */}

            <div className="border-t border-[#E7ECE7] p-5 text-center sm:p-6">

              <Link
                href="/buyer/bookings"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#176B45] px-5 py-2.5 text-sm font-bold text-white transition hover:bg-[#125638]"
              >
                Manage All Farmer Bookings
                <ArrowRight size={16} />
              </Link>

            </div>

          </div>

          {/* =================================================
              RIGHT SIDE
          ================================================= */}

          <div className="space-y-5">

            {/* QUICK ACTIONS */}

            <div className="rounded-3xl border border-[#DDE5DC] bg-white p-5 shadow-sm sm:p-6">

              <p className="text-xs font-bold uppercase tracking-wider text-[#C58A18]">
                Quick Actions
              </p>

              <h3 className="mt-1 text-lg font-black">
                Mandi Operations
              </h3>

              <div className="mt-5 space-y-3">

                <QuickAction
                  href="/buyer/bookings"
                  icon={<Ticket size={19} />}
                  title="Farmer Bookings"
                  description="Review and manage bookings"
                />

                <QuickAction
                  href="/buyer/bookings"
                  icon={<CheckCircle2 size={19} />}
                  title="Approve Requests"
                  description="Accept eligible farmer bookings"
                />

                <QuickAction
                  href="/buyer/bookings"
                  icon={<Sprout size={19} />}
                  title="Crop Procurement"
                  description="View incoming crop requests"
                />

              </div>

            </div>

            {/* MANDI UPDATE */}

            <div className="rounded-3xl bg-[#FFF9EA] p-5 sm:p-6">

              <div className="flex gap-3">

                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#C58A18] text-white">
                  <Bell size={19} />
                </div>

                <div>

                  <h3 className="font-black text-[#6E4D0B]">
                    Mandi Updates
                  </h3>

                  <p className="mt-2 text-xs leading-5 text-[#7C6330]">
                    {pendingBookings} farmer
                    booking
                    {pendingBookings === 1
                      ? ""
                      : "s"} currently
                    waiting for approval.
                  </p>

                </div>

              </div>

            </div>

          </div>

        </div>

        {/* =================================================
            OFFICER INFO
        ================================================= */}

        <div className="mt-7 rounded-3xl border border-[#DDE5DC] bg-white p-5 shadow-sm sm:p-7">

          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">

            <div className="flex items-center gap-4">

              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#E5F1E9] text-[#176B45]">
                <UserRound size={22} />
              </div>

              <div>

                <p className="text-xs font-bold uppercase tracking-wider text-gray-400">
                  Officer Account
                </p>

                <h3 className="mt-1 font-black">
                  {officerName}
                </h3>

                <p className="mt-1 text-xs text-gray-500">
                  {user?.mobile ||
                    "Mandi officer account"}
                </p>

              </div>

            </div>

            <button
              onClick={logout}
              className="flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-red-200 px-5 py-2.5 text-sm font-bold text-red-600 transition hover:bg-red-50"
            >
              <LogOut size={17} />
              Logout
            </button>

          </div>

        </div>

        {/* FOOTER */}

        <div className="py-8 text-center">

          <p className="text-xs text-gray-400">
            Krishiflow • Smart Agricultural Procurement System
          </p>

        </div>

      </section>

    </main>
  );
}

/* =========================================================
   STAT CARD
========================================================= */

function StatCard({
  icon,
  title,
  value,
  description,
}: {
  icon: React.ReactNode;
  title: string;
  value: string;
  description: string;
}) {
  return (
    <div className="rounded-2xl border border-[#DDE5DC] bg-white p-5 shadow-sm">

      <div className="flex items-start justify-between">

        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#E5F1E9] text-[#176B45]">
          {icon}
        </div>

      </div>

      <p className="mt-5 text-xs font-bold uppercase tracking-wider text-gray-400">
        {title}
      </p>

      <p className="mt-1 text-2xl font-black text-[#173B2A] sm:text-3xl">
        {value}
      </p>

      <p className="mt-1 text-xs text-gray-500">
        {description}
      </p>

    </div>
  );
}

/* =========================================================
   QUICK ACTION
========================================================= */

function QuickAction({
  href,
  icon,
  title,
  description,
}: {
  href: string;
  icon: React.ReactNode;
  title: string;
  description: string;
}) {
  return (
    <Link
      href={href}
      className="group flex items-center gap-3 rounded-2xl border border-[#E1E8E1] p-3.5 transition hover:border-[#176B45] hover:bg-[#F7FAF7]"
    >

      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E5F1E9] text-[#176B45] transition group-hover:bg-[#176B45] group-hover:text-white">
        {icon}
      </div>

      <div className="min-w-0 flex-1">

        <p className="text-sm font-black">
          {title}
        </p>

        <p className="mt-0.5 text-xs text-gray-500">
          {description}
        </p>

      </div>

      <ArrowRight
        size={16}
        className="text-gray-400 transition group-hover:translate-x-1 group-hover:text-[#176B45]"
      />

    </Link>
  );
}