import React from 'react'
import { Search } from "lucide-react";

const Navbar = () => {
  return (
    <div className="fixed top-0 left-0 z-10 w-full 
      px-[clamp(1rem,4vw,2rem)] 
      py-[clamp(0.75rem,2vw,1.25rem)] 
      flex items-center justify-between">

      {/* Logo */}
      <div className="flex items-center gap-2">
        <img
          src="./imgs/logo.svg"
          alt="Joyzen"
          className="h-[clamp(28px,5vw,40px)] w-auto object-contain"
        />
      </div>

      {/* Nav Links */}
      <div className="hidden md:flex items-center 
        gap-[clamp(1rem,2vw,1.5rem)] 
        text-white 
        text-[clamp(0.75rem,1.2vw,0.875rem)]">

        <a className="bg-white/20 px-[clamp(0.75rem,1.5vw,1rem)] py-[clamp(0.25rem,0.8vw,0.35rem)] rounded-full" href="#">
          About
        </a>

        <a href="#" className="hover:opacity-80">Programs</a>
        <a href="#" className="hover:opacity-80">Who It's For</a>
        <a href="#" className="hover:opacity-80">Products</a>
      </div>

      {/* CTA */}
      <div>
        <button className="bg-white/20 hover:bg-white/30 text-white rounded-full 
          px-[clamp(0.9rem,2vw,1.25rem)] 
          py-[clamp(0.4rem,1vw,0.5rem)] 
          flex items-center 
          gap-[clamp(0.3rem,1vw,0.5rem)]
          text-[clamp(0.75rem,1.2vw,0.875rem)]">

          <span className="hidden sm:inline">Book Clarity Call</span>
          <span className="sm:hidden">Book</span>

          <Search size={16} />
        </button>
      </div>
    </div>
  )
}

export default Navbar;