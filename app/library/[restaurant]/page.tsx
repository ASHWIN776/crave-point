import { notFound } from 'next/navigation';
import Link from 'next/link';
import { getRestaurant, getAllRestaurantSlugs } from '@/lib/restaurant-loader';
import { RestaurantInfo } from '@/components/restaurant-info';
import { MenuTable } from '@/components/menu-table';
import { ReviewsTable } from '@/components/reviews-table';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { ChevronLeft } from 'lucide-react';

interface RestaurantPageProps {
  params: Promise<{ restaurant: string }>;
}

export async function generateStaticParams() {
  const slugs = await getAllRestaurantSlugs();
  return slugs.map((slug) => ({
    restaurant: slug,
  }));
}

export default async function RestaurantPage({ params }: RestaurantPageProps) {
  const { restaurant: slug } = await params;
  const restaurant = await getRestaurant(slug);

  if (!restaurant) {
    notFound();
  }

  const { data, menu, reviews } = restaurant;

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-6">
        <Link href="/library">
          <Button variant="ghost" size="sm">
            <ChevronLeft className="h-4 w-4 mr-2" />
            Back to Library
          </Button>
        </Link>
      </div>

      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2">{data.name}</h1>
        <p className="text-xl text-muted-foreground">{data.name_english}</p>
      </div>

      <RestaurantInfo data={data} />

      <Separator className="my-8" />

      <div className="mb-8">
        <h2 className="text-2xl font-bold mb-4">Menu ({menu.length} items)</h2>
        <MenuTable menu={menu} restaurantName={slug} />
      </div>

      <Separator className="my-8" />

      <div className="mb-8">
        <h2 className="text-2xl font-bold mb-4">Reviews ({reviews.length})</h2>
        <ReviewsTable reviews={reviews} restaurantName={slug} />
      </div>
    </div>
  );
}
