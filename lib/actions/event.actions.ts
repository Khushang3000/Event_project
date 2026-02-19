"use server";
import { Event } from "@/database";
import connectDB from "../mongodb";

//all the code written in this file will be executed on the server not exposing any important info.

export const getSimilarEventsBySlug = async (slug: string): Promise<any[]>=>{
    try {
        await connectDB()
        const event = await Event.findOne({ slug }).lean();
        // Guard against unexpected shapes from .lean()
        if (!event) return [];
        const e = event as any;
        if (!Array.isArray(e.tags) || e.tags.length === 0) return [];

        const tags: string[] = e.tags;
        const id = e._id;

        return await Event.find({
            _id: { $ne: id },
            tags: { $in: tags }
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