"use client";

import { useState } from "react";
import Image from "next/image";

const FILTER_OPTIONS = [
  { id: "italian", label: "Italian", icon: "🍝" },
  { id: "asian", label: "Asian", icon: "🍜" },
  { id: "mexican", label: "Mexican", icon: "🌮" },
  { id: "vegetarian", label: "Vegetarian", icon: "🥗" },
  { id: "fine-dining", label: "Fine Dining", icon: "🍷" },
];

export default function SearchPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeFilters, setActiveFilters] = useState<string[]>([]);

  const toggleFilter = (filterId: string) => {
    setActiveFilters((prev) =>
      prev.includes(filterId)
        ? prev.filter((id) => id !== filterId)
        : [...prev, filterId]
    );
  };

  return (
    <div className="min-h-screen bg-[#1a1a1a] text-white">
      {/* Header */}
      <header className="border-b border-zinc-800">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-full bg-green-500 flex items-center justify-center">
              <span className="text-xl">🍴</span>
            </div>
            <span className="text-xl font-semibold">CravePoint</span>
          </div>
          <div className="flex items-center gap-8">
            <a href="#" className="text-zinc-300 hover:text-white transition">
              Product
            </a>
            <a href="#" className="text-zinc-300 hover:text-white transition">
              Pricing
            </a>
            <a href="#" className="text-zinc-300 hover:text-white transition">
              Contact
            </a>
            <a href="#" className="text-zinc-300 hover:text-white transition">
              Careers
            </a>
          </div>
          <div className="flex items-center gap-4">
            <button className="text-zinc-300 hover:text-white transition">
              Log in
            </button>
            <button className="rounded-md bg-green-500 px-4 py-2 font-medium text-black hover:bg-green-400 transition">
              Sign up
            </button>
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="mx-auto max-w-5xl px-6 pt-24 pb-16">
        <div className="text-center">
          <h1 className="text-5xl font-bold tracking-tight mb-4">
            Find restaurants with natural language — no signup required
          </h1>
          <p className="text-xl text-zinc-400 mb-12">
            Describe what you're craving and we'll find the perfect spot.
          </p>

          {/* Search Input */}
          <div className="relative mb-6">
            <textarea
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Italian restaurants in Brooklyn with outdoor seating and good pasta."
              className="w-full rounded-lg bg-[#2a2a2a] border border-zinc-700 px-6 py-4 text-lg text-white placeholder-zinc-500 focus:border-green-500 focus:outline-none focus:ring-1 focus:ring-green-500 resize-none min-h-[120px]"
              rows={3}
            />
            <button className="absolute bottom-4 right-4 rounded-full bg-green-500 p-3 hover:bg-green-400 transition">
              <svg
                className="h-5 w-5 text-black"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M5 10l7-7m0 0l7 7m-7-7v18"
                />
              </svg>
            </button>
          </div>

          {/* Filters */}
          <div className="flex items-center justify-center gap-3 flex-wrap">
            {FILTER_OPTIONS.map((filter) => (
              <button
                key={filter.id}
                onClick={() => toggleFilter(filter.id)}
                className={`flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition ${
                  activeFilters.includes(filter.id)
                    ? "bg-green-500 text-black"
                    : "bg-[#2a2a2a] text-zinc-300 hover:bg-[#353535]"
                }`}
              >
                <span>{filter.icon}</span>
                <span>{filter.label}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonial Section */}
      <section className="mx-auto max-w-4xl px-6 py-24">
        <div className="text-center">
          <blockquote className="text-2xl font-medium mb-8">
            "CravePoint is by far the{" "}
            <span className="text-green-400">best restaurant search</span> I
            have ever used."
          </blockquote>
          <div className="flex items-center justify-center gap-3">
            <div className="h-12 w-12 rounded-full bg-zinc-700 overflow-hidden">
              <Image
                src="https://placehold.co/50x50"
                alt="Food Reviewer"
                width={48}
                height={48}
                className="h-full w-full object-cover"
                onError={(e) => {
                  e.currentTarget.style.display = "none";
                }}
                unoptimized
              />
            </div>
            <div className="text-left">
              <div className="font-semibold">Sarah Chen</div>
              <div className="text-sm text-zinc-400">Food Critic</div>
            </div>
          </div>
        </div>
      </section>

      {/* Secondary Section */}
      <section className="mx-auto max-w-5xl px-6 py-24 border-t border-zinc-800">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold tracking-tight mb-4">
            Find exactly what you're craving
          </h2>
          <p className="text-xl text-zinc-400">
            Search thousands of restaurants with simple, natural language.
          </p>
        </div>

        {/* Placeholder for additional content */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="rounded-lg bg-[#2a2a2a] border border-zinc-800 p-8 h-64"></div>
          <div className="rounded-lg bg-[#2a2a2a] border border-zinc-800 p-8 h-64"></div>
        </div>
      </section>
    </div>
  );
}
