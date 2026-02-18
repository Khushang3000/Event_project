// Development fallback for when MongoDB / Cloudinary are not configured.
type DevEvent = {
  _id: string;
  title: string;
  description?: string;
  overview?: string;
  venue?: string;
  location?: string;
  mode?: string;
  audience?: string;
  tags?: string[];
  agenda?: string[];
  image?: string;
  slug?: string;
  createdAt?: string;
};

const sampleEvents: DevEvent[] = [
  {
    _id: 'dev-1',
    title: 'Sample Event (dev fallback)',
    description: 'This is a local fallback event used when no DB is configured.',
    overview: 'Overview text',
    venue: 'Virtual',
    location: 'Online',
    mode: 'online',
    audience: 'developers',
    tags: ['dev', 'sample'],
    agenda: ['Intro', 'Demo'],
    image: '/icons/logo.png',
    slug: 'sample-event-dev-fallback',
    createdAt: new Date().toISOString(),
  },
];

// In-memory store used for the running dev server session.
const inMemoryStore: { events: DevEvent[] } = { events: [...sampleEvents] };

export function isDbConfigured(): boolean {
  return Boolean(process.env.MONGODB_URI && process.env.MONGODB_URI.trim());
}

export function listDevEvents() {
  // return a shallow copy to avoid accidental mutation
  return inMemoryStore.events.slice().sort((a, b) => (b.createdAt || '').localeCompare(a.createdAt || ''));
}

export function findDevEventBySlug(slug: string) {
  return inMemoryStore.events.find((e) => e.slug === slug) || null;
}

export function createDevEvent(event: Partial<DevEvent>) {
  const id = `dev-${Date.now()}`;
  const created: DevEvent = {
    _id: id,
    title: event.title || 'Untitled (dev)',
    description: event.description || '',
    overview: event.overview || '',
    venue: event.venue || '',
    location: event.location || '',
    mode: event.mode || 'online',
    audience: event.audience || '',
    tags: event.tags || [],
    agenda: event.agenda || [],
    image: event.image || '/icons/logo.png',
    slug: event.slug || `dev-event-${Date.now()}`,
    createdAt: new Date().toISOString(),
  };
  inMemoryStore.events.push(created);
  return created;
}

export function resetDevStore() {
  inMemoryStore.events = [...sampleEvents];
}
