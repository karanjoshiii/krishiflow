"use client";

import Link from "next/link";
import {
  ArrowLeft,
  Building2,
  Eye,
  EyeOff,
  Landmark,
  Sprout,
} from "lucide-react";
import { useState } from "react";

type Role = "FARMER" | "BUYER" | "GOVT_OFFICER";

export default function RegisterPage() {
  const [selectedRole, setSelectedRole] = useState<Role>("FARMER");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const roles = [
    {
      id: "FARMER" as Role,
      title: "Farmer",
      description: "Book procurement slots and track payments",
      icon: Sprout,
    },
    {
      id: "BUYER" as Role,
      title: "Buyer / Mandi Officer",
      description: "Manage procurement and mandi operations",
      icon: Building2,
    },
    {
      id: "GOVT_OFFICER" as Role,
      title: "Government Officer",
      description: "Manage schemes and farmer welfare programs",
      icon: Landmark,
    },
  ];

  return (
    <main className="min-h-screen bg-[#F7F8F3] text-[#173B2A]">

      {/* ================= HEADER ================= */}
      <header className="border-b border-[#DDE5DC] bg-white">
        <div className="mx-auto flex min-h-[72px] max-w-7xl items-center px-4 sm:px-6 lg:px-8">

          <Link
            href="/"
            className="flex items-center gap-2.5"
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#176B45] text-white">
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


      {/* ================= REGISTRATION ================= */}
      <section className="px-4 py-8 sm:px-6 sm:py-12 lg:px-8">

        <div className="mx-auto w-full max-w-3xl">

          {/* Back */}
          <Link
            href="/login"
            className="mb-5 inline-flex items-center gap-2 text-sm font-semibold text-[#176B45] hover:underline"
          >
            <ArrowLeft size={17} />
            Back to Login
          </Link>


          {/* Heading */}
          <div className="mb-7">
            <p className="text-xs font-bold tracking-wider text-[#C58A18] sm:text-sm">
              JOIN KRISHIFLOW
            </p>

            <h2 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">
              Create your account
            </h2>

            <p className="mt-2 max-w-2xl text-sm leading-6 text-gray-600 sm:text-base">
              Select your role and provide your basic details to get started
              with Krishiflow.
            </p>
          </div>


          {/* ================= ROLE SELECTION ================= */}
          <div className="mb-6 rounded-2xl border border-[#DDE5DC] bg-white p-4 shadow-sm sm:p-6">

            <h3 className="text-base font-bold sm:text-lg">
              Choose your account type
            </h3>

            <p className="mt-1 text-sm text-gray-500">
              Select the role that best describes you.
            </p>


            <div className="mt-5 grid gap-3 md:grid-cols-3">

              {roles.map((role) => {
                const Icon = role.icon;
                const isSelected = selectedRole === role.id;

                return (
                  <button
                    key={role.id}
                    type="button"
                    onClick={() => setSelectedRole(role.id)}
                    aria-pressed={isSelected}
                    className={`relative min-h-[140px] rounded-2xl border-2 p-4 text-left transition ${
                      isSelected
                        ? "border-[#176B45] bg-[#F0F7F2] shadow-sm"
                        : "border-[#E1E6E1] bg-white hover:border-[#AFC4B4] hover:bg-[#FAFCFA]"
                    }`}
                  >

                    {/* Selection indicator */}
                    <div
                      className={`absolute right-4 top-4 flex h-5 w-5 items-center justify-center rounded-full border-2 ${
                        isSelected
                          ? "border-[#176B45] bg-[#176B45]"
                          : "border-gray-300"
                      }`}
                    >
                      {isSelected && (
                        <span className="h-2 w-2 rounded-full bg-white" />
                      )}
                    </div>


                    <div
                      className={`flex h-11 w-11 items-center justify-center rounded-xl ${
                        isSelected
                          ? "bg-[#176B45] text-white"
                          : "bg-[#EAF1EB] text-[#176B45]"
                      }`}
                    >
                      <Icon size={22} />
                    </div>


                    <h4 className="mt-4 pr-5 text-sm font-bold sm:text-base">
                      {role.title}
                    </h4>

                    <p className="mt-1 text-xs leading-5 text-gray-500">
                      {role.description}
                    </p>

                  </button>
                );
              })}

            </div>
          </div>


          {/* ================= FORM ================= */}
          <form className="rounded-2xl border border-[#DDE5DC] bg-white p-5 shadow-sm sm:p-7">

            <div className="mb-6 border-b border-gray-100 pb-5">
              <h3 className="text-xl font-bold">
                {selectedRole === "FARMER"
                  ? "Farmer Registration"
                  : selectedRole === "BUYER"
                  ? "Buyer / Mandi Officer Registration"
                  : "Government Officer Registration"}
              </h3>

              <p className="mt-1 text-sm text-gray-500">
                Enter your account information below.
              </p>
            </div>


            <div className="grid gap-5 md:grid-cols-2">

              {/* Full Name */}
              <div className="md:col-span-2">
                <label
                  htmlFor="name"
                  className="mb-2 block text-sm font-semibold"
                >
                  Full Name
                </label>

                <input
                  id="name"
                  type="text"
                  autoComplete="name"
                  placeholder="Enter your full name"
                  required
                  className="min-h-[52px] w-full rounded-xl border border-gray-300 px-4 text-base outline-none transition focus:border-[#176B45] focus:ring-2 focus:ring-[#176B45]/20"
                />
              </div>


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
                  autoComplete="tel"
                  placeholder="10-digit mobile number"
                  required
                  className="min-h-[52px] w-full rounded-xl border border-gray-300 px-4 text-base outline-none transition focus:border-[#176B45] focus:ring-2 focus:ring-[#176B45]/20"
                />
              </div>


              {/* Email */}
              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block text-sm font-semibold"
                >
                  Email Address
                  <span className="ml-1 font-normal text-gray-400">
                    (Optional)
                  </span>
                </label>

                <input
                  id="email"
                  type="email"
                  autoComplete="email"
                  placeholder="example@email.com"
                  className="min-h-[52px] w-full rounded-xl border border-gray-300 px-4 text-base outline-none transition focus:border-[#176B45] focus:ring-2 focus:ring-[#176B45]/20"
                />
              </div>


              {/* Farmer-specific field */}
              {selectedRole === "FARMER" && (
                <>
                  <div>
                    <label
                      htmlFor="farmerId"
                      className="mb-2 block text-sm font-semibold"
                    >
                      Kisan ID
                    </label>

                    <input
                      id="farmerId"
                      type="text"
                      placeholder="Enter Kisan ID"
                      className="min-h-[52px] w-full rounded-xl border border-gray-300 px-4 text-base outline-none transition focus:border-[#176B45] focus:ring-2 focus:ring-[#176B45]/20"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="district"
                      className="mb-2 block text-sm font-semibold"
                    >
                      District
                    </label>

                    <input
                      id="district"
                      type="text"
                      placeholder="Enter your district"
                      className="min-h-[52px] w-full rounded-xl border border-gray-300 px-4 text-base outline-none transition focus:border-[#176B45] focus:ring-2 focus:ring-[#176B45]/20"
                    />
                  </div>
                </>
              )}


              {/* Buyer / Mandi Officer fields */}
              {selectedRole === "BUYER" && (
                <>
                  <div>
                    <label
                      htmlFor="center"
                      className="mb-2 block text-sm font-semibold"
                    >
                      Mandi / Procurement Center
                    </label>

                    <input
                      id="center"
                      type="text"
                      placeholder="Enter center name"
                      className="min-h-[52px] w-full rounded-xl border border-gray-300 px-4 text-base outline-none transition focus:border-[#176B45] focus:ring-2 focus:ring-[#176B45]/20"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="designation"
                      className="mb-2 block text-sm font-semibold"
                    >
                      Designation
                    </label>

                    <input
                      id="designation"
                      type="text"
                      placeholder="Enter designation"
                      className="min-h-[52px] w-full rounded-xl border border-gray-300 px-4 text-base outline-none transition focus:border-[#176B45] focus:ring-2 focus:ring-[#176B45]/20"
                    />
                  </div>
                </>
              )}


              {/* Government Officer fields */}
              {selectedRole === "GOVT_OFFICER" && (
                <>
                  <div>
                    <label
                      htmlFor="department"
                      className="mb-2 block text-sm font-semibold"
                    >
                      Department
                    </label>

                    <input
                      id="department"
                      type="text"
                      placeholder="Enter department"
                      className="min-h-[52px] w-full rounded-xl border border-gray-300 px-4 text-base outline-none transition focus:border-[#176B45] focus:ring-2 focus:ring-[#176B45]/20"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="designation"
                      className="mb-2 block text-sm font-semibold"
                    >
                      Designation
                    </label>

                    <input
                      id="designation"
                      type="text"
                      placeholder="Enter designation"
                      className="min-h-[52px] w-full rounded-xl border border-gray-300 px-4 text-base outline-none transition focus:border-[#176B45] focus:ring-2 focus:ring-[#176B45]/20"
                    />
                  </div>
                </>
              )}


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
                    autoComplete="new-password"
                    placeholder="Create a password"
                    required
                    className="min-h-[52px] w-full rounded-xl border border-gray-300 px-4 pr-12 text-base outline-none transition focus:border-[#176B45] focus:ring-2 focus:ring-[#176B45]/20"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label={
                      showPassword
                        ? "Hide password"
                        : "Show password"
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


              {/* Confirm Password */}
              <div>
                <label
                  htmlFor="confirmPassword"
                  className="mb-2 block text-sm font-semibold"
                >
                  Confirm Password
                </label>

                <div className="relative">
                  <input
                    id="confirmPassword"
                    type={showConfirmPassword ? "text" : "password"}
                    autoComplete="new-password"
                    placeholder="Confirm your password"
                    required
                    className="min-h-[52px] w-full rounded-xl border border-gray-300 px-4 pr-12 text-base outline-none transition focus:border-[#176B45] focus:ring-2 focus:ring-[#176B45]/20"
                  />

                  <button
                    type="button"
                    onClick={() =>
                      setShowConfirmPassword(!showConfirmPassword)
                    }
                    aria-label={
                      showConfirmPassword
                        ? "Hide confirm password"
                        : "Show confirm password"
                    }
                    className="absolute right-2 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-lg text-gray-500 hover:bg-gray-100"
                  >
                    {showConfirmPassword ? (
                      <EyeOff size={19} />
                    ) : (
                      <Eye size={19} />
                    )}
                  </button>
                </div>
              </div>

            </div>


            {/* Terms */}
            <div className="mt-6 flex items-start gap-3">
              <input
                id="terms"
                type="checkbox"
                required
                className="mt-1 h-4 w-4 accent-[#176B45]"
              />

              <label
                htmlFor="terms"
                className="text-xs leading-5 text-gray-600"
              >
                I agree to the Krishiflow terms of service and understand that
                my information will be used to provide procurement and
                agricultural services.
              </label>
            </div>


            {/* Submit */}
            <button
              type="submit"
              className="mt-6 min-h-[54px] w-full rounded-xl bg-[#176B45] px-5 py-3.5 font-bold text-white transition hover:bg-[#125638] focus:outline-none focus:ring-2 focus:ring-[#176B45] focus:ring-offset-2"
            >
              Create {selectedRole === "FARMER"
                ? "Farmer"
                : selectedRole === "BUYER"
                ? "Buyer Account"
                : "Government Officer Account"}
            </button>


            {/* Login */}
            <p className="mt-6 text-center text-sm text-gray-600">
              Already have an account?{" "}
              <Link
                href="/login"
                className="font-bold text-[#176B45] hover:underline"
              >
                Login
              </Link>
            </p>

          </form>

        </div>
      </section>

    </main>
  );
}