import { Event } from "@/database";//didn't need to do /db/mongodb.ts cuz of the index file we used.
import connectDB from "@/lib/mongodb";
import { NextRequest, NextResponse } from "next/server";
import { v2 as cloudinary } from "cloudinary";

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

        } catch (error) {
            return NextResponse.json({message: "Invalid JSON data format"} , {status: 400})
        }

        const file = formData.get('image') as File;//getting the image.
        if(!file){
            return NextResponse.json({message: "Image file is required"}, {status: 401})
        }

        // if we do have a file then we can convert that file into a buffer.
        const arrayBuffer = await file.arrayBuffer()// this returns a promise that contains a copy of the blob data.(Binary Large Object)
        // A file (image, PDF, audio, video, etc.) is just a sequence of bytes.
        // A Blob is a JS/browser-friendly way of holding that raw data.

        const buffer = Buffer.from(arrayBuffer)//converts the browser-style binary data (ArrayBuffer) into a Node.js Buffer, which is the format Node understands for file operations, DB storage, hashing, encryption, etc.

        
        // DOING ARRIFICATION OF TAGS.
        let tags = JSON.parse(formData.get('tags') as string);//similarly we can get the agenda as it's also a stringified array.
        let agenda = JSON.parse(formData.get('agenda') as string);//now go below righ before we create an event. we won't just pass the event but the spreaded properties of event.


        
        const uploadResult = await new Promise((resolve, reject)=>{
            cloudinary.uploader.upload_stream({resource_type: 'image', folder: 'events'}, (error, result)=>{//this is the same folder that we created, go to cloudinary dashboard, assets folder nd there you'll see it.
                if(error){// if there's error then return error
                    return reject(error)
                }
                return resolve(result)// if it succeeds then return the resolved result.
            })
        })//now the uploadResult will contain the url of the image uploaded to cloudinary.

        event.image = (uploadResult as {secure_url : string}).secure_url;// as ts doesn't know about uploadResult so we had to wrap it in () and define it's type that it's an object which has secure_url which is a string.


        // creating event after the trycatch as if catch block is reached then it'll return anyways.
        // const createdEvent = await Event.create(event);//event creation
        const createdEvent = await Event.create({//updated: passing the spreaded properties of the event.
            ...event,
            tags: tags,//replacing event's tags and agenda with the newly parsed tags and agenda that we created above.
            agenda: agenda
            // and this way we're storing this in the right format. and since we did this we gotta stop parsing event agenda and tags in the event details page.
            
        });

        return NextResponse.json({message: "Event created successfully", event: createdEvent}, {status: 201})
    } catch (e) {
        console.error(e);
        // return Response.json() or we can use  NextResponse which nextjs provides us with.
        return NextResponse.json({message: "Event creation failed", error: e instanceof Error ? e.message : "Unknown"} , {status: 400} )
    }
}
// our api route for event creation is complete now in next commit we'll work on Image upload
// we'll use cloudinary.
// go to the dashboard then settings/upload/add upload preset, name it anything then select unsigned which will allow you to upload directly from the browser or the embedded widget, under folder create events folder and that's where the assets will be stored.
// now just save. now go to api keys, COPY api ENV VARIABLE. and also the api secret(it has to be put in that env variable.) and also the api key which also you would have to paste in the env variable.
// now there's one more thing we need to do to be able to load images comming from cloudinary. in next config go to the images part.
// now in the app npm i cloudinary. now we're ready to get started with image upload feature.
// in this file right after we form the general event data(object.fromentries)
// go there and come back, 
// now we have to test it again with an http request but this time type of image should be file.

// now we'll create a get request to get all the events from the database.
export async function GET(){
    try {
        await connectDB();
        const events = await Event.find().sort({createdAt: -1});//finding all events and sorting them by the desc order in which they were created so that the recent ones come at the top.

        return NextResponse.json({message: "Events fetched successfully", events}, {status: 200})
    } catch (e) {
        return NextResponse.json({message: "Event fetching failed.", error: e}, {status: 500})
    }
}
// nd that's it.
// now we'll work on fetch api routes. basically we'll fetch the data from these api's in frontend.
// but before go to env and make another variable called NEXT_PUBLIC for base url, notice how this and the posthog variables start with NEXT_PUBLIC, that's because NEXT_PUBLIC is a prefix which says that this variable will be available both on the client as well as the server side.
// whereas if you don't put NEXT_PUBLIC then it will be accessible on the server side as it is more secured. such as mongodb uri for db and cloudinary where images are stored.
// just make sure that most of the time the variables which have some secret keys inside them then they are to be made a server only env variable.
// rn the baseurl will be localhost but when we deploy it we'll update that.
// now go to the main root page for the app(frontend.)
