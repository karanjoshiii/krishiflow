"use client";

import Link from "next/link";
import {
  FormEvent,
  ReactNode,
  useState,
} from "react";

import {
  ArrowLeft,
  ArrowRight,
  Check,
  Eye,
  EyeOff,
  Landmark,
  LockKeyhole,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  Sprout,
  UserRound,
  Users,
  BadgeCheck,
  Building2,
  RotateCcw,
} from "lucide-react";

const API_URL =
  process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, "") ||
  "https://krishiflow-backend.onrender.com";

type Role =
  | "FARMER"
  | "BUYER"
  | "GOVT_OFFICER";

type RegistrationStep =
  | "DETAILS"
  | "OTP";

export default function RegisterPage() {
  const [role, setRole] =
    useState<Role>("FARMER");

  const [step, setStep] =
    useState<RegistrationStep>("DETAILS");

  // =========================================================
  // BASIC DETAILS
  // =========================================================

  const [name, setName] =
    useState("");

  const [mobile, setMobile] =
    useState("");

  const [email, setEmail] =
    useState("");

  // =========================================================
  // FARMER DETAILS
  // =========================================================

  const [state, setState] =
    useState("");

  const [district, setDistrict] =
    useState("");

  const [village, setVillage] =
    useState("");

  const [farmerId, setFarmerId] =
    useState("");

  // =========================================================
  // BUYER DETAILS
  // =========================================================

  const [mandiName, setMandiName] =
    useState("");

  const [mandiLocation, setMandiLocation] =
    useState("");

  const [employeeId, setEmployeeId] =
    useState("");

  // =========================================================
  // GOVERNMENT DETAILS
  // =========================================================

  const [department, setDepartment] =
    useState("");

  const [designation, setDesignation] =
    useState("");

  // =========================================================
  // PASSWORD
  // =========================================================

  const [password, setPassword] =
    useState("");

  const [confirmPassword, setConfirmPassword] =
    useState("");

  // =========================================================
  // OTP
  // =========================================================

  const [otp, setOtp] =
    useState("");

  const [registrationId, setRegistrationId] =
    useState("");

  // Development/demo only
  const [developmentOtp, setDevelopmentOtp] =
    useState("");

  // =========================================================
  // UI STATE
  // =========================================================

  const [showPassword, setShowPassword] =
    useState(false);

  const [showConfirmPassword, setShowConfirmPassword] =
    useState(false);

  const [loading, setLoading] =
    useState(false);

  const [resending, setResending] =
    useState(false);

  const [error, setError] =
    useState("");

  const [success, setSuccess] =
    useState("");

  // =========================================================
  // OTP POPUP STATE
  // =========================================================

  const [showOtpPopup, setShowOtpPopup] =
    useState(false);

  // =========================================================
  // CHANGE ROLE
  // =========================================================

  function changeRole(newRole: Role) {
    setRole(newRole);
    setError("");
    setSuccess("");
  }

  // =========================================================
  // VALIDATE DETAILS
  // =========================================================

  function validateDetails() {
    if (!name.trim()) {
      return "Please enter your full name.";
    }

    if (!/^[6-9]\d{9}$/.test(mobile)) {
      return "Please enter a valid 10-digit Indian mobile number.";
    }

    if (
      email.trim() &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
        email.trim()
      )
    ) {
      return "Please enter a valid email address.";
    }

    if (password.length < 6) {
      return "Password must contain at least 6 characters.";
    }

    if (password !== confirmPassword) {
      return "Passwords do not match.";
    }

    // =======================================================
    // FARMER
    // =======================================================

    if (role === "FARMER") {
      if (!state.trim()) {
        return "Please enter your state.";
      }

      if (!district.trim()) {
        return "Please enter your district.";
      }

      if (!village.trim()) {
        return "Please enter your village.";
      }

      if (!farmerId.trim()) {
        return "Please enter your Farmer ID.";
      }
    }

    // =======================================================
    // BUYER
    // =======================================================

    if (role === "BUYER") {
      if (!mandiName.trim()) {
        return "Please enter the mandi name.";
      }

      if (!mandiLocation.trim()) {
        return "Please enter the mandi location.";
      }

      if (!employeeId.trim()) {
        return "Please enter your Employee / Officer ID.";
      }
    }

    // =======================================================
    // GOVERNMENT OFFICER
    // =======================================================

    if (role === "GOVT_OFFICER") {
      if (!department.trim()) {
        return "Please enter your department.";
      }

      if (!designation.trim()) {
        return "Please enter your designation.";
      }

      if (!employeeId.trim()) {
        return "Please enter your Employee / Officer ID.";
      }
    }

    return "";
  }

  // =========================================================
  // START REGISTRATION
  // =========================================================

  async function handleRegister(
    event: FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    setError("");
    setSuccess("");

    const validationError =
      validateDetails();

    if (validationError) {
      setError(validationError);
      return;
    }

    try {
      setLoading(true);

      const response = await fetch(
        `${API_URL}/api/auth/register`,
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json",
          },

          body: JSON.stringify({
            name: name.trim(),

            mobile: mobile.trim(),

            email:
              email.trim() || null,

            password,

            role,

            // =================================================
            // FARMER DETAILS
            // =================================================

            state:
              role === "FARMER"
                ? state.trim()
                : undefined,

            district:
              role === "FARMER"
                ? district.trim()
                : undefined,

            village:
              role === "FARMER"
                ? village.trim()
                : undefined,

            farmerId:
              role === "FARMER"
                ? farmerId.trim()
                : undefined,

            // =================================================
            // BUYER DETAILS
            // =================================================

            mandiName:
              role === "BUYER"
                ? mandiName.trim()
                : undefined,

            mandiLocation:
              role === "BUYER"
                ? mandiLocation.trim()
                : undefined,

            // =================================================
            // OFFICIAL ID
            // =================================================

            employeeId:
              role === "BUYER" ||
              role === "GOVT_OFFICER"
                ? employeeId.trim()
                : undefined,

            // =================================================
            // GOVERNMENT DETAILS
            // =================================================

            department:
              role === "GOVT_OFFICER"
                ? department.trim()
                : undefined,

            designation:
              role === "GOVT_OFFICER"
                ? designation.trim()
                : undefined,
          }),
        }
      );

      const contentType =
        response.headers.get(
          "content-type"
        ) || "";

      let data: any = {};

      if (
        contentType.includes(
          "application/json"
        )
      ) {
        data = await response.json();
      } else {
        const text =
          await response.text();

        data = {
          message:
            text ||
            "Unexpected server response.",
        };
      }

      if (!response.ok) {
        throw new Error(
          data?.message ||
            data?.error ||
            `Registration failed with status ${response.status}.`
        );
      }

      // =======================================================
      // SAVE REGISTRATION SESSION
      // =======================================================

      if (!data.registrationId) {
        throw new Error(
          "Registration session was not created by the server."
        );
      }

      setRegistrationId(
        String(data.registrationId)
      );

      // =======================================================
      // DEVELOPMENT OTP
      // =======================================================

      if (data.developmentOtp) {
        setDevelopmentOtp(
          String(data.developmentOtp)
        );

        // OPEN OTP POPUP
        setShowOtpPopup(true);
      } else {
        setDevelopmentOtp("");
        setShowOtpPopup(false);
      }

      // =======================================================
      // OPEN OTP SCREEN
      // =======================================================

      setOtp("");

      setStep("OTP");

      setSuccess(
        `A verification OTP has been sent to +91 ${mobile}.`
      );
    } catch (error) {
      console.error(
        "Krishiflow registration error:",
        error
      );

      if (
        error instanceof TypeError
      ) {
        setError(
          "Unable to connect to Krishiflow server. Please check your internet connection."
        );
      } else if (
        error instanceof Error
      ) {
        setError(error.message);
      } else {
        setError(
          "Something went wrong while starting registration."
        );
      }
    } finally {
      setLoading(false);
    }
  }

  // =========================================================
  // VERIFY OTP
  // =========================================================

  async function handleVerifyOTP(
    event: FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    setError("");
    setSuccess("");

    if (!registrationId) {
      setError(
        "Registration session is missing. Please start registration again."
      );

      return;
    }

    if (!/^\d{6}$/.test(otp)) {
      setError(
        "Please enter the 6-digit OTP."
      );

      return;
    }

    try {
      setLoading(true);

      const response = await fetch(
        `${API_URL}/api/auth/verify-registration`,
        {
          method: "POST",

          headers: {
            "Content-Type":
              "application/json",
          },

          body: JSON.stringify({
            registrationId,
            otp,
          }),
        }
      );

      const contentType =
        response.headers.get(
          "content-type"
        ) || "";

      let data: any = {};

      if (
        contentType.includes(
          "application/json"
        )
      ) {
        data = await response.json();
      } else {
        const text =
          await response.text();

        data = {
          message:
            text ||
            "Unexpected server response.",
        };
      }

      if (!response.ok) {
        throw new Error(
          data?.message ||
            "OTP verification failed."
        );
      }

      // =====================================================
      // SUCCESS
      // =====================================================

      setShowOtpPopup(false);

      setSuccess(
        "Mobile number verified! Your Krishiflow account has been created."
      );

      setOtp("");
      setPassword("");
      setConfirmPassword("");

      setTimeout(() => {
        window.location.href =
          "/login";
      }, 1800);

    } catch (error) {
      console.error(
        "OTP verification error:",
        error
      );

      if (
        error instanceof TypeError
      ) {
        setError(
          "Unable to connect to Krishiflow server."
        );
      } else if (
        error instanceof Error
      ) {
        setError(error.message);
      } else {
        setError(
          "Unable to verify OTP. Please try again."
        );
      }
    } finally {
      setLoading(false);
    }
  }

  // =========================================================
  // RESEND OTP
  // =========================================================

  async function handleResendOTP() {
    if (!registrationId) {
      setError(
        "Registration session is missing."
      );

      return;
    }

    setError("");
    setSuccess("");

    try {
      setResending(true);

      const response = await fetch(
        `${API_URL}/api/auth/resend-registration-otp`,
        {
          method: "POST",

          headers: {
            "Content-Type":
              "application/json",
          },

          body: JSON.stringify({
            registrationId,
          }),
        }
      );

      const contentType =
        response.headers.get(
          "content-type"
        ) || "";

      let data: any = {};

      if (
        contentType.includes(
          "application/json"
        )
      ) {
        data = await response.json();
      } else {
        const text =
          await response.text();

        data = {
          message:
            text ||
            "Unexpected server response.",
        };
      }

      if (!response.ok) {
        throw new Error(
          data?.message ||
            "Unable to resend OTP."
        );
      }

      // =====================================================
      // NEW DEVELOPMENT OTP
      // =====================================================

      if (data.developmentOtp) {
        setDevelopmentOtp(
          String(data.developmentOtp)
        );

        // SHOW POPUP AGAIN
        setShowOtpPopup(true);
      }

      setOtp("");

      setSuccess(
        "A new OTP has been generated and sent to your mobile."
      );

    } catch (error) {
      console.error(
        "Resend OTP error:",
        error
      );

      setError(
        error instanceof Error
          ? error.message
          : "Unable to resend OTP."
      );

    } finally {
      setResending(false);
    }
  }

  // =========================================================
  // BACK TO DETAILS
  // =========================================================

  function backToDetails() {
    setStep("DETAILS");

    setOtp("");

    setDevelopmentOtp("");

    setRegistrationId("");

    // CLOSE POPUP
    setShowOtpPopup(false);

    setError("");

    setSuccess("");
  }

  return (
    <>
      {/* =================================================
          OTP POPUP
      ================================================= */}

      {showOtpPopup && developmentOtp && (
        <div className="fixed left-1/2 top-5 z-[9999] w-[calc(100%-2rem)] max-w-sm -translate-x-1/2">
          <div className="relative overflow-hidden rounded-2xl border border-amber-200 bg-white p-5 shadow-2xl shadow-black/20">

            {/* Golden top line */}
            <div className="absolute left-0 right-0 top-0 h-1 bg-amber-500" />

            {/* Close button */}
            <button
              type="button"
              onClick={() =>
                setShowOtpPopup(false)
              }
              className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full text-xl font-bold text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
              aria-label="Close OTP popup"
            >
              ×
            </button>

            <div className="flex items-start gap-4 pr-7">

              {/* OTP ICON */}
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-amber-100 text-amber-700">
                <ShieldCheck
                  size={25}
                />
              </div>

              <div className="min-w-0">

                <p className="text-xs font-black uppercase tracking-[0.16em] text-amber-700">
                  Verification OTP
                </p>

                <p className="mt-1 text-3xl font-black tracking-[0.25em] text-emerald-950">
                  {developmentOtp}
                </p>

                <p className="mt-1 text-xs leading-5 text-slate-500">
                  Enter this OTP in the
                  verification box.
                </p>

              </div>
            </div>

            {/* Development notice */}
            <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50 px-3 py-2">
              <p className="text-xs font-semibold leading-5 text-amber-800">
                Development mode: OTP is
                displayed here because SMS
                delivery is not connected.
              </p>
            </div>

            {/* Enter OTP */}
            <button
              type="button"
              onClick={() =>
                setShowOtpPopup(false)
              }
              className="mt-4 flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-emerald-700 text-sm font-bold text-white transition hover:bg-emerald-800"
            >
              Enter OTP

              <ArrowRight
                size={16}
              />
            </button>

          </div>
        </div>
      )}

      <main className="min-h-screen bg-[#f7faf5]">

        <div className="grid min-h-screen lg:grid-cols-[0.85fr_1.15fr]">

          {/* =================================================
              LEFT BRAND PANEL
          ================================================= */}

          <section className="relative hidden overflow-hidden bg-emerald-950 lg:block">

            <div className="absolute -left-40 -top-40 h-[550px] w-[550px] rounded-full bg-emerald-700/30 blur-3xl" />

            <div className="absolute -bottom-48 -right-48 h-[600px] w-[600px] rounded-full bg-amber-500/10 blur-3xl" />

            <div className="relative flex min-h-screen flex-col justify-between p-12 xl:p-16">

              {/* LOGO */}

              <Link
                href="/"
                className="flex w-fit items-center gap-3"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-700 text-white shadow-xl shadow-black/20">
                  <Sprout size={27} />
                </div>

                <div>
                  <h1 className="text-xl font-black text-white">
                    Krishi
                    <span className="text-amber-400">
                      flow
                    </span>
                  </h1>

                  <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-emerald-300/60">
                    Smart Mandi Platform
                  </p>
                </div>
              </Link>

              {/* CONTENT */}

              <div className="max-w-xl">

                <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-700/50 bg-emerald-900/50 px-4 py-2 text-xs font-bold text-emerald-300">

                  <span className="h-2 w-2 rounded-full bg-emerald-400" />

                  Verified digital mandi ecosystem

                </div>

                <h2 className="text-5xl font-black leading-[1.04] tracking-tight text-white xl:text-6xl">

                  Trusted access.

                  <br />

                  Verified users.

                  <br />

                  <span className="text-emerald-400">
                    Faster mandi.
                  </span>

                </h2>

                <p className="mt-7 max-w-lg text-base leading-7 text-emerald-100/60">
                  Create your Krishiflow
                  account with role-specific
                  information and mobile
                  verification for a safer
                  agricultural procurement
                  experience.
                </p>

                {/* BENEFITS */}

                <div className="mt-10 space-y-4">

                  <Benefit
                    icon={
                      <BadgeCheck size={19} />
                    }
                    title="Verified mobile access"
                    text="Your account is created only after mobile OTP verification."
                  />

                  <Benefit
                    icon={
                      <ShieldCheck size={19} />
                    }
                    title="Role-based registration"
                    text="Farmers, mandi buyers and government officers provide relevant details."
                  />

                  <Benefit
                    icon={
                      <Landmark size={19} />
                    }
                    title="Controlled access"
                    text="Buyer and government accounts can follow additional approval procedures."
                  />

                </div>

              </div>

              <p className="text-xs text-emerald-100/30">
                Krishiflow • Smart agricultural procurement
              </p>

            </div>
          </section>

          {/* =================================================
              RIGHT REGISTER PANEL
          ================================================= */}

          <section className="flex min-h-screen items-center justify-center px-5 py-8 sm:px-8">

            <div className="w-full max-w-xl">

              {/* MOBILE LOGO */}

              <div className="mb-8 lg:hidden">

                <Link
                  href="/"
                  className="flex items-center gap-3"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-700 text-white shadow-lg">
                    <Sprout size={25} />
                  </div>

                  <div>
                    <h1 className="text-xl font-black text-emerald-950">
                      Krishi
                      <span className="text-amber-600">
                        flow
                      </span>
                    </h1>

                    <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-slate-400">
                      Smart Mandi Platform
                    </p>
                  </div>
                </Link>

              </div>

              {/* BACK */}

              <Link
                href="/"
                className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-slate-500 transition hover:text-emerald-700"
              >
                <ArrowLeft size={16} />
                Back to home
              </Link>

              {/* HEADING */}

              <div>

                <p className="text-sm font-black uppercase tracking-[0.2em] text-amber-600">
                  {step === "DETAILS"
                    ? "Get started"
                    : "Verify your account"}
                </p>

                <h2 className="mt-2 text-4xl font-black tracking-tight text-emerald-950">
                  {step === "DETAILS"
                    ? "Create your account"
                    : "Verify your mobile"}
                </h2>

                <p className="mt-3 text-sm leading-6 text-slate-500">
                  {step === "DETAILS"
                    ? "Choose your role and provide the information required for registration."
                    : `Enter the 6-digit OTP sent to your mobile number ending in ${mobile.slice(-4)}.`}
                </p>

              </div>

              {/* =================================================
                  REGISTER CARD
              ================================================= */}

              <div className="mt-7 rounded-[1.7rem] border border-slate-200 bg-white p-5 shadow-xl shadow-emerald-950/5 sm:p-7">

                {step === "DETAILS" ? (

                  <form
                    onSubmit={handleRegister}
                    className="space-y-5"
                  >

                    {/* =================================================
                        ROLE SELECTOR
                    ================================================= */}

                    <div>

                      <label className="mb-3 block text-sm font-bold text-slate-700">
                        I am registering as
                      </label>

                      <div className="grid grid-cols-3 gap-2">

                        <RoleButton
                          active={
                            role === "FARMER"
                          }
                          icon={
                            <Sprout size={20} />
                          }
                          title="Farmer"
                          onClick={() =>
                            changeRole(
                              "FARMER"
                            )
                          }
                        />

                        <RoleButton
                          active={
                            role === "BUYER"
                          }
                          icon={
                            <Users size={20} />
                          }
                          title="Mandi Buyer"
                          onClick={() =>
                            changeRole(
                              "BUYER"
                            )
                          }
                        />

                        <RoleButton
                          active={
                            role ===
                            "GOVT_OFFICER"
                          }
                          icon={
                            <Landmark size={20} />
                          }
                          title="Govt. Officer"
                          onClick={() =>
                            changeRole(
                              "GOVT_OFFICER"
                            )
                          }
                        />

                      </div>

                    </div>

                    {/* =================================================
                        ROLE DESCRIPTION
                    ================================================= */}

                    <div className="rounded-xl border border-emerald-100 bg-emerald-50/70 px-4 py-3">

                      <div className="flex items-start gap-3">

                        {role === "FARMER" ? (
                          <Sprout
                            size={19}
                            className="mt-0.5 shrink-0 text-emerald-700"
                          />
                        ) : role === "BUYER" ? (
                          <Building2
                            size={19}
                            className="mt-0.5 shrink-0 text-emerald-700"
                          />
                        ) : (
                          <Landmark
                            size={19}
                            className="mt-0.5 shrink-0 text-emerald-700"
                          />
                        )}

                        <div>

                          <p className="text-sm font-bold text-emerald-900">
                            {role ===
                            "FARMER"
                              ? "Farmer account"
                              : role === "BUYER"
                              ? "Mandi Buyer account"
                              : "Government Officer account"}
                          </p>

                          <p className="mt-1 text-xs leading-5 text-emerald-800/70">
                            {role ===
                            "FARMER"
                              ? "Provide your agricultural and location details."
                              : role === "BUYER"
                              ? "Provide your mandi and official employee details."
                              : "Provide your department and official designation details."}
                          </p>

                        </div>

                      </div>

                    </div>

                    {/* =================================================
                        BASIC DETAILS
                    ================================================= */}

                    <InputField
                      label="Full name"
                      icon={
                        <UserRound size={18} />
                      }
                      type="text"
                      placeholder="Enter your full name"
                      value={name}
                      onChange={(value) => {
                        setName(value);
                        setError("");
                      }}
                    />

                    <InputField
                      label="Mobile number"
                      icon={
                        <Phone size={18} />
                      }
                      type="tel"
                      inputMode="numeric"
                      maxLength={10}
                      placeholder="Enter 10-digit mobile number"
                      value={mobile}
                      onChange={(value) => {
                        setMobile(
                          value
                            .replace(
                              /\D/g,
                              ""
                            )
                            .slice(
                              0,
                              10
                            )
                        );

                        setError("");
                      }}
                    />

                    {/* EMAIL */}

                    <InputField
                      label={
                        <>
                          {role === "FARMER"
                            ? "Email address"
                            : "Official email address"}{" "}
                          <span className="font-normal text-slate-400">
                            (optional)
                          </span>
                        </>
                      }
                      icon={
                        <Mail size={18} />
                      }
                      type="email"
                      placeholder={
                        role === "FARMER"
                          ? "you@example.com"
                          : "official@example.gov.in"
                      }
                      value={email}
                      onChange={(value) => {
                        setEmail(value);
                        setError("");
                      }}
                    />

                    {/* =================================================
                        FARMER DETAILS
                    ================================================= */}

                    {role === "FARMER" && (
                      <div className="space-y-5 rounded-2xl border border-slate-100 bg-slate-50/70 p-4">

                        <div>

                          <p className="text-sm font-black text-slate-800">
                            Farmer details
                          </p>

                          <p className="mt-1 text-xs text-slate-500">
                            These details help
                            identify your
                            agricultural profile.
                          </p>

                        </div>

                        <InputField
                          label="State"
                          icon={
                            <MapPin size={18} />
                          }
                          type="text"
                          placeholder="Enter your state"
                          value={state}
                          onChange={(value) => {
                            setState(value);
                            setError("");
                          }}
                        />

                        <InputField
                          label="District"
                          icon={
                            <MapPin size={18} />
                          }
                          type="text"
                          placeholder="Enter your district"
                          value={district}
                          onChange={(value) => {
                            setDistrict(value);
                            setError("");
                          }}
                        />

                        <InputField
                          label="Village"
                          icon={
                            <MapPin size={18} />
                          }
                          type="text"
                          placeholder="Enter your village"
                          value={village}
                          onChange={(value) => {
                            setVillage(value);
                            setError("");
                          }}
                        />

                        <InputField
                          label="Farmer ID"
                          icon={
                            <BadgeCheck size={18} />
                          }
                          type="text"
                          placeholder="Enter your Farmer ID"
                          value={farmerId}
                          onChange={(value) => {
                            setFarmerId(value);
                            setError("");
                          }}
                        />

                      </div>
                    )}

                    {/* =================================================
                        BUYER DETAILS
                    ================================================= */}

                    {role === "BUYER" && (
                      <div className="space-y-5 rounded-2xl border border-slate-100 bg-slate-50/70 p-4">

                        <div>

                          <p className="text-sm font-black text-slate-800">
                            Mandi buyer details
                          </p>

                          <p className="mt-1 text-xs text-slate-500">
                            Official mandi information
                            is required for buyer
                            access.
                          </p>

                        </div>

                        <InputField
                          label="Mandi name"
                          icon={
                            <Building2 size={18} />
                          }
                          type="text"
                          placeholder="Enter mandi name"
                          value={mandiName}
                          onChange={(value) => {
                            setMandiName(value);
                            setError("");
                          }}
                        />

                        <InputField
                          label="Mandi location"
                          icon={
                            <MapPin size={18} />
                          }
                          type="text"
                          placeholder="City / District"
                          value={mandiLocation}
                          onChange={(value) => {
                            setMandiLocation(value);
                            setError("");
                          }}
                        />

                        <InputField
                          label="Employee / Officer ID"
                          icon={
                            <BadgeCheck size={18} />
                          }
                          type="text"
                          placeholder="Enter official ID"
                          value={employeeId}
                          onChange={(value) => {
                            setEmployeeId(value);
                            setError("");
                          }}
                        />

                        <div className="rounded-xl border border-amber-200 bg-amber-50 px-3 py-3">

                          <p className="text-xs font-semibold leading-5 text-amber-800">
                            Buyer accounts may
                            require additional
                            authority approval
                            before accessing
                            mandi operations.
                          </p>

                        </div>

                      </div>
                    )}

                    {/* =================================================
                        GOVERNMENT DETAILS
                    ================================================= */}

                    {role ===
                      "GOVT_OFFICER" && (
                      <div className="space-y-5 rounded-2xl border border-slate-100 bg-slate-50/70 p-4">

                        <div>

                          <p className="text-sm font-black text-slate-800">
                            Government officer
                            details
                          </p>

                          <p className="mt-1 text-xs text-slate-500">
                            Provide your official
                            department information.
                          </p>

                        </div>

                        <InputField
                          label="Department"
                          icon={
                            <Landmark size={18} />
                          }
                          type="text"
                          placeholder="Enter department"
                          value={department}
                          onChange={(value) => {
                            setDepartment(value);
                            setError("");
                          }}
                        />

                        <InputField
                          label="Designation"
                          icon={
                            <UserRound size={18} />
                          }
                          type="text"
                          placeholder="Enter designation"
                          value={designation}
                          onChange={(value) => {
                            setDesignation(value);
                            setError("");
                          }}
                        />

                        <InputField
                          label="Employee / Officer ID"
                          icon={
                            <BadgeCheck size={18} />
                          }
                          type="text"
                          placeholder="Enter official ID"
                          value={employeeId}
                          onChange={(value) => {
                            setEmployeeId(value);
                            setError("");
                          }}
                        />

                        <div className="rounded-xl border border-amber-200 bg-amber-50 px-3 py-3">

                          <p className="text-xs font-semibold leading-5 text-amber-800">
                            Government officer
                            accounts may require
                            additional authority
                            approval.
                          </p>

                        </div>

                      </div>
                    )}

                    {/* =================================================
                        PASSWORD
                    ================================================= */}

                    <div>

                      <label className="mb-2 block text-sm font-bold text-slate-700">
                        Password
                      </label>

                      <div className="relative">

                        <LockKeyhole
                          size={18}
                          className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                        />

                        <input
                          type={
                            showPassword
                              ? "text"
                              : "password"
                          }
                          value={password}
                          onChange={(e) => {
                            setPassword(
                              e.target.value
                            );
                            setError("");
                          }}
                          placeholder="Create a password"
                          className="h-13 w-full rounded-xl border border-slate-200 bg-slate-50 pl-12 pr-12 text-sm font-medium outline-none transition placeholder:text-slate-400 focus:border-emerald-500 focus:bg-white focus:ring-4 focus:ring-emerald-500/10"
                        />

                        <button
                          type="button"
                          onClick={() =>
                            setShowPassword(
                              !showPassword
                            )
                          }
                          className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-emerald-700"
                        >
                          {showPassword ? (
                            <EyeOff
                              size={18}
                            />
                          ) : (
                            <Eye
                              size={18}
                            />
                          )}
                        </button>

                      </div>

                      <p className="mt-2 text-xs text-slate-400">
                        Use at least 6 characters.
                      </p>

                    </div>

                    {/* =================================================
                        CONFIRM PASSWORD
                    ================================================= */}

                    <div>

                      <label className="mb-2 block text-sm font-bold text-slate-700">
                        Confirm password
                      </label>

                      <div className="relative">

                        <LockKeyhole
                          size={18}
                          className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                        />

                        <input
                          type={
                            showConfirmPassword
                              ? "text"
                              : "password"
                          }
                          value={
                            confirmPassword
                          }
                          onChange={(e) => {
                            setConfirmPassword(
                              e.target.value
                            );
                            setError("");
                          }}
                          placeholder="Re-enter your password"
                          className="h-13 w-full rounded-xl border border-slate-200 bg-slate-50 pl-12 pr-12 text-sm font-medium outline-none transition placeholder:text-slate-400 focus:border-emerald-500 focus:bg-white focus:ring-4 focus:ring-emerald-500/10"
                        />

                        <button
                          type="button"
                          onClick={() =>
                            setShowConfirmPassword(
                              !showConfirmPassword
                            )
                          }
                          className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-emerald-700"
                        >
                          {showConfirmPassword ? (
                            <EyeOff
                              size={18}
                            />
                          ) : (
                            <Eye
                              size={18}
                            />
                          )}
                        </button>

                      </div>

                    </div>

                    {/* =================================================
                        ERROR
                    ================================================= */}

                    {error && (
                      <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-semibold leading-5 text-red-700">
                        {error}
                      </div>
                    )}

                    {/* =================================================
                        SUCCESS
                    ================================================= */}

                    {success && (
                      <div className="flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-semibold leading-5 text-emerald-700">

                        <Check
                          size={18}
                          className="mt-0.5 shrink-0"
                        />

                        {success}

                      </div>
                    )}

                    {/* =================================================
                        SUBMIT
                    ================================================= */}

                    <button
                      type="submit"
                      disabled={loading}
                      className="group flex h-14 w-full items-center justify-center gap-2 rounded-xl bg-emerald-700 font-bold text-white shadow-lg shadow-emerald-700/20 transition hover:-translate-y-0.5 hover:bg-emerald-800 disabled:cursor-not-allowed disabled:opacity-60"
                    >

                      {loading ? (
                        <>
                          <span className="h-5 w-5 animate-spin rounded-full border-2 border-white/30 border-t-white" />

                          Sending verification OTP...
                        </>
                      ) : (
                        <>
                          Continue to verification

                          <ArrowRight
                            size={18}
                            className="transition group-hover:translate-x-1"
                          />
                        </>
                      )}

                    </button>

                  </form>

                ) : (

                  /* =================================================
                     OTP VERIFICATION
                  ================================================= */

                  <form
                    onSubmit={
                      handleVerifyOTP
                    }
                    className="space-y-6"
                  >

                    {/* VERIFIED MOBILE */}

                    <div className="rounded-2xl border border-emerald-100 bg-emerald-50 p-5">

                      <div className="flex items-center gap-4">

                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-700 text-white">
                          <Phone size={22} />
                        </div>

                        <div>

                          <p className="text-xs font-bold uppercase tracking-wider text-emerald-700">
                            Verification number
                          </p>

                          <p className="mt-1 text-lg font-black tracking-wide text-emerald-950">
                            +91 {mobile}
                          </p>

                        </div>

                      </div>

                    </div>

                    {/* OTP INPUT */}

                    <div>

                      <label className="mb-3 block text-sm font-bold text-slate-700">
                        Enter 6-digit OTP
                      </label>

                      <input
                        type="text"
                        inputMode="numeric"
                        maxLength={6}
                        autoComplete="one-time-code"
                        value={otp}
                        onChange={(e) => {
                          setOtp(
                            e.target.value
                              .replace(
                                /\D/g,
                                ""
                              )
                              .slice(
                                0,
                                6
                              )
                          );

                          setError("");
                        }}
                        placeholder="000000"
                        className="h-16 w-full rounded-xl border border-slate-200 bg-slate-50 text-center text-2xl font-black tracking-[0.45em] text-emerald-950 outline-none transition placeholder:text-slate-300 focus:border-emerald-500 focus:bg-white focus:ring-4 focus:ring-emerald-500/10"
                      />

                      <p className="mt-2 text-center text-xs text-slate-400">
                        OTP is valid for 5 minutes.
                      </p>

                    </div>

                    {/* DEVELOPMENT OTP */}

                    {developmentOtp && (
                      <div className="rounded-xl border border-amber-200 bg-amber-50 p-4">

                        <div className="flex items-start gap-3">

                          <ShieldCheck
                            size={18}
                            className="mt-0.5 shrink-0 text-amber-700"
                          />

                          <div>

                            <p className="text-xs font-black uppercase tracking-wider text-amber-800">
                              Development OTP
                            </p>

                            <p className="mt-1 text-2xl font-black tracking-[0.3em] text-amber-950">
                              {developmentOtp}
                            </p>

                            <p className="mt-1 text-xs leading-5 text-amber-800/70">
                              This OTP is displayed
                              only for development
                              testing. In production,
                              it should be delivered
                              through an SMS provider.
                            </p>

                          </div>

                        </div>

                      </div>
                    )}

                    {/* ERROR */}

                    {error && (
                      <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-semibold leading-5 text-red-700">
                        {error}
                      </div>
                    )}

                    {/* SUCCESS */}

                    {success && (
                      <div className="flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-semibold leading-5 text-emerald-700">

                        <Check
                          size={18}
                          className="mt-0.5 shrink-0"
                        />

                        {success}

                      </div>
                    )}

                    {/* VERIFY */}

                    <button
                      type="submit"
                      disabled={
                        loading ||
                        otp.length !== 6
                      }
                      className="group flex h-14 w-full items-center justify-center gap-2 rounded-xl bg-emerald-700 font-bold text-white shadow-lg shadow-emerald-700/20 transition hover:-translate-y-0.5 hover:bg-emerald-800 disabled:cursor-not-allowed disabled:opacity-60"
                    >

                      {loading ? (
                        <>
                          <span className="h-5 w-5 animate-spin rounded-full border-2 border-white/30 border-t-white" />

                          Verifying...
                        </>
                      ) : (
                        <>
                          Verify & Create Account

                          <ArrowRight
                            size={18}
                            className="transition group-hover:translate-x-1"
                          />
                        </>
                      )}

                    </button>

                    {/* RESEND */}

                    <button
                      type="button"
                      onClick={
                        handleResendOTP
                      }
                      disabled={resending}
                      className="flex w-full items-center justify-center gap-2 text-sm font-bold text-emerald-700 hover:text-emerald-900 disabled:opacity-50"
                    >

                      <RotateCcw
                        size={16}
                        className={
                          resending
                            ? "animate-spin"
                            : ""
                        }
                      />

                      {resending
                        ? "Generating new OTP..."
                        : "Resend OTP"}

                    </button>

                    {/* BACK */}

                    <button
                      type="button"
                      onClick={
                        backToDetails
                      }
                      className="flex w-full items-center justify-center gap-2 text-sm font-semibold text-slate-500 hover:text-emerald-700"
                    >

                      <ArrowLeft
                        size={16}
                      />

                      Edit registration details

                    </button>

                  </form>
                )}

                {/* =================================================
                    LOGIN LINK
                ================================================= */}

                <div className="mt-6 border-t border-slate-100 pt-5 text-center">

                  <p className="text-sm text-slate-500">
                    Already have an account?
                  </p>

                  <Link
                    href="/login"
                    className="mt-1 inline-block text-sm font-black text-emerald-700 transition hover:text-emerald-800"
                  >
                    Sign in to Krishiflow
                  </Link>

                </div>

              </div>

              {/* SECURITY */}

              <div className="mt-5 flex items-center justify-center gap-2 text-xs font-medium text-slate-400">

                <ShieldCheck size={15} />

                Mobile verification protects
                your account from unverified
                registrations.

              </div>

            </div>

          </section>

        </div>

      </main>
    </>
  );
}

/*
============================================================
ROLE BUTTON
============================================================
*/

function RoleButton({
  active,
  icon,
  title,
  onClick,
}: {
  active: boolean;
  icon: ReactNode;
  title: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`relative flex min-h-[90px] flex-col items-center justify-center gap-2 rounded-xl border p-3 text-center transition ${
        active
          ? "border-emerald-500 bg-emerald-50 text-emerald-800 shadow-sm"
          : "border-slate-200 bg-slate-50 text-slate-500 hover:border-emerald-200 hover:bg-emerald-50/50"
      }`}
    >
      {active && (
        <span className="absolute right-2 top-2 flex h-5 w-5 items-center justify-center rounded-full bg-emerald-600 text-white">
          <Check
            size={12}
            strokeWidth={3}
          />
        </span>
      )}

      {icon}

      <span className="text-xs font-bold leading-4">
        {title}
      </span>
    </button>
  );
}

/*
============================================================
INPUT FIELD
============================================================
*/

function InputField({
  label,
  icon,
  type,
  placeholder,
  value,
  onChange,
  inputMode,
  maxLength,
}: {
  label: ReactNode;
  icon: ReactNode;
  type: string;
  placeholder: string;
  value: string;
  onChange: (value: string) => void;
  inputMode?:
    | "text"
    | "numeric"
    | "email"
    | "tel"
    | "url"
    | "search";
  maxLength?: number;
}) {
  return (
    <div>

      <label className="mb-2 block text-sm font-bold text-slate-700">
        {label}
      </label>

      <div className="relative">

        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
          {icon}
        </span>

        <input
          type={type}
          inputMode={inputMode}
          maxLength={maxLength}
          value={value}
          onChange={(e) =>
            onChange(
              e.target.value
            )
          }
          placeholder={placeholder}
          className="h-13 w-full rounded-xl border border-slate-200 bg-slate-50 pl-12 pr-4 text-sm font-medium outline-none transition placeholder:text-slate-400 focus:border-emerald-500 focus:bg-white focus:ring-4 focus:ring-emerald-500/10"
        />

      </div>

    </div>
  );
}

/*
============================================================
BENEFIT
============================================================
*/

function Benefit({
  icon,
  title,
  text,
}: {
  icon: ReactNode;
  title: string;
  text: string;
}) {
  return (
    <div className="flex items-center gap-4">

      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-800 text-emerald-300">
        {icon}
      </div>

      <div>

        <p className="text-sm font-bold text-white">
          {title}
        </p>

        <p className="mt-1 text-xs text-emerald-100/40">
          {text}
        </p>

      </div>

    </div>
  );
}