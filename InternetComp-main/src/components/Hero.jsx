import React from 'react'
import Navbar from './Navbar';

const Hero = () => {
    return (
        <>
            <section className="relative w-full min-h-screen overflow-hidden">
                <img className='absolute bottom-[-10vh] h-[20vh] z-10 w-full' src="./imgs/whitgred.png" alt="" />
                <Navbar />
                {/* Background Image */}
                <img
                    src="./imgs/hero.png"
                    alt="clinic"
                    className="absolute inset-0 w-full h-full object-top object-cover"
                />


                {/* Content */}
                <div className="epifont absolute 
  bottom-[clamp(3rem,8vh,6.5rem)] 
  left-[clamp(1rem,4vw,3rem)] 
  text-white">

                    <h1 className="
    text-[clamp(2rem,6vw,3.75rem)] 
    leading-[clamp(2.25rem,6.5vw,4rem)] 
    tracking-[-0.02em]">
                        A New Health System
                    </h1>

                    <p className="
    text-[clamp(0.9rem,2.5vw,1.25rem)] 
    leading-[clamp(1.2rem,3vw,1.375rem)] 
    font-normal text-white">
                        Joyzen is not a clinic.
                        <br />
                        It's a new way of delivering reproductive healthcare.
                    </p>
                </div>
            </section>


        </>
    )
}

export default Hero
