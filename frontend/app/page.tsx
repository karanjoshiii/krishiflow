"use client";

import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  CalendarDays,
  CheckCircle2,
  ChevronRight,
  Clock3,
  IndianRupee,
  Landmark,
  Leaf,
  Menu,
  Mic,
  PhoneCall,
  Scale,
  ShieldCheck,
  Sprout,
  Ticket,
  TrendingUp,
  Users,
  WalletCards,
  X,
} from "lucide-react";
import { useState } from "react";

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <main className="min-h-screen bg-[#f7faf5] text-slate-900">

      {/* =====================================================
          NAVBAR
      ===================================================== */}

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

          <div className="hidden items-center gap-7 md:flex">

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
              href="#features"
              className="text-sm font-semibold text-slate-600 transition hover:text-emerald-700"
            >
              Features
            </a>

            <a
              href="#schemes"
              className="text-sm font-semibold text-slate-600 transition hover:text-emerald-700"
            >
              Schemes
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

              <a href="#features" onClick={() => setMenuOpen(false)}>
                Features
              </a>

              <a href="#schemes" onClick={() => setMenuOpen(false)}>
                Schemes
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


      {/* =====================================================
          HERO
      ===================================================== */}

      <section className="relative overflow-hidden">

        <div className="absolute -left-32 top-20 h-80 w-80 rounded-full bg-emerald-200/40 blur-3xl" />

        <div className="absolute -right-32 top-10 h-96 w-96 rounded-full bg-amber-100/70 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl gap-12 px-5 pb-20 pt-16 lg:grid-cols-[1.05fr_0.95fr] lg:px-8 lg:pb-24 lg:pt-24">

          {/* LEFT */}

          <div className="flex flex-col justify-center">

            <div className="mb-6 inline-flex w-fit items-center gap-2 rounded-full border border-emerald-200 bg-white/80 px-4 py-2 text-xs font-bold text-emerald-800 shadow-sm">
              <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" />
              Intelligent agricultural procurement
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
              procurement services in one simple platform — helping organize
              the journey from crop booking to procurement and payment.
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
                Explore platform
                <ChevronRight size={18} />
              </a>

            </div>

            {/* IVR */}

            <div className="mt-5 max-w-xl rounded-2xl border border-emerald-200 bg-white p-4 shadow-sm">

              <div className="flex items-center gap-4">

                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700">
                  <PhoneCall size={23} />
                </div>

                <div className="min-w-0 flex-1">

                  <div className="flex flex-wrap items-center gap-2">

                    <p className="font-black text-emerald-950">
                      No smartphone? No problem.
                    </p>

                    <span className="rounded-full bg-amber-100 px-2.5 py-1 text-[9px] font-black uppercase tracking-wider text-amber-700">
                      IVR
                    </span>

                  </div>

                  <p className="mt-1 text-xs leading-5 text-slate-500">
                    Access booking through a simple voice-first interface.
                  </p>

                </div>

                <Link
                  href="/ivr"
                  className="flex shrink-0 items-center gap-2 rounded-xl bg-emerald-700 px-4 py-3 text-sm font-black text-white transition hover:bg-emerald-800"
                >
                  <PhoneCall size={17} />
                  <span className="hidden sm:inline">Try</span>
                </Link>

              </div>

            </div>

            {/* TRUST */}

            <div className="mt-7 grid gap-3 sm:grid-cols-3">

              <TrustItem
                icon={<Ticket size={17} />}
                text="Digital tokens"
              />

              <TrustItem
                icon={<Clock3 size={17} />}
                text="Live queue"
              />

              <TrustItem
                icon={<ShieldCheck size={17} />}
                text="Transparent status"
              />

            </div>

          </div>


          {/* RIGHT DASHBOARD */}

          <div className="relative flex items-center justify-center">

            <div className="relative w-full max-w-lg">

              <div className="rounded-[2rem] border border-white bg-white p-5 shadow-2xl shadow-emerald-950/10 sm:p-7">

                <div className="flex items-center justify-between">

                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                      Krishiflow dashboard
                    </p>

                    <p className="mt-1 text-2xl font-black text-emerald-950">
                      Procurement Overview
                    </p>
                  </div>

                  <div className="rounded-xl bg-emerald-50 p-3 text-emerald-700">
                    <BarChart3 size={24} />
                  </div>

                </div>


                {/* MINI STATS */}

                <div className="mt-6 grid grid-cols-2 gap-3">

                  <DashboardStat
                    label="Active tokens"
                    value="—"
                    icon={<Ticket size={17} />}
                  />

                  <DashboardStat
                    label="Queue status"
                    value="Live"
                    icon={<ActivityIcon />}
                  />

                  <DashboardStat
                    label="Procurement"
                    value="Active"
                    icon={<Scale size={17} />}
                  />

                  <DashboardStat
                    label="Payments"
                    value="Tracked"
                    icon={<IndianRupee size={17} />}
                  />

                </div>


                {/* JOURNEY */}

                <div className="mt-6 rounded-2xl border border-slate-100 p-4">

                  <div className="mb-5 flex items-center justify-between">

                    <div>
                      <p className="text-sm font-black">
                        Farmer journey
                      </p>

                      <p className="mt-0.5 text-xs text-slate-400">
                        One connected procurement flow
                      </p>
                    </div>

                    <span className="rounded-full bg-emerald-100 px-3 py-1 text-[10px] font-bold text-emerald-700">
                      LIVE
                    </span>

                  </div>

                  <JourneyRow
                    icon={<CalendarDays size={16} />}
                    title="Slot booked"
                    text="Farmer selects mandi & time"
                    active
                  />

                  <JourneyRow
                    icon={<Ticket size={16} />}
                    title="Digital token"
                    text="Unique queue position generated"
                    active
                  />

                  <JourneyRow
                    icon={<Scale size={16} />}
                    title="Weighing"
                    text="Crop quantity recorded"
                    active
                  />

                  <JourneyRow
                    icon={<IndianRupee size={16} />}
                    title="Payment"
                    text="Transaction status tracked"
                  />

                </div>

              </div>


              {/* FLOATING CARD */}

              <div className="absolute -bottom-7 -left-5 hidden w-56 rounded-2xl border border-white bg-white p-4 shadow-xl sm:block">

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


              <div className="absolute -right-5 -top-5 hidden rounded-2xl border border-white bg-emerald-800 p-4 text-white shadow-xl sm:block">
                <Leaf size={25} />
              </div>

            </div>

          </div>

        </div>
      </section>


      {/* =====================================================
          PLATFORM FLOW STRIP
      ===================================================== */}

      <section className="border-y border-emerald-900/10 bg-white">

        <div className="mx-auto max-w-7xl px-5 py-7 lg:px-8">

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">

            <PlatformMetric
              icon={<CalendarDays size={20} />}
              title="Plan"
              text="Choose your mandi visit"
            />

            <PlatformMetric
              icon={<Ticket size={20} />}
              title="Token"
              text="Get your digital position"
            />

            <PlatformMetric
              icon={<Scale size={20} />}
              title="Procure"
              text="Track crop processing"
            />

            <PlatformMetric
              icon={<WalletCards size={20} />}
              title="Payment"
              text="Follow transaction status"
            />

          </div>

        </div>

      </section>


      {/* =====================================================
          PROBLEM / SOLUTION
      ===================================================== */}

      <section className="bg-[#f7faf5] py-20 lg:py-24">

        <div className="mx-auto max-w-7xl px-5 lg:px-8">

          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">

            {/* PROBLEM */}

            <div>

              <p className="text-sm font-black uppercase tracking-[0.2em] text-amber-600">
                The challenge
              </p>

              <h3 className="mt-3 text-4xl font-black leading-tight text-emerald-950">
                Mandi visits should not mean uncertainty.
              </h3>

              <p className="mt-5 max-w-xl leading-7 text-slate-600">
                Farmers can face uncertainty around arrival schedules,
                queues, procurement progress and payment information.
                Krishiflow brings these stages into one connected workflow.
              </p>

              <div className="mt-7 space-y-3">

                <ProblemRow
                  icon={<Clock3 size={18} />}
                  title="Long waiting"
                  text="Unclear arrival timing can lead to unnecessary waiting."
                />

                <ProblemRow
                  icon={<CalendarDays size={18} />}
                  title="Schedule uncertainty"
                  text="Farmers may not know when to arrive for procurement."
                />

                <ProblemRow
                  icon={<IndianRupee size={18} />}
                  title="Payment visibility"
                  text="Transaction progress can be difficult to follow."
                />

              </div>

            </div>


            {/* SOLUTION */}

            <div className="rounded-[2rem] bg-emerald-950 p-7 text-white shadow-2xl sm:p-9">

              <p className="text-sm font-black uppercase tracking-[0.2em] text-emerald-300">
                The Krishiflow approach
              </p>

              <h3 className="mt-4 text-3xl font-black">
                One digital flow from booking to settlement.
              </h3>

              <div className="mt-8 space-y-4">

                <SolutionRow
                  number="01"
                  title="Digital booking"
                  text="Farmers select an available procurement slot."
                />

                <SolutionRow
                  number="02"
                  title="Token & queue"
                  text="A digital token connects the farmer to the mandi workflow."
                />

                <SolutionRow
                  number="03"
                  title="Procurement tracking"
                  text="Officers can manage requests and update progress."
                />

                <SolutionRow
                  number="04"
                  title="Payment status"
                  text="Farmers can follow the transaction journey."
                />

              </div>

            </div>

          </div>

        </div>

      </section>


      {/* =====================================================
          HOW IT WORKS
      ===================================================== */}

      <section id="how" className="bg-[#eef5ec] py-20 lg:py-24">

        <div className="mx-auto max-w-7xl px-5 lg:px-8">

          <div className="mx-auto max-w-2xl text-center">

            <p className="text-sm font-black uppercase tracking-[0.2em] text-amber-600">
              How it works
            </p>

            <h3 className="mt-3 text-4xl font-black text-emerald-950 sm:text-5xl">
              From farm to mandi in a few simple steps.
            </h3>

            <p className="mt-4 leading-7 text-slate-600">
              Krishiflow turns a complex procurement journey into a
              simple, trackable digital process.
            </p>

          </div>


          <div className="relative mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-4">

            <ProcessCard
              number="01"
              icon={<Sprout size={25} />}
              title="Register"
              text="Create your account and enter basic farmer information."
            />

            <ProcessCard
              number="02"
              icon={<Leaf size={25} />}
              title="Select crop"
              text="Choose the crop and provide the quantity you want to sell."
            />

            <ProcessCard
              number="03"
              icon={<CalendarDays size={25} />}
              title="Book slot"
              text="Select a mandi, date and available procurement time."
            />

            <ProcessCard
              number="04"
              icon={<Ticket size={25} />}
              title="Get token"
              text="Receive a digital token and track your mandi visit."
            />

          </div>


          <div className="mt-5 grid gap-5 md:grid-cols-3">

            <ProcessCard
              number="05"
              icon={<Users size={25} />}
              title="Arrive & queue"
              text="Reach the mandi according to your assigned schedule."
            />

            <ProcessCard
              number="06"
              icon={<Scale size={25} />}
              title="Weigh & procure"
              text="Crop weighing and procurement details are recorded."
            />

            <ProcessCard
              number="07"
              icon={<IndianRupee size={25} />}
              title="Track payment"
              text="Follow your procurement and payment status."
            />

          </div>

        </div>

      </section>


      {/* =====================================================
          FEATURES
      ===================================================== */}

      <section id="features" className="bg-white py-20 lg:py-24">

        <div className="mx-auto max-w-7xl px-5 lg:px-8">

          <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">

            <div>

              <p className="text-sm font-black uppercase tracking-[0.2em] text-amber-600">
                Platform features
              </p>

              <h3 className="mt-3 text-4xl font-black leading-tight text-emerald-950">
                Everything connected in one place.
              </h3>

              <p className="mt-5 leading-7 text-slate-600">
                Krishiflow is designed around the real stages of
                agricultural procurement — from planning a mandi visit
                to tracking what happens after procurement.
              </p>

              <Link
                href="/register"
                className="mt-7 inline-flex items-center gap-2 rounded-xl bg-emerald-700 px-5 py-3 text-sm font-black text-white transition hover:bg-emerald-800"
              >
                Explore the platform
                <ArrowRight size={17} />
              </Link>

            </div>


            <div className="grid gap-4 sm:grid-cols-2">

              <FeatureCard
                icon={<Ticket size={23} />}
                title="Digital tokens"
                text="Generate a digital token for an organized mandi visit."
              />

              <FeatureCard
                icon={<Clock3 size={23} />}
                title="Live queue"
                text="Give farmers better visibility into their queue position."
              />

              <FeatureCard
                icon={<CalendarDays size={23} />}
                title="Slot booking"
                text="Plan procurement visits around available time slots."
              />

              <FeatureCard
                icon={<Scale size={23} />}
                title="Digital weighing"
                text="Connect crop weighing information with the procurement flow."
              />

              <FeatureCard
                icon={<IndianRupee size={23} />}
                title="Payment tracking"
                text="Keep payment status connected to the farmer transaction."
              />

              <FeatureCard
                icon={<PhoneCall size={23} />}
                title="IVR access"
                text="Provide a voice-first path for farmers without smartphones."
              />

            </div>

          </div>

        </div>

      </section>


      {/* =====================================================
          ACCESS MODES
      ===================================================== */}

      <section className="bg-[#f7faf5] py-20">

        <div className="mx-auto max-w-7xl px-5 lg:px-8">

          <div className="mx-auto max-w-2xl text-center">

            <p className="text-sm font-black uppercase tracking-[0.2em] text-amber-600">
              Designed for accessibility
            </p>

            <h3 className="mt-3 text-4xl font-black text-emerald-950">
              Access Krishiflow your way.
            </h3>

            <p className="mt-4 leading-7 text-slate-600">
              A connected system should not depend on one type of device.
            </p>

          </div>


          <div className="mt-12 grid gap-5 md:grid-cols-3">

            <AccessCard
              icon={<Sprout size={26} />}
              title="Smartphone"
              label="FULL DIGITAL EXPERIENCE"
              text="Use the Krishiflow web platform to manage bookings, tokens and procurement information."
            />

            <AccessCard
              icon={<PhoneCall size={26} />}
              title="Feature phone"
              label="VOICE-FIRST ACCESS"
              text="Use IVR to access essential services without requiring a smartphone."
            />

            <AccessCard
              icon={<Mic size={26} />}
              title="Voice & alerts"
              label="ACCESSIBLE UPDATES"
              text="Voice-oriented interaction can help make important information easier to access."
            />

          </div>

        </div>

      </section>


      {/* =====================================================
          IVR
      ===================================================== */}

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
                  Essential services should be accessible to every farmer.
                </h3>

                <p className="mt-5 max-w-xl text-sm leading-7 text-slate-300 sm:text-base">
                  The Krishiflow IVR experience provides a simple voice
                  interface for farmers who may not have access to a
                  smartphone.
                </p>

                <div className="mt-7 grid gap-3 sm:grid-cols-3">

                  <IVRAction
                    number="1"
                    text="Book Slot"
                  />

                  <IVRAction
                    number="2"
                    text="Booking Status"
                  />

                  <IVRAction
                    number="3"
                    text="Payment Status"
                  />

                </div>

                <Link
                  href="/ivr"
                  className="mt-8 inline-flex items-center gap-2 rounded-2xl bg-emerald-500 px-6 py-4 font-black text-white shadow-lg shadow-emerald-500/20 transition hover:-translate-y-1 hover:bg-emerald-400"
                >
                  <PhoneCall size={19} />
                  Open IVR Experience
                  <ArrowRight size={18} />
                </Link>

              </div>


              {/* PHONE */}

              <div className="flex items-center justify-center bg-emerald-950/30 p-7 sm:p-10 lg:p-12">

                <div className="w-full max-w-xs rounded-[2rem] border border-white/10 bg-white p-4 shadow-2xl">

                  <div className="rounded-[1.5rem] bg-slate-950 p-5 text-white">

                    <div className="flex items-center justify-between">

                      <div>
                        <p className="text-[9px] font-bold uppercase tracking-widest text-emerald-400">
                          Voice service
                        </p>

                        <p className="mt-1 font-black">
                          Krishiflow IVR
                        </p>
                      </div>

                      <PhoneCall
                        size={21}
                        className="text-emerald-400"
                      />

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


      {/* =====================================================
          ROLES
      ===================================================== */}

      <section id="roles" className="bg-[#f7faf5] py-20 lg:py-24">

        <div className="mx-auto max-w-7xl px-5 lg:px-8">

          <div className="mx-auto max-w-2xl text-center">

            <p className="text-sm font-black uppercase tracking-[0.2em] text-amber-600">
              One connected platform
            </p>

            <h3 className="mt-3 text-4xl font-black tracking-tight text-emerald-950">
              Built around the mandi ecosystem
            </h3>

            <p className="mt-4 leading-7 text-slate-500">
              Every role gets a focused workflow based on what they need
              to accomplish.
            </p>

          </div>


          <div className="mt-12 grid gap-5 md:grid-cols-3">

            <RoleCard
              href="/register"
              icon={<Sprout size={27} />}
              number="01"
              title="Farmer"
              description="Plan your mandi visit, book procurement slots and follow the journey of your crop."
              features={[
                "Crop listing",
                "Mandi information",
                "Slot booking",
                "Digital token",
                "Status tracking",
              ]}
            />

            <RoleCard
              href="/register"
              icon={<Users size={27} />}
              number="02"
              title="Mandi Officer"
              description="Manage incoming farmer requests and organize mandi procurement operations."
              features={[
                "Farmer bookings",
                "Queue management",
                "Booking approval",
                "Crop procurement",
                "Operational visibility",
              ]}
            />

            <RoleCard
              href="/register"
              icon={<Landmark size={27} />}
              number="03"
              title="Government Officer"
              description="Manage government procurement workflows and monitor farmer transactions."
              features={[
                "Procurement requests",
                "Request approval",
                "QR verification",
                "Settlement workflow",
                "Payment processing",
              ]}
            />

          </div>

        </div>

      </section>


      {/* =====================================================
          FARMER DASHBOARD PREVIEW
      ===================================================== */}

      <section className="bg-[#eef5ec] py-20 lg:py-24">

        <div className="mx-auto max-w-7xl px-5 lg:px-8">

          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">

            <div>

              <p className="text-sm font-black uppercase tracking-[0.2em] text-amber-600">
                Farmer experience
              </p>

              <h3 className="mt-3 text-4xl font-black leading-tight text-emerald-950">
                Know what is happening with your crop.
              </h3>

              <p className="mt-5 leading-7 text-slate-600">
                A farmer should not have to depend on repeated visits or
                uncertainty to understand the status of a procurement request.
              </p>

              <div className="mt-7 space-y-4">

                <MiniFeature
                  icon={<Ticket size={19} />}
                  title="Digital ticket"
                  text="Keep your booking and token information together."
                />

                <MiniFeature
                  icon={<Clock3 size={19} />}
                  title="Queue visibility"
                  text="Follow your position in the procurement journey."
                />

                <MiniFeature
                  icon={<IndianRupee size={19} />}
                  title="Payment status"
                  text="Know where your transaction stands."
                />

              </div>

            </div>


            {/* MOCK DASHBOARD */}

            <div className="rounded-[2rem] border border-emerald-900/10 bg-white p-5 shadow-2xl sm:p-7">

              <div className="flex items-center justify-between">

                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    Farmer portal
                  </p>

                  <p className="mt-1 text-xl font-black text-emerald-950">
                    My procurement
                  </p>
                </div>

                <div className="rounded-xl bg-emerald-100 p-3 text-emerald-700">
                  <Sprout size={21} />
                </div>

              </div>


              <div className="mt-6 rounded-2xl bg-emerald-50 p-5">

                <div className="flex items-center justify-between">

                  <div>
                    <p className="text-xs font-semibold text-slate-500">
                      Booking token
                    </p>

                    <p className="mt-1 text-2xl font-black text-emerald-800">
                      KRISHI — —
                    </p>
                  </div>

                  <div className="rounded-xl bg-white p-3 text-emerald-700">
                    <Ticket size={22} />
                  </div>

                </div>

                <div className="mt-5 grid grid-cols-2 gap-3">

                  <SmallData
                    label="Crop"
                    value="Your crop"
                  />

                  <SmallData
                    label="Quantity"
                    value="Recorded"
                  />

                  <SmallData
                    label="Mandi"
                    value="Selected"
                  />

                  <SmallData
                    label="Slot"
                    value="Booked"
                  />

                </div>

              </div>


              <div className="mt-5 grid gap-3 sm:grid-cols-3">

                <StatusBox
                  icon={<CalendarDays size={17} />}
                  title="Booking"
                  status="Confirmed"
                />

                <StatusBox
                  icon={<Scale size={17} />}
                  title="Procurement"
                  status="Pending"
                />

                <StatusBox
                  icon={<IndianRupee size={17} />}
                  title="Payment"
                  status="Pending"
                />

              </div>

            </div>

          </div>

        </div>

      </section>


      {/* =====================================================
          GOVERNMENT SCHEMES
      ===================================================== */}

      <section id="schemes" className="bg-white py-20 lg:py-24">

        <div className="mx-auto max-w-7xl px-5 lg:px-8">

          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">

            <div className="max-w-2xl">

              <p className="text-sm font-black uppercase tracking-[0.2em] text-amber-600">
                Government support
              </p>

              <h3 className="mt-3 text-4xl font-black text-emerald-950">
                Keep farmers connected to relevant schemes.
              </h3>

              <p className="mt-4 leading-7 text-slate-500">
                Government officers can publish and manage scheme information
                so farmers can discover available support through the platform.
              </p>

            </div>

            <Link
              href="/register"
              className="inline-flex w-fit items-center gap-2 rounded-xl border border-emerald-200 px-5 py-3 text-sm font-black text-emerald-700 transition hover:bg-emerald-50"
            >
              Government portal
              <ArrowRight size={17} />
            </Link>

          </div>


          <div className="mt-10 grid gap-5 md:grid-cols-3">

            <SchemeCard
              icon={<Landmark size={23} />}
              title="Government schemes"
              text="Publish information about farmer-focused government support."
            />

            <SchemeCard
              icon={<ShieldCheck size={23} />}
              title="Eligibility information"
              text="Present useful scheme details and eligibility guidance."
            />

            <SchemeCard
              icon={<Users size={23} />}
              title="Farmer accessibility"
              text="Make scheme information easier to discover through one platform."
            />

          </div>

        </div>

      </section>


      {/* =====================================================
          IMPACT
      ===================================================== */}

      <section className="bg-emerald-950 py-20 text-white lg:py-24">

        <div className="mx-auto max-w-7xl px-5 lg:px-8">

          <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">

            <div>

              <p className="text-sm font-black uppercase tracking-[0.2em] text-amber-400">
                Designed for impact
              </p>

              <h3 className="mt-3 text-4xl font-black leading-tight sm:text-5xl">
                Better information.
                <br />
                Better coordination.
              </h3>

              <p className="mt-5 leading-7 text-emerald-100/60">
                Krishiflow focuses on improving visibility and coordination
                across the agricultural procurement journey.
              </p>

            </div>


            <div className="grid gap-4 sm:grid-cols-2">

              <ImpactCard
                icon={<Clock3 size={23} />}
                title="Less unnecessary waiting"
                text="Plan mandi visits using digital slots and queue information."
              />

              <ImpactCard
                icon={<Ticket size={23} />}
                title="Organized arrivals"
                text="Connect farmers with digital booking and token information."
              />

              <ImpactCard
                icon={<ShieldCheck size={23} />}
                title="Greater transparency"
                text="Make important procurement stages visible to users."
              />

              <ImpactCard
                icon={<IndianRupee size={23} />}
                title="Payment visibility"
                text="Connect procurement records with transaction status."
              />

            </div>

          </div>

        </div>

      </section>


      {/* =====================================================
          FINAL CTA
      ===================================================== */}

      <section className="bg-[#f7faf5] py-20 lg:py-24">

        <div className="mx-auto max-w-4xl px-5 text-center">

          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-700">
            <Sprout size={31} />
          </div>

          <h3 className="mt-6 text-4xl font-black tracking-tight text-emerald-950 sm:text-5xl">
            Make every mandi visit more organized.
          </h3>

          <p className="mx-auto mt-5 max-w-xl leading-7 text-slate-500">
            Start with Krishiflow and bring booking, tokens, procurement
            tracking and payment visibility into one connected workflow.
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
              Try IVR
            </Link>

          </div>

        </div>

      </section>


      {/* =====================================================
          FOOTER
      ===================================================== */}

      <footer className="border-t border-slate-200 bg-white">

        <div className="mx-auto max-w-7xl px-5 py-10 lg:px-8">

          <div className="grid gap-8 md:grid-cols-4">

            <div className="md:col-span-2">

              <div className="flex items-center gap-3">

                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-700 text-white">
                  <Sprout size={21} />
                </div>

                <div>

                  <p className="font-black text-emerald-950">
                    Krishi<span className="text-amber-600">flow</span>
                  </p>

                  <p className="text-[9px] font-bold uppercase tracking-widest text-slate-400">
                    Smart Mandi Platform
                  </p>

                </div>

              </div>

              <p className="mt-4 max-w-md text-sm leading-6 text-slate-500">
                A digital agricultural procurement platform connecting
                farmers, mandi operations and government procurement services.
              </p>

            </div>


            <div>

              <p className="font-black text-emerald-950">
                Platform
              </p>

              <div className="mt-4 space-y-3 text-sm text-slate-500">

                <a
                  href="#how"
                  className="block hover:text-emerald-700"
                >
                  How it works
                </a>

                <a
                  href="#features"
                  className="block hover:text-emerald-700"
                >
                  Features
                </a>

                <a
                  href="#roles"
                  className="block hover:text-emerald-700"
                >
                  Portals
                </a>

                <a
                  href="#schemes"
                  className="block hover:text-emerald-700"
                >
                  Government schemes
                </a>

              </div>

            </div>


            <div>

              <p className="font-black text-emerald-950">
                Get started
              </p>

              <div className="mt-4 space-y-3 text-sm text-slate-500">

                <Link
                  href="/login"
                  className="block hover:text-emerald-700"
                >
                  Login
                </Link>

                <Link
                  href="/register"
                  className="block hover:text-emerald-700"
                >
                  Register
                </Link>

                <Link
                  href="/ivr"
                  className="block hover:text-emerald-700"
                >
                  IVR access
                </Link>

              </div>

            </div>

          </div>


          <div className="mt-8 border-t border-slate-100 pt-6">

            <p className="text-center text-xs text-slate-400">
              Krishiflow • Smart Agricultural Procurement System
            </p>

          </div>

        </div>

      </footer>


      {/* =====================================================
          FLOATING IVR BUTTON
      ===================================================== */}

      <Link
        href="/ivr"
        aria-label="Open Krishiflow IVR"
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


/* =========================================================
   TRUST ITEM
========================================================= */

function TrustItem({
  icon,
  text,
}: {
  icon: React.ReactNode;
  text: string;
}) {
  return (
    <div className="flex items-center gap-2 text-sm font-semibold text-slate-500">
      <span className="text-emerald-600">{icon}</span>
      {text}
    </div>
  );
}


/* =========================================================
   DASHBOARD STAT
========================================================= */

function DashboardStat({
  label,
  value,
  icon,
}: {
  label: string;
  value: string;
  icon: React.ReactNode;
}) {
  return (
    <div className="rounded-2xl bg-slate-50 p-4">

      <div className="flex items-center justify-between">

        <p className="text-xs font-semibold text-slate-500">
          {label}
        </p>

        <span className="text-emerald-600">
          {icon}
        </span>

      </div>

      <p className="mt-2 text-xl font-black text-emerald-800">
        {value}
      </p>

    </div>
  );
}


/* =========================================================
   JOURNEY ROW
========================================================= */

function JourneyRow({
  icon,
  title,
  text,
  active = false,
}: {
  icon: React.ReactNode;
  title: string;
  text: string;
  active?: boolean;
}) {
  return (
    <div className="flex items-center gap-3 border-b border-slate-100 py-3 last:border-0">

      <div
        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${
          active
            ? "bg-emerald-100 text-emerald-700"
            : "bg-slate-100 text-slate-400"
        }`}
      >
        {icon}
      </div>

      <div className="min-w-0 flex-1">

        <p className="text-sm font-bold text-slate-800">
          {title}
        </p>

        <p className="text-xs text-slate-400">
          {text}
        </p>

      </div>

      {active && (
        <CheckCircle2
          size={17}
          className="shrink-0 text-emerald-600"
        />
      )}

    </div>
  );
}


/* =========================================================
   PLATFORM METRIC
========================================================= */

function PlatformMetric({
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

      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
        {icon}
      </div>

      <div>

        <p className="font-black text-emerald-950">
          {title}
        </p>

        <p className="text-xs text-slate-500">
          {text}
        </p>

      </div>

    </div>
  );
}


/* =========================================================
   PROBLEM ROW
========================================================= */

function ProblemRow({
  icon,
  title,
  text,
}: {
  icon: React.ReactNode;
  title: string;
  text: string;
}) {
  return (
    <div className="flex gap-4 rounded-2xl border border-slate-200 bg-white p-4">

      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-50 text-amber-700">
        {icon}
      </div>

      <div>

        <p className="font-black text-emerald-950">
          {title}
        </p>

        <p className="mt-1 text-sm leading-5 text-slate-500">
          {text}
        </p>

      </div>

    </div>
  );
}


/* =========================================================
   SOLUTION ROW
========================================================= */

function SolutionRow({
  number,
  title,
  text,
}: {
  number: string;
  title: string;
  text: string;
}) {
  return (
    <div className="flex gap-4">

      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-800 text-xs font-black text-emerald-200">
        {number}
      </div>

      <div>

        <p className="font-black">
          {title}
        </p>

        <p className="mt-1 text-sm leading-5 text-emerald-100/60">
          {text}
        </p>

      </div>

    </div>
  );
}


/* =========================================================
   PROCESS CARD
========================================================= */

function ProcessCard({
  number,
  icon,
  title,
  text,
}: {
  number: string;
  icon: React.ReactNode;
  title: string;
  text: string;
}) {
  return (
    <div className="group rounded-[1.6rem] border border-emerald-900/10 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-emerald-300 hover:shadow-xl">

      <div className="flex items-start justify-between">

        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-700 transition group-hover:bg-emerald-700 group-hover:text-white">
          {icon}
        </div>

        <span className="text-sm font-black text-slate-200">
          {number}
        </span>

      </div>

      <h4 className="mt-6 text-lg font-black text-emerald-950">
        {title}
      </h4>

      <p className="mt-2 text-sm leading-6 text-slate-500">
        {text}
      </p>

    </div>
  );
}


/* =========================================================
   FEATURE CARD
========================================================= */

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
    <div className="rounded-2xl border border-slate-200 bg-white p-5 transition hover:-translate-y-1 hover:border-emerald-300 hover:shadow-lg">

      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
        {icon}
      </div>

      <h4 className="mt-5 font-black text-emerald-950">
        {title}
      </h4>

      <p className="mt-2 text-sm leading-6 text-slate-500">
        {text}
      </p>

    </div>
  );
}


/* =========================================================
   ACCESS CARD
========================================================= */

function AccessCard({
  icon,
  title,
  label,
  text,
}: {
  icon: React.ReactNode;
  title: string;
  label: string;
  text: string;
}) {
  return (
    <div className="rounded-[1.7rem] border border-slate-200 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-xl">

      <div className="flex items-center justify-between">

        <div className="flex h-13 w-13 items-center justify-center rounded-2xl bg-emerald-50 p-3 text-emerald-700">
          {icon}
        </div>

        <span className="text-[9px] font-black tracking-wider text-amber-600">
          {label}
        </span>

      </div>

      <h4 className="mt-7 text-xl font-black text-emerald-950">
        {title}
      </h4>

      <p className="mt-3 text-sm leading-6 text-slate-500">
        {text}
      </p>

    </div>
  );
}


/* =========================================================
   IVR ACTION
========================================================= */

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

        <p className="text-sm font-bold text-white">
          {text}
        </p>

      </div>

    </div>
  );
}


/* =========================================================
   ROLE CARD
========================================================= */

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

        <span className="text-sm font-black text-slate-200">
          {number}
        </span>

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
            <CheckCircle2
              size={16}
              className="text-emerald-600"
            />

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


/* =========================================================
   MINI FEATURE
========================================================= */

function MiniFeature({
  icon,
  title,
  text,
}: {
  icon: React.ReactNode;
  title: string;
  text: string;
}) {
  return (
    <div className="flex gap-3">

      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700">
        {icon}
      </div>

      <div>

        <p className="font-black text-emerald-950">
          {title}
        </p>

        <p className="mt-1 text-sm text-slate-500">
          {text}
        </p>

      </div>

    </div>
  );
}


/* =========================================================
   SMALL DATA
========================================================= */

function SmallData({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-xl bg-white p-3">

      <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
        {label}
      </p>

      <p className="mt-1 text-sm font-black text-emerald-900">
        {value}
      </p>

    </div>
  );
}


/* =========================================================
   STATUS BOX
========================================================= */

function StatusBox({
  icon,
  title,
  status,
}: {
  icon: React.ReactNode;
  title: string;
  status: string;
}) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4">

      <div className="flex items-center gap-2 text-emerald-700">
        {icon}

        <span className="text-xs font-black">
          {title}
        </span>
      </div>

      <p className="mt-3 text-xs font-bold text-slate-500">
        {status}
      </p>

    </div>
  );
}


/* =========================================================
   SCHEME CARD
========================================================= */

function SchemeCard({
  icon,
  title,
  text,
}: {
  icon: React.ReactNode;
  title: string;
  text: string;
}) {
  return (
    <div className="rounded-[1.6rem] border border-slate-200 bg-[#f7faf5] p-6">

      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-emerald-700 shadow-sm">
        {icon}
      </div>

      <h4 className="mt-6 text-lg font-black text-emerald-950">
        {title}
      </h4>

      <p className="mt-2 text-sm leading-6 text-slate-500">
        {text}
      </p>

    </div>
  );
}


/* =========================================================
   IMPACT CARD
========================================================= */

function ImpactCard({
  icon,
  title,
  text,
}: {
  icon: React.ReactNode;
  title: string;
  text: string;
}) {
  return (
    <div className="rounded-3xl border border-white/10 bg-white/5 p-6 transition hover:bg-white/10">

      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-800 text-amber-300">
        {icon}
      </div>

      <h4 className="mt-5 text-lg font-black">
        {title}
      </h4>

      <p className="mt-2 text-sm leading-6 text-emerald-100/60">
        {text}
      </p>

    </div>
  );
}


/* =========================================================
   ACTIVITY ICON
========================================================= */

function ActivityIcon() {
  return (
    <div className="relative flex h-4 w-4 items-center justify-center">
      <span className="absolute h-2.5 w-2.5 rounded-full bg-emerald-500" />
      <span className="absolute h-4 w-4 animate-ping rounded-full bg-emerald-400/30" />
    </div>
  );
}