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
} from "lucide-react";
import { useEffect, useState } from "react";
import type { ReactNode } from "react";

type Booking = {
  id?: string;

  farmerName?: string;
  farmerMobile?: string;
  farmerEmail?: string;

  crop?: string;
  quantity?: string | number;
  unit?: string;

  center?: string;
  mandi?: string;
  city?: string;
  state?: string;

  date?: string;
  slot?: string;
  slotId?: string;

  token?: string;
  confirmationCode?: string;

  status?: "PENDING" | "ACCEPTED" | "DECLINED" | "REJECTED";

  buyerStatus?: "PENDING" | "ACCEPTED" | "DECLINED";
  governmentStatus?: "PENDING" | "ACCEPTED" | "DECLINED";

  buyerName?: string;
  buyerMobile?: string;
  buyerRole?: string;

  stallNumber?: string;
  gateNumber?: string;

  buyerAcceptedAt?: string;

  estimatedValue?: number;
  mandiPrice?: number;

  qrData?: string;

  createdAt?: string;
};

const API_URL = "http://localhost:5000";

/* =========================================================
   CONVERT DATABASE BOOKING → FRONTEND BOOKING
========================================================= */

function formatDatabaseBooking(
  booking: Record<string, unknown>
): Booking {
  return {
    id: booking.id
      ? String(booking.id)
      : undefined,

    farmerName:
      String(
        booking.farmer_name || "Farmer"
      ),

    farmerMobile:
      String(
        booking.mobile ||
          "Not available"
      ),

    farmerEmail:
      booking.farmer_email
        ? String(
            booking.farmer_email
          )
        : undefined,

    crop:
      booking.crop
        ? String(booking.crop)
        : "Not available",

    quantity:
      booking.quantity !== undefined &&
      booking.quantity !== null
        ? String(booking.quantity)
        : undefined,

    unit:
      booking.unit
        ? String(booking.unit)
        : "Quintal",

    center:
      booking.center
        ? String(booking.center)
        : undefined,

    mandi:
      booking.mandi
        ? String(booking.mandi)
        : undefined,

    city:
      booking.city
        ? String(booking.city)
        : undefined,

    state:
      booking.state
        ? String(booking.state)
        : undefined,

    date:
      booking.booking_date
        ? String(
            booking.booking_date
          )
        : undefined,

    slot:
      booking.slot
        ? String(booking.slot)
        : undefined,

    slotId:
      booking.slot_id
        ? String(booking.slot_id)
        : undefined,

    token:
      booking.token
        ? String(booking.token)
        : undefined,

    confirmationCode:
      booking.confirmation_code
        ? String(
            booking.confirmation_code
          )
        : undefined,

    status:
      booking.status
        ? (String(
            booking.status
          ).toUpperCase() as Booking["status"])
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
        ? String(
            booking.buyer_name
          )
        : undefined,

    buyerMobile:
      booking.buyer_mobile
        ? String(
            booking.buyer_mobile
          )
        : undefined,

    buyerRole:
      booking.buyer_role
        ? String(
            booking.buyer_role
          )
        : undefined,

    stallNumber:
      booking.stall_number
        ? String(
            booking.stall_number
          )
        : undefined,

    gateNumber:
      booking.gate_number
        ? String(
            booking.gate_number
          )
        : undefined,

    buyerAcceptedAt:
      booking.buyer_accepted_at
        ? String(
            booking.buyer_accepted_at
          )
        : undefined,

    estimatedValue:
      booking.estimated_value !==
        undefined &&
      booking.estimated_value !== null
        ? Number(
            booking.estimated_value
          )
        : undefined,

    mandiPrice:
      booking.mandi_price !==
        undefined &&
      booking.mandi_price !== null
        ? Number(
            booking.mandi_price
          )
        : undefined,

    qrData:
      booking.qr_data
        ? String(
            booking.qr_data
          )
        : undefined,

    createdAt:
      booking.created_at
        ? String(
            booking.created_at
          )
        : undefined,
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

  /* =========================================================
     LOAD REAL DATABASE BOOKINGS
  ========================================================= */

  const loadBookings = async () => {
    try {
      setError("");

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

      if (!response.ok || !data.success) {
        throw new Error(
          data.message ||
            "Unable to load bookings."
        );
      }

      const databaseBookings =
        Array.isArray(data.bookings)
          ? data.bookings.map(
              (
                booking: Record<
                  string,
                  unknown
                >
              ) =>
                formatDatabaseBooking(
                  booking
                )
            )
          : [];

      setBookings(
        databaseBookings
      );

    } catch (err) {
      console.error(
        "Unable to load buyer bookings:",
        err
      );

      setError(
        err instanceof Error
          ? err.message
          : "Unable to connect to the KrishiFlow server."
      );

      setBookings([]);

    } finally {
      setLoading(false);
    }
  };

  /* =========================================================
     INITIAL LOAD + REFRESH
  ========================================================= */

  useEffect(() => {
    loadBookings();

    const handleBookingUpdate =
      () => {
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
     GET LOGGED-IN BUYER
  ========================================================= */

  const getLoggedInBuyer = () => {
    try {
      const savedUser =
        localStorage.getItem("user");

      if (!savedUser) {
        return {
          name: "Mandi Buyer",
          mobile: "",
          role: "MANDI BUYER",
        };
      }

      const user =
        JSON.parse(savedUser);

      return {
        name:
          user?.name ||
          "Mandi Buyer",

        mobile:
          user?.mobile ||
          "",

        role:
          user?.role ||
          "MANDI BUYER",
      };

    } catch {
      return {
        name: "Mandi Buyer",
        mobile: "",
        role: "MANDI BUYER",
      };
    }
  };

  /* =========================================================
     GENERATE STALL + GATE
  ========================================================= */

  const generateStallNumber =
    () => {
      const number =
        Math.floor(
          Math.random() * 12
        ) + 1;

      return `S-${String(
        number
      ).padStart(2, "0")}`;
    };

  const generateGateNumber =
    () => {
      const number =
        Math.floor(
          Math.random() * 4
        ) + 1;

      return `G-${String(
        number
      ).padStart(2, "0")}`;
    };

  /* =========================================================
     SAVE ACCEPTED BOOKING FOR FARMER TICKET
  ========================================================= */

  const syncAcceptedBookingToLocalStorage =
    (
      booking: Booking
    ) => {
      try {
        localStorage.setItem(
          "krishiflow_booking",
          JSON.stringify(
            booking
          )
        );

        const notification = {
          type:
            "BOOKING_ACCEPTED",

          token:
            booking.token,

          farmerName:
            booking.farmerName,

          farmerMobile:
            booking.farmerMobile,

          crop:
            booking.crop,

          quantity:
            booking.quantity,

          unit:
            booking.unit,

          mandi:
            booking.mandi ||
            booking.center,

          date:
            booking.date,

          slot:
            booking.slot,

          buyerName:
            booking.buyerName,

          buyerMobile:
            booking.buyerMobile,

          buyerRole:
            booking.buyerRole,

          stallNumber:
            booking.stallNumber,

          gateNumber:
            booking.gateNumber,

          status:
            "ACCEPTED",

          acceptedAt:
            booking.buyerAcceptedAt ||
            new Date().toISOString(),
        };

        localStorage.setItem(
          "krishiflow_booking_notification",
          JSON.stringify(
            notification
          )
        );

        window.dispatchEvent(
          new Event(
            "krishiflow-booking-updated"
          )
        );

      } catch (error) {
        console.error(
          "Local farmer ticket sync failed:",
          error
        );
      }
    };

  /* =========================================================
     ACCEPT BOOKING
  ========================================================= */

  const acceptBooking =
    async (
      bookingId?: string
    ) => {
      if (!bookingId) return;

      const buyer =
        getLoggedInBuyer();

      const currentBooking =
        bookings.find(
          (booking) =>
            booking.id ===
            bookingId
        );

      if (!currentBooking) return;

      try {
        setActionLoading(
          bookingId
        );

        setError("");

        const stallNumber =
          currentBooking.stallNumber ||
          generateStallNumber();

        const gateNumber =
          currentBooking.gateNumber ||
          generateGateNumber();

        /* ---------------------------------------------------
           SEND BUYER DETAILS TO BACKEND
        --------------------------------------------------- */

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

        /* ---------------------------------------------------
           USE DATABASE RESPONSE
        --------------------------------------------------- */

        const updatedBooking =
          formatDatabaseBooking(
            data.booking
          );

        const finalBooking: Booking =
          {
            ...currentBooking,

            ...updatedBooking,

            status:
              "ACCEPTED",

            buyerStatus:
              "ACCEPTED",

            buyerName:
              updatedBooking.buyerName ||
              buyer.name,

            buyerMobile:
              updatedBooking.buyerMobile ||
              buyer.mobile,

            buyerRole:
              updatedBooking.buyerRole ||
              buyer.role,

            stallNumber:
              updatedBooking.stallNumber ||
              stallNumber,

            gateNumber:
              updatedBooking.gateNumber ||
              gateNumber,

            buyerAcceptedAt:
              updatedBooking.buyerAcceptedAt ||
              new Date().toISOString(),
          };

        /* ---------------------------------------------------
           SYNC FARMER TICKET
        --------------------------------------------------- */

        syncAcceptedBookingToLocalStorage(
          finalBooking
        );

        /* ---------------------------------------------------
           KEEP ACCEPTED BOOKING VISIBLE
        --------------------------------------------------- */

        setBookings(
          (previous) =>
            previous.map(
              (booking) =>
                booking.id ===
                bookingId
                  ? finalBooking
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
        setActionLoading(
          null
        );
      }
    };

  /* =========================================================
     REJECT BOOKING
  ========================================================= */

  const rejectBooking =
    async (
      bookingId?: string
    ) => {
      if (!bookingId) return;

      const currentBooking =
        bookings.find(
          (booking) =>
            booking.id ===
            bookingId
        );

      if (!currentBooking) return;

      try {
        setActionLoading(
          bookingId
        );

        setError("");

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

        const finalBooking: Booking =
          {
            ...currentBooking,

            ...updatedBooking,

            status:
              "DECLINED",

            buyerStatus:
              "DECLINED",
          };

        /* ---------------------------------------------------
           FARMER NOTIFICATION
        --------------------------------------------------- */

        try {
          localStorage.setItem(
            "krishiflow_booking",
            JSON.stringify(
              finalBooking
            )
          );

          localStorage.setItem(
            "krishiflow_booking_notification",
            JSON.stringify({
              type:
                "BOOKING_DECLINED",

              token:
                finalBooking.token,

              farmerName:
                finalBooking.farmerName,

              crop:
                finalBooking.crop,

              mandi:
                finalBooking.mandi ||
                finalBooking.center,

              status:
                "DECLINED",

              declinedAt:
                new Date().toISOString(),
            })
          );

          window.dispatchEvent(
            new Event(
              "krishiflow-booking-updated"
            )
          );

        } catch (storageError) {
          console.error(
            "Notification sync failed:",
            storageError
          );
        }

        /* ---------------------------------------------------
           KEEP DECLINED BOOKING VISIBLE
        --------------------------------------------------- */

        setBookings(
          (previous) =>
            previous.map(
              (booking) =>
                booking.id ===
                bookingId
                  ? finalBooking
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
        setActionLoading(
          null
        );
      }
    };

  /* =========================================================
     DATE FORMAT
  ========================================================= */

  const formatDate = (
    date?: string
  ) => {
    if (!date)
      return "Not available";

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

          <Link
            href="/buyer"
            className="flex items-center gap-2 rounded-xl border border-[#DDE5DC] px-4 py-2.5 text-sm font-bold hover:bg-[#F5F7F3]"
          >
            <ArrowLeft size={17} />
            Dashboard
          </Link>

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

            <p className="text-xs font-bold uppercase tracking-[0.2em] text-white/60">
              Procurement Management
            </p>

            <h2 className="mt-2 text-3xl font-black text-white sm:text-4xl">
              Farmer Bookings
            </h2>

            <p className="mt-3 max-w-2xl text-sm leading-6 text-white/70 sm:text-base">
              Review farmer crop bookings and accept or reject
              procurement requests for your mandi.
            </p>

          </div>

        </div>

      </section>

      {/* MAIN */}

      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">

        {/* ERROR */}

        {error && (
          <div className="mb-6 rounded-2xl border border-red-200 bg-red-50 px-5 py-4 text-sm font-semibold text-red-700">
            {error}
          </div>
        )}

        {/* STATS */}

        <div className="grid gap-4 sm:grid-cols-3">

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

        </div>

        {/* BOOKINGS */}

        <div className="mt-7">

          {bookings.length === 0 ? (

            <div className="rounded-3xl border border-[#DDE5DC] bg-white px-5 py-16 text-center shadow-sm">

              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#E5F1E9] text-[#176B45]">
                <Ticket size={30} />
              </div>

              <h3 className="mt-5 text-xl font-black">
                No farmer bookings
              </h3>

              <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-gray-500">
                When a farmer books a procurement slot,
                their booking will appear here.
              </p>

              <Link
                href="/buyer"
                className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#176B45] px-5 py-3 text-sm font-bold text-white hover:bg-[#125638]"
              >
                Back to Dashboard
              </Link>

            </div>

          ) : (

            <div className="space-y-5">

              {bookings.map(
                (booking) => (

                  <BookingCard
                    key={
                      booking.id
                    }
                    booking={
                      booking
                    }
                    formatDate={
                      formatDate
                    }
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
    <div className="overflow-hidden rounded-3xl border border-[#DDE5DC] bg-white shadow-sm">

      {/* CARD HEADER */}

      <div className="flex flex-col justify-between gap-4 border-b border-[#E7ECE7] px-5 py-5 sm:flex-row sm:items-center sm:px-7">

        <div className="flex items-center gap-4">

          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#E5F1E9] text-[#176B45]">
            <UserRound size={23} />
          </div>

          <div>

            <p className="text-xs font-bold uppercase tracking-wider text-gray-400">
              Farmer
            </p>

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
                booking.crop ||
                "Not available"
              }
            />

            <Info
              icon={
                <Sprout size={18} />
              }
              label="Quantity"
              value={
                booking.quantity
                  ? `${booking.quantity} ${
                      booking.unit ||
                      "Quintal"
                    }`
                  : "Not available"
              }
            />

            <Info
              icon={
                <MapPin size={18} />
              }
              label="Mandi"
              value={
                booking.center ||
                booking.mandi ||
                "Not available"
              }
            />

            <Info
              icon={
                <MapPin size={18} />
              }
              label="State"
              value={
                booking.state ||
                "Not available"
              }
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
                booking.slot ||
                "Not available"
              }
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
                  "Mandi Buyer"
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
            {booking.token ||
              "N/A"}
          </p>

          <p className="mt-2 text-xs leading-5 text-gray-500">
            Use this token to verify the farmer's
            procurement booking.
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

              Booking accepted.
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

            Booking rejected by the
            mandi officer.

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

          <p className="mt-1 text-2xl font-black">
            {value}
          </p>

        </div>

      </div>

    </div>
  );
}