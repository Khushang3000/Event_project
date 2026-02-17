// import React from 'react' not required.

import Link from 'next/link';
import Image from 'next/image';
import { EventInfo } from '@/lib/constants';

const EventCard = ({ title, image, slug, location, date, time }: EventInfo) => {
    return (
        <Link href={`/event/${slug}`} className="event-card" aria-label={`View details for ${title}`}>
            <Image src={image} alt={title || 'Event poster'} width={410} height={300} className="poster" />

            <div className="flex flex-row gap-2">
                <Image src="/icons/pin.svg" alt="location" height={14} width={14} />
                <p>{location}</p>
            </div>
            <p className="title">{title}</p>

            <div className="datetime">
                <div>
                    <Image src="/icons/calendar.svg" alt="date" width={14} height={14} />
                    <p>{date}</p>
                </div>
            </div>
            <div className="datetime">
                <div>
                    <Image src="/icons/clock.svg" alt="time" width={14} height={14} />
                    <p>{time}</p>
                </div>
            </div>
        </Link>
    );
};

// now in next commit we'll work on PostHog setup
// so what is postHog really? it's an open source analytics and product insights platform that helps us track all these
// with postHog we can automatically track user behaviour, see how different features are performing, monitor errors in real time and capture valuable metrics that guide feature development
// with posthog we can actually develop a platform depending on user behaviour rather than pure intuition.
// so go create an account in posthog. create organization, select all the products that we'd like to use, except llm analytics ofc. start with product analytics.
// now comes the install step, click on nextjs. you get the ai setup wizard command that'll install it automatically so do it.
// choose us as posthog cloud region, it'll authenticate you, install posthog-js posthog-node, authorize posthog from browser, try doing it two times the first time it gives claude error,
// you can install the mcp server for posthog in editor. now select the tools that we want to enable. follow the steps it'll ask you for an api key for posthog mcp in vscode(if you selected vs code).
// and now posthog is installed, now if you see it might have created a few new files instrumentation-client.ts, updated env and other files as well.
// now as soon as posthog captures the first event within our application it'll let us know that on the setup/install page(posthog), so npm run dev and go on that page and you'll see that an event has been registered.
// now from posthog, continue, next, continue with free plan(don't invite any teammates as they're not needed) and boom there's the dashboard.
// on the left is our navbar allowing us to get to different parts of our dashboard. middle is the browser like environment where we can explore more features/insights of posthog. and on the right side(quick start) posthog guide.
// go to the quick guide, skip inviting a team member. product analysis-save/create the first insight. this allows us to analyze user behaviour on our app.
// now in the middle of the page you'll get the product analysis window. rename view count to home page view count, under the trends tab select pageview, total count
// and below select line chart. once it's done, click save on the top right and that's our first insight(save it). now if you head over to home(in posthog itself(right side)), you'll see some insights created for us.(don't forget to refresh.)
// and if you go to the dashboard tab(left side) you'll see myApp dashboard, and clicking on it you will see the insights,
// you can also create a new dashboard and give it permissions to the viewcount and other insights. you can even add the insight that you just created.
// now the last thing that we need to do is go to left sidebar, go to error tracking, enable exception autocapture. and now you'll see the errors occuring in the app from now on.
// now posthog is implemented. next commit we'll integrate mongodb into our next app.

// it's a highly flexible doc based nosql db that pairs extremely well with nextjs.
// it stored data in a json format, so it's a natural fit for js and ts environment. we can structure data exactly the way frontend expects it.
// go to mongodb atlas, organizations select or create an organization and within there create a new project. put yourself as the project owner. create a cluster(db), create deployment. then we'll have to create a db user.
// now connection method. oh and allow access from anywhere or your device ip address. select nodejs driver on the next step and done. there'll be a connection string so copy and paste it in our app env.
// MAKE SURE TO REPLACE THE PASSWORD WITH THAT WHAT WE USED TO GENERATE THE USER, YOU CAN GET THE PASSWORD FROM SECURITY QUICKSTART AND THEN USERPASSWORD ND SHI.
// nd with that our serverless mongodb database is ready to use in next commit we'll use this database to implement the core features of the app.
// before we do that let's see a new tool warp.
// it's an  all in one ai powered development environment, instead of memorizing commands and hopping between tools and documentation we just have to tell warp what to do in simple english and warp will do it automatically.
// and the dev experience we get is awesome, but it's paid so yk what we'll do. you can learn more about it.

// now in this commit we work on a lil bit of system design. data modeling isn't about typing the schema, it's about understanding the problem domain.
// and we keep asking ourselves some important questions untill the structure of our data designs itself. how? let's see it in action.
// 1.What is the main entity in this application?
// events-everything revolves around events in our application.
// 2.What defines the event?
// title, description and overview, image to make it visually appealing, where is it happening and when is it happening, maybe how is it happening(online offline hybrid), who's organizing it?, who is it for? maybe even a category so that people can search it for later
// that's where tags would come in and for SEO frinedly urls we can use slug, which is a unique url safe identifier generated from the title. 
// we're designing it on the real world requirements, that's how data modeling should always start.
// 3.Now how do users interact with these events?
// signup for them or book them, so we need to introduce a 2nd entity- Booking for that we also need to ask ourselves the same questions what do we need to store there?
// we need to know which event was booked-reference to the eventId, who booked it-email, when the booking was made-createdAt/updatedAt.
// now we've thought how the data will work in our application and that's exactly what we need to do! all the repetitive work of generating schemas, typescript interfaces, validation logic, prevalidation hooks can be written by ai.
// that's the thing, we architect and ai implements
// now firstly we npm i mongoose. we'll copy paste it in the next commit. oh and btw in mongodb atlas left sidebar/IP access list add a new address and allow access from anywhere.

// now i woulda told you about coderabbit but it seems you already got it integrated in your github, so what is coderabbit? it is an ai code reviewer. reviewer not writer.
// coding tools like copilot or claude help you write code 10 times faster but the review is still manual, that's where coderabbit steps in, it reviews the pull request you create and reviews the changes in your code.
// you can choose to ignore them or embrace them and that's pretty much it. it not just does that, it also gives you the summary about what you did in the pr, gives you diagrams(sequence) and a lot more shi, it's helpful.
// hell it also gives you prompts for ai agents to implement multiple features. you can paste those commands in copilot or claude or whatever you use.

// now in this commit we'll work on api routes in nextjs.
// now we'll create events and fetch them from the db, and we're gonna use api routes for these. we could also use server actions for these as well.
// so go ahead and create the api folder within app so api/events/route.ts go there after reading below.
// tho if we were using server actions then:
// Example: Server Action That Connects to a DB & Returns Data
// app/actions/createUser.ts

// (You can put it anywhere as long as it’s in the server environment)
// "use server";

// import { db } from "@/lib/db"; // example: drizzle, prisma, etc.

// export async function createUser(name: string, email: string) {
//   try {
//     // Example DB insert
//     const newUser = await db.user.create({
//       data: { name, email }
//     });

//     return { success: true, user: newUser };
//   } catch (err) {
//     console.error("Create user error:", err);
//     return { success: false, error: "Failed to create user." };
//   }
// }

export default EventCard