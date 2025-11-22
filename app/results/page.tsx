"use client";

import { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { Header } from "@/components/header";
import { ThinkingLoader } from "@/components/thinking-loader";
import { RestaurantTableResult, RestaurantResult } from "@/components/restaurant-table-result";

// Dummy function to simulate API call
async function searchRestaurants(query: string): Promise<RestaurantResult[]> {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 2000));

  // Return dummy restaurant data with thinking explanations
  return [
    {
      id: "1",
      name: "Bella Napoli",
      cuisine: "Italian",
      location: "Brooklyn, NY",
      rating: 4.7,
      imageUrl: "https://placehold.co/100x100",
      relevanceScore: 3,
      thinking: {
        points: [
          {
            text: "Located in Brooklyn as requested, making it convenient for you.",
            highlights: ["Brooklyn"],
          },
          {
            text: "Features beautiful outdoor seating with a patio perfect for dining al fresco.",
            highlights: ["outdoor seating"],
          },
          {
            text: "Specializes in handmade pasta prepared fresh daily, exactly what you're looking for.",
            highlights: ["pasta"],
          },
        ],
      },
    },
    {
      id: "2",
      name: "Pasta & Co",
      cuisine: "Italian",
      location: "Brooklyn Heights, NY",
      rating: 4.5,
      imageUrl: "https://placehold.co/100x100",
      relevanceScore: 3,
      thinking: {
        points: [
          {
            text: "Situated in Brooklyn Heights, within the Brooklyn area you specified.",
            highlights: ["Brooklyn"],
          },
          {
            text: "Offers outdoor seating for a pleasant dining experience.",
            highlights: ["outdoor seating"],
          },
          {
            text: "Known for authentic homemade pasta dishes using traditional recipes.",
            highlights: ["pasta"],
          },
        ],
      },
    },
    {
      id: "3",
      name: "Trattoria Verde",
      cuisine: "Italian",
      location: "Park Slope, Brooklyn",
      rating: 4.8,
      imageUrl: "https://placehold.co/100x100",
      relevanceScore: 2,
      thinking: {
        points: [
          {
            text: "Has a charming garden terrace providing outdoor dining space.",
            highlights: ["outdoor"],
          },
          {
            text: "Serves traditional Italian pasta dishes made with authentic recipes.",
            highlights: ["pasta"],
          },
        ],
      },
    },
    {
      id: "4",
      name: "Il Giardino",
      cuisine: "Italian",
      location: "Williamsburg, Brooklyn",
      rating: 4.6,
      imageUrl: "https://placehold.co/100x100",
      relevanceScore: 2,
      thinking: {
        points: [
          {
            text: "Located in Williamsburg, Brooklyn - matches your location preference.",
            highlights: ["Brooklyn"],
          },
          {
            text: "Features creative pasta dishes with modern Italian flair.",
            highlights: ["pasta"],
          },
        ],
      },
    },
    {
      id: "5",
      name: "Romano's Kitchen",
      cuisine: "Italian",
      location: "Brooklyn, NY",
      rating: 4.4,
      imageUrl: "https://placehold.co/100x100",
      relevanceScore: 2,
      thinking: {
        points: [
          {
            text: "Positioned in Brooklyn, meeting your geographic requirements.",
            highlights: ["Brooklyn"],
          },
          {
            text: "Specializes in Roman-style pasta with fresh ingredients daily.",
            highlights: ["pasta"],
          },
        ],
      },
    },
  ];
}

export default function ResultsPage() {
  const searchParams = useSearchParams();
  const query = searchParams.get("q") || "";
  const [isLoading, setIsLoading] = useState(true);
  const [results, setResults] = useState<RestaurantResult[]>([]);

  useEffect(() => {
    if (query) {
      setIsLoading(true);
      searchRestaurants(query)
        .then((data) => {
          setResults(data);
          setIsLoading(false);
        })
        .catch((error) => {
          console.error("Search error:", error);
          setIsLoading(false);
        });
    }
  }, [query]);

  return (
    <div className="min-h-screen">
      <Header />

      <main className="mx-auto max-w-6xl px-6 py-12">
        {/* User Query */}
        <div className="mb-8 p-4 rounded-lg bg-muted border border-border">
          <div className="text-sm text-muted-foreground mb-1">Your search:</div>
          <div className="text-lg">{query}</div>
        </div>

        {/* Loading State */}
        {isLoading && (
          <div className="mb-8">
            <ThinkingLoader />
          </div>
        )}

        {/* Results */}
        {!isLoading && results.length > 0 && (
          <div>
            <div className="flex items-center gap-2 mb-6">
              <div className="h-8 w-8 rounded-full bg-green-500 flex items-center justify-center">
                <span className="text-xl">🍴</span>
              </div>
              <div className="font-semibold">
                I've found {results.length} restaurants.
              </div>
            </div>

            {/* Table Header */}
            <div className="grid grid-cols-[auto_1fr_auto_2fr] gap-6 pb-3 border-b border-border text-xs text-muted-foreground font-medium">
              <div className="w-12"></div>
              <div>Restaurant</div>
              <div className="text-center">Score</div>
              <div>Thinking</div>
            </div>

            {/* Table Results */}
            <div>
              {results.map((restaurant) => (
                <RestaurantTableResult key={restaurant.id} restaurant={restaurant} />
              ))}
            </div>
          </div>
        )}

        {/* No Results */}
        {!isLoading && results.length === 0 && query && (
          <div className="text-center py-12">
            <div className="text-muted-foreground">
              No restaurants found. Try a different search query.
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
