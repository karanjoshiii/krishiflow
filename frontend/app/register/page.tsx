"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Eye,
  EyeOff,
  Landmark,
  LockKeyhole,
  Mail,
  Phone,
  ShieldCheck,
  Sprout,
  UserRound,
  Users,
} from "lucide-react";

const API_URL =
  process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, "") ||
  "https://krishiflow-backend.onrender.com";

type Role = "FARMER" | "BUYER" | "GOVT_OFFICER";

export default function RegisterPage() {
  const [role, setRole] = useState<Role>("FARMER");

  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  async function handleRegister(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setError("");
    setSuccess("");

    // -----------------------------
    // BASIC VALIDATION
    // -----------------------------

    if (!name.trim()) {
      setError("Please enter your full name.");
      return;
    }

    if (!/^[6-9]\d{9}$/.test(mobile)) {
      setError("Please enter a valid 10-digit Indian mobile number.");
      return;
    }

    if (
      email.trim() &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
    ) {
      setError("Please enter a valid email address.");
      return;
    }

    if (password.length < 6) {
      setError("Password must contain at least 6 characters.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    try {
      setLoading(true);

      console.log("Krishiflow API:", API_URL);
      console.log("Registration role:", role);

      // -----------------------------
      // REGISTER USER
      // -----------------------------

      const response = await fetch(`${API_URL}/api/auth/register`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: name.trim(),
          mobile: mobile.trim(),
          email: email.trim() || undefined,
          password,
          role,
        }),
      });

      // -----------------------------
      // READ RESPONSE SAFELY
      // -----------------------------

      const contentType = response.headers.get("content-type") || "";

      let data: any = {};

      if (contentType.includes("application/json")) {
        data = await response.json();
      } else {
        const text = await response.text();

        data = {
          message: text || "Unexpected server response.",
        };
      }

      // -----------------------------
      // BACKEND ERROR
      // -----------------------------

      if (!response.ok) {
        throw new Error(
          data?.message ||
            data?.error ||
            `Registration failed with status ${response.status}.`
        );
      }

      // -----------------------------
      // SUCCESS
      // -----------------------------

      setSuccess(
        "Registration successful! Redirecting you to login..."
      );

      setPassword("");
      setConfirmPassword("");

      setTimeout(() => {
        window.location.href = "/login";
      }, 1500);
    } catch (error) {
      console.error("Krishiflow registration error:", error);

      if (error instanceof TypeError) {
        setError(
          "Unable to connect to Krishiflow server. Please check your internet connection or try again."
        );
      } else if (error instanceof Error) {
        setError(error.message);
      } else {
        setError(
          "Something went wrong while creating your account. Please try again."
        );
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-[#f7faf5]">
      <div className="grid min-h-screen lg:grid-cols-[0.85fr_1.15fr]">
        {/* =====================================================
            LEFT BRAND PANEL
        ===================================================== */}

        <section className="relative hidden overflow-hidden bg-emerald-950 lg:block">
          {/* Decorative circles */}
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
                  Krishi<span className="text-amber-400">flow</span>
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
                Join the digital mandi ecosystem
              </div>

              <h2 className="text-5xl font-black leading-[1.04] tracking-tight text-white xl:text-6xl">
                Your crops.
                <br />
                Your time.
                <br />
                <span className="text-emerald-400">
                  Your choice.
                </span>
              </h2>

              <p className="mt-7 max-w-lg text-base leading-7 text-emerald-100/60">
                Create your Krishiflow account and get a simpler way
                to manage agricultural procurement, mandi visits and
                government services.
              </p>

              {/* BENEFITS */}
              <div className="mt-10 space-y-4">
                <Benefit
                  icon={<CalendarIcon />}
                  title="Plan before you visit"
                  text="Choose your procurement slot digitally."
                />

                <Benefit
                  icon={<ShieldCheck size={19} />}
                  title="Transparent process"
                  text="Keep your booking and procurement information organized."
                />

                <Benefit
                  icon={<Landmark size={19} />}
                  title="Connected services"
                  text="Discover useful government schemes in one place."
                />
              </div>
            </div>

            <p className="text-xs text-emerald-100/30">
              Krishiflow • Smart agricultural procurement
            </p>
          </div>
        </section>

        {/* =====================================================
            RIGHT REGISTER PANEL
        ===================================================== */}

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
                    Krishi<span className="text-amber-600">flow</span>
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
                Get started
              </p>

              <h2 className="mt-2 text-4xl font-black tracking-tight text-emerald-950">
                Create your account
              </h2>

              <p className="mt-3 text-sm leading-6 text-slate-500">
                Choose your role and create your Krishiflow account.
              </p>
            </div>

            {/* REGISTER CARD */}
            <div className="mt-7 rounded-[1.7rem] border border-slate-200 bg-white p-5 shadow-xl shadow-emerald-950/5 sm:p-7">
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
                      active={role === "FARMER"}
                      icon={<Sprout size={20} />}
                      title="Farmer"
                      onClick={() => setRole("FARMER")}
                    />

                    <RoleButton
                      active={role === "BUYER"}
                      icon={<Users size={20} />}
                      title="Mandi Officer"
                      onClick={() => setRole("BUYER")}
                    />

                    <RoleButton
                      active={role === "GOVT_OFFICER"}
                      icon={<Landmark size={20} />}
                      title="Govt. Officer"
                      onClick={() => setRole("GOVT_OFFICER")}
                    />
                  </div>
                </div>

                {/* NAME */}
                <InputField
                  label="Full name"
                  icon={<UserRound size={18} />}
                  type="text"
                  placeholder="Enter your full name"
                  value={name}
                  onChange={(value) => {
                    setName(value);
                    setError("");
                  }}
                />

                {/* MOBILE */}
                <InputField
                  label="Mobile number"
                  icon={<Phone size={18} />}
                  type="tel"
                  inputMode="numeric"
                  maxLength={10}
                  placeholder="Enter 10-digit mobile number"
                  value={mobile}
                  onChange={(value) => {
                    setMobile(
                      value.replace(/\D/g, "").slice(0, 10)
                    );
                    setError("");
                  }}
                />

                {/* EMAIL */}
                <InputField
                  label={
                    <>
                      Email address{" "}
                      <span className="font-normal text-slate-400">
                        (optional)
                      </span>
                    </>
                  }
                  icon={<Mail size={18} />}
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(value) => {
                    setEmail(value);
                    setError("");
                  }}
                />

                {/* PASSWORD */}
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
                        setPassword(e.target.value);
                        setError("");
                      }}
                      placeholder="Create a password"
                      className="h-13 w-full rounded-xl border border-slate-200 bg-slate-50 pl-12 pr-12 text-sm font-medium outline-none transition placeholder:text-slate-400 focus:border-emerald-500 focus:bg-white focus:ring-4 focus:ring-emerald-500/10"
                    />

                    <button
                      type="button"
                      onClick={() =>
                        setShowPassword(!showPassword)
                      }
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-emerald-700"
                    >
                      {showPassword ? (
                        <EyeOff size={18} />
                      ) : (
                        <Eye size={18} />
                      )}
                    </button>
                  </div>

                  <p className="mt-2 text-xs text-slate-400">
                    Use at least 6 characters.
                  </p>
                </div>

                {/* CONFIRM PASSWORD */}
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
                      value={confirmPassword}
                      onChange={(e) => {
                        setConfirmPassword(e.target.value);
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
                        <EyeOff size={18} />
                      ) : (
                        <Eye size={18} />
                      )}
                    </button>
                  </div>
                </div>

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

                {/* SUBMIT */}
                <button
                  type="submit"
                  disabled={loading}
                  className="group flex h-14 w-full items-center justify-center gap-2 rounded-xl bg-emerald-700 font-bold text-white shadow-lg shadow-emerald-700/20 transition hover:-translate-y-0.5 hover:bg-emerald-800 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {loading ? (
                    <>
                      <span className="h-5 w-5 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                      Creating account...
                    </>
                  ) : (
                    <>
                      Create account
                      <ArrowRight
                        size={18}
                        className="transition group-hover:translate-x-1"
                      />
                    </>
                  )}
                </button>
              </form>

              {/* LOGIN LINK */}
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
              Your information is protected with secure authentication.
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}

/* ============================================================
   ROLE BUTTON
============================================================ */

function RoleButton({
  active,
  icon,
  title,
  onClick,
}: {
  active: boolean;
  icon: React.ReactNode;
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
          <Check size={12} strokeWidth={3} />
        </span>
      )}

      {icon}

      <span className="text-xs font-bold leading-4">
        {title}
      </span>
    </button>
  );
}

/* ============================================================
   INPUT FIELD
============================================================ */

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
  label: React.ReactNode;
  icon: React.ReactNode;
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
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="h-13 w-full rounded-xl border border-slate-200 bg-slate-50 pl-12 pr-4 text-sm font-medium outline-none transition placeholder:text-slate-400 focus:border-emerald-500 focus:bg-white focus:ring-4 focus:ring-emerald-500/10"
        />
      </div>
    </div>
  );
}

/* ============================================================
   BENEFIT
============================================================ */

function Benefit({
  icon,
  title,
  text,
}: {
  icon: React.ReactNode;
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

/* ============================================================
   CALENDAR ICON
============================================================ */

function CalendarIcon() {
  return (
    <div className="flex h-[19px] w-[19px] items-center justify-center">
      <svg
        width="19"
        height="19"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect
          width="18"
          height="18"
          x="3"
          y="4"
          rx="2"
        />
        <line x1="16" x2="16" y1="2" y2="6" />
        <line x1="8" x2="8" y1="2" y2="6" />
        <line x1="3" x2="21" y1="10" y2="10" />
      </svg>
    </div>
  );
}