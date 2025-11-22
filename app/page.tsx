"use client";

import { useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Header } from "@/components/header";
import { SearchInput } from "@/components/search-input";
import { FilterChips, FilterOption } from "@/components/filter-chips";

const FILTER_OPTIONS: FilterOption[] = [
  { id: "italian", label: "Italian", icon: "🍝" },
  { id: "asian", label: "Asian", icon: "🍜" },
  { id: "mexican", label: "Mexican", icon: "🌮" },
  { id: "vegetarian", label: "Vegetarian", icon: "🥗" },
  { id: "fine-dining", label: "Fine Dining", icon: "🍷" },
];

export default function Home() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");
  const [activeFilters, setActiveFilters] = useState<string[]>([]);

  // const toggleFilter = (filterId: string) => {
  //   setActiveFilters((prev) =>
  //     prev.includes(filterId)
  //       ? prev.filter((id) => id !== filterId)
  //       : [...prev, filterId]
  //   );
  // };

  const handleSearch = () => {
    console.log("I'm pressed");
    console.log("Searching for:", searchQuery, "with filters:", activeFilters);

    // Navigate to results page with search query
    const params = new URLSearchParams();
    params.set("q", searchQuery);

    // // Add filters to query if any are active
    // if (activeFilters.length > 0) {
    //   params.set("filters", activeFilters.join(","));
    // }

    router.push(`/results?${params.toString()}`);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      {/* Main Content - Centered Vertically */}
      <main className="flex-1 flex items-center justify-center px-6">
        <div className="w-full max-w-5xl text-center">
          <h1 className="text-5xl font-bold tracking-tight mb-4">
            Find restaurants...
          </h1>
          <p className="text-xl text-muted-foreground mb-12">
            Describe what you're craving and we'll find the perfect spot.
          </p>

          {/* Search Input */}
          <div className="mb-6">
            <SearchInput
              value={searchQuery}
              onChange={setSearchQuery}
              onSubmit={handleSearch}
            />
          </div>
        </div>
      </main>

      {/* Testimonial Section - Bottom */}
      <footer className="border-t border-border">
        <div className="mx-auto max-w-4xl px-6 py-8">
          <div className="text-center">
            <blockquote className="text-xl font-medium mb-6">
              "CravePoint is by far the{" "}
              <span className="text-green-400">best restaurant search</span> I
              have ever used."
            </blockquote>
            <div className="flex items-center justify-center gap-3">
              <div className="h-12 w-12 rounded-full bg-muted overflow-hidden">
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
                <div className="font-semibold">Me :)</div>
                <div className="text-sm text-muted-foreground">Food Addict</div>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
