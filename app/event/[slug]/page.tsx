import BookEvent from '@/components/BookEvent';
import EventCard from '@/components/EventCard';
import { IEvent } from '@/database';
import { getSimilarEventsBySlug } from '@/lib/actions/event.actions';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import React from 'react'
import { cacheLife } from 'next/cache';


const baseUrl = process.env.NEXT_PUBLIC_BASE_URL!;

// resusable components
const EventDetailItem = ({icon, label, alt}: {icon: string; label: string; alt: string;})=>(
  <div className='flex-row-gap-2 items-center'>
    <Image src={icon} width={17} height={17} alt={alt}/>
    <p>{label}</p>
  </div>
)

const EventAgenda = ({agendaItems}: {agendaItems: string[]})=>(
  <div className="agenda">
    <h2>Agenda</h2>
    <ul>
      {agendaItems.map((item)=>(
        <li key={item}>{item}</li>
      ))}
    </ul>
  </div>
)

const EventTags = ({ tags }: {tags: string[]})=>(
  <div className="flex flex-row gap-1.5 flex-wrap">
    {tags.map((tag)=>(
      <div className="pill" key={tag}>{tag}</div>
    ))}
  </div>
)

// also that unsplash error, we can either delete that event from mongodb database or we can add unsplash as an image host in the next config file.
const page = async ({params}:{params: Promise<{slug: string}>}) => {
   'use cache';
   cacheLife('hours');

    const {slug} = await params;
    const request = await fetch(`${baseUrl}/api/events/${slug}`);

    const {event: {description, image, overview, date, time, location, mode, agenda, audience, tags, organizer, title, _id }} = await request.json()//destructuring desc,imag and more from event obeject using : {}

    if(!description) return notFound();//this notFound is given to us by nextjs itself which redirects to the 404 page.
    // now in next commit we'll work on this event details page.

    const bookings = 10;



    // CALLING SERVER ACTIONS.
    const similarEvents: IEvent[] = await getSimilarEventsBySlug(slug);//see, no need to even make a fetch request.
    // see below in the return statement that we're using this similarEvents data.
  return (
    <section id="event">
      <div className='header'>
      <h1>
        Event Description
      </h1>
      <p>{description}</p>
      </div>
      <div className="details">
        {/* left side - Event contents */}
        <div className="content">
          <Image src={image} alt="Event Banner" width={800} height={800} className='banner'/>
          <section className="flex-col-gap-2">
            <h2>Overview</h2>
            <p>{overview}</p>
          </section>

          <section className="flex-col-gap-2">
            <h2>Event Details</h2>
            <EventDetailItem icon="/icons/calender.svg" alt="calender" label={date} />
            <EventDetailItem icon="/icons/clock.svg" alt="clock" label={time} />
            <EventDetailItem icon="/icons/pin.svg" alt="pin" label={location} />
            <EventDetailItem icon="/icons/mode.svg" alt="mode" label={mode} />
            <EventDetailItem icon="/icons/audience.svg" alt="audience" label={audience} />
          </section>

          {/* need to parse the data as it's comming as stringified. */}
          {/* <EventAgenda agendaItems={JSON.parse(agenda[0])}/> */}
          <EventAgenda agendaItems={agenda}/>

          <section className='flex-col-gap-2'>
            <h2>About the Organizer</h2>
            <p>{organizer}</p>
          </section>

          {/* <EventTags tags={JSON.parse(tags[0])} /> */}
          <EventTags tags={tags} />


        </div>

        {/* right side - Booking form */}
        <aside className="booking">
          <div className="signup-card">
            <h2>Book Your Spot</h2>
            {bookings > 0 ? (
              <p className='text-sm'>
                Join {bookings} people who have already booked their spot!
              </p>
            ): (
              <p className='text-sm'>
                Be the first to Book Your Spot
              </p>
            )}
            <BookEvent eventId={_id} slug={slug}/>
          </div>
        </aside>
      </div>

      <div className="flex flex-col w-full gap-4 pt-20">
        <h2>Similar Events</h2>
        <div className="events">
          {similarEvents.length>0?
            similarEvents.map((similarEvent: IEvent)=>(
              // destructuring all the properties from similarEvent and passing them as props.
              // this won't show any events because our tags are in "" string format, as we're using formData so 
              // what we're getting in eventcard as tag is "[...array_of_tags]" as the array that's being passed over is being serialized as a string.
              // to fix this we can go to api/event/route.ts and right before the user uploads the file we can do the arrification of the string.
              // so there right after the array buffer shit we can get tags.
              <EventCard key={similarEvent.title} {...similarEvent}/>
            )):
            "No Similar Events"
          }
        </div>
      </div>
    </section>
  )
}

export default page