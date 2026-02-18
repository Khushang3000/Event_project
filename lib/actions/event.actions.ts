"use server";
import { Event, IEvent } from "@/database";
import connectDB from "../mongodb";

//all the code written in this file will be executed on the server not exposing any important info.

export const getSimilarEventsBySlug = async (slug: string)=>{
    try {
        await connectDB()
        const event = await Event.findOne({ slug }).lean();
        if (!event || !Array.isArray(event.tags) || event.tags.length === 0) return [];

        return await Event.find({
            _id: { $ne: event._id },
            tags: { $in: event.tags }
        }).lean();
        // but mongoose directly doesn't return js objects instead it return mongoose documents, and that's why we're using lean() to make them plain js Objects.
        //returning similar events. whose id and tags are checked.


        
    } catch (error) {
        console.error('getSimilarEventsBySlug error', error);
        return [];//return empty array as we weren't able to fetch any similar events.
    }
}
// with server actions we don't need to parse json, we don't need to return nextresponse and json, we don't need to make fetch calls to the frontend.
// with server actions we just write a logic function anywhere in the app and directly call it. now see how we use this server action in the event details page.
// event/[slug]/page.tsx