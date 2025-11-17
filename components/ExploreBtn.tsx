'use client';

import Image from "next/image";

const ExploreBtn = () => {
  return (
    <button type="button" id="explore-btn" className="mt-7 mx-auto" onClick={()=>console.log("CLICK")}>
        <a href="#events">Explore Events
            <Image src='/icons/arrow-down.svg' alt="arrow-down" width={24} height={24}/>
        </a>
        {/* now in next commit we'll complete the homepage architechture, i got some stupid college stuff to do...oh snap i have external practicals today, alright SEEYA. */}
        {/* see page.tsx of root. */}

    </button>
  )
}

export default ExploreBtn