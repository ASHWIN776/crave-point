import { getAllRestaurants } from '@/lib/restaurant-loader';
import { RestaurantCard } from '@/components/restaurant-card';

export default async function LibraryPage() {
  const restaurants = await getAllRestaurants();

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2">Restaurant Library</h1>
        <p className="text-muted-foreground">
          Browse {restaurants.length} restaurant{restaurants.length !== 1 ? 's' : ''} with complete menu and review data
        </p>
      </div>

      {restaurants.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-muted-foreground">No restaurants found</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {restaurants.map((restaurant) => (
            <RestaurantCard key={restaurant.slug} restaurant={restaurant} />
          ))}
        </div>
      )}
    </div>
  );
}
