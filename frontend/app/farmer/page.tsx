"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  ArrowRight,
  Bell,
  CalendarDays,
  ChevronRight,
  Clock3,
  IndianRupee,
  Leaf,
  LogOut,
  Menu,
  MapPin,
  Sprout,
  Ticket,
  TrendingUp,
  UserRound,
  X,
} from "lucide-react";

type User = {
  id?: number | string;
  name?: string;
  mobile?: string;
  email?: string;
  role?: string;
};

export default function FarmerDashboard() {
  const [user, setUser] = useState<User | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const storedUser = localStorage.getItem("user");

    if (!storedUser) {
      window.location.href = "/login";
      return;
    }

    try {
      const parsedUser = JSON.parse(storedUser);

      if (parsedUser.role !== "FARMER") {
        window.location.href = "/";
        return;
      }

      setUser(parsedUser);
    } catch {
      localStorage.removeItem("user");
      localStorage.removeItem("token");
      window.location.href = "/login";
    }
  }, []);

  function logout() {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    window.location.href = "/login";
  }

  if (!user) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#f7faf5]">
        <div className="flex flex-col items-center gap-4">
          <div className="flex h-12 w-12 animate-pulse items-center justify-center rounded-2xl bg-emerald-100 text-emerald-700">
            <Sprout size={25} />
          </div>

          <p className="text-sm font-semibold text-slate-500">
            Loading your dashboard...
          </p>
        </div>
      </main>
    );
  }

  const firstName = user.name?.split(" ")[0] || "Farmer";

  return (
    <main className="min-h-screen bg-[#f5f8f3] text-slate-900">

      {/* =====================================================
          TOP NAVBAR
      ===================================================== */}

      <header className="sticky top-0 z-50 border-b border-emerald-900/10 bg-white/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-[1500px] items-center justify-between px-5 py-4 lg:px-8">

          {/* Logo */}
          <Link href="/farmer" className="flex items-center gap-3">

            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-700 text-white shadow-lg shadow-emerald-700/20">
              <Sprout size={25} />
            </div>

            <div>
              <h1 className="text-xl font-black tracking-tight text-emerald-950">
                Krishi<span className="text-amber-600">flow</span>
              </h1>

              <p className="hidden text-[9px] font-bold uppercase tracking-[0.18em] text-slate-400 sm:block">
                Farmer Portal
              </p>
            </div>

          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-2 md:flex">

            <NavLink
              href="/farmer"
              icon={<Sprout size={17} />}
              text="Dashboard"
              active
            />

            <NavLink
              href="/farmer/sell"
              icon={<Leaf size={17} />}
              text="Sell Crop"
            />

            <NavLink
              href="/farmer/mandi"
              icon={<MapPin size={17} />}
              text="Find Mandi"
            />

            <NavLink
              href="/farmer/booking"
              icon={<CalendarDays size={17} />}
              text="Book Slot"
            />

            <NavLink
              href="/farmer/ticket"
              icon={<Ticket size={17} />}
              text="My Ticket"
            />

          </nav>

          {/* User */}
          <div className="hidden items-center gap-3 md:flex">

            <button className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-500 transition hover:border-emerald-200 hover:text-emerald-700">
              <Bell size={18} />

              <span className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-amber-500" />
            </button>

            <div className="h-8 w-px bg-slate-200" />

            <div className="flex items-center gap-3">

              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-100 font-black text-emerald-700">
                {firstName.charAt(0).toUpperCase()}
              </div>

              <div className="max-w-[130px]">
                <p className="truncate text-sm font-black text-slate-800">
                  {user.name}
                </p>

                <p className="text-xs text-slate-400">
                  Farmer
                </p>
              </div>

            </div>

            <button
              onClick={logout}
              className="ml-2 rounded-xl p-2 text-slate-400 transition hover:bg-red-50 hover:text-red-600"
              title="Logout"
            >
              <LogOut size={18} />
            </button>

          </div>

          {/* Mobile menu */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="rounded-xl border border-slate-200 p-2.5 text-slate-600 md:hidden"
          >
            {menuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>

        </div>

        {/* Mobile navigation */}
        {menuOpen && (
          <div className="border-t border-slate-100 bg-white px-5 py-4 md:hidden">

            <div className="space-y-1">

              <MobileLink
                href="/farmer"
                text="Dashboard"
                onClick={() => setMenuOpen(false)}
              />

              <MobileLink
                href="/farmer/sell"
                text="Sell Crop"
                onClick={() => setMenuOpen(false)}
              />

              <MobileLink
                href="/farmer/mandi"
                text="Find Mandi & Prices"
                onClick={() => setMenuOpen(false)}
              />

              <MobileLink
                href="/farmer/booking"
                text="Book Slot"
                onClick={() => setMenuOpen(false)}
              />

              <MobileLink
                href="/farmer/ticket"
                text="My Ticket"
                onClick={() => setMenuOpen(false)}
              />

              <button
                onClick={logout}
                className="mt-3 flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-bold text-red-600 hover:bg-red-50"
              >
                <LogOut size={17} />
                Logout
              </button>

            </div>

          </div>
        )}
      </header>


      {/* =====================================================
          MAIN CONTENT
      ===================================================== */}

      <div className="mx-auto max-w-[1500px] px-5 py-7 lg:px-8 lg:py-10">

        {/* Welcome */}
        <section className="relative overflow-hidden rounded-[2rem] bg-emerald-950 p-7 shadow-xl shadow-emerald-950/10 sm:p-9 lg:p-11">

          {/* Background decoration */}
          <div className="absolute -right-24 -top-32 h-80 w-80 rounded-full bg-emerald-700/30 blur-3xl" />

          <div className="absolute -bottom-40 left-1/3 h-80 w-80 rounded-full bg-amber-500/10 blur-3xl" />

          <div className="relative grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">

            <div>

              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-emerald-700/50 bg-emerald-900/60 px-3.5 py-2 text-xs font-bold text-emerald-300">
                <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
                Farmer Portal
              </div>

              <h2 className="text-3xl font-black tracking-tight text-white sm:text-4xl lg:text-5xl">
                Namaste, {firstName} 👋
              </h2>

              <p className="mt-4 max-w-2xl text-sm leading-6 text-emerald-100/60 sm:text-base">
                Welcome to your Krishiflow dashboard. Plan your mandi visit,
                manage your crops and track your procurement journey from one
                place.
              </p>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row">

                <Link
                  href="/farmer/sell"
                  className="group flex items-center justify-center gap-2 rounded-xl bg-amber-500 px-5 py-3.5 text-sm font-black text-emerald-950 transition hover:-translate-y-0.5 hover:bg-amber-400"
                >
                  Start selling
                  <ArrowRight
                    size={17}
                    className="transition group-hover:translate-x-1"
                  />
                </Link>

                <Link
                  href="/farmer/mandi"
                  className="flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-5 py-3.5 text-sm font-bold text-white transition hover:bg-white/10"
                >
                  Explore mandis
                  <MapPin size={17} />
                </Link>

              </div>

            </div>

            {/* Profile mini card */}
            <div className="hidden min-w-[250px] rounded-3xl border border-white/10 bg-white/5 p-5 backdrop-blur-sm lg:block">

              <p className="text-xs font-bold uppercase tracking-wider text-emerald-300/50">
                Account
              </p>

              <div className="mt-5 flex items-center gap-4">

                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-700 text-xl font-black text-white">
                  {firstName.charAt(0).toUpperCase()}
                </div>

                <div className="min-w-0">
                  <p className="truncate font-black text-white">
                    {user.name}
                  </p>

                  <p className="mt-1 text-xs text-emerald-100/40">
                    +91 {user.mobile}
                  </p>
                </div>

              </div>

              <div className="mt-5 border-t border-white/10 pt-4">

                <p className="text-xs text-emerald-100/40">
                  Account status
                </p>

                <div className="mt-2 flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-emerald-400" />
                  <span className="text-sm font-bold text-emerald-300">
                    Active
                  </span>
                </div>

              </div>

            </div>

          </div>
        </section>


        {/* =====================================================
            QUICK ACTIONS
        ===================================================== */}

        <section className="mt-8">

          <div className="flex items-end justify-between">

            <div>
              <p className="text-xs font-black uppercase tracking-[0.18em] text-amber-600">
                Quick actions
              </p>

              <h3 className="mt-1 text-2xl font-black tracking-tight text-emerald-950">
                What would you like to do?
              </h3>
            </div>

          </div>

          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">

            <ActionCard
              href="/farmer/sell"
              icon={<Leaf size={23} />}
              title="Sell your crop"
              text="Add the crop you want to take to the mandi."
              accent="green"
            />

            <ActionCard
              href="/farmer/mandi"
              icon={<MapPin size={23} />}
              title="Find a mandi"
              text="Explore procurement centers and available information."
              accent="gold"
            />

            <ActionCard
              href="/farmer/booking"
              icon={<CalendarDays size={23} />}
              title="Book a slot"
              text="Choose a date and time for your mandi visit."
              accent="blue"
            />

            <ActionCard
              href="/farmer/ticket"
              icon={<Ticket size={23} />}
              title="View ticket"
              text="Access your confirmed procurement ticket."
              accent="purple"
            />

          </div>
        </section>


        {/* =====================================================
            STATUS CARDS
        ===================================================== */}

        <section className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">

          <StatusCard
            icon={<Leaf size={20} />}
            label="My Crops"
            value="—"
            description="No crop data loaded"
          />

          <StatusCard
            icon={<CalendarDays size={20} />}
            label="Upcoming Slot"
            value="—"
            description="No booking data loaded"
          />

          <StatusCard
            icon={<Ticket size={20} />}
            label="Active Ticket"
            value="—"
            description="No active ticket"
          />

          <StatusCard
            icon={<TrendingUp size={20} />}
            label="Procurement"
            value="—"
            description="No transaction data"
          />

        </section>


        {/* =====================================================
            LOWER CONTENT
        ===================================================== */}

        <section className="mt-8 grid gap-5 lg:grid-cols-[1.35fr_0.65fr]">

          {/* Journey */}
          <div className="rounded-[1.7rem] border border-slate-200 bg-white p-6 shadow-sm sm:p-7">

            <div className="flex items-start justify-between">

              <div>
                <p className="text-xs font-black uppercase tracking-[0.18em] text-emerald-600">
                  Your journey
                </p>

                <h3 className="mt-1 text-xl font-black text-emerald-950">
                  From crop to procurement
                </h3>
              </div>

              <Sprout
                size={25}
                className="text-emerald-200"
              />

            </div>

            <div className="mt-7 grid gap-4 sm:grid-cols-3">

              <JourneyStep
                number="01"
                icon={<Leaf size={19} />}
                title="List crop"
                text="Tell us what you want to sell."
                href="/farmer/sell"
              />

              <JourneyStep
                number="02"
                icon={<MapPin size={19} />}
                title="Choose mandi"
                text="Find the right procurement center."
                href="/farmer/mandi"
              />

              <JourneyStep
                number="03"
                icon={<CalendarDays size={19} />}
                title="Book slot"
                text="Reserve your visit digitally."
                href="/farmer/booking"
              />

            </div>

          </div>


          {/* Government schemes */}
          <div className="relative overflow-hidden rounded-[1.7rem] bg-amber-50 p-6 sm:p-7">

            <div className="absolute -right-12 -top-12 h-32 w-32 rounded-full bg-amber-200/40 blur-2xl" />

            <div className="relative">

              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-100 text-amber-700">
                <IndianRupee size={21} />
              </div>

              <p className="mt-5 text-xs font-black uppercase tracking-[0.18em] text-amber-700">
                Government support
              </p>

              <h3 className="mt-2 text-xl font-black text-amber-950">
                Explore farmer schemes
              </h3>

              <p className="mt-3 text-sm leading-6 text-amber-900/60">
                Discover government schemes and support information available
                through Krishiflow.
              </p>

              <Link
                href="/government/schemes"
                className="mt-6 inline-flex items-center gap-1 text-sm font-black text-amber-800 transition hover:gap-2"
              >
                Explore schemes
                <ChevronRight size={16} />
              </Link>

            </div>

          </div>

        </section>


        {/* =====================================================
            HELP
        ===================================================== */}

        <section className="mt-8 rounded-[1.7rem] border border-emerald-900/10 bg-emerald-50 p-6 sm:p-7">

          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">

            <div className="flex items-start gap-4">

              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700">
                <UserRound size={20} />
              </div>

              <div>
                <h3 className="font-black text-emerald-950">
                  Need help?
                </h3>

                <p className="mt-1 text-sm text-emerald-900/50">
                  Your Krishiflow dashboard will keep your procurement journey
                  organized in one place.
                </p>
              </div>

            </div>

            <div className="flex items-center gap-2 text-xs font-bold text-emerald-700">
              <Clock3 size={15} />
              Simple. Transparent. Organized.
            </div>

          </div>

        </section>

      </div>


      {/* =====================================================
          FOOTER
      ===================================================== */}

      <footer className="border-t border-slate-200 bg-white">

        <div className="mx-auto flex max-w-[1500px] flex-col gap-3 px-5 py-7 sm:flex-row sm:items-center sm:justify-between lg:px-8">

          <div className="flex items-center gap-2">

            <Sprout size={19} className="text-emerald-700" />

            <span className="font-black text-emerald-950">
              Krishi<span className="text-amber-600">flow</span>
            </span>

          </div>

          <p className="text-xs text-slate-400">
            Smart agricultural procurement platform
          </p>

        </div>

      </footer>

    </main>
  );
}


/* ============================================================
   NAV LINK
============================================================ */

function NavLink({
  href,
  icon,
  text,
  active = false,
}: {
  href: string;
  icon: React.ReactNode;
  text: string;
  active?: boolean;
}) {
  return (
    <Link
      href={href}
      className={`flex items-center gap-2 rounded-xl px-3.5 py-2.5 text-sm font-bold transition ${
        active
          ? "bg-emerald-50 text-emerald-700"
          : "text-slate-500 hover:bg-slate-50 hover:text-emerald-700"
      }`}
    >
      {icon}
      {text}
    </Link>
  );
}


/* ============================================================
   MOBILE LINK
============================================================ */

function MobileLink({
  href,
  text,
  onClick,
}: {
  href: string;
  text: string;
  onClick: () => void;
}) {
  return (
    <Link
      href={href}
      onClick={onClick}
      className="block rounded-xl px-4 py-3 text-sm font-bold text-slate-600 hover:bg-emerald-50 hover:text-emerald-700"
    >
      {text}
    </Link>
  );
}


/* ============================================================
   ACTION CARD
============================================================ */

function ActionCard({
  href,
  icon,
  title,
  text,
  accent,
}: {
  href: string;
  icon: React.ReactNode;
  title: string;
  text: string;
  accent: "green" | "gold" | "blue" | "purple";
}) {
  const styles = {
    green: "bg-emerald-50 text-emerald-700 group-hover:bg-emerald-700",
    gold: "bg-amber-50 text-amber-700 group-hover:bg-amber-500",
    blue: "bg-sky-50 text-sky-700 group-hover:bg-sky-600",
    purple: "bg-violet-50 text-violet-700 group-hover:bg-violet-600",
  };

  return (
    <Link
      href={href}
      className="group rounded-[1.5rem] border border-slate-200 bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-emerald-950/5"
    >
      <div
        className={`flex h-11 w-11 items-center justify-center rounded-xl transition group-hover:text-white ${styles[accent]}`}
      >
        {icon}
      </div>

      <h4 className="mt-5 font-black text-slate-900">
        {title}
      </h4>

      <p className="mt-2 min-h-[48px] text-xs leading-5 text-slate-500">
        {text}
      </p>

      <div className="mt-4 flex items-center gap-1 text-xs font-black text-emerald-700">
        Open
        <ArrowRight
          size={14}
          className="transition group-hover:translate-x-1"
        />
      </div>
    </Link>
  );
}


/* ============================================================
   STATUS CARD
============================================================ */

function StatusCard({
  icon,
  label,
  value,
  description,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  description: string;
}) {
  return (
    <div className="rounded-[1.4rem] border border-slate-200 bg-white p-5 shadow-sm">

      <div className="flex items-center justify-between">

        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-50 text-emerald-700">
          {icon}
        </div>

        <span className="text-2xl font-black text-slate-200">
          —
        </span>

      </div>

      <p className="mt-5 text-xs font-bold uppercase tracking-wider text-slate-400">
        {label}
      </p>

      <p className="mt-1 text-2xl font-black text-emerald-950">
        {value}
      </p>

      <p className="mt-1 text-xs text-slate-400">
        {description}
      </p>

    </div>
  );
}


/* ============================================================
   JOURNEY STEP
============================================================ */

function JourneyStep({
  number,
  icon,
  title,
  text,
  href,
}: {
  number: string;
  icon: React.ReactNode;
  title: string;
  text: string;
  href: string;
}) {
  return (
    <Link
      href={href}
      className="group rounded-2xl border border-slate-100 bg-slate-50 p-5 transition hover:border-emerald-200 hover:bg-emerald-50"
    >
      <div className="flex items-center justify-between">

        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white text-emerald-700 shadow-sm">
          {icon}
        </div>

        <span className="text-xs font-black text-slate-200">
          {number}
        </span>

      </div>

      <h4 className="mt-5 text-sm font-black text-slate-800">
        {title}
      </h4>

      <p className="mt-2 text-xs leading-5 text-slate-400">
        {text}
      </p>

      <div className="mt-4 text-xs font-black text-emerald-700">
        Continue →
      </div>

    </Link>
  );
}