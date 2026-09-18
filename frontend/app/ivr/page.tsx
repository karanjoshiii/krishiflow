"use client";

import { useEffect, useMemo, useState } from "react";
import {
  ArrowLeft,
  CheckCircle2,
  Delete,
  Phone,
  PhoneCall,
  PhoneOff,
  ShieldCheck,
  Volume2,
  Loader2,
  Database,
  AlertCircle,
} from "lucide-react";
import { useRouter } from "next/navigation";

type IVRStep =
  | "guest"
  | "calling"
  | "language"
  | "menu"
  | "booking"
  | "confirm"
  | "success"
  | "payment"
  | "status"
  | "ended";

type Language = "EN" | "HI";

type DatabaseStatus =
  | "idle"
  | "saving"
  | "saved"
  | "error";

export default function IVRPage() {
  const router = useRouter();

  /*
   * API URL
   *
   * Production:
   * NEXT_PUBLIC_API_URL=https://krishiflow-backend.onrender.com
   *
   * Local development:
   * http://localhost:5000
   */
  const API_URL =
    process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

  const [step, setStep] = useState<IVRStep>("guest");
  const [language, setLanguage] = useState<Language>("EN");

  const [guestName, setGuestName] = useState("");
  const [guestMobile, setGuestMobile] = useState("");

  const [input, setInput] = useState("");
  const [seconds, setSeconds] = useState(0);
  const [speaking, setSpeaking] = useState(false);

  const [bookingToken, setBookingToken] = useState("");
  const [confirmationCode, setConfirmationCode] = useState("");

  const [databaseStatus, setDatabaseStatus] =
    useState<DatabaseStatus>("idle");

  const [databaseMessage, setDatabaseMessage] =
    useState("");

  /*
   * IVR speech
   */
  const speechText = useMemo(() => {
    if (step === "calling") {
      return language === "HI"
        ? `नमस्ते ${guestName || "किसान"}। कृषिफ्लो आईवीआर में आपका स्वागत है।`
        : `Namaste ${guestName || "farmer"}. Welcome to Krishiflow IVR.`;
    }

    if (step === "language") {
      return language === "HI"
        ? "हिंदी के लिए 1 दबाएं और अंग्रेजी के लिए 2 दबाएं।"
        : "Press 1 for Hindi. Press 2 for English.";
    }

    if (step === "menu") {
      return language === "HI"
        ? "मंडी स्लॉट बुक करने के लिए 1 दबाएं। भुगतान की स्थिति के लिए 2 दबाएं। बुकिंग की स्थिति के लिए 3 दबाएं।"
        : "Press 1 for mandi slot booking. Press 2 for payment status. Press 3 for booking status.";
    }

    if (step === "booking") {
      return language === "HI"
        ? "गेहूं के लिए आजादपुर मंडी में सुबह 10 बजे से 11 बजे तक का स्लॉट उपलब्ध है। जारी रखने के लिए 1 दबाएं।"
        : "A Wheat procurement slot is available at Azadpur Mandi from 10 AM to 11 AM. Press 1 to continue.";
    }

    if (step === "confirm") {
      return language === "HI"
        ? "आपका स्लॉट आजादपुर मंडी में सुबह 10 बजे से 11 बजे तक है। बुकिंग की पुष्टि करने के लिए 1 दबाएं।"
        : "Your slot is at Azadpur Mandi from 10 AM to 11 AM. Press 1 to confirm your booking.";
    }

    if (step === "success") {
      return language === "HI"
        ? "आपका मंडी स्लॉट सफलतापूर्वक बुक हो गया है। आपको एसएमएस द्वारा पुष्टि भेजी जाएगी।"
        : "Your mandi slot has been successfully booked. A confirmation SMS will be sent to your mobile number.";
    }

    if (step === "payment") {
      return language === "HI"
        ? "आपका भुगतान सफलतापूर्वक पूरा हो चुका है।"
        : "Your payment has been completed successfully.";
    }

    if (step === "status") {
      return language === "HI"
        ? "आपकी बुकिंग स्वीकार कर ली गई है और मंडी में आपकी एंट्री निर्धारित है।"
        : "Your booking has been accepted and your mandi entry is scheduled.";
    }

    return "";
  }, [step, language, guestName]);

  /*
   * Call timer
   */
  useEffect(() => {
    if (
      step === "guest" ||
      step === "ended" ||
      step === "success"
    ) {
      return;
    }

    const timer = setInterval(() => {
      setSeconds((previous) => previous + 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [step]);

  /*
   * Browser voice
   */
  useEffect(() => {
    if (!speechText || typeof window === "undefined") {
      return;
    }

    if (!("speechSynthesis" in window)) {
      return;
    }

    window.speechSynthesis.cancel();

    const speech = new SpeechSynthesisUtterance(speechText);

    speech.lang = language === "HI" ? "hi-IN" : "en-IN";
    speech.rate = 0.9;
    speech.pitch = 1;

    speech.onstart = () => setSpeaking(true);
    speech.onend = () => setSpeaking(false);
    speech.onerror = () => setSpeaking(false);

    window.speechSynthesis.speak(speech);

    return () => {
      window.speechSynthesis.cancel();
    };
  }, [speechText, language]);

  function formatTime(totalSeconds: number) {
    const minutes = Math.floor(totalSeconds / 60);
    const secondsPart = totalSeconds % 60;

    return `${String(minutes).padStart(2, "0")}:${String(
      secondsPart
    ).padStart(2, "0")}`;
  }

  /*
   * Save guest to backend + Supabase
   */
  async function saveGuestToDatabase(
    name: string,
    mobile: string
  ) {
    try {
      setDatabaseStatus("saving");
      setDatabaseMessage("Saving your details...");

      /*
       * IMPORTANT:
       * Uses Vercel environment variable in production.
       * Falls back to localhost during local development.
       */
      const response = await fetch(
        `${API_URL}/api/ivr/guest`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            name,
            mobile,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(
          data.message || "Failed to save guest details"
        );
      }

      setDatabaseStatus("saved");
      setDatabaseMessage("Saved to Krishiflow database");

      /*
       * Save the real database guest ID.
       */
      if (data.guest?.id) {
        localStorage.setItem(
          "krishiflow_ivr_guest_id",
          String(data.guest.id)
        );
      }

      return true;
    } catch (error) {
      console.error(
        "IVR guest database error:",
        error
      );

      setDatabaseStatus("error");

      setDatabaseMessage(
        error instanceof Error
          ? error.message
          : "Database connection failed"
      );

      return false;
    }
  }

  /*
   * Start guest call
   */
  async function startGuestCall() {
    const cleanedName = guestName.trim();
    const cleanedMobile = guestMobile.replace(
      /\D/g,
      ""
    );

    if (!cleanedName) {
      alert("Please enter your name.");
      return;
    }

    if (!/^[6-9]\d{9}$/.test(cleanedMobile)) {
      alert(
        "Please enter a valid 10-digit Indian mobile number."
      );
      return;
    }

    setGuestName(cleanedName);
    setGuestMobile(cleanedMobile);

    /*
     * Save locally
     */
    const guestData = {
      name: cleanedName,
      mobile: cleanedMobile,
      source: "IVR",
      createdAt: new Date().toISOString(),
    };

    localStorage.setItem(
      "krishiflow_ivr_guest",
      JSON.stringify(guestData)
    );

    /*
     * Save to Supabase through backend
     */
    const saved = await saveGuestToDatabase(
      cleanedName,
      cleanedMobile
    );

    if (!saved) {
      alert(
        "Could not connect to the Krishiflow database. Please make sure the backend server is running."
      );
      return;
    }

    setSeconds(0);
    setStep("calling");
  }

  /*
   * Keypad
   */
  function pressKey(key: string) {
    if (key === "⌫") {
      setInput((previous) =>
        previous.slice(0, -1)
      );
      return;
    }

    setInput((previous) => previous + key);
  }

  /*
   * IVR menu selection
   */
  function handleMenuSelection(value: string) {
    /*
     * Language selection
     */
    if (step === "language") {
      if (value === "1") {
        setLanguage("HI");
        setStep("menu");
      }

      if (value === "2") {
        setLanguage("EN");
        setStep("menu");
      }

      return;
    }

    /*
     * Main menu
     */
    if (step === "menu") {
      if (value === "1") {
        setStep("booking");
      }

      if (value === "2") {
        setStep("payment");
      }

      if (value === "3") {
        setStep("status");
      }

      return;
    }

    /*
     * Booking
     */
    if (
      step === "booking" &&
      value === "1"
    ) {
      setStep("confirm");
      return;
    }

    /*
     * Confirmation
     */
    if (
      step === "confirm" &&
      value === "1"
    ) {
      createBooking();
    }
  }

  /*
   * Create booking
   *
   * IMPORTANT:
   * Booking is first saved to the real backend.
   * localStorage is updated only after Supabase confirms success.
   */
  async function createBooking() {
    try {
      setDatabaseStatus("saving");
      setDatabaseMessage(
        "Creating your mandi booking..."
      );

      const token = `KF-2026-${Math.floor(
        1000 + Math.random() * 9000
      )}`;

      const code = Math.floor(
        100000 + Math.random() * 900000
      ).toString();

      const today = new Date()
        .toISOString()
        .split("T")[0];

      /*
       * Get real IVR guest ID saved during registration.
       */
      const guestId =
        localStorage.getItem(
          "krishiflow_ivr_guest_id"
        );

      /*
       * Booking data sent to backend.
       */
      const bookingPayload = {
        guestId: guestId
          ? Number(guestId)
          : null,

        farmerName: guestName,
        mobile: guestMobile,
        farmerId: `IVR-${guestMobile.slice(-4)}`,

        crop: "Wheat",
        quantity: 50,
        unit: "Quintal",

        mandi: "Azadpur Mandi",
        center: "Azadpur Mandi",
        city: "Delhi",
        state: "Delhi",

        bookingDate: today,
        slot: "10:00 AM - 11:00 AM",
        slotId: "IVR-10AM",

        token,
        confirmationCode: code,

        source: "IVR",

        buyerStatus: "PENDING",
        governmentStatus: "PENDING",

        mandiPrice: 0,
        estimatedValue: 0,

        qrData: `KRISHIFLOW|${token}|${guestMobile}`,
      };

      /*
       * SEND BOOKING TO BACKEND
       *
       * IMPORTANT:
       * No localhost here.
       * Uses the deployed Render backend through API_URL.
       */
      const response = await fetch(
        `${API_URL}/api/ivr/booking`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(
            bookingPayload
          ),
        }
      );

      const data = await response.json();

      /*
       * Backend rejected booking.
       */
      if (
        !response.ok ||
        !data.success
      ) {
        throw new Error(
          data.message ||
            "Failed to create booking"
        );
      }

      /*
       * Backend successfully created booking.
       */
      const databaseBooking =
        data.booking;

      /*
       * Update UI token/code.
       */
      setBookingToken(token);
      setConfirmationCode(code);

      /*
       * Existing booking
       */
      const existingBooking =
        localStorage.getItem(
          "krishiflow_booking"
        );

      let previousBooking: Record<
        string,
        unknown
      > = {};

      if (existingBooking) {
        try {
          previousBooking =
            JSON.parse(existingBooking);
        } catch {
          previousBooking = {};
        }
      }

      /*
       * Create frontend booking object.
       */
      const updatedBooking = {
        ...previousBooking,

        /*
         * Real database ID
         */
        id: databaseBooking?.id
          ? String(databaseBooking.id)
          : `IVR-${Date.now()}`,

        databaseId:
          databaseBooking?.id
            ? String(databaseBooking.id)
            : "",

        /*
         * Guest details
         */
        farmerName: guestName,
        mobile: guestMobile,
        farmerId: `IVR-${guestMobile.slice(-4)}`,

        /*
         * Crop
         */
        crop: "Wheat",
        quantity: 50,
        unit: "Quintal",
        harvestDate: today,

        /*
         * Mandi
         */
        mandi: "Azadpur Mandi",
        center: "Azadpur Mandi",
        city: "Delhi",
        state: "Delhi",

        /*
         * Slot
         */
        date: today,
        slot: "10:00 AM - 11:00 AM",
        slotId: "IVR-10AM",

        /*
         * Token
         */
        token,
        confirmationCode: code,

        /*
         * Status
         */
        status: "PENDING",
        buyerStatus: "PENDING",
        governmentStatus: "PENDING",

        /*
         * Source
         */
        source: "IVR",

        /*
         * Buyer allocation
         */
        buyerName: "",
        buyerMobile: "",
        buyerRole: "",

        stallNumber: "",
        gateNumber: "",

        /*
         * Procurement
         */
        mandiPrice: 0,
        estimatedValue: 0,

        /*
         * QR
         */
        qrData: `KRISHIFLOW|${token}|${guestMobile}`,

        /*
         * Timestamp
         */
        createdAt:
          new Date().toISOString(),
      };

      /*
       * Save booking locally ONLY AFTER
       * successful backend response.
       */
      localStorage.setItem(
        "krishiflow_booking",
        JSON.stringify(updatedBooking)
      );

      /*
       * Save guest + booking locally.
       */
      localStorage.setItem(
        "krishiflow_ivr_guest",
        JSON.stringify({
          name: guestName,
          mobile: guestMobile,
          source: "IVR",
          bookingToken: token,
          databaseGuestId:
            guestId || "",
          databaseBookingId:
            databaseBooking?.id || "",
          createdAt:
            new Date().toISOString(),
        })
      );

      /*
       * Notify Buyer + Government Procurement
       */
      localStorage.setItem(
        "krishiflow_booking_notification",
        JSON.stringify({
          type: "BOOKING_CREATED",
          source: "IVR",
          recipients: [
            "BUYER",
            "GOVT_OFFICER",
          ],
          farmerName: guestName,
          mobile: guestMobile,
          bookingToken: token,
          databaseBookingId:
            databaseBooking?.id || "",
          createdAt:
            new Date().toISOString(),
        })
      );

      /*
       * Notify existing pages
       */
      window.dispatchEvent(
        new Event(
          "krishiflow-booking-updated"
        )
      );

      /*
       * Database success
       */
      setDatabaseStatus("saved");

      setDatabaseMessage(
        "Booking saved successfully to Krishiflow database"
      );

      /*
       * Show success screen.
       */
      setStep("success");
    } catch (error) {
      console.error(
        "IVR booking database error:",
        error
      );

      setDatabaseStatus("error");

      setDatabaseMessage(
        error instanceof Error
          ? error.message
          : "Database connection failed"
      );

      alert(
        error instanceof Error
          ? `Booking failed: ${error.message}`
          : "Booking failed. Please make sure the backend server is running."
      );
    }
  }

  /*
   * End call
   */
  function endCall() {
    if (
      typeof window !== "undefined"
    ) {
      window.speechSynthesis?.cancel();
    }

    setSpeaking(false);
    setStep("ended");
  }

  /*
   * Restart
   */
  function startCallAgain() {
    if (
      typeof window !== "undefined"
    ) {
      window.speechSynthesis?.cancel();
    }

    setSeconds(0);
    setInput("");
    setBookingToken("");
    setConfirmationCode("");
    setDatabaseStatus("idle");
    setDatabaseMessage("");
    setStep("guest");
  }

  const keypad = [
    "1",
    "2",
    "3",
    "4",
    "5",
    "6",
    "7",
    "8",
    "9",
    "*",
    "0",
    "#",
  ];

  return (
    <main className="min-h-screen bg-[#f3f7f4] text-[#0f172a]">
      <div className="mx-auto flex min-h-screen max-w-7xl flex-col px-4 py-5 sm:px-6 lg:px-8">
        {/* HEADER */}
        <header className="mb-5 flex items-center justify-between">
          <button
            onClick={() => router.back()}
            className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold shadow-sm transition hover:bg-slate-50"
          >
            <ArrowLeft size={17} />
            Back
          </button>

          <div className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-600 text-white shadow-lg">
              <PhoneCall size={20} />
            </div>

            <div>
              <p className="text-sm font-black tracking-tight">
                KRISHIFLOW
              </p>

              <p className="text-[10px] font-bold uppercase tracking-widest text-emerald-600">
                Offline IVR
              </p>
            </div>
          </div>

          <div className="hidden rounded-xl border border-emerald-100 bg-emerald-50 px-4 py-2 text-xs font-bold text-emerald-700 sm:block">
            Demo Mode
          </div>
        </header>

        <div className="grid flex-1 gap-5 lg:grid-cols-[1fr_390px]">
          {/* MAIN */}
          <section className="overflow-hidden rounded-[28px] border border-slate-200 bg-white shadow-xl">
            {/* DARK HEADER */}
            <div className="bg-[#0f172a] px-6 py-8 text-white sm:px-10">
              <div className="flex items-start justify-between">
                <div>
                  <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-emerald-400">
                    Farmer Voice Access
                  </p>

                  <h1 className="text-2xl font-black sm:text-4xl">
                    Krishiflow IVR
                  </h1>

                  <p className="mt-2 max-w-xl text-sm leading-6 text-slate-300">
                    Book mandi procurement slots
                    through a simple voice-first
                    interface designed for basic
                    phone access.
                  </p>
                </div>

                <div className="hidden rounded-2xl border border-white/10 bg-white/5 p-4 sm:block">
                  <Phone
                    size={24}
                    className="text-emerald-400"
                  />
                </div>
              </div>
            </div>

            <div className="p-5 sm:p-8">
              {/* CALL STATUS */}
              {step !== "guest" && (
                <div className="rounded-3xl bg-slate-950 p-6 text-white shadow-inner">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs font-bold uppercase tracking-widest text-emerald-400">
                        {step === "ended"
                          ? "Call Ended"
                          : "Krishiflow IVR"}
                      </p>

                      <p className="mt-1 text-lg font-black">
                        {step === "ended"
                          ? "Thank you for using Krishiflow"
                          : "1800-KRISHI"}
                      </p>
                    </div>

                    {step !== "ended" && (
                      <div className="flex items-center gap-2 rounded-full bg-white/10 px-3 py-2 text-xs font-bold">
                        <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
                        {formatTime(seconds)}
                      </div>
                    )}
                  </div>

                  {step !== "ended" && (
                    <>
                      {/* WAVEFORM */}
                      <div className="mt-7 flex items-center justify-center gap-1">
                        {Array.from({
                          length: 22,
                        }).map(
                          (_, index) => (
                            <span
                              key={index}
                              className="w-1 rounded-full bg-emerald-400/70"
                              style={{
                                height: `${
                                  speaking
                                    ? 8 +
                                      ((index * 17) %
                                        30)
                                    : 5 +
                                      ((index * 7) %
                                        10)
                                }px`,
                              }}
                            />
                          )
                        )}
                      </div>

                      {/* SPEECH */}
                      <div className="mt-7 flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-4">
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-400">
                          <Volume2 size={20} />
                        </div>

                        <p className="text-sm leading-6 text-slate-200">
                          {speechText}
                        </p>
                      </div>
                    </>
                  )}
                </div>
              )}

              {/* GUEST REGISTRATION */}
              {step === "guest" && (
                <div className="py-7">
                  <div className="mx-auto max-w-xl text-center">
                    <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                      <PhoneCall size={34} />
                    </div>

                    <p className="mt-6 text-xs font-black uppercase tracking-[0.18em] text-emerald-600">
                      Guest Voice Booking
                    </p>

                    <h2 className="mt-2 text-3xl font-black text-slate-950">
                      Start your Krishiflow
                      call
                    </h2>

                    <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-slate-500">
                      Enter your name and mobile
                      number. No Krishiflow account
                      is required for this demo.
                    </p>
                  </div>

                  <div className="mx-auto mt-8 max-w-lg space-y-5">
                    {/* NAME */}
                    <div>
                      <label className="mb-2 block text-sm font-black text-slate-700">
                        Your Name
                      </label>

                      <input
                        type="text"
                        value={guestName}
                        onChange={(event) =>
                          setGuestName(
                            event.target.value
                          )
                        }
                        placeholder="Enter your full name"
                        className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-5 py-4 text-base font-semibold outline-none transition placeholder:text-slate-400 focus:border-emerald-500 focus:bg-white focus:ring-4 focus:ring-emerald-500/10"
                      />
                    </div>

                    {/* MOBILE */}
                    <div>
                      <label className="mb-2 block text-sm font-black text-slate-700">
                        Mobile Number
                      </label>

                      <div className="flex overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 focus-within:border-emerald-500 focus-within:bg-white focus-within:ring-4 focus-within:ring-emerald-500/10">
                        <div className="flex items-center border-r border-slate-200 px-4 text-sm font-black text-slate-600">
                          +91
                        </div>

                        <input
                          type="tel"
                          inputMode="numeric"
                          maxLength={10}
                          value={guestMobile}
                          onChange={(event) =>
                            setGuestMobile(
                              event.target.value
                                .replace(
                                  /\D/g,
                                  ""
                                )
                                .slice(
                                  0,
                                  10
                                )
                            )
                          }
                          placeholder="10-digit mobile number"
                          className="min-w-0 flex-1 bg-transparent px-4 py-4 text-base font-semibold outline-none placeholder:text-slate-400"
                        />
                      </div>
                    </div>

                    {/* DATABASE STATUS */}
                    {databaseStatus !==
                      "idle" && (
                      <div
                        className={`flex items-center gap-3 rounded-2xl border p-4 ${
                          databaseStatus ===
                          "saved"
                            ? "border-emerald-200 bg-emerald-50"
                            : databaseStatus ===
                              "saving"
                            ? "border-blue-200 bg-blue-50"
                            : "border-red-200 bg-red-50"
                        }`}
                      >
                        {databaseStatus ===
                          "saving" && (
                          <Loader2
                            size={20}
                            className="animate-spin text-blue-600"
                          />
                        )}

                        {databaseStatus ===
                          "saved" && (
                          <Database
                            size={20}
                            className="text-emerald-600"
                          />
                        )}

                        {databaseStatus ===
                          "error" && (
                          <AlertCircle
                            size={20}
                            className="text-red-600"
                          />
                        )}

                        <div>
                          <p
                            className={`text-sm font-black ${
                              databaseStatus ===
                              "saved"
                                ? "text-emerald-800"
                                : databaseStatus ===
                                  "saving"
                                ? "text-blue-800"
                                : "text-red-800"
                            }`}
                          >
                            {databaseStatus ===
                            "saving"
                              ? "Connecting to database"
                              : databaseStatus ===
                                "saved"
                              ? "Database Connected"
                              : "Database Error"}
                          </p>

                          <p
                            className={`mt-0.5 text-xs ${
                              databaseStatus ===
                              "saved"
                                ? "text-emerald-700"
                                : databaseStatus ===
                                  "saving"
                                ? "text-blue-700"
                                : "text-red-700"
                            }`}
                          >
                            {databaseMessage}
                          </p>
                        </div>
                      </div>
                    )}

                    {/* START */}
                    <button
                      onClick={
                        startGuestCall
                      }
                      disabled={
                        databaseStatus ===
                        "saving"
                      }
                      className="flex w-full items-center justify-center gap-3 rounded-2xl bg-emerald-600 py-4 font-black text-white shadow-xl shadow-emerald-600/20 transition hover:-translate-y-0.5 hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      {databaseStatus ===
                      "saving" ? (
                        <>
                          <Loader2
                            size={21}
                            className="animate-spin"
                          />
                          Saving Details...
                        </>
                      ) : (
                        <>
                          <PhoneCall
                            size={21}
                          />
                          Start IVR Call
                        </>
                      )}
                    </button>

                    <div className="flex items-center justify-center gap-2 text-xs text-slate-400">
                      <ShieldCheck
                        size={15}
                      />
                      Your details are securely
                      sent through the Krishiflow
                      backend
                    </div>
                  </div>
                </div>
              )}

              {/* CALLING */}
              {step === "calling" && (
                <div className="py-12 text-center">
                  <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                    <PhoneCall
                      size={34}
                      className="animate-pulse"
                    />
                  </div>

                  <h2 className="mt-6 text-2xl font-black">
                    Krishiflow is calling
                  </h2>

                  <p className="mt-2 text-sm text-slate-500">
                    Calling +91{" "}
                    {guestMobile}
                  </p>

                  <div className="mx-auto mt-4 max-w-sm rounded-2xl bg-slate-50 p-4">
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                      Guest
                    </p>

                    <p className="mt-1 font-black text-slate-900">
                      {guestName}
                    </p>
                  </div>

                  <div className="mx-auto mt-4 flex max-w-sm items-center justify-center gap-2 text-xs font-bold text-emerald-600">
                    <Database
                      size={15}
                    />
                    Guest registered successfully
                  </div>

                  <button
                    onClick={() =>
                      setStep(
                        "language"
                      )
                    }
                    className="mt-7 rounded-2xl bg-emerald-600 px-8 py-4 font-black text-white shadow-lg shadow-emerald-600/20 transition hover:bg-emerald-700"
                  >
                    Answer Call
                  </button>
                </div>
              )}

              {/* LANGUAGE */}
              {step === "language" && (
                <div className="py-8">
                  <div className="mb-6 text-center">
                    <p className="text-xs font-bold uppercase tracking-widest text-emerald-600">
                      Language Selection
                    </p>

                    <h2 className="mt-2 text-2xl font-black">
                      Select Language
                    </h2>
                  </div>

                  <div className="grid gap-3 sm:grid-cols-2">
                    <button
                      onClick={() =>
                        handleMenuSelection(
                          "1"
                        )
                      }
                      className="rounded-2xl border-2 border-slate-200 bg-white p-5 text-left transition hover:border-emerald-500 hover:bg-emerald-50"
                    >
                      <p className="text-lg font-black">
                        1 — हिंदी
                      </p>

                      <p className="mt-1 text-sm text-slate-500">
                        Hindi language
                      </p>
                    </button>

                    <button
                      onClick={() =>
                        handleMenuSelection(
                          "2"
                        )
                      }
                      className="rounded-2xl border-2 border-slate-200 bg-white p-5 text-left transition hover:border-emerald-500 hover:bg-emerald-50"
                    >
                      <p className="text-lg font-black">
                        2 — English
                      </p>

                      <p className="mt-1 text-sm text-slate-500">
                        English language
                      </p>
                    </button>
                  </div>
                </div>
              )}

              {/* MENU */}
              {step === "menu" && (
                <div className="py-8">
                  <div className="mb-6 text-center">
                    <p className="text-xs font-bold uppercase tracking-widest text-emerald-600">
                      Main Menu
                    </p>

                    <h2 className="mt-2 text-2xl font-black">
                      What do you want to do?
                    </h2>
                  </div>

                  <div className="grid gap-3">
                    <button
                      onClick={() =>
                        handleMenuSelection(
                          "1"
                        )
                      }
                      className="flex items-center gap-4 rounded-2xl border border-slate-200 p-5 text-left transition hover:border-emerald-500 hover:bg-emerald-50"
                    >
                      <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-100 font-black text-emerald-700">
                        1
                      </span>

                      <div>
                        <p className="font-black">
                          Book Mandi Slot
                        </p>

                        <p className="text-sm text-slate-500">
                          Schedule crop
                          procurement
                        </p>
                      </div>
                    </button>

                    <button
                      onClick={() =>
                        handleMenuSelection(
                          "2"
                        )
                      }
                      className="flex items-center gap-4 rounded-2xl border border-slate-200 p-5 text-left transition hover:border-emerald-500 hover:bg-emerald-50"
                    >
                      <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-100 font-black text-amber-700">
                        2
                      </span>

                      <div>
                        <p className="font-black">
                          Payment Status
                        </p>

                        <p className="text-sm text-slate-500">
                          Check DBT
                          payment status
                        </p>
                      </div>
                    </button>

                    <button
                      onClick={() =>
                        handleMenuSelection(
                          "3"
                        )
                      }
                      className="flex items-center gap-4 rounded-2xl border border-slate-200 p-5 text-left transition hover:border-emerald-500 hover:bg-emerald-50"
                    >
                      <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-100 font-black text-blue-700">
                        3
                      </span>

                      <div>
                        <p className="font-black">
                          Booking Status
                        </p>

                        <p className="text-sm text-slate-500">
                          Check your mandi
                          booking
                        </p>
                      </div>
                    </button>
                  </div>
                </div>
              )}

              {/* BOOKING */}
              {step === "booking" && (
                <div className="py-8">
                  <div className="rounded-3xl border border-emerald-100 bg-emerald-50 p-6">
                    <div className="flex items-start gap-4">
                      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-600 text-white">
                        <ShieldCheck
                          size={23}
                        />
                      </div>

                      <div>
                        <p className="text-xs font-bold uppercase tracking-widest text-emerald-700">
                          Guest Verified
                        </p>

                        <h2 className="mt-1 text-xl font-black">
                          Slot Available
                        </h2>

                        <p className="mt-1 text-sm text-slate-600">
                          {guestName} • +91{" "}
                          {guestMobile}
                        </p>
                      </div>
                    </div>

                    <div className="mt-6 grid gap-3 sm:grid-cols-3">
                      <Info
                        title="Crop"
                        value="Wheat"
                      />

                      <Info
                        title="Mandi"
                        value="Azadpur"
                      />

                      <Info
                        title="Slot"
                        value="10–11 AM"
                      />
                    </div>
                  </div>

                  <button
                    onClick={() =>
                      handleMenuSelection(
                        "1"
                      )
                    }
                    className="mt-5 w-full rounded-2xl bg-emerald-600 py-4 font-black text-white shadow-lg transition hover:bg-emerald-700"
                  >
                    Press 1 — Continue
                  </button>
                </div>
              )}

              {/* CONFIRM */}
              {step === "confirm" && (
                <div className="py-8">
                  <div className="mx-auto max-w-lg rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
                    <div className="text-center">
                      <p className="text-xs font-bold uppercase tracking-widest text-emerald-600">
                        Booking Confirmation
                      </p>

                      <h2 className="mt-2 text-2xl font-black">
                        Confirm Mandi Slot
                      </h2>
                    </div>

                    <div className="mt-6 space-y-3">
                      <Info
                        title="Farmer"
                        value={guestName}
                      />

                      <Info
                        title="Mobile"
                        value={`+91 ${guestMobile}`}
                      />

                      <Info
                        title="Crop"
                        value="Wheat"
                      />

                      <Info
                        title="Quantity"
                        value="50 Quintal"
                      />

                      <Info
                        title="Mandi"
                        value="Azadpur Mandi"
                      />

                      <Info
                        title="Arrival Window"
                        value="10 AM – 11 AM"
                      />
                    </div>

                    <button
                      onClick={() =>
                        handleMenuSelection(
                          "1"
                        )
                      }
                      disabled={
                        databaseStatus ===
                        "saving"
                      }
                      className="mt-6 flex w-full items-center justify-center gap-2 rounded-2xl bg-emerald-600 py-4 font-black text-white shadow-lg transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      {databaseStatus ===
                      "saving" ? (
                        <>
                          <Loader2
                            size={20}
                            className="animate-spin"
                          />
                          Saving Booking...
                        </>
                      ) : (
                        <>
                          <CheckCircle2
                            size={20}
                          />
                          Press 1 — Confirm
                          Booking
                        </>
                      )}
                    </button>

                    {databaseStatus ===
                      "error" && (
                      <div className="mt-4 flex items-start gap-3 rounded-2xl border border-red-200 bg-red-50 p-4 text-left">
                        <AlertCircle
                          size={19}
                          className="mt-0.5 shrink-0 text-red-600"
                        />

                        <div>
                          <p className="text-sm font-black text-red-800">
                            Booking failed
                          </p>

                          <p className="mt-1 text-xs text-red-700">
                            {
                              databaseMessage
                            }
                          </p>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* SUCCESS */}
              {step === "success" && (
                <div className="py-10 text-center">
                  <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                    <CheckCircle2
                      size={42}
                    />
                  </div>

                  <p className="mt-6 text-xs font-bold uppercase tracking-widest text-emerald-600">
                    Booking Confirmed
                  </p>

                  <h2 className="mt-2 text-3xl font-black">
                    Slot Successfully Booked
                  </h2>

                  <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-slate-500">
                    Your booking has been added
                    to Krishiflow. The mandi buyer
                    and government procurement
                    officer can now process it.
                  </p>

                  {/* TOKEN */}
                  <div className="mx-auto mt-7 max-w-sm rounded-3xl bg-slate-950 p-6 text-white">
                    <p className="text-xs font-bold uppercase tracking-widest text-emerald-400">
                      Digital Entry Token
                    </p>

                    <p className="mt-2 text-3xl font-black tracking-wider">
                      {bookingToken}
                    </p>

                    <div className="mt-4 rounded-xl bg-white/10 p-3">
                      <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                        Confirmation Code
                      </p>

                      <p className="mt-1 text-xl font-black tracking-[0.25em]">
                        {confirmationCode}
                      </p>
                    </div>

                    <p className="mt-4 text-xs text-slate-400">
                      SMS confirmation simulated
                      for +91 {guestMobile}
                    </p>
                  </div>

                  <div className="mx-auto mt-5 max-w-sm rounded-2xl border border-emerald-100 bg-emerald-50 p-4 text-left">
                    <p className="text-xs font-black uppercase tracking-wider text-emerald-700">
                      Booking Details
                    </p>

                    <p className="mt-2 text-sm font-bold text-slate-800">
                      {guestName}
                    </p>

                    <p className="text-xs text-slate-500">
                      +91 {guestMobile}
                    </p>

                    <p className="mt-3 text-xs text-slate-500">
                      Wheat • Azadpur Mandi • 10
                      AM – 11 AM
                    </p>
                  </div>

                  <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
                    <button
                      onClick={() =>
                        router.push(
                          "/farmer/ticket"
                        )
                      }
                      className="rounded-2xl bg-emerald-600 px-7 py-4 font-black text-white shadow-lg transition hover:bg-emerald-700"
                    >
                      View Farmer Ticket
                    </button>

                    <button
                      onClick={() =>
                        setStep("ended")
                      }
                      className="rounded-2xl border border-slate-200 bg-white px-7 py-4 font-black text-slate-700 transition hover:bg-slate-50"
                    >
                      End Call
                    </button>
                  </div>
                </div>
              )}

              {/* PAYMENT */}
              {step === "payment" && (
                <SimpleResult
                  icon="₹"
                  title="Payment Status"
                  description={speechText}
                  buttonText="Back to Main Menu"
                  onClick={() =>
                    setStep("menu")
                  }
                />
              )}

              {/* STATUS */}
              {step === "status" && (
                <SimpleResult
                  icon="✓"
                  title="Booking Status"
                  description={speechText}
                  buttonText="Back to Main Menu"
                  onClick={() =>
                    setStep("menu")
                  }
                />
              )}

              {/* ENDED */}
              {step === "ended" && (
                <div className="py-12 text-center">
                  <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-slate-100 text-slate-500">
                    <PhoneOff size={32} />
                  </div>

                  <h2 className="mt-6 text-2xl font-black">
                    Call Ended
                  </h2>

                  <p className="mt-2 text-sm text-slate-500">
                    Thank you for using Krishiflow.
                  </p>

                  <button
                    onClick={
                      startCallAgain
                    }
                    className="mt-6 rounded-2xl bg-emerald-600 px-7 py-4 font-black text-white"
                  >
                    Call Again
                  </button>
                </div>
              )}
            </div>
          </section>

          {/* SIDE PANEL */}
          <aside className="rounded-[28px] border border-slate-200 bg-white p-5 shadow-lg sm:p-6">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-emerald-600">
              Guest IVR Flow
            </p>

            <h2 className="mt-2 text-xl font-black">
              Voice-first access
            </h2>

            <p className="mt-2 text-sm leading-6 text-slate-500">
              A farmer can start the prototype
              without having a Krishiflow account.
            </p>

            <div className="mt-6 space-y-3">
              <FlowItem
                number="1"
                text="Enter name & mobile"
                active={
                  step === "guest"
                }
              />

              <FlowItem
                number="2"
                text="Save guest to database"
                active={
                  databaseStatus ===
                    "saving" ||
                  databaseStatus ===
                    "saved"
                }
              />

              <FlowItem
                number="3"
                text="Select language"
                active={
                  step === "language"
                }
              />

              <FlowItem
                number="4"
                text="Press 1 for slot booking"
                active={
                  step === "menu" ||
                  step === "booking"
                }
              />

              <FlowItem
                number="5"
                text="Review available slot"
                active={
                  step === "confirm"
                }
              />

              <FlowItem
                number="6"
                text="Confirm booking"
                active={
                  step === "success"
                }
              />

              <FlowItem
                number="7"
                text="Receive digital token"
              />

              <FlowItem
                number="8"
                text="SMS confirmation"
              />
            </div>

            <div className="mt-6 rounded-2xl bg-amber-50 p-4">
              <p className="text-xs font-black uppercase tracking-wider text-amber-700">
                Demo Notice
              </p>

              <p className="mt-1 text-xs leading-5 text-amber-800">
                This is a browser-based IVR
                simulation. It does not place a
                real telephone call or process real
                payments.
              </p>
            </div>

            {step !== "guest" &&
              step !== "ended" &&
              step !== "success" && (
                <button
                  onClick={endCall}
                  className="mt-5 flex w-full items-center justify-center gap-2 rounded-2xl border border-red-200 bg-red-50 py-3.5 text-sm font-black text-red-600 transition hover:bg-red-100"
                >
                  <PhoneOff size={17} />
                  End Call
                </button>
              )}
          </aside>
        </div>
      </div>
    </main>
  );
}

/* ---------------- KEYPAD ---------------- */

function Keypad({
  keys,
  onPress,
}: {
  keys: string[];
  onPress: (key: string) => void;
}) {
  return (
    <div className="grid grid-cols-3 gap-3">
      {keys.map((key) => (
        <button
          key={key}
          onClick={() => onPress(key)}
          className="flex h-14 items-center justify-center rounded-2xl border border-slate-200 bg-white text-lg font-black shadow-sm transition hover:border-emerald-500 hover:bg-emerald-50 active:scale-95"
        >
          {key}
        </button>
      ))}

      <button
        onClick={() => onPress("⌫")}
        className="col-span-3 flex h-12 items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-slate-50 text-sm font-black text-slate-600 transition hover:bg-slate-100"
      >
        <Delete size={18} />
        Delete
      </button>
    </div>
  );
}

/* ---------------- INFO ---------------- */

function Info({
  title,
  value,
}: {
  title: string;
  value: string;
}) {
  return (
    <div className="rounded-2xl border border-slate-100 bg-slate-50 p-4">
      <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
        {title}
      </p>

      <p className="mt-1 font-black text-slate-900">
        {value}
      </p>
    </div>
  );
}

/* ---------------- FLOW ITEM ---------------- */

function FlowItem({
  number,
  text,
  active = false,
}: {
  number: string;
  text: string;
  active?: boolean;
}) {
  return (
    <div className="flex items-center gap-3 rounded-2xl border border-slate-100 bg-slate-50 p-3">
      <div
        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-sm font-black ${
          active
            ? "bg-emerald-600 text-white"
            : "bg-white text-slate-500"
        }`}
      >
        {number}
      </div>

      <p className="text-sm font-bold text-slate-700">
        {text}
      </p>
    </div>
  );
}

/* ---------------- SIMPLE RESULT ---------------- */

function SimpleResult({
  icon,
  title,
  description,
  buttonText,
  onClick,
}: {
  icon: string;
  title: string;
  description: string;
  buttonText: string;
  onClick: () => void;
}) {
  return (
    <div className="py-12 text-center">
      <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-emerald-100 text-2xl font-black text-emerald-600">
        {icon}
      </div>

      <h2 className="mt-6 text-2xl font-black">
        {title}
      </h2>

      <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-slate-500">
        {description}
      </p>

      <button
        onClick={onClick}
        className="mt-6 rounded-2xl bg-emerald-600 px-7 py-4 font-black text-white shadow-lg transition hover:bg-emerald-700"
      >
        {buttonText}
      </button>
    </div>
  );
}