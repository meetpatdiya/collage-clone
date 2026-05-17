"use client";
import React, { useState } from "react";
import { Menu, X } from "lucide-react";
const Navbar = () => {
  const [open, setopen] = useState(false);
  return (
    <>
    <div className="flex flex-row items-center justify-between h-full pt-5 px-5 md:p-0 md:px-6 md:flex-row">
      <div className="flex items-center w-10">
        <img
          src="/logo.jpg"
          alt="JG university logo"
          className="h-8 sm:h-10 md:h-12 mt-2 w-auto object-contain"
        />
      </div>
      <ul
        className="
    hidden
      md:flex
      md:flex-row
      justify-center
      items-center
      gap-4
      md:gap-8
      text-sm
      md:text-lg
    w-full
    "
      >
        <li>
          <a href="#home" className="li-cl">
            Home
          </a>
        </li>

        <li>
          <a href="#programs" className="li-cl">
            Programs
          </a>
        </li>
        <li>
          <a href="#faculty" className="li-cl">
            Faculty
          </a>
        </li>
        <li>
          <a href="#testimonials" className="li-cl">
            Testimonials
          </a>
        </li>
         <li>
          <a href="#about" className="li-cl">
            About
          </a>
        </li>
        <li>
          <a href="#contact" className="li-cl">
            Contact
          </a>
        </li>
      </ul>
      <button className="md:hidden"onClick={() => setopen(!open)}>
        {open ? <X size={30} /> : <Menu size={30}/>}
      </button>
    </div>
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ${
          open ? "max-h-60 mt-4" : "max-h-0"
        }`}
      >
        <ul className="flex flex-col justify-center text-center gap-4">

          <li><a href="#home" className="li-cl">Home</a></li>
          <li><a href="#programs" className="li-cl">Programs</a></li>
          <li><a href="#faculty" className="li-cl">Faculty</a></li>
          <li><a href="#testimonials" className="li-cl">Testimonials</a></li>
          <li><a href="#about" className="li-cl">About</a></li>
          <li><a href="#contact" className="li-cl">Contect</a></li>
        </ul>
      </div>
</>
  );
};

export default Navbar;
