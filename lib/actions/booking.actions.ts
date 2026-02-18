'use server';
// Server actions file. 

import { Booking } from "@/database";
import connectDB from "../mongodb";

export const createBooking = async ({eventId, slug, email}:{eventId: string; slug: string; email: string})=>{
    try {
        await connectDB();

        // Basic validation
        if (!eventId || typeof eventId !== 'string') {
            return { success: false, error: 'Invalid eventId' };
        }
        if (!email || !/\S+@\S+\.\S+/.test(email)) {
            return { success: false, error: 'Invalid email' };
        }

        // Ensure event exists
        const { Event } = await import('@/database');
        const eventExists = await Event.findById(eventId).select('_id');
        if (!eventExists) {
            return { success: false, error: 'Event not found' };
        }

        const booking = await Booking.create({ eventId, email });

        return { success: true, booking: booking.toObject ? booking.toObject() : booking };
    } catch (error) {
        console.error('Create Booking failed', error);
        return { success: false, error: (error instanceof Error) ? error.message : 'Unknown error' };
    }
}