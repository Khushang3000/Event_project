"use client";

import { createBooking } from '@/lib/actions/booking.actions';
import posthog from 'posthog-js';
import React, { useState } from 'react';

const BookEvent = ({ eventId, slug }: { eventId: string; slug: string }) => {
    const [email, setEmail] = useState('');
    const [submitted, setSubmitted] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);

    const validateEmail = (value: string) => /\S+@\S+\.\S+/.test(value);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (isSubmitting) return;

        if (!email || !validateEmail(email)) {
            // lightweight client validation
            alert('Please enter a valid email address');
            return;
        }

        setIsSubmitting(true);

        try {
            const { success } = await createBooking({ eventId, slug, email });
            if (success) {
                setSubmitted(true);
                try {
                    posthog.capture('Event Booked', { eventId, slug, email });
                } catch (err) {
                    console.warn('PostHog capture failed', err);
                }
            } else {
                console.error('Booking Failed');
                try {
                    posthog.captureException('Booking Failed');
                } catch (err) {
                    console.warn('PostHog error capture failed', err);
                }
                alert('Booking failed. Please try again.');
            }
        } catch (err) {
            console.error('Booking error', err);
            alert('Something went wrong. Please try again later.');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="book-event">
            {submitted ? (
                <p className="text-sm">Thank you for signing up!</p>
            ) : (
                <form onSubmit={handleSubmit}>
                    <div>
                        <label htmlFor="email">Email Address</label>
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            id="email"
                            placeholder="Enter your email address"
                            required
                        />
                    </div>
                    <button type="submit" className="button-submit" disabled={isSubmitting}>
                        {isSubmitting ? 'Submitting...' : 'Submit'}
                    </button>
                </form>
            )}
        </div>
    );
};

export default BookEvent;
// now in next commit we'll work on server actions. they're like api routes younger brother, a bit smaller and faster but a lot powerful.
// server actions are async functions that are executed on the server and we can trigger them directly from the client side
// MOST IMPORTANTLY THEY CAN BE USED IN CLIENT AND SERVER COMPONENTS TO HANDLE FORM SUBMISSINOS AND DATA MUTATIONS OR SIDE EFFECTS IN NEXTJS APPLICATIONS.
// TO MAKE A FUNCTION A SERVER ACTION THEN USE "use server" directive at the top of the block of that function. or add "use server" on the top of the file that uses multiple serve actions.
// go to lib/actions/event.actions.ts there we'll write a function that returns similar events by the slug.
// read and understand all the serveraction shi we're doing to get similar events and come back.
// now in next commit we'll work on caching.
// as our app grows one of the biggest performance wins we can get is caching, there's a "use cache" directive which can be used to cache pages, components, functions which leverages the compiler
// to automatically generate cache keys whenver it(directive) is used.
// for that to work tho, go to nextjs config and turn cacheComponents: true.
// oh and this will also include partial prerendering support. there's cacheLife(as name suggest) and cacheTag(allows us to tag cached data for on demand invalidation, with that we can selectively purge(clear, remove) or revalidate specific cache entries without affecting other cache data.)
// let's use them in the home page. 
// with cacheTag() we can add multiple tags(till 128), and each tag can have 256characters at max(string)
// it will be cached and whenever we need new data we simply call the revalidateTag().
// now in next commit we'll work with postHog. if we wanna get more insights than just getting user tracking on the app or something, we gotta do some changes in the code.
// so in this file(bookevent form), is where we actutally make connection from user email to the event itself.
// so we'll create a new action booking.actions.ts.
// see it and come back here and we will call that action in this file in the handleSubmit. and come back.
// now there's one little problem, see when we turned on the cached components, due to the change in how nextjs handles partial pre-rendering.
// now each component either has to be dynamic or cached. and if it is dynamic, it has to be wrapped with suspenses. go to event/[slug]/route.ts(Event Details page.)
// there the component accessed data params, searchParams, or short-lived cache must be wrapped in suspense.
// but for now we can just go there and make it a cache component, using 'use cache' and cacheLife()
// now for the deployment, firstly when we go to nextconfig we gotta set
// ignoreBuildErrors: true.
// typescript: {
//     ignoreBuildErrors: true
// }
// now in next commit we'll work on deployment as well as fixing the navbar routes.
// but before that we didn't wrap cacheComponents in suspense tags.
// you can read much more in docs.
// but first let's create another component, event-details.tsx, SEE IT.
// now go to event/[slug]/page.tsx, see the changes we made, wrapping shit up in suspense nd more.
// now in next commit we'll work on deployment or navbar fix.