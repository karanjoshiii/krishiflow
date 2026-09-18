"use client";

import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  CalendarDays,
  CheckCircle2,
  ChevronRight,
  Clock3,
  Landmark,
  Leaf,
  Menu,
  Mic,
  PhoneCall,
  ShieldCheck,
  Sprout,
  TrendingUp,
  Users,
  X,
} from "lucide-react";
import { useState } from "react";

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <main className="min-h-screen bg-[#f7faf5] text-slate-900">
      {/* NAVBAR */}
      <nav className="sticky top-0 z-50 border-b border-emerald-900/10 bg-[#f7faf5]/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">
          {/* LOGO */}
          <Link href="/" className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-700 text-white shadow-lg shadow-emerald-700/20">
              <Sprout size={25} strokeWidth={2.2} />
            </div>

            <div>
              <h1 className="text-xl font-black tracking-tight text-emerald-950">
                Krishi<span className="text-amber-600">flow</span>
              </h1>

              <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-500">
                Smart Mandi Platform
              </p>
            </div>
          </Link>

          {/* DESKTOP NAV */}
          <div className="hidden items-center gap-8 md:flex">
            <a
              href="#how"
              className="text-sm font-semibold text-slate-600 transition hover:text-emerald-700"
            >
              How it works
            </a>

            <a
              href="#roles"
              className="text-sm font-semibold text-slate-600 transition hover:text-emerald-700"
            >
              Portals
            </a>

            <a
              href="#benefits"
              className="text-sm font-semibold text-slate-600 transition hover:text-emerald-700"
            >
              Benefits
            </a>

            <Link
              href="/login"
              className="rounded-xl border border-emerald-800/20 px-5 py-2.5 text-sm font-bold text-emerald-800 transition hover:bg-emerald-50"
            >
              Login
            </Link>

            <Link
              href="/register"
              className="rounded-xl bg-emerald-700 px-5 py-2.5 text-sm font-bold text-white shadow-lg shadow-emerald-700/20 transition hover:-translate-y-0.5 hover:bg-emerald-800"
            >
              Get Started
            </Link>
          </div>

          {/* MOBILE BUTTON */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="rounded-xl border border-slate-200 p-2.5 md:hidden"
            aria-label="Toggle menu"
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {/* MOBILE MENU */}
        {menuOpen && (
          <div className="border-t border-slate-200 bg-white px-5 py-5 md:hidden">
            <div className="flex flex-col gap-4">
              <a href="#how" onClick={() => setMenuOpen(false)}>
                How it works
              </a>

              <a href="#roles" onClick={() => setMenuOpen(false)}>
                Portals
              </a>

              <a href="#benefits" onClick={() => setMenuOpen(false)}>
                Benefits
              </a>

              <Link href="/login" className="font-semibold text-emerald-700">
                Login
              </Link>

              <Link
                href="/register"
                className="rounded-xl bg-emerald-700 px-4 py-3 text-center font-bold text-white"
              >
                Get Started
              </Link>

              <Link
                href="/ivr"
                className="flex items-center justify-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 font-bold text-emerald-800"
              >
                <PhoneCall size={18} />
                Call & Book as Guest
              </Link>
            </div>
          </div>
        )}
      </nav>

      {/* HERO */}
      <section className="relative overflow-hidden">
        {/* Decorative background */}
        <div className="absolute -left-32 top-20 h-80 w-80 rounded-full bg-emerald-200/40 blur-3xl" />
        <div className="absolute -right-32 top-10 h-96 w-96 rounded-full bg-amber-100/70 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl gap-12 px-5 pb-20 pt-16 lg:grid-cols-[1.05fr_0.95fr] lg:px-8 lg:pb-28 lg:pt-24">
          {/* LEFT */}
          <div className="flex flex-col justify-center">
            <div className="mb-6 inline-flex w-fit items-center gap-2 rounded-full border border-emerald-200 bg-white/80 px-4 py-2 text-xs font-bold text-emerald-800 shadow-sm">
              <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" />
              Smarter agricultural procurement
            </div>

            <h2 className="max-w-3xl text-5xl font-black leading-[1.02] tracking-tight text-emerald-950 sm:text-6xl lg:text-7xl">
              From harvest
              <br />
              <span className="text-emerald-700">to mandi,</span>
              <br />
              without the wait.
            </h2>

            <p className="mt-7 max-w-xl text-lg leading-8 text-slate-600">
              Krishiflow connects farmers, mandi officers and government
              procurement services in one simple digital platform — making
              procurement faster, transparent and easier.
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/register"
                className="group flex items-center justify-center gap-2 rounded-2xl bg-emerald-700 px-7 py-4 font-bold text-white shadow-xl shadow-emerald-700/20 transition hover:-translate-y-1 hover:bg-emerald-800"
              >
                Start with Krishiflow

                <ArrowRight
                  size={19}
                  className="transition group-hover:translate-x-1"
                />
              </Link>

              <a
                href="#how"
                className="flex items-center justify-center gap-2 rounded-2xl border border-slate-300 bg-white px-7 py-4 font-bold text-slate-700 transition hover:border-emerald-300 hover:bg-emerald-50"
              >
                See how it works
                <ChevronRight size={18} />
              </a>
            </div>

            {/* CALL & BOOK */}
            <div className="mt-5 max-w-xl rounded-2xl border border-emerald-200 bg-white p-4 shadow-sm">
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700">
                  <PhoneCall size={23} />
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="font-black text-emerald-950">
                      Call & Book as Guest
                    </p>

                    <span className="rounded-full bg-amber-100 px-2.5 py-1 text-[9px] font-black uppercase tracking-wider text-amber-700">
                      IVR
                    </span>
                  </div>

                  <p className="mt-1 text-xs leading-5 text-slate-500">
                    No smartphone required • Enter mobile number and start
                    booking
                  </p>
                </div>

                <Link
                  href="/ivr"
                  className="flex shrink-0 items-center gap-2 rounded-xl bg-emerald-700 px-4 py-3 text-sm font-black text-white transition hover:bg-emerald-800"
                >
                  <PhoneCall size={17} />
                  <span className="hidden sm:inline">Call</span>
                </Link>
              </div>
            </div>

            {/* TRUST */}
            <div className="mt-7 flex flex-wrap gap-x-7 gap-y-3 text-sm text-slate-500">
              <div className="flex items-center gap-2">
                <CheckCircle2 size={17} className="text-emerald-600" />
                Digital token system
              </div>

              <div className="flex items-center gap-2">
                <CheckCircle2 size={17} className="text-emerald-600" />
                Live queue updates
              </div>

              <div className="flex items-center gap-2">
                <CheckCircle2 size={17} className="text-emerald-600" />
                Transparent procurement
              </div>
            </div>
          </div>

          {/* RIGHT VISUAL */}
          <div className="relative flex items-center justify-center">
            <div className="relative w-full max-w-lg">
              {/* Main dashboard card */}
              <div className="rounded-[2rem] border border-white bg-white p-5 shadow-2xl shadow-emerald-950/10 sm:p-7">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                      Today&apos;s procurement
                    </p>

                    <p className="mt-1 text-2xl font-black text-emerald-950">
                      Mandi Overview
                    </p>
                  </div>

                  <div className="rounded-xl bg-emerald-50 p-3 text-emerald-700">
                    <BarChart3 size={24} />
                  </div>
                </div>

                {/* Stats */}
                <div className="mt-6 grid grid-cols-2 gap-3">
                  <div className="rounded-2xl bg-emerald-50 p-4">
                    <p className="text-xs font-semibold text-slate-500">
                      Active tokens
                    </p>

                    <p className="mt-1 text-2xl font-black text-emerald-800">
                      —
                    </p>
                  </div>

                  <div className="rounded-2xl bg-amber-50 p-4">
                    <p className="text-xs font-semibold text-slate-500">
                      Queue status
                    </p>

                    <p className="mt-1 text-2xl font-black text-amber-700">
                      Live
                    </p>
                  </div>
                </div>

                {/* Timeline */}
                <div className="mt-6 rounded-2xl border border-slate-100 p-4">
                  <div className="mb-4 flex items-center justify-between">
                    <p className="text-sm font-bold">Procurement flow</p>

                    <span className="rounded-full bg-emerald-100 px-3 py-1 text-[10px] font-bold text-emerald-700">
                      REAL TIME
                    </span>
                  </div>

                  <div className="space-y-4">
                    <FlowItem
                      icon={<CalendarDays size={17} />}
                      title="Book a time slot"
                      text="Choose a convenient mandi slot"
                    />

                    <FlowItem
                      icon={<Clock3 size={17} />}
                      title="Track your token"
                      text="Know your queue position"
                    />

                    <FlowItem
                      icon={<CheckCircle2 size={17} />}
                      title="Complete procurement"
                      text="Receive digital transaction details"
                    />
                  </div>
                </div>
              </div>

              {/* Floating card */}
              <div className="absolute -bottom-7 -left-5 hidden w-52 rounded-2xl border border-white bg-white p-4 shadow-xl sm:block">
                <div className="flex items-center gap-3">
                  <div className="rounded-xl bg-amber-100 p-2.5 text-amber-700">
                    <TrendingUp size={19} />
                  </div>

                  <div>
                    <p className="text-xs font-semibold text-slate-400">
                      Better planning
                    </p>

                    <p className="text-sm font-black text-slate-800">
                      Less waiting
                    </p>
                  </div>
                </div>
              </div>

              {/* Floating icon */}
              <div className="absolute -right-5 -top-5 hidden rounded-2xl border border-white bg-emerald-800 p-4 text-white shadow-xl sm:block">
                <Leaf size={25} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* IVR FEATURE SECTION */}
      <section className="bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="overflow-hidden rounded-[2rem] bg-[#0f172a] shadow-2xl">
            <div className="grid lg:grid-cols-[1.1fr_0.9fr]">
              {/* LEFT */}
              <div className="p-7 sm:p-10 lg:p-12">
                <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-4 py-2 text-xs font-black uppercase tracking-wider text-emerald-300">
                  <PhoneCall size={15} />
                  Voice-first access
                </div>

                <h3 className="mt-5 max-w-xl text-3xl font-black leading-tight text-white sm:text-4xl">
                  No smartphone?
                  <br />
                  <span className="text-emerald-400">No problem.</span>
                </h3>

                <p className="mt-5 max-w-xl text-sm leading-7 text-slate-300 sm:text-base">
                  Farmers can access essential Krishiflow services through a
                  simple IVR interface designed around basic phone usage.
                </p>

                <div className="mt-7 grid gap-3 sm:grid-cols-3">
                  <IVRAction number="1" text="Book Slot" />
                  <IVRAction number="2" text="Payment Status" />
                  <IVRAction number="3" text="Booking Status" />
                </div>

                <Link
                  href="/ivr"
                  className="mt-8 inline-flex items-center gap-2 rounded-2xl bg-emerald-500 px-6 py-4 font-black text-white shadow-lg shadow-emerald-500/20 transition hover:-translate-y-1 hover:bg-emerald-400"
                >
                  <PhoneCall size={19} />
                  Test Offline IVR
                  <ArrowRight size={18} />
                </Link>
              </div>

              {/* RIGHT — PHONE MOCKUP */}
              <div className="flex items-center justify-center bg-emerald-950/30 p-7 sm:p-10 lg:p-12">
                <div className="w-full max-w-xs rounded-[2rem] border border-white/10 bg-white p-4 shadow-2xl">
                  <div className="rounded-[1.5rem] bg-slate-950 p-5 text-white">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-[9px] font-bold uppercase tracking-widest text-emerald-400">
                          Incoming call
                        </p>

                        <p className="mt-1 font-black">Krishiflow IVR</p>
                      </div>

                      <PhoneCall size={21} className="text-emerald-400" />
                    </div>

                    <div className="my-6 flex justify-center">
                      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-400">
                        <Mic size={28} />
                      </div>
                    </div>

                    <div className="rounded-xl border border-white/10 bg-white/5 p-3">
                      <p className="text-center text-xs leading-5 text-slate-300">
                        &quot;Press 1 for mandi slot booking.&quot;
                      </p>
                    </div>

                    <div className="mt-4 grid grid-cols-3 gap-2">
                      {["1", "2", "3", "4", "5", "6"].map((key) => (
                        <div
                          key={key}
                          className="flex h-9 items-center justify-center rounded-lg bg-white/10 text-xs font-black"
                        >
                          {key}
                        </div>
                      ))}
                    </div>

                    <div className="mt-4 flex justify-center">
                      <div className="flex h-11 w-11 items-center justify-center rounded-full bg-red-500 text-white">
                        <PhoneCall size={18} />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ROLE SECTION */}
      <section id="roles" className="bg-[#f7faf5] py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-black uppercase tracking-[0.2em] text-amber-600">
              One platform. Three portals.
            </p>

            <h3 className="mt-3 text-3xl font-black tracking-tight text-emerald-950 sm:text-4xl">
              Built for everyone in the mandi ecosystem
            </h3>

            <p className="mt-4 leading-7 text-slate-500">
              Each user gets a focused dashboard designed around their actual
              responsibilities.
            </p>
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-3">
            <RoleCard
              href="/register"
              icon={<Sprout size={27} />}
              number="01"
              title="Farmer"
              description="List crops, compare mandi options, book procurement slots and track your transaction."
              features={[
                "Sell / list crops",
                "Mandi & price discovery",
                "Slot booking",
                "Digital ticket",
              ]}
            />

            <RoleCard
              href="/register"
              icon={<Users size={27} />}
              number="02"
              title="Mandi Officer"
              description="Manage farmer bookings, monitor the queue and handle procurement efficiently."
              features={[
                "Farmer bookings",
                "Queue management",
                "Accept / reject requests",
                "Procurement tracking",
              ]}
            />

            <RoleCard
              href="/register"
              icon={<Landmark size={27} />}
              number="03"
              title="Government Officer"
              description="Manage government procurement bookings and process farmer transactions through the procurement workflow."
              features={[
                "Procurement bookings",
                "Accept / reject requests",
                "QR verification",
                "Settlement & payment",
              ]}
            />
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="how" className="bg-[#f1f6ef] py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
            <div>
              <p className="text-sm font-black uppercase tracking-[0.2em] text-amber-600">
                Simple workflow
              </p>

              <h3 className="mt-3 text-4xl font-black leading-tight text-emerald-950">
                Plan your mandi visit before you leave home.
              </h3>

              <p className="mt-5 leading-7 text-slate-600">
                Instead of arriving at the mandi and waiting blindly,
                Krishiflow gives farmers visibility from booking to
                procurement.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <Step
                number="01"
                title="Register"
                text="Create your Krishiflow account and select your role."
              />

              <Step
                number="02"
                title="Choose crop"
                text="Tell the platform what agricultural produce you want to sell."
              />

              <Step
                number="03"
                title="Select mandi"
                text="Explore available mandi information and procurement options."
              />

              <Step
                number="04"
                title="Book slot"
                text="Select a suitable date and time and receive your digital ticket."
              />
            </div>
          </div>
        </div>
      </section>

      {/* BENEFITS */}
      <section
        id="benefits"
        className="bg-emerald-950 py-20 text-white lg:py-24"
      >
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-black uppercase tracking-[0.2em] text-amber-400">
              Why Krishiflow
            </p>

            <h3 className="mt-3 text-4xl font-black tracking-tight sm:text-5xl">
              A better procurement experience starts with visibility.
            </h3>
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-3">
            <Benefit
              icon={<Clock3 size={25} />}
              title="Reduce waiting"
              text="Digital slots and tokens help reduce unnecessary queues and overcrowding."
            />

            <Benefit
              icon={<ShieldCheck size={25} />}
              title="Improve transparency"
              text="Keep important procurement and booking information visible throughout the process."
            />

            <Benefit
              icon={<PhoneCall size={25} />}
              title="Reach every farmer"
              text="Voice-first IVR access helps extend essential mandi services beyond smartphone users."
            />
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#f7faf5] py-20">
        <div className="mx-auto max-w-4xl px-5 text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-700">
            <Sprout size={31} />
          </div>

          <h3 className="mt-6 text-4xl font-black tracking-tight text-emerald-950">
            Ready to make mandi visits smarter?
          </h3>

          <p className="mx-auto mt-4 max-w-xl leading-7 text-slate-500">
            Create your account and experience a more organized agricultural
            procurement journey.
          </p>

          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              href="/register"
              className="inline-flex items-center justify-center gap-2 rounded-2xl bg-emerald-700 px-8 py-4 font-bold text-white shadow-xl shadow-emerald-700/20 transition hover:-translate-y-1 hover:bg-emerald-800"
            >
              Create your account
              <ArrowRight size={19} />
            </Link>

            <Link
              href="/ivr"
              className="inline-flex items-center justify-center gap-2 rounded-2xl border border-emerald-200 bg-white px-8 py-4 font-bold text-emerald-800 transition hover:border-emerald-400 hover:bg-emerald-50"
            >
              <PhoneCall size={18} />
              Call & Book as Guest
            </Link>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-5 py-8 sm:flex-row sm:items-center sm:justify-between lg:px-8">
          <div className="flex items-center gap-2">
            <Sprout size={20} className="text-emerald-700" />

            <span className="font-black text-emerald-950">
              Krishi<span className="text-amber-600">flow</span>
            </span>
          </div>

          <p className="text-sm text-slate-400">
            Smart agricultural procurement platform.
          </p>
        </div>
      </footer>

      {/* FLOATING IVR BUTTON */}
      <Link
        href="/ivr"
        aria-label="Open Krishiflow Offline IVR"
        className="fixed bottom-5 right-5 z-[60] flex items-center gap-3 rounded-full bg-emerald-700 px-4 py-3 text-white shadow-2xl shadow-emerald-900/30 transition hover:-translate-y-1 hover:bg-emerald-800 sm:bottom-7 sm:right-7 sm:px-5 sm:py-3.5"
      >
        <span className="relative flex h-10 w-10 items-center justify-center rounded-full bg-white/15">
          <PhoneCall size={19} />

          <span className="absolute right-0 top-0 h-2.5 w-2.5 rounded-full border-2 border-emerald-700 bg-emerald-300" />
        </span>

        <span className="hidden sm:block">
          <span className="block text-xs font-black uppercase tracking-wider text-emerald-100">
            Voice Access
          </span>

          <span className="block text-sm font-black">
            Call & Book
          </span>
        </span>
      </Link>
    </main>
  );
}

/* ---------------- COMPONENTS ---------------- */

function FlowItem({
  icon,
  title,
  text,
}: {
  icon: React.ReactNode;
  title: string;
  text: string;
}) {
  return (
    <div className="flex items-center gap-3">
      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700">
        {icon}
      </div>

      <div>
        <p className="text-sm font-bold text-slate-800">{title}</p>
        <p className="text-xs text-slate-400">{text}</p>
      </div>
    </div>
  );
}

function RoleCard({
  href,
  icon,
  number,
  title,
  description,
  features,
}: {
  href: string;
  icon: React.ReactNode;
  number: string;
  title: string;
  description: string;
  features: string[];
}) {
  return (
    <Link
      href={href}
      className="group rounded-[1.7rem] border border-slate-200 bg-white p-6 transition duration-300 hover:-translate-y-2 hover:border-emerald-300 hover:shadow-2xl hover:shadow-emerald-950/10"
    >
      <div className="flex items-start justify-between">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-700 transition group-hover:bg-emerald-700 group-hover:text-white">
          {icon}
        </div>

        <span className="text-sm font-black text-slate-200">{number}</span>
      </div>

      <h4 className="mt-7 text-2xl font-black text-emerald-950">
        {title}
      </h4>

      <p className="mt-3 min-h-[80px] text-sm leading-6 text-slate-500">
        {description}
      </p>

      <div className="mt-5 space-y-2.5">
        {features.map((feature) => (
          <div
            key={feature}
            className="flex items-center gap-2 text-sm font-semibold text-slate-600"
          >
            <CheckCircle2 size={16} className="text-emerald-600" />
            {feature}
          </div>
        ))}
      </div>

      <div className="mt-7 flex items-center gap-1 text-sm font-black text-emerald-700">
        Enter portal

        <ArrowRight
          size={17}
          className="transition group-hover:translate-x-1"
        />
      </div>
    </Link>
  );
}

function Step({
  number,
  title,
  text,
}: {
  number: string;
  title: string;
  text: string;
}) {
  return (
    <div className="rounded-2xl border border-emerald-900/10 bg-white p-5 shadow-sm">
      <span className="text-xs font-black tracking-widest text-amber-600">
        {number}
      </span>

      <h4 className="mt-3 font-black text-emerald-950">{title}</h4>

      <p className="mt-2 text-sm leading-6 text-slate-500">{text}</p>
    </div>
  );
}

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
    <div className="rounded-3xl border border-white/10 bg-white/5 p-7 transition hover:bg-white/10">
      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-800 text-amber-300">
        {icon}
      </div>

      <h4 className="mt-6 text-xl font-black">{title}</h4>

      <p className="mt-3 text-sm leading-6 text-emerald-100/60">
        {text}
      </p>
    </div>
  );
}

function IVRAction({
  number,
  text,
}: {
  number: string;
  text: string;
}) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
      <div className="flex items-center gap-3">
        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-500 text-sm font-black text-white">
          {number}
        </div>

        <p className="text-sm font-bold text-white">{text}</p>
      </div>
    </div>
  );
}