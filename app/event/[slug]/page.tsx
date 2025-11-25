import { notFound } from 'next/navigation';
import React from 'react'
const baseUrl = process.env.NEXT_PUBLIC_BASE_URL!;
// also that unsplash error, we can either delete that event from mongodb database or we can add unsplash as an image host in the next config file.
const page = async ({params}:{params: Promise<{slug: string}>}) => {
    const {slug} = await params;
    const request = await fetch(`${baseUrl}/api/events/${slug}`);

    const {event} = await request.json()

    if(!event) return notFound();//this notFound is given to us by nextjs itself which redirects to the 404 page.
    // now in next commit we'll work on this event details page.
  return (
    <section id="event">
        <h1>Event details: {slug}</h1>
    </section>
  )
}

export default page