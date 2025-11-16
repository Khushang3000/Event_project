
const page = () => {
  // npx shadcn@latest add @react-bits/LightRays-JS-CSS, for the light rays component from react-bits library. choose cli installation through shadcn
  // say yes to components.json file and select Stone as the base color
  // now we can create a new component in the components folder.
  // oh and btw when we installed this react-bits lightrays component, it modified our globals.css so we gotta make sure that we're using the same globals.css that we were using before.
  return (
    <section>
      <h1 className="text-center">The hub for every dev <br/> Event You Can't Miss</h1>
      <p className="text-center mt-5">Hackathons, Meetups and Conferences. All in one place.</p>
    </section>
  )
}

export default page