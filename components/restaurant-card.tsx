import Link from 'next/link';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Restaurant } from '@/lib/types';
import { MapPin, Star, UtensilsCrossed } from 'lucide-react';

interface RestaurantCardProps {
  restaurant: Restaurant;
}

export function RestaurantCard({ restaurant }: RestaurantCardProps) {
  const { slug, data, menu } = restaurant;
  const cuisineTypes = data.cuisine_types.split(',').filter(Boolean);
  const priceRange = `${data.price_range_low} - ${data.price_range_high} ¥`;

  return (
    <Link href={`/library/${slug}`}>
      <Card className="h-full hover:shadow-lg transition-shadow cursor-pointer">
        <CardHeader>
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <CardTitle className="text-xl mb-1">{data.name}</CardTitle>
              <CardDescription className="text-sm">{data.name_english}</CardDescription>
            </div>
            {data.average_rating && (
              <div className="flex items-center gap-1 ml-2">
                <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                <span className="font-semibold">{data.average_rating}</span>
              </div>
            )}
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div className="flex items-start gap-2 text-sm text-muted-foreground">
              <MapPin className="h-4 w-4 mt-0.5 flex-shrink-0" />
              <span className="line-clamp-2">{data.address}</span>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {cuisineTypes.map((type) => (
                <Badge key={type} variant="secondary" className="text-xs">
                  {type.trim()}
                </Badge>
              ))}
            </div>

            <div className="flex items-center justify-between text-sm pt-2 border-t">
              <div className="flex items-center gap-1 text-muted-foreground">
                <UtensilsCrossed className="h-4 w-4" />
                <span>{menu.length} items</span>
              </div>
              <span className="font-medium">{priceRange}</span>
            </div>

            {data.total_reviews && (
              <p className="text-xs text-muted-foreground">
                {data.total_reviews} reviews
              </p>
            )}
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
