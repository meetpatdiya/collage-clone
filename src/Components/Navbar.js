import React from "react";

const Navbar = () => {
  return (
   <div className="flex flex-col items-center justify-between h-full px-4 md:px-6 md:flex-row">

  <div className="flex items-center">
    <img
      src="/logo.jpg"
      alt="JG university logo"
      className="h-8 sm:h-10 md:h-12 w-auto object-contain"
    />
  </div>

  <ul
    className="
      flex
      flex-col
      md:flex-row
      justify-center
      items-center
      gap-4
      md:gap-8
      text-sm
      md:text-lg
    "
  >
    <li>
      <a href="#home" className="li-cl">
        Home
      </a>
    </li>

    <li>
      <a href="#about" className="li-cl">
        About
      </a>
    </li>

    <li>
      <a href="#programs" className="li-cl">
        Programs
      </a>
    </li>

    <li>
      <a href="#testimonials" className="li-cl">
        Testimonials
      </a>
    </li>

    <li>
      <a href="#contact" className="li-cl">
        Contact
      </a>
    </li>
  </ul>

  <div className="my-2">
    <button
      className="
        bg-yellow-400
        px-2 sm:px-3 md:px-5
        py-1.5 md:py-2
        text-xs sm:text-base md:text-base
        rounded-xl md:rounded-2xl
        whitespace-nowrap
      "
    >
      Admission Open
    </button>
  </div>

</div>
  );
};

export default Navbar;