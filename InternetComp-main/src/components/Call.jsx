import React from 'react'

const Call = () => {
  return (
    <section className="relative epifont w-full py-20 px-6">
      <img className='absolute top-0 left-0 h-full w-full object-cover' src="./imgs/bg1.jpeg" alt="" />

      <div className="mx-auto md:w-[1064px] xl:max-h-[400px] bg-white/60 backdrop-blur-xl rounded-3xl shadow-md px-10 py-12 flex flex-col md:flex-row items-center justify-between gap-10">

        {/* Left Content */}
        <div className="md:w-[593px]">

          <h2 className="
            text-[clamp(2rem,5vw,3.125rem)] 
            leading-[clamp(2.3rem,5.5vw,3.3rem)] 
            font-normal 
            text-gray-900 mb-4">
            Book a clarity call
          </h2>

          <p className="
            font-normal 
            mb-6 
            text-[clamp(0.95rem,2.5vw,1.25rem)] 
            leading-[clamp(1.3rem,3vw,1.375rem)]">

            If you would like to understand your reproductive health better or
            learn how Joyzen can support your journey, you can schedule a
            conversation with our care team.
          </p>

          <button className="
            bg-white w-[160px] h-[50px] shadow-md hover:shadow-lg transition 
            rounded-full px-5 py-2 
            text-[clamp(0.6rem,1.2vw,0.7rem)] 
            flex items-center gap-2">

            Book Clarity Call
            <span className="text-gray-500">🔍</span>
          </button>
        </div>

        {/* Right Icon */}
        <div className="flex items-center justify-center w-[40%]">
          <div className="text-purple-300">
            <img className='h-[200px] w-[133px] object-cover' src="./imgs/logocall.svg" alt="" />
          </div>
        </div>

      </div>
    </section>
  )
}

export default Call