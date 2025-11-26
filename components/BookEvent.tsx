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