import React from 'react'

const Founder = () => {
  return (
    <section className="w-full 
      py-[clamp(3rem,8vw,6rem)] 
      text-center relative">

      <img className='absolute top-0 left-0 h-full w-full object-cover' src="./imgs/bg1.jpeg" alt="" />
      <img className='absolute bottom-[-5vh] h-[10vh] z-10 w-full' src="./imgs/whitgred.png" alt="" />
      <div className=" px-4 max-w-3xl mx-auto relative z-10">

        {/* Heading */}
        <div className='flex flex-col gap-[2px]'>
          <p className="
            text-black 
            text-[clamp(1.8rem,5vw,3.125rem)] 
            leading-[clamp(2rem,5.5vw,3.125rem)]">
            Built for
          </p>

          <h2 className="
            text-black 
            text-[clamp(2.5rem,7vw,5rem)] 
            leading-[clamp(2.7rem,7.5vw,5rem)]">
            Modern Life
          </h2>
        </div>

        {/* Avatar */}
        <div className="flex justify-center 
          my-[clamp(1.5rem,5vw,2rem)]">

          <div className="
            w-[clamp(180px,40vw,340px)] 
            h-[clamp(180px,40vw,340px)] 
            rounded-full overflow-hidden">

            <img
              src="./imgs/founder.jpg"
              alt="person"
              className="w-full h-full object-top object-cover"
            />
          </div>
        </div>

        {/* Subheading */}
        <h3 className="
          text-[clamp(1.25rem,3.5vw,1.75rem)] 
          font-medium 
          text-black 
          tracking-[-0.02em]">
          Focused on Root, Not Symptoms
        </h3>

        {/* Description */}
        <p className="
          mt-[clamp(0.75rem,2vw,1rem)]
          text-[clamp(0.95rem,2.5vw,1.25rem)] 
          leading-[clamp(1.3rem,3vw,1.5rem)] 
          text-black 
          tracking-[-0.01em]">

          Joyzen was built on a simple realization: life has changed, but
          healthcare hasn’t kept up. <br />
          Care still begins too late, Joyzen enables
          earlier understanding, proactive care, and continuous guidance.
        </p>

      </div>
    </section>
  )
}

export default Founder