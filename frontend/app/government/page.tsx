"use client";

import { useEffect, useMemo, useState } from "react";
import {
  Search,
  RefreshCw,
  LogOut,
  CheckCircle2,
  XCircle,
  Clock3,
  Users,
  Wheat,
  MapPin,
  CalendarDays,
  Ticket,
  ShieldCheck,
  Building2,
  ArrowRight,
} from "lucide-react";

const API_URL =
  process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, "") ||
  "https://krishiflow-backend.onrender.com";

type Booking = {
  id: number;
  farmerName: string;
  mobile: string;
  farmerId?: string;
  crop: string;
  quantity: number | string;
  unit: string;
  mandi: string;
  center?: string;
  city?: string;
  state?: string;
  bookingDate: string;
  slot: string;
  slotId?: string;
  token: string;
  confirmationCode: string;
  status: string;
  buyerStatus: string;
  governmentStatus: string;
  source?: string;
  buyerName?: string;
  buyerMobile?: string;
  buyerRole?: string;
  governmentName?: string;
  stallNumber?: string;
  gateNumber?: string;
  mandiPrice?: number | string;
  estimatedValue?: number | string;
  qrData?: string;
  createdAt?: string;
};

type ActionLoading = {
  id: number | null;
  type: "accept" | "decline" | null;
};

/* -------------------------------------------------------
   HELPERS
------------------------------------------------------- */

function formatDate(dateValue: string) {
  if (!dateValue) return "Booking date";

  const date = new Date(dateValue);

  if (Number.isNaN(date.getTime())) {
    return dateValue;
  }

  return date.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

function formatMoney(value: number | string | undefined) {
  const amount = Number(value || 0);

  if (!amount) {
    return "Value under review";
  }

  return `₹${amount.toLocaleString("en-IN")}`;
}

function getBuyerStatus(booking: Booking) {
  return (booking.buyerStatus || "PENDING").toUpperCase();
}

function getGovernmentStatus(booking: Booking) {
  return (booking.governmentStatus || "PENDING").toUpperCase();
}

function isFarmerPortalBooking(booking: Booking) {
  return (
    String(booking.source || "").toUpperCase() ===
    "FARMER_PORTAL"
  );
}

function formatBooking(row: any): Booking {
  return {
    id: Number(row?.id),

    farmerName:
      row?.farmer_name ||
      row?.farmerName ||
      "Farmer",

    mobile:
      row?.mobile ||
      "Mobile registered",

    farmerId:
      row?.farmer_id ||
      row?.farmerId ||
      "",

    crop:
      row?.crop ||
      "Crop",

    quantity:
      row?.quantity ??
      0,

    unit:
      row?.unit ||
      "Quintal",

    mandi:
      row?.mandi ||
      "Mandi",

    center:
      row?.center ||
      "",

    city:
      row?.city ||
      "",

    state:
      row?.state ||
      "",

    bookingDate:
      row?.booking_date ||
      row?.bookingDate ||
      "",

    slot:
      row?.slot ||
      "Scheduled slot",

    slotId:
      row?.slot_id ||
      row?.slotId ||
      "",

    token:
      row?.token ||
      `KRF-${row?.id || "BOOKING"}`,

    confirmationCode:
      row?.confirmation_code ||
      row?.confirmationCode ||
      "Verification code",

    status:
      row?.status ||
      "PENDING",

    buyerStatus:
      row?.buyer_status ||
      row?.buyerStatus ||
      "PENDING",

    governmentStatus:
      row?.government_status ||
      row?.governmentStatus ||
      "PENDING",

    source:
      row?.source ||
      "IVR",

    buyerName:
      row?.buyer_name ||
      row?.buyerName ||
      "",

    buyerMobile:
      row?.buyer_mobile ||
      row?.buyerMobile ||
      "",

    buyerRole:
      row?.buyer_role ||
      row?.buyerRole ||
      "",

    governmentName:
      row?.government_name ||
      row?.governmentName ||
      "",

    stallNumber:
      row?.stall_number ||
      row?.stallNumber ||
      "",

    gateNumber:
      row?.gate_number ||
      row?.gateNumber ||
      "",

    mandiPrice:
      row?.mandi_price ??
      row?.mandiPrice ??
      0,

    estimatedValue:
      row?.estimated_value ??
      row?.estimatedValue ??
      0,

    qrData:
      row?.qr_data ||
      row?.qrData ||
      "",

    createdAt:
      row?.created_at ||
      row?.createdAt ||
      "",
  };
}

/* -------------------------------------------------------
   PAGE
------------------------------------------------------- */

export default function GovernmentPage() {
  const [bookings, setBookings] =
    useState<Booking[]>([]);

  const [loading, setLoading] =
    useState(true);

  const [refreshing, setRefreshing] =
    useState(false);

  const [search, setSearch] =
    useState("");

  const [statusFilter, setStatusFilter] =
    useState("ALL");

  const [actionLoading, setActionLoading] =
    useState<ActionLoading>({
      id: null,
      type: null,
    });

  const [message, setMessage] =
    useState("");

  const [messageType, setMessageType] =
    useState<"success" | "error" | "info">(
      "info"
    );

  /* -----------------------------------------------------
     LOAD BOOKINGS
  ----------------------------------------------------- */

  const getBookings = async (
    showRefresh = false
  ) => {
    try {
      if (showRefresh) {
        setRefreshing(true);
      } else {
        setLoading(true);
      }

      setMessage("");

      const response = await fetch(
        `${API_URL}/api/buyer/bookings`,
        {
          method: "GET",
          cache: "no-store",
          headers: {
            "Content-Type":
              "application/json",
          },
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data?.message ||
            "Unable to load farmer bookings."
        );
      }

      const rows =
        Array.isArray(data?.bookings)
          ? data.bookings
          : Array.isArray(data)
          ? data
          : [];

      const formatted =
        rows.map(formatBooking);

      setBookings(formatted);

      if (formatted.length === 0) {
        setMessage(
          "No farmer bookings are available yet. Create a booking from the Farmer portal to see it here."
        );

        setMessageType("info");
      }
    } catch (error: any) {
      console.error(
        "Government bookings error:",
        error
      );

      setMessage(
        error?.message ||
          "Unable to connect to the Krishiflow server."
      );

      setMessageType("error");
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    getBookings();

    const handleStorage = () => {
      getBookings(true);
    };

    const handleBookingUpdate = () => {
      getBookings(true);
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

  /* -----------------------------------------------------
     FILTERING
  ----------------------------------------------------- */

  const filteredBookings = useMemo(() => {
    const searchText =
      search.trim().toLowerCase();

    return bookings.filter((booking) => {
      const buyerStatus =
        getBuyerStatus(booking);

      const governmentStatus =
        getGovernmentStatus(booking);

      let matchesStatus = true;

      if (
        statusFilter ===
        "BUYER_ACCEPTED"
      ) {
        matchesStatus =
          buyerStatus === "ACCEPTED";
      } else if (
        statusFilter ===
        "GOVT_PENDING"
      ) {
        matchesStatus =
          governmentStatus ===
          "PENDING" &&
          (
            buyerStatus ===
              "ACCEPTED" ||
            isFarmerPortalBooking(
              booking
            )
          );
      } else if (
        statusFilter ===
        "APPROVED"
      ) {
        matchesStatus =
          governmentStatus ===
          "ACCEPTED";
      } else if (
        statusFilter ===
        "DECLINED"
      ) {
        matchesStatus =
          governmentStatus ===
          "DECLINED";
      } else if (
        statusFilter ===
        "WAITING_BUYER"
      ) {
        matchesStatus =
          buyerStatus !==
            "ACCEPTED" &&
          !isFarmerPortalBooking(
            booking
          );
      }

      const searchableText = [
        booking.farmerName,
        booking.mobile,
        booking.farmerId,
        booking.crop,
        booking.mandi,
        booking.center,
        booking.city,
        booking.state,
        booking.token,
        booking.confirmationCode,
        booking.slot,
        booking.buyerName,
        booking.stallNumber,
        booking.gateNumber,
        booking.source,
      ]
        .join(" ")
        .toLowerCase();

      const matchesSearch =
        !searchText ||
        searchableText.includes(
          searchText
        );

      return (
        matchesStatus &&
        matchesSearch
      );
    });
  }, [
    bookings,
    search,
    statusFilter,
  ]);

  /* -----------------------------------------------------
     STATS
  ----------------------------------------------------- */

  const totalBookings =
    bookings.length;

  const waitingForBuyer =
    bookings.filter(
      (booking) =>
        getBuyerStatus(booking) !==
          "ACCEPTED" &&
        !isFarmerPortalBooking(
          booking
        )
    ).length;

  const governmentPending =
    bookings.filter(
      (booking) =>
        getGovernmentStatus(
          booking
        ) === "PENDING" &&
        (
          getBuyerStatus(booking) ===
            "ACCEPTED" ||
          isFarmerPortalBooking(
            booking
          )
        )
    ).length;

  const approvedBookings =
    bookings.filter(
      (booking) =>
        getGovernmentStatus(
          booking
        ) === "ACCEPTED"
    ).length;

  const declinedBookings =
    bookings.filter(
      (booking) =>
        getGovernmentStatus(
          booking
        ) === "DECLINED"
    ).length;

  /* -----------------------------------------------------
     GOVERNMENT APPROVE
  ----------------------------------------------------- */

  const handleAccept = async (
    booking: Booking
  ) => {
    const farmerPortal =
      isFarmerPortalBooking(
        booking
      );

    /*
     * IVR bookings still require
     * Buyer/Mandi Officer approval.
     *
     * Farmer Portal bookings can
     * directly reach Government.
     */

    if (
      !farmerPortal &&
      getBuyerStatus(booking) !==
        "ACCEPTED"
    ) {
      setMessage(
        `Booking ${booking.token} is waiting for Buyer/Mandi Officer approval.`
      );

      setMessageType("info");

      return;
    }

    try {
      setActionLoading({
        id: booking.id,
        type: "accept",
      });

      setMessage("");

      const governmentName =
        typeof window !==
        "undefined"
          ? localStorage.getItem(
              "governmentName"
            ) ||
            "Government Officer"
          : "Government Officer";

      const response = await fetch(
        `${API_URL}/api/buyer/government/bookings/${booking.id}/accept`,
        {
          method: "PATCH",

          headers: {
            "Content-Type":
              "application/json",
          },

          body: JSON.stringify({
            governmentName,

            stallNumber:
              booking.stallNumber ||
              "",

            gateNumber:
              booking.gateNumber ||
              "",
          }),
        }
      );

      const data =
        await response.json();

      if (!response.ok) {
        throw new Error(
          data?.message ||
            "Unable to approve government request."
        );
      }

      const updatedBooking =
        data?.booking;

      if (updatedBooking) {
        const formatted =
          formatBooking(
            updatedBooking
          );

        setBookings((current) =>
          current.map((item) =>
            item.id === booking.id
              ? formatted
              : item
          )
        );
      } else {
        setBookings((current) =>
          current.map((item) =>
            item.id === booking.id
              ? {
                  ...item,
                  governmentStatus:
                    "ACCEPTED",
                }
              : item
          )
        );
      }

      setMessage(
        `Booking ${booking.token} has been approved by Government.`
      );

      setMessageType("success");

      window.dispatchEvent(
        new Event(
          "krishiflow-booking-updated"
        )
      );
    } catch (error: any) {
      console.error(
        "Government approval error:",
        error
      );

      setMessage(
        error?.message ||
          "Unable to approve booking."
      );

      setMessageType("error");
    } finally {
      setActionLoading({
        id: null,
        type: null,
      });
    }
  };

  /* -----------------------------------------------------
     GOVERNMENT DECLINE
  ----------------------------------------------------- */

  const handleDecline = async (
    booking: Booking
  ) => {
    const confirmed =
      window.confirm(
        `Decline government approval for ${booking.token}?`
      );

    if (!confirmed) {
      return;
    }

    try {
      setActionLoading({
        id: booking.id,
        type: "decline",
      });

      setMessage("");

      const response = await fetch(
        `${API_URL}/api/buyer/government/bookings/${booking.id}/decline`,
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

      if (!response.ok) {
        throw new Error(
          data?.message ||
            "Unable to decline government request."
        );
      }

      const updatedBooking =
        data?.booking;

      if (updatedBooking) {
        const formatted =
          formatBooking(
            updatedBooking
          );

        setBookings((current) =>
          current.map((item) =>
            item.id === booking.id
              ? formatted
              : item
          )
        );
      } else {
        setBookings((current) =>
          current.map((item) =>
            item.id === booking.id
              ? {
                  ...item,
                  governmentStatus:
                    "DECLINED",
                }
              : item
          )
        );
      }

      setMessage(
        `Booking ${booking.token} has been declined by Government.`
      );

      setMessageType("success");

      window.dispatchEvent(
        new Event(
          "krishiflow-booking-updated"
        )
      );
    } catch (error: any) {
      console.error(
        "Government decline error:",
        error
      );

      setMessage(
        error?.message ||
          "Unable to decline booking."
      );

      setMessageType("error");
    } finally {
      setActionLoading({
        id: null,
        type: null,
      });
    }
  };

  /* -----------------------------------------------------
     LOGOUT
  ----------------------------------------------------- */

  const logout = () => {
    localStorage.removeItem(
      "token"
    );

    localStorage.removeItem(
      "user"
    );

    localStorage.removeItem(
      "governmentName"
    );

    window.location.href =
      "/login";
  };

  return (
    <main className="min-h-screen bg-[#F5F7F3] text-slate-800">
      {/* HEADER */}

      <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#176B45] text-white shadow-sm">
              <ShieldCheck
                size={23}
                strokeWidth={2.3}
              />
            </div>

            <div>
              <h1 className="text-lg font-bold tracking-tight text-slate-900 sm:text-xl">
                Krishiflow
              </h1>

              <p className="text-xs font-medium text-slate-500">
                Government Officer Portal
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() =>
                getBookings(true)
              }
              disabled={refreshing}
              className="flex h-10 items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 disabled:opacity-50"
            >
              <RefreshCw
                size={16}
                className={
                  refreshing
                    ? "animate-spin"
                    : ""
                }
              />

              <span className="hidden sm:block">
                Refresh
              </span>
            </button>

            <button
              onClick={logout}
              className="flex h-10 items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
            >
              <LogOut size={16} />

              <span className="hidden sm:block">
                Logout
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* HERO */}

      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-[#E8F4EE] px-3 py-1.5 text-xs font-bold text-[#176B45]">
                <Building2
                  size={14}
                />

                PROCUREMENT CONTROL
              </div>

              <h2 className="text-3xl font-black tracking-tight text-slate-900 sm:text-4xl">
                Government Procurement
              </h2>

              <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500 sm:text-base">
                Review farmer bookings
                and verify government
                approval from one
                connected dashboard.
              </p>
            </div>

            <div className="rounded-2xl border border-[#E7D4A6] bg-[#FFF9EA] px-5 py-4">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#C58A18] text-white">
                  <ShieldCheck
                    size={20}
                  />
                </div>

                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                    Connected records
                  </p>

                  <p className="text-lg font-black text-slate-900">
                    {totalBookings}{" "}
                    farmer bookings
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* FLOW INDICATOR */}

          <div className="mt-7 flex flex-col gap-3 rounded-2xl border border-slate-200 bg-[#F8FAF8] p-4 sm:flex-row sm:items-center sm:justify-between">
            <FlowStep
              number="01"
              label="Farmer Booking"
              active
            />

            <ArrowRight
              className="hidden text-slate-300 sm:block"
              size={20}
            />

            <FlowStep
              number="02"
              label="Buyer Approval / Direct Farmer"
              active
            />

            <ArrowRight
              className="hidden text-slate-300 sm:block"
              size={20}
            />

            <FlowStep
              number="03"
              label="Government Verification"
              active
            />

            <ArrowRight
              className="hidden text-slate-300 sm:block"
              size={20}
            />

            <FlowStep
              number="04"
              label="Procurement"
            />
          </div>
        </div>
      </section>

      {/* CONTENT */}

      <section className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        {/* STATS */}

        <div className="grid grid-cols-2 gap-3 lg:grid-cols-5">
          <StatCard
            title="Total Bookings"
            value={totalBookings}
            icon={
              <Ticket size={20} />
            }
          />

          <StatCard
            title="Waiting Buyer"
            value={waitingForBuyer}
            icon={
              <Clock3 size={20} />
            }
            accent
          />

          <StatCard
            title="Govt Awaiting"
            value={governmentPending}
            icon={
              <ShieldCheck size={20} />
            }
            accent
          />

          <StatCard
            title="Approved"
            value={approvedBookings}
            icon={
              <CheckCircle2
                size={20}
              />
            }
          />

          <StatCard
            title="Declined"
            value={declinedBookings}
            icon={
              <XCircle size={20} />
            }
          />
        </div>

        {/* MESSAGE */}

        {message && (
          <div
            className={`mt-5 rounded-2xl border px-4 py-3 text-sm font-medium shadow-sm ${
              messageType ===
              "success"
                ? "border-emerald-200 bg-emerald-50 text-emerald-800"
                : messageType ===
                  "error"
                ? "border-red-200 bg-red-50 text-red-700"
                : "border-amber-200 bg-amber-50 text-amber-800"
            }`}
          >
            {message}
          </div>
        )}

        {/* FILTER BAR */}

        <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
          <div className="flex flex-col gap-3">
            <div className="relative">
              <Search
                size={18}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
              />

              <input
                type="text"
                value={search}
                onChange={(e) =>
                  setSearch(
                    e.target.value
                  )
                }
                placeholder="Search farmer, crop, mandi, token..."
                className="h-12 w-full rounded-xl border border-slate-200 bg-[#F8FAF8] pl-11 pr-4 text-sm font-medium outline-none transition focus:border-[#176B45] focus:ring-2 focus:ring-[#176B45]/10"
              />
            </div>

            <div className="flex gap-2 overflow-x-auto pb-1">
              {[
                ["ALL", "All"],
                [
                  "WAITING_BUYER",
                  "Waiting Buyer",
                ],
                [
                  "BUYER_ACCEPTED",
                  "Buyer Accepted",
                ],
                [
                  "GOVT_PENDING",
                  "Awaiting Govt",
                ],
                [
                  "APPROVED",
                  "Approved",
                ],
                [
                  "DECLINED",
                  "Declined",
                ],
              ].map(
                ([value, label]) => (
                  <button
                    key={value}
                    onClick={() =>
                      setStatusFilter(
                        value
                      )
                    }
                    className={`h-11 whitespace-nowrap rounded-xl px-4 text-sm font-bold transition ${
                      statusFilter ===
                      value
                        ? "bg-[#176B45] text-white shadow-sm"
                        : "border border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                    }`}
                  >
                    {label}
                  </button>
                )
              )}
            </div>
          </div>
        </div>

        {/* RESULTS HEADER */}

        <div className="mt-7 flex items-center justify-between">
          <div>
            <h3 className="text-xl font-black text-slate-900">
              Procurement Requests
            </h3>

            <p className="mt-1 text-sm text-slate-500">
              Showing{" "}
              {filteredBookings.length}{" "}
              of {totalBookings}{" "}
              connected bookings
            </p>
          </div>
        </div>

        {/* LOADING */}

        {loading && (
          <div className="mt-6 grid gap-4">
            {[1, 2, 3].map(
              (item) => (
                <div
                  key={item}
                  className="h-72 animate-pulse rounded-3xl border border-slate-200 bg-white"
                />
              )
            )}
          </div>
        )}

        {/* EMPTY */}

        {!loading &&
          filteredBookings.length ===
            0 && (
            <div className="mt-6 rounded-3xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#E8F4EE] text-[#176B45]">
                <Wheat
                  size={28}
                />
              </div>

              <h3 className="mt-5 text-lg font-black text-slate-900">
                No matching bookings
              </h3>

              <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-500">
                Try changing the
                search or filter.
                New farmer bookings
                will appear here
                automatically.
              </p>
            </div>
          )}

        {/* BOOKINGS */}

        {!loading &&
          filteredBookings.length >
            0 && (
            <div className="mt-6 grid gap-5">
              {filteredBookings.map(
                (booking) => (
                  <BookingCard
                    key={booking.id}
                    booking={booking}
                    actionLoading={
                      actionLoading
                    }
                    onAccept={
                      handleAccept
                    }
                    onDecline={
                      handleDecline
                    }
                  />
                )
              )}
            </div>
          )}
      </section>
    </main>
  );
}

/* -------------------------------------------------------
   FLOW STEP
------------------------------------------------------- */

function FlowStep({
  number,
  label,
  active = false,
}: {
  number: string;
  label: string;
  active?: boolean;
}) {
  return (
    <div className="flex items-center gap-3">
      <div
        className={`flex h-9 w-9 items-center justify-center rounded-xl text-xs font-black ${
          active
            ? "bg-[#176B45] text-white"
            : "bg-slate-200 text-slate-500"
        }`}
      >
        {number}
      </div>

      <span
        className={`text-xs font-bold ${
          active
            ? "text-slate-800"
            : "text-slate-400"
        }`}
      >
        {label}
      </span>
    </div>
  );
}

/* -------------------------------------------------------
   STAT CARD
------------------------------------------------------- */

function StatCard({
  title,
  value,
  icon,
  accent = false,
}: {
  title: string;
  value: number;
  icon: React.ReactNode;
  accent?: boolean;
}) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
      <div className="flex items-center justify-between">
        <div
          className={`flex h-10 w-10 items-center justify-center rounded-xl ${
            accent
              ? "bg-[#FFF4D6] text-[#C58A18]"
              : "bg-[#E8F4EE] text-[#176B45]"
          }`}
        >
          {icon}
        </div>

        <span className="text-2xl font-black text-slate-900">
          {value}
        </span>
      </div>

      <p className="mt-4 text-xs font-bold uppercase tracking-wide text-slate-500">
        {title}
      </p>
    </div>
  );
}

/* -------------------------------------------------------
   BOOKING CARD
------------------------------------------------------- */

function BookingCard({
  booking,
  actionLoading,
  onAccept,
  onDecline,
}: {
  booking: Booking;
  actionLoading: ActionLoading;
  onAccept: (
    booking: Booking
  ) => void;
  onDecline: (
    booking: Booking
  ) => void;
}) {
  const buyerStatus =
    getBuyerStatus(booking);

  const governmentStatus =
    getGovernmentStatus(
      booking
    );

  const farmerPortal =
    isFarmerPortalBooking(
      booking
    );

  const isAccepting =
    actionLoading.id ===
      booking.id &&
    actionLoading.type ===
      "accept";

  const isDeclining =
    actionLoading.id ===
      booking.id &&
    actionLoading.type ===
      "decline";

  const isProcessing =
    actionLoading.id ===
    booking.id;

  const buyerApproved =
    buyerStatus === "ACCEPTED";

  /*
   * IMPORTANT WORKFLOW FIX
   *
   * IVR:
   * Buyer must accept first.
   *
   * Farmer Portal:
   * Government can directly approve/decline.
   */

  const governmentReady =
    farmerPortal ||
    buyerApproved;

  const governmentApproved =
    governmentStatus ===
    "ACCEPTED";

  const governmentDeclined =
    governmentStatus ===
    "DECLINED";

  return (
    <article className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition hover:shadow-md">
      {/* CARD HEADER */}

      <div className="border-b border-slate-100 px-5 py-5 sm:px-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#E8F4EE] text-[#176B45]">
              <Users size={22} />
            </div>

            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h4 className="text-lg font-black text-slate-900">
                  {booking.farmerName}
                </h4>

                <GovernmentStatusBadge
                  status={
                    governmentStatus
                  }
                />
              </div>

              <p className="mt-1 text-sm text-slate-500">
                Mobile:{" "}
                {booking.mobile}
              </p>

              {booking.farmerId && (
                <p className="mt-1 text-xs font-semibold text-slate-400">
                  Farmer ID:{" "}
                  {booking.farmerId}
                </p>
              )}
            </div>
          </div>

          <div className="rounded-xl bg-slate-50 px-4 py-3 lg:text-right">
            <p className="text-[10px] font-black uppercase tracking-[0.15em] text-slate-400">
              Digital Token
            </p>

            <p className="mt-1 text-xl font-black text-[#176B45]">
              {booking.token}
            </p>
          </div>
        </div>
      </div>

      {/* SOURCE */}

      <div className="border-b border-slate-100 bg-[#FAFBF9] px-5 py-3 sm:px-6">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-bold uppercase tracking-wide text-slate-400">
            Booking Source
          </span>

          <span
            className={`rounded-full px-3 py-1 text-[11px] font-black ${
              farmerPortal
                ? "bg-emerald-100 text-emerald-700"
                : "bg-sky-100 text-sky-700"
            }`}
          >
            {farmerPortal
              ? "FARMER PORTAL"
              : "IVR"}
          </span>

          {farmerPortal && (
            <span className="rounded-full bg-amber-100 px-3 py-1 text-[11px] font-black text-amber-700">
              DIRECT GOVERNMENT VERIFICATION
            </span>
          )}
        </div>
      </div>

      {/* DETAILS */}

      <div className="grid gap-4 px-5 py-5 sm:grid-cols-2 lg:grid-cols-4 sm:px-6">
        <Detail
          icon={
            <Wheat size={17} />
          }
          label="Crop"
          value={booking.crop}
        />

        <Detail
          icon={
            <Users size={17} />
          }
          label="Quantity"
          value={`${booking.quantity} ${booking.unit}`}
        />

        <Detail
          icon={
            <MapPin size={17} />
          }
          label="Mandi"
          value={booking.mandi}
        />

        <Detail
          icon={
            <CalendarDays
              size={17}
            />
          }
          label="Booking Date"
          value={formatDate(
            booking.bookingDate
          )}
        />
      </div>

      {/* SECONDARY DETAILS */}

      <div className="grid gap-3 border-t border-slate-100 bg-[#FAFBF9] px-5 py-4 sm:grid-cols-2 lg:grid-cols-4 sm:px-6">
        <MiniDetail
          label="Time Slot"
          value={booking.slot}
        />

        <MiniDetail
          label="Center"
          value={
            booking.center ||
            booking.city ||
            "Mandi center"
          }
        />

        <MiniDetail
          label="State"
          value={
            booking.state ||
            "State registered"
          }
        />

        <MiniDetail
          label="Confirmation"
          value={
            booking.confirmationCode
          }
        />
      </div>

      {/* WORKFLOW STATUS */}

      <div className="border-t border-slate-100 px-5 py-5 sm:px-6">
        <div className="mb-4 flex items-center gap-2">
          <ShieldCheck
            size={18}
            className="text-[#176B45]"
          />

          <h5 className="text-sm font-black text-slate-900">
            Procurement Approval Flow
          </h5>
        </div>

        <div className="grid gap-3 md:grid-cols-2">
          {/* BUYER STATUS */}

          <div
            className={`rounded-2xl border p-4 ${
              farmerPortal
                ? "border-slate-200 bg-slate-50"
                : buyerApproved
                ? "border-emerald-200 bg-emerald-50"
                : "border-amber-200 bg-amber-50"
            }`}
          >
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-[10px] font-black uppercase tracking-[0.12em] text-slate-500">
                  Step 1
                </p>

                <p className="mt-1 text-sm font-black text-slate-900">
                  {farmerPortal
                    ? "Farmer Portal"
                    : "Mandi Officer"}
                </p>
              </div>

              {farmerPortal ? (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1 text-[11px] font-black text-slate-600">
                  DIRECT FLOW
                </span>
              ) : buyerApproved ? (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-3 py-1 text-[11px] font-black text-emerald-700">
                  <CheckCircle2
                    size={13}
                  />
                  ACCEPTED
                </span>
              ) : (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-3 py-1 text-[11px] font-black text-amber-700">
                  <Clock3
                    size={13}
                  />
                  PENDING
                </span>
              )}
            </div>

            <div className="mt-3 grid grid-cols-3 gap-3">
              <MiniDetail
                label={
                  farmerPortal
                    ? "Source"
                    : "Buyer"
                }
                value={
                  farmerPortal
                    ? "Farmer Portal"
                    : booking.buyerName ||
                      "Buyer officer"
                }
              />

              <MiniDetail
                label="Stall"
                value={
                  booking.stallNumber ||
                  "Allocation pending"
                }
              />

              <MiniDetail
                label="Gate"
                value={
                  booking.gateNumber ||
                  "Allocation pending"
                }
              />
            </div>
          </div>

          {/* GOVERNMENT STATUS */}

          <div
            className={`rounded-2xl border p-4 ${
              governmentApproved
                ? "border-emerald-200 bg-emerald-50"
                : governmentDeclined
                ? "border-red-200 bg-red-50"
                : "border-slate-200 bg-slate-50"
            }`}
          >
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-[10px] font-black uppercase tracking-[0.12em] text-slate-500">
                  Step 2
                </p>

                <p className="mt-1 text-sm font-black text-slate-900">
                  Government Verification
                </p>
              </div>

              <GovernmentStatusBadge
                status={
                  governmentStatus
                }
              />
            </div>

            <div className="mt-3">
              <MiniDetail
                label="Officer"
                value={
                  booking.governmentName ||
                  "Government verification"
                }
              />
            </div>
          </div>
        </div>
      </div>

      {/* VALUE */}

      <div className="grid gap-3 border-t border-slate-100 px-5 py-4 sm:grid-cols-2 sm:px-6">
        <div className="rounded-2xl bg-[#F8FAF8] p-4">
          <p className="text-[10px] font-black uppercase tracking-[0.12em] text-slate-400">
            Mandi Price
          </p>

          <p className="mt-1 text-base font-black text-slate-800">
            {Number(
              booking.mandiPrice ||
                0
            )
              ? `₹${Number(
                  booking.mandiPrice
                ).toLocaleString(
                  "en-IN"
                )}/Qtl`
              : "Price under review"}
          </p>
        </div>

        <div className="rounded-2xl bg-[#FFF9EA] p-4">
          <p className="text-[10px] font-black uppercase tracking-[0.12em] text-slate-400">
            Estimated Procurement Value
          </p>

          <p className="mt-1 text-base font-black text-[#9A6800]">
            {formatMoney(
              booking.estimatedValue
            )}
          </p>
        </div>
      </div>

      {/* ACTIONS */}

      <div className="flex flex-col gap-3 border-t border-slate-100 px-5 py-5 sm:px-6">
        {/* WAITING FOR BUYER */}

        {!governmentReady &&
          governmentStatus ===
            "PENDING" && (
            <div className="flex items-center gap-3 rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3">
              <Clock3
                size={18}
                className="shrink-0 text-amber-600"
              />

              <div>
                <p className="text-sm font-black text-amber-800">
                  Waiting for Buyer approval
                </p>

                <p className="mt-0.5 text-xs text-amber-700">
                  The Mandi Officer
                  must accept this
                  booking before
                  Government
                  verification.
                </p>
              </div>
            </div>
          )}

        {/* GOVERNMENT ACTIONS */}

        {governmentReady &&
          governmentStatus ===
            "PENDING" && (
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-sm font-black text-slate-900">
                  Ready for Government
                  verification
                </p>

                <p className="mt-1 text-xs text-slate-500">
                  {farmerPortal
                    ? "This Farmer Portal booking can be directly reviewed by the Government Officer."
                    : "Buyer has accepted this farmer booking."}
                </p>
              </div>

              <div className="flex w-full gap-3 sm:w-auto">
                <button
                  onClick={() =>
                    onDecline(
                      booking
                    )
                  }
                  disabled={
                    isProcessing
                  }
                  className="flex h-11 flex-1 items-center justify-center gap-2 rounded-xl border border-red-200 bg-white px-5 text-sm font-bold text-red-600 transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-50 sm:flex-none"
                >
                  {isDeclining ? (
                    <RefreshCw
                      size={17}
                      className="animate-spin"
                    />
                  ) : (
                    <XCircle
                      size={17}
                    />
                  )}

                  {isDeclining
                    ? "Declining..."
                    : "Decline"}
                </button>

                <button
                  onClick={() =>
                    onAccept(
                      booking
                    )
                  }
                  disabled={
                    isProcessing
                  }
                  className="flex h-11 flex-1 items-center justify-center gap-2 rounded-xl bg-[#176B45] px-5 text-sm font-bold text-white transition hover:bg-[#125638] disabled:cursor-not-allowed disabled:opacity-50 sm:flex-none"
                >
                  {isAccepting ? (
                    <RefreshCw
                      size={17}
                      className="animate-spin"
                    />
                  ) : (
                    <CheckCircle2
                      size={17}
                    />
                  )}

                  {isAccepting
                    ? "Approving..."
                    : "Approve"}
                </button>
              </div>
            </div>
          )}

        {/* GOVERNMENT APPROVED */}

        {governmentApproved && (
          <div className="flex items-center gap-3 rounded-2xl bg-[#E8F4EE] px-4 py-3 text-sm font-bold text-[#176B45]">
            <CheckCircle2
              size={19}
            />

            <div>
              <p>
                Government Approved
              </p>

              <p className="mt-0.5 text-xs font-medium text-[#176B45]/70">
                This booking can
                proceed to the next
                procurement stage.
              </p>
            </div>
          </div>
        )}

        {/* GOVERNMENT DECLINED */}

        {governmentDeclined && (
          <div className="flex items-center gap-3 rounded-2xl bg-red-50 px-4 py-3 text-sm font-bold text-red-600">
            <XCircle size={19} />

            <div>
              <p>
                Government Declined
              </p>

              <p className="mt-0.5 text-xs font-medium text-red-500">
                This procurement
                request was not
                approved.
              </p>
            </div>
          </div>
        )}

        {/* FOOTER */}

        <div className="flex items-center justify-between text-xs text-slate-400">
          <span>
            Source:{" "}
            <span className="font-bold text-slate-500">
              {farmerPortal
                ? "FARMER_PORTAL"
                : booking.source ||
                  "IVR"}
            </span>
          </span>

          <span className="font-semibold">
            Token: {booking.token}
          </span>
        </div>
      </div>
    </article>
  );
}

/* -------------------------------------------------------
   DETAIL
------------------------------------------------------- */

function Detail({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-2xl border border-slate-100 bg-white p-4">
      <div className="flex items-center gap-2 text-[#176B45]">
        {icon}

        <span className="text-xs font-bold uppercase tracking-wide text-slate-400">
          {label}
        </span>
      </div>

      <p className="mt-2 truncate text-sm font-black text-slate-800">
        {value}
      </p>
    </div>
  );
}

/* -------------------------------------------------------
   MINI DETAIL
------------------------------------------------------- */

function MiniDetail({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div>
      <p className="text-[10px] font-black uppercase tracking-[0.12em] text-slate-400">
        {label}
      </p>

      <p className="mt-1 truncate text-sm font-bold text-slate-700">
        {value}
      </p>
    </div>
  );
}

/* -------------------------------------------------------
   GOVERNMENT STATUS BADGE
------------------------------------------------------- */

function GovernmentStatusBadge({
  status,
}: {
  status: string;
}) {
  if (status === "ACCEPTED") {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E8F4EE] px-2.5 py-1 text-[11px] font-black text-[#176B45]">
        <CheckCircle2
          size={12}
        />
        APPROVED
      </span>
    );
  }

  if (status === "DECLINED") {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full bg-red-50 px-2.5 py-1 text-[11px] font-black text-red-600">
        <XCircle size={12} />
        DECLINED
      </span>
    );
  }

  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFF4D6] px-2.5 py-1 text-[11px] font-black text-[#A86F00]">
      <Clock3 size={12} />
      PENDING
    </span>
  );
}