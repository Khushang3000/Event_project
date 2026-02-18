import { Event } from '@/database';
import connectDB from '@/lib/mongodb';
import { NextRequest, NextResponse } from 'next/server';
import { v2 as cloudinary } from 'cloudinary';
import { isDbConfigured, listDevEvents, createDevEvent } from '@/lib/devFallback';

// Configure Cloudinary if env vars are present
if (process.env.CLOUDINARY_URL) {
  cloudinary.config({ secure: true });
} else if (
  process.env.CLOUDINARY_CLOUD_NAME &&
  process.env.CLOUDINARY_API_KEY &&
  process.env.CLOUDINARY_API_SECRET
) {
  cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
    secure: true,
  });
}

// POST /api/events - create an event (multipart/form-data)
export async function POST(req: NextRequest) {
  try {
    // Dev fallback: if DB not configured, store event in-memory so frontend/dev can continue
    if (!isDbConfigured()) {
      const formData = await req.formData();
      const entries = Object.fromEntries(formData.entries()) as Record<string, any>;
      // parse arrays
      let tags: string[] = [];
      let agenda: string[] = [];
      try { if (typeof entries.tags === 'string') tags = JSON.parse(entries.tags); } catch { tags = []; }
      try { if (typeof entries.agenda === 'string') agenda = JSON.parse(entries.agenda); } catch { agenda = []; }
      const devEvent = createDevEvent({
        title: entries.title,
        description: entries.description,
        overview: entries.overview,
        venue: entries.venue,
        location: entries.location,
        mode: entries.mode,
        audience: entries.audience,
        tags,
        agenda,
        image: '/icons/logo.png',
        slug: entries.slug || entries.title?.toString().toLowerCase().replace(/\s+/g, '-')
      });
      return NextResponse.json({ message: 'Event created (dev fallback)', event: devEvent }, { status: 201 });
    }

    try {
      await connectDB();
    } catch (connErr) {
      console.warn('DB connect failed, using dev fallback for POST:', connErr?.message || connErr);
      const formData = await req.formData();
      const entries = Object.fromEntries(formData.entries()) as Record<string, any>;
      let tags: string[] = [];
      let agenda: string[] = [];
      try { if (typeof entries.tags === 'string') tags = JSON.parse(entries.tags); } catch { tags = []; }
      try { if (typeof entries.agenda === 'string') agenda = JSON.parse(entries.agenda); } catch { agenda = []; }
      const devEvent = createDevEvent({
        title: entries.title,
        description: entries.description,
        overview: entries.overview,
        venue: entries.venue,
        location: entries.location,
        mode: entries.mode,
        audience: entries.audience,
        tags,
        agenda,
        image: '/icons/logo.png',
        slug: entries.slug || entries.title?.toString().toLowerCase().replace(/\s+/g, '-')
      });
      return NextResponse.json({ message: 'Event created (dev fallback)', event: devEvent }, { status: 201 });
    }

    const formData = await req.formData();
    let event: Record<string, any> = {};
    try {
      event = Object.fromEntries(formData.entries());
    } catch (err) {
      return NextResponse.json({ message: 'Invalid form data' }, { status: 400 });
    }

    const file = formData.get('image') as File | null;
    if (!file) {
      return NextResponse.json({ message: 'Image file is required' }, { status: 400 });
    }

    // Convert file to buffer for upload
    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    // Parse tags/agenda safely (they may be sent as JSON strings)
    let tags: string[] = [];
    let agenda: string[] = [];
    try {
      const rawTags = formData.get('tags');
      if (typeof rawTags === 'string') tags = JSON.parse(rawTags);
    } catch (err) {
      tags = [];
    }
    try {
      const rawAgenda = formData.get('agenda');
      if (typeof rawAgenda === 'string') agenda = JSON.parse(rawAgenda);
    } catch (err) {
      agenda = [];
    }

    // Upload to Cloudinary using upload_stream
    const uploadResult = await new Promise<any>((resolve, reject) => {
      const stream = cloudinary.uploader.upload_stream({ resource_type: 'image', folder: 'events' }, (error, result) => {
        if (error) return reject(error);
        resolve(result);
      });
      stream.end(buffer);
    });

    event.image = uploadResult?.secure_url || '';

    const createdEvent = await Event.create({ ...event, tags, agenda });

    return NextResponse.json({ message: 'Event created successfully', event: createdEvent }, { status: 201 });
  } catch (e) {
    console.error('Event creation error', e);
    return NextResponse.json({ message: 'Event creation failed', error: e instanceof Error ? e.message : 'Unknown' }, { status: 500 });
  }
}

// GET /api/events - list events
export async function GET() {
  try {
    // Dev fallback: return in-memory events when DB not configured
    if (!isDbConfigured()) {
      const events = listDevEvents();
      return NextResponse.json({ message: 'Events fetched (dev fallback)', events }, { status: 200 });
    }

    try {
      await connectDB();
    } catch (connErr) {
      console.warn('DB connect failed, using dev fallback for GET:', connErr?.message || connErr);
      const events = listDevEvents();
      return NextResponse.json({ message: 'Events fetched (dev fallback)', events }, { status: 200 });
    }

    const events = await Event.find().sort({ createdAt: -1 }).lean();
    return NextResponse.json({ message: 'Events fetched successfully', events }, { status: 200 });
  } catch (e) {
    console.error('Events GET error', e);
    return NextResponse.json({ message: 'Event fetching failed.', error: e instanceof Error ? e.message : e }, { status: 500 });
  }

}
