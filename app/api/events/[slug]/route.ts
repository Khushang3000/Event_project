import { NextRequest, NextResponse } from 'next/server';

import connectDB from '@/lib/mongodb';
import Event from '@/database/event.model';
import { isDbConfigured, findDevEventBySlug } from '@/lib/devFallback';

// Define route params type for type safety
type RouteParams = {
  params: Promise<{ slug: string }>;
};

/**
 * GET /api/events/[slug]
 * Fetches a single events by its slug
 */
export async function GET(req: NextRequest, { params }: RouteParams): Promise<NextResponse> {
  try {
    // resolve params in case Next provides them as a Promise
    const resolvedParams = await params;
    // Dev fallback: when no DB is configured, serve in-memory events
    if (!isDbConfigured()) {
      const dev = findDevEventBySlug(resolvedParams.slug);
      if (!dev) {
        return NextResponse.json({ message: `Event with slug '${resolvedParams.slug}' not found` }, { status: 404 });
      }
      return NextResponse.json({ message: 'Event fetched (dev fallback)', event: dev }, { status: 200 });
    }
    // Connect to database (if connect fails, fall back to dev store)
    try {
      await connectDB();
    } catch (connErr) {
      console.warn('DB connect failed, using dev fallback for slug GET:', String(connErr));
      const dev = findDevEventBySlug(resolvedParams.slug);
      if (!dev) {
        return NextResponse.json({ message: `Event with slug '${resolvedParams.slug}' not found` }, { status: 404 });
      }
      return NextResponse.json({ message: 'Event fetched (dev fallback)', event: dev }, { status: 200 });
    }
    // Extract slug from params
    const { slug } = resolvedParams;

    // Validate slug parameter
    if (!slug || typeof slug !== 'string' || slug.trim() === '') {
      return NextResponse.json(
        { message: 'Invalid or missing slug parameter' },
        { status: 400 }
      );
    }

    // Sanitize slug (remove any potential malicious input)
    const sanitizedSlug = slug.trim().toLowerCase();

    // Query events by slug
    const event = await Event.findOne({ slug: sanitizedSlug }).lean();

    // Handle events not found
    if (!event) {
      return NextResponse.json(
        { message: `Event with slug '${sanitizedSlug}' not found` },
        { status: 404 }
      );
    }

    // Return successful response with events data
    return NextResponse.json(
      { message: 'Event fetched successfully', event },
      { status: 200 }
    );
  } catch (error) {
    // Log error for debugging (only in development)
    if (process.env.NODE_ENV === 'development') {
      console.error('Error fetching events by slug:', error);
    }

    // Handle specific error types
    if (error instanceof Error) {
      // Handle database connection errors
      if (error.message.includes('MONGODB_URI')) {
        return NextResponse.json(
          { message: 'Database configuration error' },
          { status: 500 }
        );
      }

      // Return generic error with error message
      return NextResponse.json(
        { message: 'Failed to fetch events', error: error.message },
        { status: 500 }
      );
    }

    // Handle unknown errors
    return NextResponse.json(
      { message: 'An unexpected error occurred' },
      { status: 500 }
    );
  }
}