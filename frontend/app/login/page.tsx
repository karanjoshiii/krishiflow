"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Eye,
  EyeOff,
  LockKeyhole,
  Phone,
  ShieldCheck,
  Sprout,
} from "lucide-react";

const API_URL =
    process.env.NEXT_PUBLIC_API_URL ||
    "https://krishiflow-backend.onrender.com";

export default function LoginPage() {
  const [mobile, setMobile] = useState("");
  const [password, setPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleLogin(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setError("");

    if (!mobile || !password) {
      setError("Please enter your mobile number and password.");
      return;
    }

    if (!/^\d{10}$/.test(mobile)) {
      setError("Please enter a valid 10-digit mobile number.");
      return;
    }

    try {
      setLoading(true);

      const response = await fetch(`${API_URL}/api/auth/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          mobile,
          password,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Invalid mobile number or password."
        );
      }

      /*
       * Backend response:
       *
       * {
       *   success: true,
       *   message: "Login successful.",
       *   token: "...",
       *   user: {
       *     id,
       *     name,
       *     mobile,
       *     email,
       *     role
       *   }
       * }
       */

      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));

      // Redirect based on backend role
      if (data.user.role === "FARMER") {
        window.location.href = "/farmer";
        return;
      }

      if (data.user.role === "BUYER") {
        window.location.href = "/buyer";
        return;
      }

      if (data.user.role === "GOVT_OFFICER") {
        window.location.href = "/government";
        return;
      }

      setError("Your account has an unsupported role.");
    } catch (error) {
      if (error instanceof Error) {
        setError(error.message);
      } else {
        setError("Unable to connect to the server.");
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-[#f7faf5]">
      <div className="grid min-h-screen lg:grid-cols-2">

        {/* =====================================================
            LEFT BRAND SECTION
        ===================================================== */}

        <section className="relative hidden overflow-hidden bg-emerald-950 lg:flex">

          {/* Background decoration */}
          <div className="absolute -left-32 -top-32 h-[500px] w-[500px] rounded-full bg-emerald-700/30 blur-3xl" />

          <div className="absolute -bottom-40 -right-40 h-[500px] w-[500px] rounded-full bg-amber-500/10 blur-3xl" />

          <div className="relative flex w-full flex-col justify-between p-12 xl:p-16">

            {/* Logo */}
            <Link
              href="/"
              className="flex w-fit items-center gap-3"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-700 text-white shadow-xl">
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

            {/* Main Content */}
            <div className="max-w-xl">

              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-700/50 bg-emerald-900/50 px-4 py-2 text-xs font-bold text-emerald-300">
                <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
                Secure portal access
              </div>

              <h2 className="text-5xl font-black leading-[1.05] tracking-tight text-white xl:text-6xl">
                Your mandi journey,
                <br />
                <span className="text-emerald-400">
                  simplified.
                </span>
              </h2>

              <p className="mt-7 max-w-lg text-base leading-7 text-emerald-100/60">
                Access your Krishiflow portal to manage agricultural
                procurement, bookings, mandi operations and government
                services from one place.
              </p>

              {/* Feature Cards */}
              <div className="mt-10 grid gap-3 sm:grid-cols-3">

                <FeatureCard
                  icon={<Sprout size={19} />}
                  title="Farmer"
                  text="Manage crops"
                />

                <FeatureCard
                  icon={<ShieldCheck size={19} />}
                  title="Mandi"
                  text="Manage bookings"
                />

                <FeatureCard
                  icon={<LockKeyhole size={19} />}
                  title="Secure"
                  text="Protected access"
                />

              </div>
            </div>

            <p className="text-xs text-emerald-100/30">
              Krishiflow • Smart agricultural procurement
            </p>

          </div>
        </section>

        {/* =====================================================
            RIGHT LOGIN SECTION
        ===================================================== */}

        <section className="flex min-h-screen items-center justify-center px-5 py-10 sm:px-8">

          <div className="w-full max-w-md">

            {/* Mobile Logo */}
            <div className="mb-10 lg:hidden">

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

            {/* Back */}
            <Link
              href="/"
              className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-slate-500 transition hover:text-emerald-700"
            >
              <ArrowLeft size={16} />
              Back to home
            </Link>

            {/* Heading */}
            <div>
              <p className="text-sm font-black uppercase tracking-[0.2em] text-amber-600">
                Welcome back
              </p>

              <h2 className="mt-2 text-4xl font-black tracking-tight text-emerald-950">
                Sign in to Krishiflow
              </h2>

              <p className="mt-3 text-sm leading-6 text-slate-500">
                Enter your registered mobile number and password to continue.
              </p>
            </div>

            {/* Login Card */}
            <div className="mt-8 rounded-[1.7rem] border border-slate-200 bg-white p-6 shadow-xl shadow-emerald-950/5 sm:p-8">

              <form
                onSubmit={handleLogin}
                className="space-y-5"
              >

                {/* Mobile */}
                <div>
                  <label
                    htmlFor="mobile"
                    className="mb-2 block text-sm font-bold text-slate-700"
                  >
                    Mobile number
                  </label>

                  <div className="relative">

                    <Phone
                      size={19}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                    />

                    <input
                      id="mobile"
                      type="tel"
                      inputMode="numeric"
                      maxLength={10}
                      value={mobile}
                      onChange={(e) => {
                        const value = e.target.value
                          .replace(/\D/g, "")
                          .slice(0, 10);

                        setMobile(value);
                        setError("");
                      }}
                      placeholder="Enter 10-digit mobile number"
                      className="h-14 w-full rounded-xl border border-slate-200 bg-slate-50 pl-12 pr-4 text-sm font-medium outline-none transition placeholder:text-slate-400 focus:border-emerald-500 focus:bg-white focus:ring-4 focus:ring-emerald-500/10"
                    />

                  </div>
                </div>

                {/* Password */}
                <div>
                  <label
                    htmlFor="password"
                    className="mb-2 block text-sm font-bold text-slate-700"
                  >
                    Password
                  </label>

                  <div className="relative">

                    <LockKeyhole
                      size={19}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                    />

                    <input
                      id="password"
                      type={showPassword ? "text" : "password"}
                      value={password}
                      onChange={(e) => {
                        setPassword(e.target.value);
                        setError("");
                      }}
                      placeholder="Enter your password"
                      className="h-14 w-full rounded-xl border border-slate-200 bg-slate-50 pl-12 pr-12 text-sm font-medium outline-none transition placeholder:text-slate-400 focus:border-emerald-500 focus:bg-white focus:ring-4 focus:ring-emerald-500/10"
                    />

                    <button
                      type="button"
                      onClick={() =>
                        setShowPassword(!showPassword)
                      }
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 transition hover:text-emerald-700"
                      aria-label={
                        showPassword
                          ? "Hide password"
                          : "Show password"
                      }
                    >
                      {showPassword ? (
                        <EyeOff size={19} />
                      ) : (
                        <Eye size={19} />
                      )}
                    </button>

                  </div>
                </div>

                {/* Error */}
                {error && (
                  <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-semibold leading-5 text-red-700">
                    {error}
                  </div>
                )}

                {/* Submit */}
                <button
                  type="submit"
                  disabled={loading}
                  className="group flex h-14 w-full items-center justify-center gap-2 rounded-xl bg-emerald-700 font-bold text-white shadow-lg shadow-emerald-700/20 transition hover:-translate-y-0.5 hover:bg-emerald-800 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {loading ? (
                    <>
                      <span className="h-5 w-5 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                      Signing in...
                    </>
                  ) : (
                    <>
                      Sign in
                      <ArrowRight
                        size={18}
                        className="transition group-hover:translate-x-1"
                      />
                    </>
                  )}
                </button>

              </form>

              {/* Register */}
              <div className="mt-7 border-t border-slate-100 pt-6 text-center">

                <p className="text-sm text-slate-500">
                  Don't have an account?
                </p>

                <Link
                  href="/register"
                  className="mt-1 inline-block text-sm font-black text-emerald-700 hover:text-emerald-800"
                >
                  Create your Krishiflow account
                </Link>

              </div>

            </div>

            {/* Security Note */}
            <div className="mt-6 flex items-center justify-center gap-2 text-xs font-medium text-slate-400">
              <ShieldCheck size={15} />
              Your account is protected with secure authentication.
            </div>

          </div>
        </section>
      </div>
    </main>
  );
}


/* ============================================================
   FEATURE CARD
============================================================ */

function FeatureCard({
  icon,
  title,
  text,
}: {
  icon: React.ReactNode;
  title: string;
  text: string;
}) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-sm">
      <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-800 text-emerald-300">
        {icon}
      </div>

      <p className="mt-3 text-sm font-black text-white">
        {title}
      </p>

      <p className="mt-1 text-xs text-emerald-100/40">
        {text}
      </p>
    </div>
  );
}