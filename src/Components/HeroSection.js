"use client";
import React, { useState, useEffect } from "react";
const HeroSection = () => {
  const [index, setindex] = useState(0);
  const imgdata = [
    "/edu1.jpg",
    "/edu2.jpg",
    "/edu3.webp",
    "/edu4.jpg",
    "/edu6.jpg",
  ];
  useEffect(() => {
    setTimeout(() => {
      if (index == imgdata.length - 1) {
        setindex(0);
      } else {
        setindex(index + 1);
      }
    }, 3000);
  }, [index]);

  return (
    <div id="home" className="max-w-7xl mx-auto py-10 px-5">
  
  <h1 className="font-bold text-4xl text-center mb-10">
    Empowering Students for a Better Tomorrow
  </h1>

  <div className="flex flex-col md:flex-row items-center gap-10">

    <div className="md:w-1/2 flex flex-col justify-center gap-8">
      
      <h2 className="font-semibold text-3xl">
        Shape your future with us
      </h2>

      <p className="text-gray-700 leading-7">
        JG University is a New Age Tech-Driven University offering programmes
        that evolve as per future industry demand, thus enabling its students
        to get into employment or self-employment seamlessly.
      </p>
      <p className="text-gray-700 leading-7">
  JG University is committed to creating future-ready professionals through
  innovation, technology, and practical education. Our industry-focused
  programs help students develop real-world skills, leadership qualities,
  and confidence required to succeed in modern careers and entrepreneurship.
</p>
      <div className="flex gap-4">
        <button className="bg-red-500 text-white px-5 py-2 rounded-md hover:scale-105 transition duration-300">
          Apply Now
        </button>

        <button className="bg-purple-700 text-white px-5 py-2 rounded-md hover:scale-105 transition duration-300">
          Explore
        </button>
      </div>
    </div>

   <div className="md:w-1/2 h-75 md:h-112.5 overflow-hidden rounded-xl">
  <img
    src={imgdata[index]}
    key={index}
    alt="Images of Jg university campus"
  className="w-full h-full object-cover rounded-xl animate-fade" unoptimized="true"  />
</div>

  </div>
</div>
  );
};

export default HeroSection;
