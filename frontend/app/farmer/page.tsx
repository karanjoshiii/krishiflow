"use client";

import Link from "next/link";
import {
  Bell,
  CalendarDays,
  ChevronRight,
  Clock3,
  FileText,
  IndianRupee,
  LogOut,
  Menu,
  PackageCheck,
  QrCode,
  Sprout,
  Truck,
  UserRound,
  X,
} from "lucide-react";
import { useEffect, useState } from "react";

type User = {
  id: string;
  name: string;
  mobile: string;
  email?: string | null;
  role: string;
};

export default function FarmerDashboard() {
  const [user, setUser] = useState<User | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const storedUser = localStorage.getItem("user");

    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser));
      } catch {
        localStorage.removeItem("user");
      }
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    window.location.href = "/login";
  };

  return (
    <main className="min-h-screen bg-[#F7F8F3] text-[#173B2A]">

      {/* ================= HEADER ================= */}
      <header className="sticky top-0 z-40 border-b border-[#DDE5DC] bg-white">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">

          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#176B45] text-white">
              <Sprout size={22} />
            </div>

            <div>
              <h1 className="text-lg font-extrabold">
                Krishi<span className="text-[#C58A18]">flow</span>
              </h1>

              <p className="hidden text-[9px] font-medium uppercase tracking-wider text-gray-500 sm:block">
                Farmer Portal
              </p>
            </div>
          </Link>


          {/* Desktop User */}
          <div className="hidden items-center gap-4 sm:flex">

            <button
              aria-label="Notifications"
              className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-gray-200 bg-white hover:bg-gray-50"
            >
              <Bell size={19} />

              {/* Only indicator — not fake notification data */}
              <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-[#C58A18]" />
            </button>


            <div className="flex items-center gap-3 border-l border-gray-200 pl-4">

              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#E5F1E9] text-[#176B45]">
                <UserRound size={19} />
              </div>

              <div className="max-w-[180px]">
                <p className="truncate text-sm font-bold">
                  {user?.name || "Loading..."}
                </p>

                <p className="text-xs text-gray-500">
                  Farmer
                </p>
              </div>

            </div>

            <button
              onClick={handleLogout}
              className="flex items-center gap-2 rounded-xl border border-gray-200 px-3 py-2 text-sm font-semibold text-gray-600 hover:bg-gray-50"
            >
              <LogOut size={16} />
              Logout
            </button>

          </div>


          {/* Mobile Menu */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Open menu"
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-gray-200 sm:hidden"
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>

        </div>


        {/* Mobile Menu */}
        {menuOpen && (
          <div className="border-t border-gray-100 bg-white px-4 py-4 sm:hidden">

            <div className="mb-4 flex items-center gap-3 rounded-xl bg-[#F7F8F3] p-3">

              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#E5F1E9] text-[#176B45]">
                <UserRound size={18} />
              </div>

              <div>
                <p className="text-sm font-bold">
                  {user?.name || "Loading..."}
                </p>

                <p className="text-xs text-gray-500">
                  Farmer
                </p>
              </div>

            </div>

            <button
              onClick={handleLogout}
              className="flex w-full items-center gap-2 rounded-xl border border-gray-200 px-4 py-3 text-sm font-semibold text-gray-600"
            >
              <LogOut size={17} />
              Logout
            </button>

          </div>
        )}

      </header>


      {/* ================= MAIN ================= */}
      <section className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8">


        {/* Welcome */}
        <div className="mb-7">

          <p className="text-sm font-semibold text-[#C58A18]">
            FARMER PORTAL
          </p>

          <h2 className="mt-1 text-2xl font-extrabold tracking-tight sm:text-3xl">
            Welcome, {user?.name || "Farmer"} 👋
          </h2>

          <p className="mt-2 max-w-2xl text-sm leading-6 text-gray-600 sm:text-base">
            Manage your crop procurement, queue status and payments from one
            place.
          </p>

        </div>


        {/* ================= QUICK ACTIONS ================= */}
        <div className="mb-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">

          <DashboardAction
            icon={<CalendarDays size={22} />}
            title="Book Procurement Slot"
            description="Choose a suitable procurement date and time."
            href="/farmer/book-slot"
          />

          <DashboardAction
            icon={<QrCode size={22} />}
            title="My Digital Token"
            description="View your active procurement token."
            href="/farmer/token"
          />

          <DashboardAction
            icon={<Clock3 size={22} />}
            title="Track Queue"
            description="Check your current procurement position."
            href="/farmer/queue"
          />

          <DashboardAction
            icon={<IndianRupee size={22} />}
            title="Payment Status"
            description="Track your procurement payment."
            href="/farmer/payments"
          />

        </div>


        {/* ================= CURRENT PROCUREMENT ================= */}
        <section className="mb-6 rounded-2xl border border-[#DDE5DC] bg-white p-5 shadow-sm sm:p-6">

          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">

            <div>
              <h3 className="text-lg font-bold">
                Current Procurement
              </h3>

              <p className="mt-1 text-sm text-gray-500">
                Your active procurement information will appear here.
              </p>
            </div>

            <PackageCheck
              className="hidden text-[#176B45] sm:block"
              size={25}
            />

          </div>


          {/* Empty state */}
          <div className="mt-5 rounded-xl border border-dashed border-[#CBD8CE] bg-[#FAFCFA] px-5 py-8 text-center">

            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#E5F1E9] text-[#176B45]">
              <PackageCheck size={22} />
            </div>

            <h4 className="mt-4 font-bold">
              No active procurement
            </h4>

            <p className="mx-auto mt-1 max-w-md text-sm leading-5 text-gray-500">
              Once you book a procurement slot, your token, assigned center
              and queue status will appear here.
            </p>

            <Link
              href="/farmer/book-slot"
              className="mt-5 inline-flex min-h-[46px] items-center justify-center rounded-xl bg-[#176B45] px-5 py-3 text-sm font-bold text-white hover:bg-[#125638]"
            >
              Book a Slot
              <ChevronRight size={17} className="ml-1" />
            </Link>

          </div>

        </section>


        {/* ================= INFORMATION CARDS ================= */}
        <div className="grid gap-6 lg:grid-cols-2">


          {/* Queue */}
          <section className="rounded-2xl border border-[#DDE5DC] bg-white p-5 shadow-sm sm:p-6">

            <div className="flex items-center gap-3">

              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#E5F1E9] text-[#176B45]">
                <Truck size={21} />
              </div>

              <div>
                <h3 className="font-bold">
                  Queue & Waiting Time
                </h3>

                <p className="text-xs text-gray-500">
                  Real-time procurement progress
                </p>
              </div>

            </div>


            <div className="mt-5 rounded-xl bg-[#F7F8F3] p-5 text-center">

              <p className="text-sm font-semibold text-gray-500">
                No active queue
              </p>

              <p className="mt-1 text-xs text-gray-400">
                Queue information will be available after slot booking.
              </p>

            </div>

          </section>


          {/* Payment */}
          <section className="rounded-2xl border border-[#DDE5DC] bg-white p-5 shadow-sm sm:p-6">

            <div className="flex items-center gap-3">

              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#FFF4D8] text-[#8A620F]">
                <IndianRupee size={21} />
              </div>

              <div>
                <h3 className="font-bold">
                  DBT Payment
                </h3>

                <p className="text-xs text-gray-500">
                  Direct Benefit Transfer tracking
                </p>
              </div>

            </div>


            <div className="mt-5 rounded-xl bg-[#F7F8F3] p-5 text-center">

              <p className="text-sm font-semibold text-gray-500">
                No payment record
              </p>

              <p className="mt-1 text-xs text-gray-400">
                Your payment details will appear after procurement.
              </p>

            </div>

          </section>

        </div>


        {/* ================= ACCOUNT INFO ================= */}
        <section className="mt-6 rounded-2xl border border-[#DDE5DC] bg-white p-5 shadow-sm sm:p-6">

          <div className="flex items-center gap-3">

            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#E5F1E9] text-[#176B45]">
              <UserRound size={21} />
            </div>

            <div>
              <h3 className="font-bold">
                Account Information
              </h3>

              <p className="text-xs text-gray-500">
                Details associated with your Krishiflow account
              </p>
            </div>

          </div>


          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">

            <InfoItem
              label="Name"
              value={user?.name || "Loading..."}
            />

            <InfoItem
              label="Mobile Number"
              value={user?.mobile || "Loading..."}
            />

            <InfoItem
              label="Email"
              value={user?.email || "Not provided"}
            />

            <InfoItem
              label="Account Type"
              value={user?.role || "Loading..."}
            />

          </div>

        </section>


        {/* Footer note */}
        <div className="mt-6 flex items-start gap-3 rounded-xl border border-[#DDE5DC] bg-white p-4">

          <FileText
            size={18}
            className="mt-0.5 shrink-0 text-[#176B45]"
          />

          <p className="text-xs leading-5 text-gray-500">
            Procurement, queue and payment information shown here will be
            fetched from your Krishiflow account. No placeholder transaction
            data is used.
          </p>

        </div>

      </section>

    </main>
  );
}


/* ================= ACTION CARD ================= */

function DashboardAction({
  icon,
  title,
  description,
  href,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
  href: string;
}) {
  return (
    <Link
      href={href}
      className="group rounded-2xl border border-[#DDE5DC] bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-[#AFC4B4] hover:shadow-md focus:outline-none focus:ring-2 focus:ring-[#176B45] focus:ring-offset-2"
    >

      <div className="flex items-start justify-between">

        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#E5F1E9] text-[#176B45]">
          {icon}
        </div>

        <ChevronRight
          size={19}
          className="text-gray-400 transition group-hover:translate-x-1 group-hover:text-[#176B45]"
        />

      </div>

      <h3 className="mt-4 text-sm font-bold">
        {title}
      </h3>

      <p className="mt-1 text-xs leading-5 text-gray-500">
        {description}
      </p>

    </Link>
  );
}


/* ================= INFO ITEM ================= */

function InfoItem({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-xl border border-gray-100 bg-[#FAFCFA] p-4">

      <p className="text-xs font-medium text-gray-500">
        {label}
      </p>

      <p className="mt-1 break-words text-sm font-bold">
        {value}
      </p>

    </div>
  );
}