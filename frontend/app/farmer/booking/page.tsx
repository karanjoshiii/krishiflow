"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import type { ReactNode } from "react";
import {
  ArrowLeft,
  ArrowRight,
  BadgeIndianRupee,
  CalendarDays,
  Check,
  CheckCircle2,
  ChevronRight,
  Clock3,
  MapPin,
  ShieldCheck,
  Sprout,
  Ticket,
  UserRound,
  Weight,
  Zap,
} from "lucide-react";

type Mandi = {
  id: number;
  name: string;
  city?: string;
  state?: string;
  distance?: string;
  price?: number;
  status?: string;
  slots?: number;
};

type CropData = {
  crop: string;
  quantity: string;
  unit?: string;
  harvestDate?: string;
  description?: string;
};

type TimeSlot = {
  id: string;
  label: string;
  period: "Morning" | "Afternoon" | "Evening";
  capacity: number;
  booked: number;
};

const timeSlots: TimeSlot[] = [
  {
    id: "morning-1",
    label: "08:00 AM - 09:00 AM",
    period: "Morning",
    capacity: 20,
    booked: 8,
  },
  {
    id: "morning-2",
    label: "09:00 AM - 10:00 AM",
    period: "Morning",
    capacity: 20,
    booked: 12,
  },
  {
    id: "morning-3",
    label: "10:00 AM - 11:00 AM",
    period: "Morning",
    capacity: 20,
    booked: 15,
  },
  {
    id: "morning-4",
    label: "11:00 AM - 12:00 PM",
    period: "Morning",
    capacity: 20,
    booked: 17,
  },
  {
    id: "afternoon-1",
    label: "12:00 PM - 01:00 PM",
    period: "Afternoon",
    capacity: 20,
    booked: 10,
  },
  {
    id: "afternoon-2",
    label: "02:00 PM - 03:00 PM",
    period: "Afternoon",
    capacity: 20,
    booked: 7,
  },
  {
    id: "afternoon-3",
    label: "03:00 PM - 04:00 PM",
    period: "Afternoon",
    capacity: 20,
    booked: 13,
  },
  {
    id: "evening-1",
    label: "04:00 PM - 05:00 PM",
    period: "Evening",
    capacity: 20,
    booked: 16,
  },
];

const fallbackMandi: Mandi = {
  id: 1,
  name: "Ghaziabad Mandi",
  city: "Ghaziabad",
  state: "Uttar Pradesh",
  distance: "8 km",
  price: 2425,
  status: "Open",
  slots: 18,
};

export default function BookingPage() {
  const [cropData, setCropData] = useState<CropData | null>(null);
  const [selectedMandi, setSelectedMandi] = useState<Mandi | null>(null);

  const [quantity, setQuantity] = useState("");
  const [date, setDate] = useState("");
  const [slot, setSlot] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  /* =========================================================
     LOAD DATA FROM PREVIOUS STEPS
  ========================================================= */

  useEffect(() => {
    try {
      const storedCrop = localStorage.getItem("krishiflow_crop");
      const storedMandi = localStorage.getItem(
        "krishiflow_selected_mandi"
      );

      if (storedCrop) {
        const parsedCrop = JSON.parse(storedCrop);

        if (parsedCrop?.crop) {
          setCropData(parsedCrop);

          if (parsedCrop.quantity) {
            setQuantity(String(parsedCrop.quantity));
          }
        }
      }

      if (storedMandi) {
        const parsedMandi = JSON.parse(storedMandi);

        if (parsedMandi?.name) {
          setSelectedMandi(parsedMandi);
        }
      }
    } catch {
      console.log("Could not load previous booking data.");
    }
  }, []);

  /* =========================================================
     FALLBACKS
  ========================================================= */

  const activeMandi = selectedMandi || fallbackMandi;

  const activeCrop = cropData?.crop || "Wheat";

  /* =========================================================
     DATE HELPERS
  ========================================================= */

  const formatDate = (dateString: string) => {
    if (!dateString) return "Not selected";

    const parsed = new Date(`${dateString}T00:00:00`);

    return parsed.toLocaleDateString("en-IN", {
      weekday: "short",
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  const getDateString = (daysFromToday: number) => {
    const dateValue = new Date();

    dateValue.setDate(dateValue.getDate() + daysFromToday);

    const year = dateValue.getFullYear();
    const month = String(dateValue.getMonth() + 1).padStart(2, "0");
    const day = String(dateValue.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
  };

  const today = getDateString(0);
  const tomorrow = getDateString(1);
  const dayAfterTomorrow = getDateString(2);

  /* =========================================================
     SLOT DATA
  ========================================================= */

  const groupedSlots = useMemo(() => {
    return {
      Morning: timeSlots.filter(
        (item) => item.period === "Morning"
      ),
      Afternoon: timeSlots.filter(
        (item) => item.period === "Afternoon"
      ),
      Evening: timeSlots.filter(
        (item) => item.period === "Evening"
      ),
    };
  }, []);

  const selectedSlot = timeSlots.find(
    (item) => item.id === slot
  );

  const availableSlots = selectedSlot
    ? selectedSlot.capacity - selectedSlot.booked
    : 0;

  /* =========================================================
     ESTIMATED VALUE
  ========================================================= */

  const estimatedValue =
    quantity && Number(quantity) > 0
      ? Number(quantity) * Number(activeMandi.price || 0)
      : 0;

  /* =========================================================
     BOOKING
     
     IMPORTANT:
     The old code only saved the booking in localStorage.

     This version also sends the booking to the existing
     backend /api/ivr/booking endpoint.

     That means the booking is inserted into the SAME
     bookings table used by IVR.

     IVR FLOW IS NOT CHANGED.
  ========================================================= */

  const handleBooking = async () => {
    setError("");

    if (!quantity || Number(quantity) <= 0) {
      setError("Please enter your expected crop quantity.");
      return;
    }

    if (!date) {
      setError("Please select a booking date.");
      return;
    }

    if (!slot) {
      setError("Please select a time slot.");
      return;
    }

    if (!activeMandi?.name) {
      setError("Please select a mandi before booking.");
      return;
    }

    setLoading(true);

    try {
      /* =====================================================
         GET LOGGED-IN FARMER
      ===================================================== */

      let loggedInUser: {
        id?: string | number;
        userId?: string | number;
        name?: string;
        mobile?: string;
        email?: string;
        role?: string;
      } | null = null;

      try {
        const savedUser = localStorage.getItem("user");

        if (savedUser) {
          loggedInUser = JSON.parse(savedUser);
        }
      } catch {
        console.log("Could not read logged-in user.");
      }

      /* =====================================================
         CHECK FARMER ACCOUNT
      ===================================================== */

      if (!loggedInUser?.name) {
        setError(
          "Farmer account details were not found. Please login again."
        );
        setLoading(false);
        return;
      }

      if (!loggedInUser?.mobile) {
        setError(
          "Farmer mobile number was not found. Please login again."
        );
        setLoading(false);
        return;
      }

      /* =====================================================
         GENERATE TOKEN + CONFIRMATION CODE
      ===================================================== */

      const token =
        "KF-" +
        Math.floor(100000 + Math.random() * 900000);

      const confirmationCode = String(
        Math.floor(100000 + Math.random() * 900000)
      );

      /* =====================================================
         QR DATA
      ===================================================== */

      const qrData = JSON.stringify({
        token,
        farmerName: loggedInUser.name,
        farmerMobile: loggedInUser.mobile,
        crop: activeCrop,
        quantity: String(quantity),
        unit: cropData?.unit || "Quintal",
        mandi: activeMandi.name,
        city: activeMandi.city || "",
        state: activeMandi.state || "",
        date,
        slot: selectedSlot?.label || "",
      });

      /* =====================================================
         API URL
      ===================================================== */

      const API_URL =
        process.env.NEXT_PUBLIC_API_URL ||
        "https://krishiflow-backend.onrender.com";

      /* =====================================================
         SEND FARMER BOOKING TO BACKEND
         
         This uses the EXISTING booking endpoint.

         We are NOT changing the IVR backend.
         We are NOT creating a new database table.
         We are NOT creating a new database column.
      ===================================================== */

      const response = await fetch(
        `${API_URL}/api/ivr/booking`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            guestId: null,

            farmerName: loggedInUser.name,

            mobile: loggedInUser.mobile,

            farmerId:
              loggedInUser.id ||
              loggedInUser.userId ||
              null,

            crop: activeCrop,

            quantity: Number(quantity),

            unit: cropData?.unit || "Quintal",

            mandi: activeMandi.name,

            center: activeMandi.name,

            city: activeMandi.city || "",

            state: activeMandi.state || "",

            bookingDate: date,

            slot:
              selectedSlot?.label ||
              slot,

            slotId:
              selectedSlot?.id ||
              slot,

            token,

            confirmationCode,

            /*
             * This tells the database/dashboard that
             * this booking came from the Farmer Portal.
             *
             * It does NOT affect the IVR flow.
             */
            source: "FARMER_PORTAL",

            buyerStatus: "PENDING",

            governmentStatus: "PENDING",

            mandiPrice:
              Number(activeMandi.price || 0),

            estimatedValue,

            qrData,
          }),
        }
      );

      /* =====================================================
         READ BACKEND RESPONSE
      ===================================================== */

      let data: any = null;

      try {
        data = await response.json();
      } catch {
        data = null;
      }

      if (!response.ok || !data?.success) {
        throw new Error(
          data?.message ||
            "Booking could not be saved to the server."
        );
      }

      /* =====================================================
         USE DATABASE BOOKING
         
         Backend returns the actual row created in
         the bookings table.

         We convert it to the format used by the
         Farmer Ticket page.
      ===================================================== */

      const savedBooking = data.booking || {};

      const booking = {
        id:
          savedBooking.id ||
          `booking-${Date.now()}`,

        /* FARMER */
        farmerName:
          savedBooking.farmer_name ||
          loggedInUser.name ||
          "Farmer",

        farmerMobile:
          savedBooking.mobile ||
          loggedInUser.mobile ||
          "",

        farmerEmail:
          loggedInUser.email || "",

        farmerId:
          savedBooking.farmer_id ||
          loggedInUser.id ||
          loggedInUser.userId ||
          "",

        /* CROP */
        crop:
          savedBooking.crop ||
          activeCrop,

        quantity: String(
          savedBooking.quantity ??
            quantity
        ),

        unit:
          savedBooking.unit ||
          cropData?.unit ||
          "Quintal",

        harvestDate:
          cropData?.harvestDate ||
          "",

        description:
          cropData?.description ||
          "",

        /* MANDI */
        mandi:
          savedBooking.mandi ||
          activeMandi.name,

        center:
          savedBooking.center ||
          activeMandi.name,

        city:
          savedBooking.city ||
          activeMandi.city ||
          "",

        state:
          savedBooking.state ||
          activeMandi.state ||
          "",

        distance:
          activeMandi.distance ||
          "",

        /* PRICE */
        mandiPrice:
          Number(
            savedBooking.mandi_price ??
              activeMandi.price ??
              0
          ),

        estimatedValue:
          Number(
            savedBooking.estimated_value ??
              estimatedValue
          ),

        /* DATE + SLOT */
        date:
          savedBooking.booking_date ||
          date,

        bookingDate:
          savedBooking.booking_date ||
          date,

        slot:
          savedBooking.slot ||
          selectedSlot?.label ||
          slot,

        slotId:
          savedBooking.slot_id ||
          selectedSlot?.id ||
          slot,

        /* TOKEN */
        token:
          savedBooking.token ||
          token,

        confirmationCode:
          savedBooking.confirmation_code ||
          confirmationCode,

        /* STATUS */
        status:
          savedBooking.status ||
          "PENDING",

        buyerStatus:
          savedBooking.buyer_status ||
          "PENDING",

        governmentStatus:
          savedBooking.government_status ||
          "PENDING",

        /* BUYER DETAILS */
        buyerName:
          savedBooking.buyer_name ||
          "",

        buyerMobile:
          savedBooking.buyer_mobile ||
          "",

        buyerRole:
          savedBooking.buyer_role ||
          "",

        stallNumber:
          savedBooking.stall_number ||
          "",

        gateNumber:
          savedBooking.gate_number ||
          "",

        buyerAcceptedAt:
          "",

        /* QR */
        qrData:
          savedBooking.qr_data ||
          qrData,

        /* SOURCE */
        source:
          savedBooking.source ||
          "FARMER_PORTAL",

        createdAt:
          savedBooking.created_at ||
          new Date().toISOString(),
      };

      /* =====================================================
         SAVE DATABASE BOOKING LOCALLY
         
         This is ONLY for the Farmer Ticket page.
         The important database save has already happened
         above.
      ===================================================== */

      localStorage.setItem(
        "krishiflow_booking",
        JSON.stringify(booking)
      );

      /* =====================================================
         LOCAL NOTIFICATION
         
         This is kept for the existing frontend behaviour.
         Buyer/Government dashboards should now get the
         booking from the database, not this notification.
      ===================================================== */

      const notification = {
        id: `notification-${Date.now()}`,

        type: "NEW_BOOKING",

        token: booking.token,

        farmerName: booking.farmerName,

        farmerMobile: booking.farmerMobile,

        crop: booking.crop,

        quantity: booking.quantity,

        unit: booking.unit,

        mandi: booking.mandi,

        city: booking.city,

        state: booking.state,

        date: booking.date,

        slot: booking.slot,

        estimatedValue:
          booking.estimatedValue,

        createdAt:
          new Date().toISOString(),

        recipients: [
          "BUYER",
          "GOVT_OFFICER",
        ],
      };

      localStorage.setItem(
        "krishiflow_booking_notification",
        JSON.stringify(notification)
      );

      /* =====================================================
         SUCCESS
      ===================================================== */

      window.location.href =
        "/farmer/ticket";
    } catch (bookingError: any) {
      console.error(
        "Farmer booking error:",
        bookingError
      );

      setError(
        bookingError?.message ||
          "Something went wrong while creating the booking. Please try again."
      );

      setLoading(false);
    }
  };

  /* =========================================================
     SLOT COMPONENT
  ========================================================= */

  const renderSlot = (item: TimeSlot) => {
    const isSelected = slot === item.id;

    const remaining =
      item.capacity - item.booked;

    const almostFull = remaining <= 5;

    return (
      <button
        key={item.id}
        type="button"
        onClick={() => {
          setSlot(item.id);
          setError("");
        }}
        className={`group relative flex min-h-[78px] w-full items-center gap-3 rounded-2xl border p-4 text-left transition-all duration-200 ${
          isSelected
            ? "border-[#176B45] bg-[#E5F1E9] shadow-sm ring-2 ring-[#176B45]/10"
            : "border-gray-200 bg-white hover:-translate-y-0.5 hover:border-[#176B45]/40 hover:bg-[#FAFCFA] hover:shadow-sm"
        }`}
      >
        <div
          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
            isSelected
              ? "bg-[#176B45] text-white"
              : "bg-[#F0F7F2] text-[#176B45]"
          }`}
        >
          <Clock3 size={18} />
        </div>

        <div className="min-w-0 flex-1">
          <p
            className={`text-sm font-extrabold ${
              isSelected
                ? "text-[#176B45]"
                : "text-gray-800"
            }`}
          >
            {item.label}
          </p>

          <div className="mt-1 flex items-center gap-2">
            <span
              className={`text-[11px] font-bold ${
                almostFull
                  ? "text-amber-700"
                  : "text-gray-500"
              }`}
            >
              {remaining} slots left
            </span>

            {almostFull && (
              <span className="rounded-full bg-amber-100 px-2 py-0.5 text-[9px] font-black text-amber-800">
                FILLING FAST
              </span>
            )}
          </div>
        </div>

        {isSelected && (
          <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#176B45] text-white">
            <Check
              size={15}
              strokeWidth={3}
            />
          </div>
        )}
      </button>
    );
  };

  return (
    <main className="min-h-screen bg-[#F6F8F4] text-[#173B2A]">

      {/* =====================================================
          HEADER
      ===================================================== */}

      <header className="sticky top-0 z-50 border-b border-[#DDE5DC] bg-white/95 backdrop-blur-xl">
        <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">

          <Link
            href="/farmer"
            className="flex items-center gap-3"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#176B45] text-white shadow-sm">
              <Sprout size={21} />
            </div>

            <div>
              <p className="font-extrabold tracking-tight">
                Krishi
                <span className="text-[#C58A18]">
                  flow
                </span>
              </p>

              <p className="text-[9px] font-bold uppercase tracking-[0.18em] text-gray-400">
                Farmer Portal
              </p>
            </div>
          </Link>

          <Link
            href="/farmer/mandi"
            className="flex items-center gap-2 rounded-xl border border-[#DDE5DC] px-4 py-2.5 text-sm font-bold text-gray-600 transition hover:border-[#176B45]/30 hover:bg-[#F6F8F4] hover:text-[#176B45]"
          >
            <ArrowLeft size={16} />
            <span>Back</span>
          </Link>

        </div>
      </header>

      {/* =====================================================
          HERO
      ===================================================== */}

      <section className="relative overflow-hidden bg-[#176B45]">

        <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-emerald-400/10 blur-3xl" />

        <div className="absolute -bottom-32 left-1/3 h-72 w-72 rounded-full bg-emerald-300/10 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-4 py-9 sm:px-6 lg:px-8 lg:py-11">

          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-white">
            <CalendarDays size={14} />
            Procurement Slot Booking
          </div>

          <div className="mt-5 max-w-3xl">
            <h1 className="text-3xl font-black tracking-tight text-white sm:text-4xl lg:text-[42px]">
              Reserve your mandi slot.
            </h1>

            <p className="mt-3 max-w-2xl text-sm leading-6 text-white/70 sm:text-base">
              Choose a convenient arrival time and skip unnecessary
              waiting at the procurement center.
            </p>
          </div>

          {/* PROGRESS */}

          <div className="mt-8 flex items-center gap-2 text-xs font-bold">

            <div className="flex items-center gap-2 text-white">
              <div className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-[#176B45]">
                <Check
                  size={14}
                  strokeWidth={3}
                />
              </div>
              Crop
            </div>

            <div className="h-px w-8 bg-white/30 sm:w-16" />

            <div className="flex items-center gap-2 text-white">
              <div className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-[#176B45]">
                2
              </div>
              Slot
            </div>

            <div className="h-px w-8 bg-white/30 sm:w-16" />

            <div className="flex items-center gap-2 text-white/50">
              <div className="flex h-7 w-7 items-center justify-center rounded-full border border-white/30">
                3
              </div>
              Ticket
            </div>

          </div>
        </div>
      </section>

      {/* =====================================================
          MAIN
      ===================================================== */}

      <section className="mx-auto max-w-7xl px-4 py-7 sm:px-6 sm:py-10 lg:px-8">

        <div className="grid gap-7 lg:grid-cols-[minmax(0,1fr)_370px]">

          {/* =================================================
              LEFT
          ================================================= */}

          <div className="space-y-6">

            {/* SELECTED MANDI */}

            <div className="overflow-hidden rounded-[2rem] border border-[#DDE5DC] bg-white shadow-sm">

              <div className="border-b border-[#E7ECE7] px-5 py-5 sm:px-7">

                <div className="flex items-center justify-between gap-3">

                  <div>
                    <p className="text-[10px] font-black uppercase tracking-[0.16em] text-[#C58A18]">
                      Selected Mandi
                    </p>

                    <h2 className="mt-1 text-xl font-black">
                      Procurement Center
                    </h2>
                  </div>

                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#E5F1E9] text-[#176B45]">
                    <MapPin size={19} />
                  </div>

                </div>
              </div>

              <div className="p-5 sm:p-7">

                <div className="flex flex-col gap-4 rounded-2xl bg-[#F6F8F4] p-4 sm:flex-row sm:items-center sm:justify-between">

                  <div className="flex items-start gap-3">

                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#176B45] text-white">
                      <MapPin size={20} />
                    </div>

                    <div>
                      <h3 className="font-black text-[#173B2A]">
                        {activeMandi.name}
                      </h3>

                      <p className="mt-1 text-xs font-semibold text-gray-500">
                        {activeMandi.city || "Local Market"}
                        {activeMandi.state
                          ? `, ${activeMandi.state}`
                          : ""}
                      </p>
                    </div>

                  </div>

                  <div className="flex flex-wrap gap-2">

                    {activeMandi.distance && (
                      <span className="rounded-full bg-white px-3 py-1.5 text-[10px] font-bold text-gray-600 shadow-sm">
                        📍 {activeMandi.distance}
                      </span>
                    )}

                    {activeMandi.status && (
                      <span className="rounded-full bg-emerald-100 px-3 py-1.5 text-[10px] font-black text-emerald-700">
                        ● {activeMandi.status}
                      </span>
                    )}

                  </div>

                </div>

              </div>
            </div>

            {/* BOOKING FORM */}

            <div className="rounded-[2rem] border border-[#DDE5DC] bg-white shadow-sm">

              <div className="border-b border-[#E7ECE7] px-5 py-5 sm:px-7">

                <p className="text-[10px] font-black uppercase tracking-[0.16em] text-[#C58A18]">
                  Step 2
                </p>

                <h2 className="mt-1 text-xl font-black">
                  Choose Your Arrival Slot
                </h2>

                <p className="mt-1 text-sm text-gray-500">
                  Select the date and time when you can bring your crop.
                </p>

              </div>

              <div className="space-y-7 px-5 py-6 sm:px-7 sm:py-8">

                {/* CROP + QUANTITY */}

                <div className="grid gap-4 sm:grid-cols-2">

                  <div className="rounded-2xl border border-gray-200 bg-[#FAFCFA] p-4">

                    <div className="flex items-center gap-3">

                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#E5F1E9] text-[#176B45]">
                        <Sprout size={18} />
                      </div>

                      <div>
                        <p className="text-[10px] font-bold uppercase tracking-wider text-gray-400">
                          Crop
                        </p>

                        <p className="mt-0.5 text-sm font-black">
                          {activeCrop}
                        </p>
                      </div>

                    </div>
                  </div>

                  <div>

                    <label className="mb-2 block text-sm font-bold">
                      Expected Quantity
                    </label>

                    <div className="relative">

                      <Weight
                        size={18}
                        className="absolute left-4 top-1/2 -translate-y-1/2 text-[#176B45]"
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
                        className="min-h-[52px] w-full rounded-2xl border border-gray-300 bg-white pl-11 pr-24 text-sm font-semibold outline-none transition placeholder:text-gray-400 focus:border-[#176B45] focus:ring-4 focus:ring-[#176B45]/10"
                      />

                      <span className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-bold text-gray-400">
                        Quintal
                      </span>

                    </div>
                  </div>

                </div>

                {/* DATE */}

                <div>

                  <div className="mb-3 flex items-center justify-between">

                    <div>
                      <label className="text-sm font-bold">
                        Select Arrival Date
                      </label>

                      <p className="mt-0.5 text-xs text-gray-400">
                        Choose when you will reach the mandi.
                      </p>
                    </div>

                    <CalendarDays
                      size={19}
                      className="text-[#176B45]"
                    />

                  </div>

                  {/* QUICK DATES */}

                  <div className="grid grid-cols-3 gap-2 sm:gap-3">

                    <DateButton
                      label="Today"
                      date={today}
                      value={date}
                      onClick={() => {
                        setDate(today);
                        setError("");
                      }}
                    />

                    <DateButton
                      label="Tomorrow"
                      date={tomorrow}
                      value={date}
                      onClick={() => {
                        setDate(tomorrow);
                        setError("");
                      }}
                    />

                    <DateButton
                      label="Day After"
                      date={dayAfterTomorrow}
                      value={date}
                      onClick={() => {
                        setDate(dayAfterTomorrow);
                        setError("");
                      }}
                    />

                  </div>

                  <div className="relative mt-3">

                    <CalendarDays
                      size={18}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-[#176B45]"
                    />

                    <input
                      type="date"
                      value={date}
                      min={today}
                      onChange={(e) => {
                        setDate(e.target.value);
                        setError("");
                      }}
                      className="min-h-[52px] w-full rounded-2xl border border-gray-300 bg-white pl-11 pr-4 text-sm font-semibold outline-none transition focus:border-[#176B45] focus:ring-4 focus:ring-[#176B45]/10"
                    />

                  </div>

                  {date && (
                    <p className="mt-2 text-xs font-semibold text-[#176B45]">
                      Arrival: {formatDate(date)}
                    </p>
                  )}

                </div>

                {/* TIME SLOTS */}

                <div>

                  <div className="mb-5 flex items-end justify-between">

                    <div>
                      <label className="text-sm font-bold">
                        Select Time Slot
                      </label>

                      <p className="mt-0.5 text-xs text-gray-400">
                        Reserve your arrival window.
                      </p>
                    </div>

                    <span className="rounded-full bg-gray-100 px-3 py-1.5 text-[10px] font-black text-gray-500">
                      {timeSlots.length} slots
                    </span>

                  </div>

                  <SlotGroup
                    title="Morning"
                    icon="☀️"
                    slots={groupedSlots.Morning}
                    renderSlot={renderSlot}
                  />

                  <SlotGroup
                    title="Afternoon"
                    icon="🌤️"
                    slots={groupedSlots.Afternoon}
                    renderSlot={renderSlot}
                  />

                  <SlotGroup
                    title="Evening"
                    icon="🌇"
                    slots={groupedSlots.Evening}
                    renderSlot={renderSlot}
                  />

                </div>

                {/* ERROR */}

                {error && (
                  <div className="flex items-start gap-3 rounded-2xl border border-red-200 bg-red-50 px-4 py-3.5 text-sm font-semibold text-red-700">
                    <span>⚠️</span>
                    <p>{error}</p>
                  </div>
                )}

                {/* CONFIRM BUTTON */}

                <button
                  type="button"
                  onClick={handleBooking}
                  disabled={loading}
                  className="flex min-h-[58px] w-full items-center justify-center gap-2 rounded-2xl bg-[#176B45] px-5 py-4 text-sm font-black text-white shadow-md transition hover:bg-[#125638] hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {loading ? (
                    <>
                      <span className="h-5 w-5 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                      Saving Booking...
                    </>
                  ) : (
                    <>
                      Confirm Slot & Generate QR Pass
                      <ArrowRight size={18} />
                    </>
                  )}
                </button>

                <div className="flex items-center justify-center gap-2 text-[11px] font-semibold text-gray-400">
                  <ShieldCheck size={14} />
                  Your booking will be digitally recorded
                </div>

              </div>
            </div>

          </div>

          {/* =================================================
              RIGHT SUMMARY
          ================================================= */}

          <aside className="space-y-5 lg:sticky lg:top-24 lg:self-start">

            {/* SUMMARY */}

            <div className="overflow-hidden rounded-[2rem] border border-[#DDE5DC] bg-white shadow-sm">

              <div className="bg-[#173B2A] p-5 text-white sm:p-6">

                <div className="flex items-center gap-3">

                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10">
                    <Ticket size={21} />
                  </div>

                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-emerald-300">
                      Live Summary
                    </p>

                    <h3 className="font-black">
                      Your Booking
                    </h3>
                  </div>

                </div>
              </div>

              <div className="p-5 sm:p-6">

                <SummaryRow
                  icon={<MapPin size={17} />}
                  label="Mandi"
                  value={activeMandi.name}
                />

                <SummaryDivider />

                <SummaryRow
                  icon={<Sprout size={17} />}
                  label="Crop"
                  value={activeCrop}
                />

                <SummaryDivider />

                <SummaryRow
                  icon={<Weight size={17} />}
                  label="Quantity"
                  value={
                    quantity
                      ? `${quantity} Quintal`
                      : "Not selected"
                  }
                />

                <SummaryDivider />

                <SummaryRow
                  icon={<CalendarDays size={17} />}
                  label="Arrival Date"
                  value={formatDate(date)}
                />

                <SummaryDivider />

                <SummaryRow
                  icon={<Clock3 size={17} />}
                  label="Time Slot"
                  value={
                    selectedSlot
                      ? selectedSlot.label
                      : "Not selected"
                  }
                />

                {/* ESTIMATED VALUE */}

                <div className="mt-5 rounded-2xl border border-emerald-100 bg-emerald-50 p-4">

                  <div className="flex items-center justify-between gap-3">

                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-wider text-emerald-700">
                        Indicative price
                      </p>

                      <p className="mt-1 text-sm font-black text-[#173B2A]">
                        ₹
                        {(activeMandi.price || 0).toLocaleString(
                          "en-IN"
                        )}

                        <span className="text-[10px] font-semibold text-gray-500">
                          {" "}
                          / quintal
                        </span>
                      </p>
                    </div>

                    <BadgeIndianRupee
                      size={22}
                      className="text-[#C58A18]"
                    />

                  </div>

                  {estimatedValue > 0 && (
                    <div className="mt-3 border-t border-emerald-200 pt-3">

                      <p className="text-[10px] font-bold uppercase tracking-wider text-gray-500">
                        Estimated crop value
                      </p>

                      <p className="mt-0.5 text-xl font-black text-[#176B45]">
                        ₹
                        {estimatedValue.toLocaleString(
                          "en-IN"
                        )}
                      </p>

                      <p className="mt-1 text-[10px] text-gray-500">
                        Indicative only — final settlement depends on
                        verified weight and applicable procurement rate.
                      </p>

                    </div>
                  )}

                </div>

              </div>
            </div>

            {/* SELECTED SLOT */}

            {selectedSlot && (
              <div className="rounded-[2rem] border border-emerald-200 bg-emerald-50 p-5 sm:p-6">

                <div className="flex items-start gap-3">

                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#176B45] text-white">
                    <CheckCircle2 size={20} />
                  </div>

                  <div>
                    <p className="text-[10px] font-black uppercase tracking-wider text-emerald-700">
                      Slot selected
                    </p>

                    <h3 className="mt-1 text-base font-black text-[#173B2A]">
                      {selectedSlot.label}
                    </h3>

                    <p className="mt-1 text-xs font-semibold text-emerald-800">
                      {availableSlots} arrival positions remaining
                    </p>
                  </div>

                </div>

              </div>
            )}

            {/* HOW IT WORKS */}

            <div className="rounded-[2rem] border border-[#DDE5DC] bg-white p-5 shadow-sm sm:p-6">

              <div className="flex items-center gap-3">

                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FFF4D8] text-[#C58A18]">
                  <Zap size={19} />
                </div>

                <div>
                  <p className="text-[10px] font-bold uppercase tracking-wider text-gray-400">
                    Next
                  </p>

                  <h3 className="font-black">
                    What happens next?
                  </h3>
                </div>

              </div>

              <div className="mt-5 space-y-4">

                <MiniStep
                  number="1"
                  title="Confirm slot"
                  text="Your arrival window is reserved."
                />

                <MiniStep
                  number="2"
                  title="Get digital token"
                  text="A unique QR entry pass is generated."
                />

                <MiniStep
                  number="3"
                  title="Mandi verification"
                  text="Buyer verifies your entry at the gate."
                />

                <MiniStep
                  number="4"
                  title="Weigh & settle"
                  text="Verified weight moves the booking to settlement."
                />

              </div>

            </div>

            {/* FARMER ACCOUNT */}

            <div className="rounded-[2rem] border border-[#DDE5DC] bg-white p-5 shadow-sm sm:p-6">

              <div className="flex items-center gap-3">

                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FFF4D8] text-[#C58A18]">
                  <UserRound size={19} />
                </div>

                <div>
                  <p className="text-[10px] font-bold uppercase tracking-wider text-gray-400">
                    Account
                  </p>

                  <h3 className="font-black">
                    Logged-in Farmer
                  </h3>
                </div>

              </div>

              <p className="mt-4 text-xs leading-5 text-gray-500">
                This booking will be connected to your Krishiflow
                account and can be used by the buyer and government
                procurement officer for verification.
              </p>

            </div>

          </aside>

        </div>

        {/* BOTTOM NOTICE */}

        <div className="mt-7 flex items-start gap-3 rounded-2xl border border-amber-200 bg-[#FFF9EA] p-4">

          <BadgeIndianRupee
            size={19}
            className="mt-0.5 shrink-0 text-[#C58A18]"
          />

          <p className="text-xs leading-5 text-[#7C6330]">

            <span className="font-black">
              Prototype note:
            </span>{" "}

            Slot capacity, mandi price and estimated crop value are
            simulated for this prototype. In production, these values
            will come from the Krishiflow backend and verified mandi
            data.

          </p>

        </div>

      </section>
    </main>
  );
}

/* =========================================================
   DATE BUTTON
========================================================= */

function DateButton({
  label,
  date,
  value,
  onClick,
}: {
  label: string;
  date: string;
  value: string;
  onClick: () => void;
}) {
  const selected = value === date;

  const formatted = new Date(
    `${date}T00:00:00`
  ).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
  });

  return (
    <button
      type="button"
      onClick={onClick}
      className={`rounded-2xl border px-3 py-3 text-center transition ${
        selected
          ? "border-[#176B45] bg-[#E5F1E9] text-[#176B45] ring-2 ring-[#176B45]/10"
          : "border-gray-200 bg-white text-gray-700 hover:border-[#176B45]/40 hover:bg-[#FAFCFA]"
      }`}
    >
      <p className="text-xs font-black">
        {label}
      </p>

      <p
        className={`mt-1 text-[10px] font-bold ${
          selected
            ? "text-[#176B45]"
            : "text-gray-400"
        }`}
      >
        {formatted}
      </p>
    </button>
  );
}

/* =========================================================
   SLOT GROUP
========================================================= */

function SlotGroup({
  title,
  icon,
  slots,
  renderSlot,
}: {
  title: string;
  icon: string;
  slots: TimeSlot[];
  renderSlot: (slot: TimeSlot) => ReactNode;
}) {
  return (
    <div className="mb-6 last:mb-0">

      <div className="mb-3 flex items-center gap-2">

        <span className="text-sm">
          {icon}
        </span>

        <p className="text-xs font-black uppercase tracking-wider text-gray-500">
          {title}
        </p>

      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        {slots.map(renderSlot)}
      </div>

    </div>
  );
}

/* =========================================================
   SUMMARY ROW
========================================================= */

function SummaryRow({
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

      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#F0F7F2] text-[#176B45]">
        {icon}
      </div>

      <div className="min-w-0 flex-1">

        <p className="text-[10px] font-bold uppercase tracking-wider text-gray-400">
          {label}
        </p>

        <p className="mt-0.5 break-words text-sm font-bold text-[#173B2A]">
          {value}
        </p>

      </div>

      <ChevronRight
        size={15}
        className="mt-1 shrink-0 text-gray-300"
      />

    </div>
  );
}

/* =========================================================
   SUMMARY DIVIDER
========================================================= */

function SummaryDivider() {
  return (
    <div className="my-3 border-t border-gray-100" />
  );
}

/* =========================================================
   MINI STEP
========================================================= */

function MiniStep({
  number,
  title,
  text,
}: {
  number: string;
  title: string;
  text: string;
}) {
  return (
    <div className="flex items-start gap-3">

      <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#E5F1E9] text-[10px] font-black text-[#176B45]">
        {number}
      </div>

      <div>

        <p className="text-xs font-black text-[#173B2A]">
          {title}
        </p>

        <p className="mt-0.5 text-[10px] leading-4 text-gray-500">
          {text}
        </p>

      </div>

    </div>
  );
}