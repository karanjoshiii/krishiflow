"use client";

import Link from "next/link";
import {
  ArrowRight,
  Bell,
  CheckCircle2,
  Clock3,
  LogOut,
  Menu,
  Sprout,
  Ticket,
  UserRound,
  Users,
  X,
} from "lucide-react";
import { useEffect, useState } from "react";

type User = {
  id?: string;
  name?: string;
  mobile?: string;
  email?: string;
  role?: string;
};

export default function BuyerDashboard() {
  const [user, setUser] = useState<User | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const savedUser = localStorage.getItem("user");

    if (savedUser) {
      try {
        setUser(JSON.parse(savedUser));
      } catch {
        console.error("Invalid user data.");
      }
    }
  }, []);

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    window.location.replace("/login");
  };

  const officerName = user?.name || "Mandi Officer";

  return (
    <main className="min-h-screen bg-[#F5F7F3] text-[#173B2A]">

      {/* ================= HEADER ================= */}

      <header className="sticky top-0 z-50 border-b border-[#DDE5DC] bg-white/95 backdrop-blur">
        <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">

          {/* LOGO */}

          <Link href="/buyer" className="flex items-center gap-3">

            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#176B45] text-white shadow-sm">
              <Sprout size={24} />
            </div>

            <div>
              <h1 className="text-lg font-black tracking-tight sm:text-xl">
                Krishi
                <span className="text-[#C58A18]">flow</span>
              </h1>

              <p className="hidden text-[9px] font-bold uppercase tracking-[0.18em] text-gray-400 sm:block">
                Mandi Officer Portal
              </p>
            </div>

          </Link>

          {/* DESKTOP NAV */}

          <div className="hidden items-center gap-3 sm:flex">

            <Link
              href="/buyer/bookings"
              className="flex items-center gap-2 rounded-xl border border-[#DDE5DC] px-4 py-2.5 text-sm font-bold transition hover:bg-[#F5F7F3]"
            >
              <Ticket size={17} />
              Farmer Bookings
            </Link>

            <button
              onClick={logout}
              className="flex items-center gap-2 rounded-xl bg-[#176B45] px-4 py-2.5 text-sm font-bold text-white transition hover:bg-[#125638]"
            >
              <LogOut size={17} />
              Logout
            </button>

          </div>

          {/* MOBILE MENU */}

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#DDE5DC] sm:hidden"
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>

        </div>

        {menuOpen && (
          <div className="border-t border-[#DDE5DC] bg-white p-4 sm:hidden">

            <Link
              href="/buyer/bookings"
              className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-bold hover:bg-[#F5F7F3]"
            >
              <Ticket size={18} />
              Farmer Bookings
            </Link>

            <button
              onClick={logout}
              className="mt-2 flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left text-sm font-bold text-red-600 hover:bg-red-50"
            >
              <LogOut size={18} />
              Logout
            </button>

          </div>
        )}
      </header>


      {/* ================= MAIN ================= */}

      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">

        {/* WELCOME */}

        <div className="rounded-3xl bg-[#176B45] p-6 text-white shadow-sm sm:p-8">

          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">

            <div>

              <p className="text-xs font-bold uppercase tracking-[0.18em] text-white/60">
                Mandi Officer Dashboard
              </p>

              <h2 className="mt-2 text-3xl font-black sm:text-4xl">
                Welcome, {officerName}
              </h2>

              <p className="mt-3 max-w-xl text-sm leading-6 text-white/70">
                Manage farmer procurement bookings, review crop requests
                and keep mandi operations running smoothly.
              </p>

            </div>

            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-white/10">
              <UserRound size={32} />
            </div>

          </div>

        </div>


        {/* ================= STATS ================= */}

        <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">

          <StatCard
            icon={<Users size={21} />}
            title="Total Bookings"
            value="--"
            description="Farmer bookings"
          />

          <StatCard
            icon={<Clock3 size={21} />}
            title="Pending"
            value="--"
            description="Waiting for approval"
          />

          <StatCard
            icon={<CheckCircle2 size={21} />}
            title="Accepted"
            value="--"
            description="Approved bookings"
          />

          <StatCard
            icon={<Sprout size={21} />}
            title="Today's Crop"
            value="--"
            description="Procurement activity"
          />

        </div>


        {/* ================= CONTENT ================= */}

        <div className="mt-7 grid gap-7 lg:grid-cols-[1fr_350px]">

          {/* RECENT BOOKINGS */}

          <div className="rounded-3xl border border-[#DDE5DC] bg-white shadow-sm">

            <div className="flex items-center justify-between border-b border-[#E7ECE7] px-5 py-5 sm:px-7">

              <div>

                <p className="text-xs font-bold uppercase tracking-wider text-[#C58A18]">
                  Procurement
                </p>

                <h3 className="mt-1 text-xl font-black">
                  Recent Farmer Bookings
                </h3>

              </div>

              <Link
                href="/buyer/bookings"
                className="flex items-center gap-1 text-xs font-bold text-[#176B45] hover:underline"
              >
                View All
                <ArrowRight size={14} />
              </Link>

            </div>


            {/* EMPTY STATE */}

            <div className="px-5 py-14 text-center sm:px-7">

              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#E5F1E9] text-[#176B45]">
                <Users size={28} />
              </div>

              <h4 className="mt-5 text-lg font-black">
                No bookings loaded yet
              </h4>

              <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-gray-500">
                Farmer bookings will appear here once farmers book
                procurement slots at your mandi.
              </p>

              <Link
                href="/buyer/bookings"
                className="mt-6 inline-flex min-h-[46px] items-center gap-2 rounded-xl bg-[#176B45] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#125638]"
              >
                View Farmer Bookings
                <ArrowRight size={17} />
              </Link>

            </div>

          </div>


          {/* RIGHT SIDE */}

          <div className="space-y-5">

            {/* QUICK ACTIONS */}

            <div className="rounded-3xl border border-[#DDE5DC] bg-white p-5 shadow-sm sm:p-6">

              <p className="text-xs font-bold uppercase tracking-wider text-[#C58A18]">
                Quick Actions
              </p>

              <h3 className="mt-1 text-lg font-black">
                Mandi Operations
              </h3>


              <div className="mt-5 space-y-3">

                <QuickAction
                  href="/buyer/bookings"
                  icon={<Ticket size={19} />}
                  title="Farmer Bookings"
                  description="Review and manage bookings"
                />

                <QuickAction
                  href="/buyer/bookings"
                  icon={<CheckCircle2 size={19} />}
                  title="Approve Requests"
                  description="Accept eligible farmer bookings"
                />

                <QuickAction
                  href="/buyer/bookings"
                  icon={<Sprout size={19} />}
                  title="Crop Procurement"
                  description="View incoming crop requests"
                />

              </div>

            </div>


            {/* NOTIFICATION */}

            <div className="rounded-3xl bg-[#FFF9EA] p-5 sm:p-6">

              <div className="flex gap-3">

                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#C58A18] text-white">
                  <Bell size={19} />
                </div>

                <div>

                  <h3 className="font-black text-[#6E4D0B]">
                    Mandi Updates
                  </h3>

                  <p className="mt-2 text-xs leading-5 text-[#7C6330]">
                    New farmer booking requests and procurement
                    updates will appear here.
                  </p>

                </div>

              </div>

            </div>

          </div>

        </div>


        {/* ================= OFFICER INFO ================= */}

        <div className="mt-7 rounded-3xl border border-[#DDE5DC] bg-white p-5 shadow-sm sm:p-7">

          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">

            <div className="flex items-center gap-4">

              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#E5F1E9] text-[#176B45]">
                <UserRound size={22} />
              </div>

              <div>

                <p className="text-xs font-bold uppercase tracking-wider text-gray-400">
                  Officer Account
                </p>

                <h3 className="mt-1 font-black">
                  {officerName}
                </h3>

                <p className="mt-1 text-xs text-gray-500">
                  {user?.mobile || "Mobile number not available"}
                </p>

              </div>

            </div>

            <button
              onClick={logout}
              className="flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-red-200 px-5 py-2.5 text-sm font-bold text-red-600 transition hover:bg-red-50"
            >
              <LogOut size={17} />
              Logout
            </button>

          </div>

        </div>


        {/* FOOTER */}

        <div className="py-8 text-center">

          <p className="text-xs text-gray-400">
            Krishiflow • Smart Agricultural Procurement System
          </p>

        </div>

      </section>

    </main>
  );
}


/* =========================================================
   STAT CARD
========================================================= */

function StatCard({
  icon,
  title,
  value,
  description,
}: {
  icon: React.ReactNode;
  title: string;
  value: string;
  description: string;
}) {
  return (
    <div className="rounded-2xl border border-[#DDE5DC] bg-white p-5 shadow-sm">

      <div className="flex items-start justify-between">

        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#E5F1E9] text-[#176B45]">
          {icon}
        </div>

      </div>

      <p className="mt-5 text-xs font-bold uppercase tracking-wider text-gray-400">
        {title}
      </p>

      <p className="mt-1 text-3xl font-black text-[#173B2A]">
        {value}
      </p>

      <p className="mt-1 text-xs text-gray-500">
        {description}
      </p>

    </div>
  );
}


/* =========================================================
   QUICK ACTION
========================================================= */

function QuickAction({
  href,
  icon,
  title,
  description,
}: {
  href: string;
  icon: React.ReactNode;
  title: string;
  description: string;
}) {
  return (
    <Link
      href={href}
      className="group flex items-center gap-3 rounded-2xl border border-[#E1E8E1] p-3.5 transition hover:border-[#176B45] hover:bg-[#F7FAF7]"
    >

      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E5F1E9] text-[#176B45] transition group-hover:bg-[#176B45] group-hover:text-white">
        {icon}
      </div>

      <div className="min-w-0 flex-1">

        <p className="text-sm font-black">
          {title}
        </p>

        <p className="mt-0.5 text-xs text-gray-500">
          {description}
        </p>

      </div>

      <ArrowRight
        size={16}
        className="text-gray-400 transition group-hover:translate-x-1 group-hover:text-[#176B45]"
      />

    </Link>
  );
}