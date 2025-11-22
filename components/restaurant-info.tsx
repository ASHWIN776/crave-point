import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { RestaurantData } from '@/lib/types';
import {
  MapPin,
  Phone,
  Globe,
  Clock,
  Star,
  DollarSign,
  Utensils,
  Wifi,
  Car,
  Users
} from 'lucide-react';

interface RestaurantInfoProps {
  data: RestaurantData;
}

export function RestaurantInfo({ data }: RestaurantInfoProps) {
  const cuisineTypes = data.cuisine_types.split(',').filter(Boolean);
  const dietaryOptions = data.dietary_options.split(',').filter(Boolean);
  const atmosphere = data.atmosphere.split(',').filter(Boolean);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
      {/* Basic Info */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Basic Information</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex items-start gap-2 text-sm">
            <MapPin className="h-4 w-4 mt-0.5 flex-shrink-0 text-muted-foreground" />
            <span>{data.address}</span>
          </div>
          {data.phone && (
            <div className="flex items-center gap-2 text-sm">
              <Phone className="h-4 w-4 text-muted-foreground" />
              <span>{data.phone}</span>
            </div>
          )}
          {data.website && (
            <div className="flex items-center gap-2 text-sm">
              <Globe className="h-4 w-4 text-muted-foreground" />
              <a
                href={data.website.startsWith('http') ? data.website : `https://${data.website}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:underline truncate"
              >
                {data.website}
              </a>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Hours & Rating */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Hours & Rating</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {(data.opens_at || data.closes_at) && (
            <div className="flex items-center gap-2 text-sm">
              <Clock className="h-4 w-4 text-muted-foreground" />
              <span>
                {data.opens_at && data.closes_at
                  ? `${data.opens_at} - ${data.closes_at}`
                  : data.opens_at || data.closes_at}
              </span>
            </div>
          )}
          {data.average_rating && (
            <div className="flex items-center gap-2 text-sm">
              <Star className="h-4 w-4 text-yellow-400 fill-yellow-400" />
              <span className="font-semibold">{data.average_rating}</span>
              {data.total_reviews && (
                <span className="text-muted-foreground">
                  ({data.total_reviews} reviews)
                </span>
              )}
            </div>
          )}
          {(data.price_range_low || data.price_range_high) && (
            <div className="flex items-center gap-2 text-sm">
              <DollarSign className="h-4 w-4 text-muted-foreground" />
              <span>¥{data.price_range_low} - ¥{data.price_range_high}</span>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Cuisine & Dietary */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Cuisine & Options</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex items-start gap-2">
            <Utensils className="h-4 w-4 mt-0.5 text-muted-foreground flex-shrink-0" />
            <div className="flex flex-wrap gap-1">
              {cuisineTypes.map((type) => (
                <Badge key={type} variant="secondary" className="text-xs">
                  {type.trim()}
                </Badge>
              ))}
            </div>
          </div>
          {dietaryOptions.length > 0 && (
            <div className="flex flex-wrap gap-1">
              {dietaryOptions.map((option) => (
                <Badge key={option} variant="outline" className="text-xs">
                  {option.trim()}
                </Badge>
              ))}
            </div>
          )}
          {atmosphere.length > 0 && (
            <div className="flex flex-wrap gap-1">
              {atmosphere.map((mood) => (
                <Badge key={mood} className="text-xs">
                  {mood.trim()}
                </Badge>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Amenities */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Amenities</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          <div className="grid grid-cols-2 gap-2 text-sm">
            {data.has_wifi === 'true' && (
              <div className="flex items-center gap-2">
                <Wifi className="h-4 w-4 text-green-600" />
                <span>WiFi</span>
              </div>
            )}
            {data.has_parking === 'true' && (
              <div className="flex items-center gap-2">
                <Car className="h-4 w-4 text-green-600" />
                <span>Parking</span>
              </div>
            )}
            {data.good_for_kids === 'true' && (
              <div className="flex items-center gap-2">
                <Users className="h-4 w-4 text-green-600" />
                <span>Kid Friendly</span>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Services */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Services</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          <div className="flex flex-wrap gap-2 text-sm">
            {data.dine_in === 'true' && (
              <Badge variant="secondary">Dine In</Badge>
            )}
            {data.takeout === 'true' && (
              <Badge variant="secondary">Takeout</Badge>
            )}
            {data.delivery === 'true' && (
              <Badge variant="secondary">Delivery</Badge>
            )}
            {data.outdoor_seating === 'true' && (
              <Badge variant="secondary">Outdoor Seating</Badge>
            )}
            {data.serves_alcohol === 'true' && (
              <Badge variant="secondary">Alcohol</Badge>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Additional Info */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Additional Info</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2 text-sm">
          {data.accepts_reservations === 'true' && (
            <p>✓ Accepts reservations</p>
          )}
          {data.usually_has_wait === 'true' && (
            <p className="text-yellow-600">⚠ Usually has wait time</p>
          )}
          {data.noise_level && (
            <p>Noise level: {data.noise_level}</p>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
