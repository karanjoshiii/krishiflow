"use client";

import {
  ArrowLeft,
  Eye,
  EyeOff,
  LockKeyhole,
  Sprout,
} from "lucide-react";
import Link from "next/link";
import { FormEvent, useState } from "react";

export default function LoginPage() {
  const [mobile, setMobile] = useState("");
  const [password, setPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleLogin = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    if (!mobile || !password) {
      setError("Please enter your mobile number and password.");
      return;
    }

    try {
      setLoading(true);

      const response = await fetch(
        "http://localhost:5000/api/auth/login",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            mobile,
            password,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        setError(data.message || "Login failed.");
        return;
      }

      // Save JWT token
      localStorage.setItem("token", data.token);

      // Save user information
      localStorage.setItem("user", JSON.stringify(data.user));

      setSuccess("Login successful!");

      console.log("Login response:", data);

      // Temporary role-based redirect
      if (data.user.role === "FARMER") {
        window.location.href = "/farmer";
      } else if (data.user.role === "BUYER") {
        window.location.href = "/buyer";
      } else if (data.user.role === "GOVT_OFFICER") {
        window.location.href = "/government";
      }

    } catch (error) {
      console.error(error);
      setError(
        "Cannot connect to server. Make sure your backend is running."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#F7F8F3] text-[#173B2A]">

      {/* Header */}
      <header className="border-b border-[#DDE5DC] bg-white">
        <div className="mx-auto flex min-h-[72px] max-w-7xl items-center px-4 sm:px-6 lg:px-8">

          <Link
            href="/"
            className="flex items-center gap-2.5"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#176B45] text-white">
              <Sprout size={23} />
            </div>

            <div>
              <h1 className="text-lg font-bold sm:text-xl">
                Krishi<span className="text-[#C58A18]">flow</span>
              </h1>

              <p className="hidden text-[9px] font-medium uppercase tracking-wider text-gray-500 sm:block">
                Smart Agricultural Procurement
              </p>
            </div>
          </Link>

        </div>
      </header>


      {/* Login */}
      <section className="flex min-h-[calc(100vh-72px)] items-center justify-center px-4 py-10 sm:px-6">

        <div className="w-full max-w-md">

          <Link
            href="/"
            className="mb-5 inline-flex items-center gap-2 text-sm font-semibold text-[#176B45] hover:underline"
          >
            <ArrowLeft size={17} />
            Back to home
          </Link>


          <div className="rounded-2xl border border-[#DDE5DC] bg-white p-5 shadow-xl sm:rounded-3xl sm:p-8">

            <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#E5F1E9] text-[#176B45]">
              <LockKeyhole size={27} />
            </div>

            <p className="text-xs font-bold tracking-wider text-[#C58A18]">
              SECURE LOGIN
            </p>

            <h2 className="mt-2 text-3xl font-extrabold">
              Welcome back
            </h2>

            <p className="mt-2 text-sm leading-6 text-gray-500">
              Login to access your Krishiflow dashboard.
            </p>


            {/* Messages */}

            {error && (
              <div className="mt-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
                {error}
              </div>
            )}

            {success && (
              <div className="mt-5 rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-sm font-medium text-green-700">
                {success}
              </div>
            )}


            <form
              onSubmit={handleLogin}
              className="mt-7 space-y-5"
            >

              {/* Mobile */}
              <div>
                <label
                  htmlFor="mobile"
                  className="mb-2 block text-sm font-semibold"
                >
                  Mobile Number
                </label>

                <input
                  id="mobile"
                  type="tel"
                  inputMode="numeric"
                  maxLength={10}
                  value={mobile}
                  onChange={(e) => setMobile(e.target.value)}
                  placeholder="Enter 10-digit mobile number"
                  className="min-h-[52px] w-full rounded-xl border border-gray-300 px-4 text-base outline-none transition focus:border-[#176B45] focus:ring-2 focus:ring-[#176B45]/20"
                />
              </div>


              {/* Password */}
              <div>
                <label
                  htmlFor="password"
                  className="mb-2 block text-sm font-semibold"
                >
                  Password
                </label>

                <div className="relative">

                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    className="min-h-[52px] w-full rounded-xl border border-gray-300 px-4 pr-12 text-base outline-none transition focus:border-[#176B45] focus:ring-2 focus:ring-[#176B45]/20"
                  />

                  <button
                    type="button"
                    onClick={() =>
                      setShowPassword(!showPassword)
                    }
                    className="absolute right-2 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-lg text-gray-500 hover:bg-gray-100"
                  >
                    {showPassword ? (
                      <EyeOff size={19} />
                    ) : (
                      <Eye size={19} />
                    )}
                  </button>

                </div>
              </div>


              {/* Forgot password */}
              <div className="text-right">
                <button
                  type="button"
                  className="text-sm font-semibold text-[#176B45] hover:underline"
                >
                  Forgot password?
                </button>
              </div>


              {/* Login */}
              <button
                type="submit"
                disabled={loading}
                className="min-h-[52px] w-full rounded-xl bg-[#176B45] px-5 py-3.5 font-bold text-white transition hover:bg-[#125638] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? "Logging in..." : "Login"}
              </button>

            </form>


            {/* Divider */}
            <div className="my-6 flex items-center gap-3">
              <div className="h-px flex-1 bg-gray-200" />

              <span className="text-xs text-gray-400">
                OR
              </span>

              <div className="h-px flex-1 bg-gray-200" />
            </div>


            {/* Registration */}
            <Link
              href="/register"
              className="flex min-h-[52px] w-full items-center justify-center rounded-xl border border-[#C58A18] px-5 py-3 font-bold text-[#8A620F] transition hover:bg-[#FFF9EA]"
            >
              Create New Account
            </Link>

          </div>


          <p className="mt-5 text-center text-xs leading-5 text-gray-500">
            Secure authentication powered by Krishiflow.
          </p>

        </div>

      </section>

    </main>
  );
}