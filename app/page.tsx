import EventCard from "@/components/EventCard"
import ExploreBtn from "@/components/ExploreBtn"
import { IEvent } from "@/database";
// import { events } from "@/lib/constants";
// const events = [
//   {
//     image: "/images/event1.png",
//     title: "Event 1",
//     slug: "event-1",
//     location: "location-1",
//     date: "Date-1",
//     time: "Time-1",
//   },
//   {
//     image: "/images/event2.png",
//     title: "Event 2",
//     slug: "event-2",
//     location: "location-2",
//     date: "Date-2",
//     time: "Time-2",
//   },
//   {
//     image: "/images/event3.png",
//     title: "Event 3",
//     slug: "event-3",
//     location: "location-3",
//     date: "Date-3",
//     time: "Time-3",
//   },
//   {
//     image: "/images/event4.png",
//     title: "Event 4",
//     slug: "event-4",
//     location: "location-4",
//     date: "Date-4",
//     time: "Time-4",
//   },
//   {
//     image: "/images/event5.png",
//     title: "Event 5",
//     slug: "event-5",
//     location: "location-5",
//     date: "Date-5",
//     time: "Time-5",
//   },
// ];

const baseUrl = process.env.NEXT_PUBLIC_BASE_URL!;

const page = async () => {
  // in newer versions of nextjs the pages can be made asynchronous.
  let events: IEvent[] = [];
  try {
    const response = await fetch(`${baseUrl}/api/events`, { next: { revalidate: 60 } });
    if (response.ok) {
      events = await response.json();
    } else {
      console.warn('Failed to fetch events:', response.statusText);
    }
  } catch (err) {
    console.error('Error fetching events:', err);
  }



  // npx shadcn@latest add @react-bits/LightRays-JS-CSS, for the light rays component from react-bits library. choose cli installation through shadcn
  // say yes to components.json file and select Stone as the base color
  // now we can create a new component in the components folder.
  // oh and btw when we installed this react-bits lightrays component, it modified our globals.css so we gotta make sure that we're using the same globals.css that we were using before.
  
  // now we'll be developing the homepage ui.first let's create ExploreBtn there. in components.
  // we're creating a seperate component cuz button is associated with event listeners and they gotta happen on the client side.
  return (
    <section>
      <h1 className="text-center">The hub for every dev <br/> Event You Can&apos;t Miss</h1>
      <p className="text-center mt-5">Hackathons, Meetups and Conferences. All in one place.</p>

      <ExploreBtn />

      <div className="mt-20 space-y-7">
        <h3>Featured Events</h3>
        <ul className="events w-fit h-fit">
          {events && events.length > 0 && events.map((event: IEvent, idx: number) => (
            <li key={event.slug || event.title || idx} className="w-fit h-fit list-none">
              <EventCard {...event} />
            </li>
          ))}
        {/* rn you might have a problem like can not load images from unsplash, go to mongodb data explorer, under cluster find the event that has the image of unsplash and then delete that event entirely.
        // just like the get api route we can create another route for fetching a single event by slug or id. and since seo is our main goal then a url like /events/next-conf-2025 looks better than /events/882379, so we'll prefer the slug approach and build that route.
        // so basically we need to create a route that gets a slug as an input and returns the event details and if something goes wrong then it can respond with an error message.
        // see the [slug] route under the events folder in api. understand that whole file, now we call that route in the frontend. */}
        </ul>
      </div>
      
    </section>
    // the navbar we're using in layout as we want it to appear across all the pages in our app.
    // see EventCard in components
  )
}

export default page