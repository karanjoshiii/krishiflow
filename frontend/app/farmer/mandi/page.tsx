"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Sprout,
  MapPin,
  Wheat,
  IndianRupee,
  Navigation,
  CheckCircle2,
  ChevronDown,
  ArrowRight,
  Clock3,
  TrendingUp,
  BadgeIndianRupee,
  Search,
  ShieldCheck,
  Zap,
} from "lucide-react";

type Mandi = {
  id: number;
  name: string;
  city: string;
  state: string;
  distance: string;
  price: number;
  status: "Open" | "Busy";
  slots: number;
  waitTime: string;
  priceChange: string;
  crops: string[];
};

const mandiData: Mandi[] = [
  {
    id: 1,
    name: "Ghaziabad Mandi",
    city: "Ghaziabad",
    state: "Uttar Pradesh",
    distance: "8 km",
    price: 2425,
    status: "Open",
    slots: 18,
    waitTime: "20–30 min",
    priceChange: "+2.1%",
    crops: ["Wheat", "Rice", "Maize", "Mustard", "Potato"],
  },
  {
    id: 2,
    name: "Sahibabad Mandi",
    city: "Ghaziabad",
    state: "Uttar Pradesh",
    distance: "14 km",
    price: 2390,
    status: "Open",
    slots: 24,
    waitTime: "15–25 min",
    priceChange: "+1.4%",
    crops: ["Wheat", "Rice", "Maize", "Potato", "Onion"],
  },
  {
    id: 3,
    name: "Dadri Mandi",
    city: "Gautam Buddha Nagar",
    state: "Uttar Pradesh",
    distance: "28 km",
    price: 2360,
    status: "Open",
    slots: 12,
    waitTime: "30–45 min",
    priceChange: "+0.8%",
    crops: ["Wheat", "Rice", "Maize", "Mustard", "Bajra"],
  },
  {
    id: 4,
    name: "Meerut Mandi",
    city: "Meerut",
    state: "Uttar Pradesh",
    distance: "48 km",
    price: 2450,
    status: "Busy",
    slots: 7,
    waitTime: "60–90 min",
    priceChange: "+3.2%",
    crops: ["Wheat", "Sugarcane", "Potato", "Mustard"],
  },
  {
    id: 5,
    name: "Azadpur Mandi",
    city: "Delhi",
    state: "Delhi",
    distance: "32 km",
    price: 2480,
    status: "Open",
    slots: 15,
    waitTime: "35–50 min",
    priceChange: "+4.0%",
    crops: ["Potato", "Onion", "Tomato", "Apple", "Garlic", "Wheat"],
  },
  {
    id: 6,
    name: "Ghazipur Mandi",
    city: "Delhi",
    state: "Delhi",
    distance: "24 km",
    price: 2440,
    status: "Open",
    slots: 21,
    waitTime: "25–40 min",
    priceChange: "+2.5%",
    crops: ["Potato", "Onion", "Tomato", "Garlic", "Wheat"],
  },
  {
    id: 7,
    name: "Sonipat Mandi",
    city: "Sonipat",
    state: "Haryana",
    distance: "55 km",
    price: 2410,
    status: "Open",
    slots: 17,
    waitTime: "20–35 min",
    priceChange: "+1.8%",
    crops: ["Wheat", "Rice", "Maize", "Mustard", "Bajra"],
  },
  {
    id: 8,
    name: "Panipat Mandi",
    city: "Panipat",
    state: "Haryana",
    distance: "92 km",
    price: 2460,
    status: "Busy",
    slots: 6,
    waitTime: "70–100 min",
    priceChange: "+3.6%",
    crops: ["Wheat", "Rice", "Mustard", "Maize"],
  },
  {
    id: 9,
    name: "Karnal Mandi",
    city: "Karnal",
    state: "Haryana",
    distance: "105 km",
    price: 2490,
    status: "Open",
    slots: 19,
    waitTime: "25–40 min",
    priceChange: "+4.4%",
    crops: ["Wheat", "Rice", "Mustard", "Maize"],
  },
  {
    id: 10,
    name: "Khanna Mandi",
    city: "Ludhiana",
    state: "Punjab",
    distance: "310 km",
    price: 2510,
    status: "Open",
    slots: 14,
    waitTime: "30–45 min",
    priceChange: "+4.8%",
    crops: ["Wheat", "Rice", "Maize", "Mustard"],
  },
  {
    id: 11,
    name: "Indore Krishi Mandi",
    city: "Indore",
    state: "Madhya Pradesh",
    distance: "780 km",
    price: 2475,
    status: "Open",
    slots: 22,
    waitTime: "20–35 min",
    priceChange: "+3.1%",
    crops: ["Wheat", "Soybean", "Maize", "Chana"],
  },
  {
    id: 12,
    name: "Guntur Market Yard",
    city: "Guntur",
    state: "Andhra Pradesh",
    distance: "1,850 km",
    price: 2550,
    status: "Open",
    slots: 11,
    waitTime: "40–55 min",
    priceChange: "+5.2%",
    crops: ["Rice", "Maize", "Cotton", "Red Chilli"],
  },
];

const states = ["All States", "Uttar Pradesh", "Delhi", "Haryana", "Punjab", "Madhya Pradesh", "Andhra Pradesh"];

export default function MandiPage() {
  const [state, setState] = useState("");
  const [crop, setCrop] = useState("");
  const [search, setSearch] = useState("");
  const [selectedMandi, setSelectedMandi] = useState<number | null>(null);
  const [savedCrop, setSavedCrop] = useState("");
  const [loaded, setLoaded] = useState(false);

  /*
   * Automatically read crop details saved from Sell Crop page.
   */
  useEffect(() => {
    try {
      const storedCrop = localStorage.getItem("krishiflow_crop");

      if (storedCrop) {
        const parsed = JSON.parse(storedCrop);

        if (parsed?.crop) {
          setSavedCrop(parsed.crop);
          setCrop(parsed.crop);
        }
      }
    } catch {
      console.log("Could not read saved crop.");
    }

    setLoaded(true);
  }, []);

  /*
   * Available states for current crop.
   */
  const availableStates = useMemo(() => {
    const filtered = mandiData.filter((mandi) =>
      crop ? mandi.crops.includes(crop) : true
    );

    return Array.from(new Set(filtered.map((mandi) => mandi.state)));
  }, [crop]);

  /*
   * Filter mandis.
   */
  const filteredMandis = useMemo(() => {
    return mandiData.filter((mandi) => {
      const matchesState =
        !state ||
        state === "All States" ||
        mandi.state === state;

      const matchesCrop =
        !crop ||
        mandi.crops.includes(crop);

      const matchesSearch =
        !search ||
        mandi.name.toLowerCase().includes(search.toLowerCase()) ||
        mandi.city.toLowerCase().includes(search.toLowerCase()) ||
        mandi.state.toLowerCase().includes(search.toLowerCase());

      return matchesState && matchesCrop && matchesSearch;
    });
  }, [state, crop, search]);

  const selectedMandiData = filteredMandis.find(
    (item) => item.id === selectedMandi
  );

  /*
   * Crop list.
   */
  const crops = [
    "Wheat",
    "Rice",
    "Paddy",
    "Maize",
    "Mustard",
    "Bajra",
    "Barley",
    "Soybean",
    "Cotton",
    "Potato",
    "Onion",
    "Tomato",
    "Sugarcane",
    "Chana",
  ];

  const handleStateChange = (value: string) => {
    setState(value);
    setSelectedMandi(null);
  };

  const handleCropChange = (value: string) => {
    setCrop(value);
    setSelectedMandi(null);
    setState("");
  };

  const handleSelectMandi = (id: number) => {
    setSelectedMandi(id);
  };

  const continueToBooking = () => {
    if (!selectedMandiData) return;

    localStorage.setItem(
      "krishiflow_selected_mandi",
      JSON.stringify(selectedMandiData)
    );

    window.location.href = "/farmer/booking";
  };

  return (
    <main className="min-h-screen bg-[#F6F8F4] text-gray-900">

      {/* HEADER */}
      <header className="sticky top-0 z-50 border-b border-gray-200/80 bg-white/95 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">

          <Link href="/farmer" className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-700 shadow-sm">
              <Sprout className="h-6 w-6 text-white" />
            </div>

            <div>
              <h1 className="text-lg font-extrabold tracking-tight text-emerald-800">
                Krishiflow
              </h1>

              <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-gray-500">
                Farmer Portal
              </p>
            </div>
          </Link>

          <Link
            href="/farmer"
            className="flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-bold text-gray-600 transition hover:bg-emerald-50 hover:text-emerald-700"
          >
            <ArrowLeft className="h-4 w-4" />
            <span className="hidden sm:inline">Dashboard</span>
          </Link>
        </div>
      </header>

      {/* MAIN */}
      <section className="mx-auto max-w-7xl px-4 py-7 sm:px-6 lg:px-8 lg:py-10">

        {/* HERO */}
        <div className="relative mb-7 overflow-hidden rounded-[2rem] bg-emerald-900 px-6 py-8 text-white shadow-xl sm:px-9 sm:py-10">

          <div className="absolute -right-20 -top-24 h-64 w-64 rounded-full bg-emerald-700/40 blur-3xl" />
          <div className="absolute -bottom-24 left-1/3 h-52 w-52 rounded-full bg-emerald-500/20 blur-3xl" />

          <div className="relative">

            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-800/70 px-3 py-1.5 text-xs font-bold text-emerald-100">
              <MapPin className="h-4 w-4" />
              ALL-INDIA MANDI PRICE INTELLIGENCE
            </div>

            <h2 className="max-w-3xl text-3xl font-black tracking-tight sm:text-4xl">
              Find the right mandi for your crop.
            </h2>

            <p className="mt-3 max-w-2xl text-sm leading-6 text-emerald-100 sm:text-base">
              Compare indicative prices, distance, waiting time and available
              slots before choosing where to sell your produce.
            </p>

            {/* TRUST STRIP */}
            <div className="mt-7 flex flex-wrap gap-3">
              <div className="flex items-center gap-2 rounded-xl bg-white/10 px-3 py-2 text-xs font-semibold backdrop-blur">
                <TrendingUp className="h-4 w-4" />
                Price comparison
              </div>

              <div className="flex items-center gap-2 rounded-xl bg-white/10 px-3 py-2 text-xs font-semibold backdrop-blur">
                <Clock3 className="h-4 w-4" />
                Queue visibility
              </div>

              <div className="flex items-center gap-2 rounded-xl bg-white/10 px-3 py-2 text-xs font-semibold backdrop-blur">
                <ShieldCheck className="h-4 w-4" />
                Digital booking
              </div>
            </div>
          </div>
        </div>

        {/* SAVED CROP NOTICE */}
        {loaded && savedCrop && (
          <div className="mb-6 flex flex-col gap-4 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 sm:flex-row sm:items-center sm:justify-between">

            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-600">
                <Wheat className="h-5 w-5 text-white" />
              </div>

              <div>
                <p className="text-xs font-bold uppercase tracking-wide text-emerald-700">
                  Your selected crop
                </p>

                <p className="mt-0.5 text-base font-extrabold text-gray-900">
                  {savedCrop}
                </p>

                <p className="text-xs text-gray-500">
                  Mandi prices are filtered for this crop.
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => handleCropChange("")}
              className="text-left text-xs font-bold text-emerald-700 hover:underline sm:text-right"
            >
              Change crop
            </button>
          </div>
        )}

        {/* FILTER CARD */}
        <div className="mb-8 rounded-[2rem] border border-gray-200 bg-white p-5 shadow-sm sm:p-7">

          <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <div className="flex items-center gap-2">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-50">
                  <Navigation className="h-5 w-5 text-[#C58A18]" />
                </div>

                <h3 className="text-lg font-extrabold">
                  Find procurement centers
                </h3>
              </div>

              <p className="mt-2 text-sm text-gray-500">
                Filter mandis by crop, state or search by location.
              </p>
            </div>

            <div className="rounded-full bg-gray-100 px-3 py-1.5 text-xs font-bold text-gray-600">
              {filteredMandis.length} mandis available
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-3">

            {/* CROP */}
            <div>
              <label className="mb-2 block text-sm font-bold text-gray-800">
                Crop
              </label>

              <div className="relative">
                <Wheat className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-emerald-600" />

                <select
                  value={crop}
                  onChange={(e) => handleCropChange(e.target.value)}
                  className="w-full appearance-none rounded-2xl border border-gray-300 bg-white py-3.5 pl-12 pr-10 text-sm font-semibold outline-none transition focus:border-emerald-600 focus:ring-4 focus:ring-emerald-100"
                >
                  <option value="">All crops</option>

                  {crops.map((cropName) => (
                    <option key={cropName} value={cropName}>
                      {cropName}
                    </option>
                  ))}
                </select>

                <ChevronDown className="pointer-events-none absolute right-4 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
              </div>
            </div>

            {/* STATE */}
            <div>
              <label className="mb-2 block text-sm font-bold text-gray-800">
                State
              </label>

              <div className="relative">
                <MapPin className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-emerald-600" />

                <select
                  value={state}
                  onChange={(e) => handleStateChange(e.target.value)}
                  className="w-full appearance-none rounded-2xl border border-gray-300 bg-white py-3.5 pl-12 pr-10 text-sm font-semibold outline-none transition focus:border-emerald-600 focus:ring-4 focus:ring-emerald-100"
                >
                  <option value="">All states</option>

                  {states
                    .filter((item) => item !== "All States")
                    .map((stateName) => (
                      <option key={stateName} value={stateName}>
                        {stateName}
                      </option>
                    ))}
                </select>

                <ChevronDown className="pointer-events-none absolute right-4 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
              </div>
            </div>

            {/* SEARCH */}
            <div>
              <label className="mb-2 block text-sm font-bold text-gray-800">
                Search mandi
              </label>

              <div className="relative">
                <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-emerald-600" />

                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search by mandi or city"
                  className="w-full rounded-2xl border border-gray-300 bg-white py-3.5 pl-12 pr-4 text-sm font-semibold outline-none transition placeholder:text-gray-400 focus:border-emerald-600 focus:ring-4 focus:ring-emerald-100"
                />
              </div>
            </div>
          </div>

          {/* FILTER INFO */}
          {crop && (
            <div className="mt-5 flex items-center gap-2 rounded-xl bg-gray-50 px-4 py-3 text-xs font-semibold text-gray-600">
              <Zap className="h-4 w-4 text-[#C58A18]" />
              Showing mandis that accept{" "}
              <span className="font-extrabold text-emerald-700">
                {crop}
              </span>
            </div>
          )}
        </div>

        {/* RESULTS HEADER */}
        <div className="mb-5 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">

          <div>
            <h3 className="text-xl font-black tracking-tight sm:text-2xl">
              Available Mandis
            </h3>

            <p className="mt-1 text-sm text-gray-500">
              Compare prices and operational conditions before booking.
            </p>
          </div>

          <div className="flex items-center gap-2 text-xs font-semibold text-gray-500">
            <div className="h-2 w-2 rounded-full bg-emerald-500" />
            Open
            <div className="ml-2 h-2 w-2 rounded-full bg-amber-500" />
            Busy
          </div>
        </div>

        {/* RESULTS */}
        {filteredMandis.length > 0 ? (
          <div className="grid gap-5 lg:grid-cols-2">

            {filteredMandis.map((item) => {
              const isSelected = selectedMandi === item.id;

              return (
                <div
                  key={item.id}
                  className={`group relative overflow-hidden rounded-[2rem] border bg-white p-5 shadow-sm transition-all duration-200 sm:p-6 ${
                    isSelected
                      ? "border-emerald-600 shadow-lg ring-4 ring-emerald-100"
                      : "border-gray-200 hover:-translate-y-0.5 hover:border-emerald-300 hover:shadow-lg"
                  }`}
                >

                  {/* TOP */}
                  <div className="flex items-start justify-between gap-4">

                    <div className="flex min-w-0 items-start gap-3">

                      <div
                        className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl ${
                          isSelected
                            ? "bg-emerald-700"
                            : "bg-emerald-50"
                        }`}
                      >
                        <MapPin
                          className={`h-6 w-6 ${
                            isSelected
                              ? "text-white"
                              : "text-emerald-700"
                          }`}
                        />
                      </div>

                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <h4 className="text-base font-extrabold text-gray-900 sm:text-lg">
                            {item.name}
                          </h4>

                          {item.id === 1 && (
                            <span className="rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-black text-amber-800">
                              NEARBY
                            </span>
                          )}
                        </div>

                        <p className="mt-1 flex items-center gap-1 text-sm text-gray-500">
                          <MapPin className="h-3.5 w-3.5" />
                          {item.city}, {item.state}
                        </p>
                      </div>
                    </div>

                    <span
                      className={`shrink-0 rounded-full px-2.5 py-1.5 text-[11px] font-extrabold ${
                        item.status === "Open"
                          ? "bg-emerald-100 text-emerald-700"
                          : "bg-amber-100 text-amber-800"
                      }`}
                    >
                      {item.status}
                    </span>
                  </div>

                  {/* PRICE */}
                  <div className="mt-6 rounded-2xl border border-emerald-100 bg-gradient-to-r from-emerald-50 to-white p-4">

                    <div className="flex items-end justify-between gap-3">

                      <div>
                        <p className="text-xs font-bold uppercase tracking-wider text-gray-500">
                          Indicative mandi price
                        </p>

                        <div className="mt-1 flex items-center gap-1">
                          <IndianRupee className="h-5 w-5 text-emerald-700" />

                          <span className="text-2xl font-black text-gray-900">
                            {item.price.toLocaleString("en-IN")}
                          </span>

                          <span className="text-xs font-semibold text-gray-500">
                            / quintal
                          </span>
                        </div>
                      </div>

                      <div className="rounded-xl bg-emerald-100 px-3 py-2 text-right">
                        <p className="text-[10px] font-bold uppercase text-emerald-700">
                          Trend
                        </p>

                        <p className="text-sm font-black text-emerald-800">
                          {item.priceChange}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* STATS */}
                  <div className="mt-4 grid grid-cols-3 gap-2">

                    <div className="rounded-2xl bg-gray-50 p-3">
                      <Navigation className="h-4 w-4 text-emerald-700" />

                      <p className="mt-2 text-[10px] font-bold uppercase tracking-wide text-gray-400">
                        Distance
                      </p>

                      <p className="mt-0.5 text-sm font-black text-gray-900">
                        {item.distance}
                      </p>
                    </div>

                    <div className="rounded-2xl bg-gray-50 p-3">
                      <Clock3 className="h-4 w-4 text-emerald-700" />

                      <p className="mt-2 text-[10px] font-bold uppercase tracking-wide text-gray-400">
                        Waiting
                      </p>

                      <p className="mt-0.5 text-sm font-black text-gray-900">
                        {item.waitTime}
                      </p>
                    </div>

                    <div className="rounded-2xl bg-gray-50 p-3">
                      <Zap className="h-4 w-4 text-[#C58A18]" />

                      <p className="mt-2 text-[10px] font-bold uppercase tracking-wide text-gray-400">
                        Slots
                      </p>

                      <p className="mt-0.5 text-sm font-black text-gray-900">
                        {item.slots} left
                      </p>
                    </div>
                  </div>

                  {/* ACCEPTED CROPS */}
                  <div className="mt-4">
                    <p className="mb-2 text-[10px] font-bold uppercase tracking-wider text-gray-400">
                      Accepted crops
                    </p>

                    <div className="flex flex-wrap gap-1.5">
                      {item.crops.slice(0, 5).map((cropName) => (
                        <span
                          key={cropName}
                          className={`rounded-full px-2.5 py-1 text-[10px] font-bold ${
                            cropName === crop
                              ? "bg-emerald-700 text-white"
                              : "bg-gray-100 text-gray-600"
                          }`}
                        >
                          {cropName}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* BUTTON */}
                  <button
                    type="button"
                    onClick={() => handleSelectMandi(item.id)}
                    className={`mt-5 flex w-full items-center justify-center gap-2 rounded-2xl px-4 py-3.5 text-sm font-extrabold transition ${
                      isSelected
                        ? "bg-emerald-700 text-white shadow-md hover:bg-emerald-800"
                        : "bg-emerald-50 text-emerald-800 hover:bg-emerald-100"
                    }`}
                  >
                    {isSelected ? (
                      <>
                        <CheckCircle2 className="h-5 w-5" />
                        Mandi Selected
                      </>
                    ) : (
                      <>
                        Select This Mandi
                        <ArrowRight className="h-4 w-4" />
                      </>
                    )}
                  </button>

                </div>
              );
            })}
          </div>
        ) : (
          /* EMPTY STATE */
          <div className="rounded-[2rem] border border-dashed border-gray-300 bg-white px-6 py-16 text-center">

            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-3xl bg-emerald-50">
              <Search className="h-7 w-7 text-emerald-700" />
            </div>

            <h3 className="mt-5 text-lg font-black">
              No matching mandis found
            </h3>

            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-gray-500">
              Try another state, crop or mandi name.
            </p>

            <button
              type="button"
              onClick={() => {
                setState("");
                setSearch("");
                setSelectedMandi(null);
              }}
              className="mt-5 rounded-xl bg-emerald-700 px-5 py-3 text-sm font-bold text-white hover:bg-emerald-800"
            >
              Clear filters
            </button>
          </div>
        )}

        {/* SELECTED MANDI / CONTINUE */}
        {selectedMandiData && (
          <div className="sticky bottom-4 z-40 mt-8 overflow-hidden rounded-[2rem] bg-emerald-900 p-5 text-white shadow-2xl sm:p-6">

            <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">

              <div className="flex items-start gap-3">

                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10">
                  <CheckCircle2 className="h-6 w-6 text-emerald-300" />
                </div>

                <div>
                  <p className="text-[10px] font-black uppercase tracking-[0.15em] text-emerald-300">
                    Selected procurement center
                  </p>

                  <h3 className="mt-1 text-lg font-black sm:text-xl">
                    {selectedMandiData.name}
                  </h3>

                  <p className="mt-1 text-xs text-emerald-100 sm:text-sm">
                    {selectedMandiData.city}, {selectedMandiData.state}
                    {" • "}
                    {selectedMandiData.distance}
                    {" • "}
                    ₹{selectedMandiData.price.toLocaleString("en-IN")}/quintal
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={continueToBooking}
                className="flex items-center justify-center gap-2 rounded-2xl bg-white px-6 py-3.5 text-sm font-black text-emerald-900 shadow-sm transition hover:bg-emerald-50"
              >
                Continue to Slot Booking
                <ArrowRight className="h-4 w-4" />
              </button>

            </div>
          </div>
        )}

        {/* FOOTNOTE */}
        <div className="mt-8 flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-4">

          <BadgeIndianRupee className="mt-0.5 h-5 w-5 shrink-0 text-[#C58A18]" />

          <p className="text-xs leading-5 text-amber-900">
            <span className="font-extrabold">
              Prototype data:
            </span>{" "}
            Mandi prices, distances, waiting times and slot counts shown here
            are simulated for the Krishiflow prototype. They should be replaced
            with verified live mandi data before production deployment.
          </p>
        </div>

      </section>
    </main>
  );
}