import React from 'react'

const Footer = () => {
    return (
        <footer className="epifont w-full h-[40vh] md:h-[600px] px-6 relative overflow-hidden">

            <div className='absolute top-0 left-0 h-full w-full bg-[red]'>
                <img className='object-cover h-full w-full' src="./imgs/Footerimg.jpg" alt="" />
            </div>

            {/* Top Right Contact */}
            <div className="
                absolute top-6 right-6 
                text-[clamp(0.7rem,1.2vw,0.875rem)] 
                leading-[clamp(0.9rem,1.4vw,1rem)] 
                text-gray-700 flex gap-6">

                <span>Email: info@joyzenlife.com</span>
                <span>Instagram: @joyzen.in</span>
            </div>

            {/* Bottom Left */}
            <div className="
                absolute bottom-6 left-6 
                text-[clamp(0.7rem,1.2vw,0.875rem)] 
                leading-[clamp(0.9rem,1.4vw,1rem)] 
                text-gray-600">

                2026 Joyzen. Built for healthcare. Designed for trust.
            </div>

            {/* Bottom Right */}
            <div className=" hidden md:flex
                absolute bottom-6 right-6 
                text-[clamp(0.7rem,1.2vw,0.875rem)] 
                leading-[clamp(0.9rem,1.4vw,1rem)] 
                text-gray-600">

                Designed and Developed by TIC Global Services
            </div>

        </footer>
    )
}

export default Footer