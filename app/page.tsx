import ExploreBtn from "@/components/ExploreBtn"

const page = () => {
  // npx shadcn@latest add @react-bits/LightRays-JS-CSS, for the light rays component from react-bits library. choose cli installation through shadcn
  // say yes to components.json file and select Stone as the base color
  // now we can create a new component in the components folder.
  // oh and btw when we installed this react-bits lightrays component, it modified our globals.css so we gotta make sure that we're using the same globals.css that we were using before.
  
  // now we'll be developing the homepage ui.first let's create ExploreBtn there. in components.
  // we're creating a seperate component cuz button is associated with event listeners and they gotta happen on the client side.
  return (
    <section>
      <h1 className="text-center">The hub for every dev <br/> Event You Can't Miss</h1>
      <p className="text-center mt-5">Hackathons, Meetups and Conferences. All in one place.</p>

      <ExploreBtn />
    </section>
  )
}

export default page