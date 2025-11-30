import React, { Suspense } from 'react'
import EventDetails from '@/components/EventDetails'

const EventDetailsPage = async ({params}:{params: Promise<{slug: string}>}) => {
  // earlier we just awaited the params, but now it's different.
  const slug = params.then((p)=>p.slug)//p is {slug: string} object, as we clearly defined above that params resolve into {slug: string}
  return (
    <main>
      <Suspense fallback={<div>Loading...</div>}>
        <EventDetails params={slug}></EventDetails>
      </Suspense>
    </main>
  )
}

export default EventDetailsPage