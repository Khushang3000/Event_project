'use server';
// Server actions file. 

import { Booking } from "@/database";
import connectDB from "../mongodb";

export const createBooking = async ({eventId, slug, email}:{eventId: string; slug: string; email: string})=>{
    try {
        await connectDB()
        // const booking = (await Booking.create({eventId, slug, email})).lean();//so that it returns a js object.
        // to call the lean method we actually first gotta wait for the result, as .lean() doesn't exist on promise, rather a mongoose document.
        // and to get the mongoose document we gotta wrap the whole await Booking.create() in ()"parenthesis"

        //since we don't need to use it somewhere so we just don't store it in a variable.
        await Booking.create({eventId, slug, email})

        return {success: true}

    } catch (error) {
        console.error("Create Booking failed",error)
        return {success: false}
    }
}