import { Event } from "@/database";//didn't need to do /db/mongodb.ts cuz of the index file we used.
import connectDB from "@/lib/mongodb";
import { NextRequest, NextResponse } from "next/server"

// this is a special file which is named route for api routing and backend stuff.
export async function Post(req: NextRequest){
    try {
        await connectDB();
        const formData = await req.formData()// in express it woulda been req.body but in nextjs it's req.formData.
        // You get a FormData instance — not a normal JS object. A FormData instance is a special built-in browser API object designed specifically for HTML forms and multipart/form-data requests.
        // It is NOT a plain JavaScript object.
        // Think of it like a special container made for form fields.
        // ✔ It stores key–value pairs
        // But not as a normal object.
        // Internally, it's more like a map/list that can handle:
        // strings
        // files
        // blobs
        // multiple values for the same key


        let event;

        try {
            event = Object.fromEntries(formData.entries());
            // This converts FormData into an iterator like:
                // [
                // ["name", "Khushang"],
                // ["email", "khushang@example.com"],
                // ["age", "21"]
                // ]
            // Object.fromEntries(...):
            // This takes an array/iterator of [key, value] pairs and turns it into a plain JavaScript object
            // also make sure of one thing, when you're testing this api through postman or httpie or something else, do make sure that you ain't sending it in raw text format
            // as we're using formData above make sure the type is form when you send the request.

            const createdEvent = await Event.create(event);//event creation

            return NextResponse.json({message: "Event created successfully", event: createdEvent}, {status: 201})

        } catch (error) {
            return NextResponse.json({message: "Invalid JSON data format"} , {status: 400})
        }
    } catch (e) {
        console.error(e);
        // return Response.json() or we can use  NextResponse which nextjs provides us with.
        return NextResponse.json({message: "Event creation failed", error: e instanceof Error ? e.message : "Unknown"} , {status: 400} )
    }
}
// our api route for event creation is complete now in next commit we'll work on Image upload