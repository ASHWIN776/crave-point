import { Badge } from "@/components/ui/badge";

export interface Restaurant {
  id: string;
  name: string;
  cuisine: string;
  location: string;
  description: string;
  rating: number;
  priceRange: string;
  highlights: string[];
}

interface RestaurantCardProps {
  restaurant: Restaurant;
}

export function RestaurantCard({ restaurant }: RestaurantCardProps) {
  return (
    <div className="border border-border rounded-lg p-6 hover:border-green-500/50 transition">
      <div className="flex items-start justify-between mb-3">
        <div>
          <h3 className="text-xl font-semibold mb-1">{restaurant.name}</h3>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <span>{restaurant.cuisine}</span>
            <span>•</span>
            <span>{restaurant.location}</span>
            <span>•</span>
            <span>{restaurant.priceRange}</span>
          </div>
        </div>
        <div className="flex items-center gap-1">
          <span className="text-lg">⭐</span>
          <span className="font-semibold">{restaurant.rating}</span>
        </div>
      </div>

      <p className="text-muted-foreground mb-4">{restaurant.description}</p>

      <div className="flex flex-wrap gap-2">
        {restaurant.highlights.map((highlight, index) => (
          <Badge key={index} variant="secondary" className="bg-green-500/10 text-green-400 border-green-500/20">
            {highlight}
          </Badge>
        ))}
      </div>
    </div>
  );
}
