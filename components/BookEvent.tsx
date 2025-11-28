"use client"
import React from 'react'
import { useState } from 'react';


const BookEvent = () => {

    const [email, setEmail] = useState('');
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e: React.FormEvent)=>{
        e.preventDefault();//prevent default form submission on page reload.

        setTimeout(()=>{
            setSubmitted(true)
        }, 1000)
    }

  return (
    <div className='book-event'>
        {submitted ? (
            <p className='text-sm'>Thank You for Signing UP!</p>
        ):
        <form>
            <div>
                <label htmlFor="email">Email Address</label>
                <input
                type="email" 
                value={email} 
                onChange={(e)=>setEmail(e.target.value)}
                id='email'
                placeholder='Enter Your email address'
                />
            </div>
            <button type='submit' className='button-submit' onSubmit={handleSubmit}>Submit</button>
        </form>
        }
    </div>
  )
}

export default BookEvent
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
// now in next commit we'll work with postHog.