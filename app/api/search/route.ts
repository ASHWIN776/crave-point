import { NextRequest, NextResponse } from 'next/server';
import { searchRestaurants } from '@/lib/search/search-engine';
import { SearchRequest } from '@/lib/supabase/types';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json() as SearchRequest;

    // Validate request
    if (!body.query || typeof body.query !== 'string') {
      return NextResponse.json(
        { error: 'Query is required and must be a string' },
        { status: 400 }
      );
    }

    // Validate location if provided
    if (body.location) {
      if (
        typeof body.location.latitude !== 'number' ||
        typeof body.location.longitude !== 'number'
      ) {
        return NextResponse.json(
          { error: 'Location must include valid latitude and longitude numbers' },
          { status: 400 }
        );
      }
    }

    // Perform search
    const results = await searchRestaurants(body);

    return NextResponse.json(results);
  } catch (error) {
    console.error('Search API error:', error);

    return NextResponse.json(
      {
        error: 'Internal server error',
        message: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    );
  }
}

// Optional: Add GET endpoint for simple queries
export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const query = searchParams.get('query');

    if (!query) {
      return NextResponse.json(
        { error: 'Query parameter is required' },
        { status: 400 }
      );
    }

    const searchRequest: SearchRequest = {
      query,
    };

    // Add location if provided
    const lat = searchParams.get('lat');
    const lon = searchParams.get('lon');
    if (lat && lon) {
      searchRequest.location = {
        latitude: parseFloat(lat),
        longitude: parseFloat(lon),
      };
    }

    // Add limit if provided
    const limit = searchParams.get('limit');
    if (limit) {
      searchRequest.limit = parseInt(limit, 10);
    }

    const results = await searchRestaurants(searchRequest);

    return NextResponse.json(results);
  } catch (error) {
    console.error('Search API error:', error);

    return NextResponse.json(
      {
        error: 'Internal server error',
        message: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    );
  }
}
