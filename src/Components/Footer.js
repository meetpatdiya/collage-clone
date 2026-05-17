import React from "react";
import { MapPin, Mail, Phone } from "lucide-react";
const Footer = () => {
  return (
   <footer id="contact" className="bg-linear-to-r from-gray-100 via-white to-gray-100 text-gray-800 px-6 md:px-16 lg:px-24 py-12 mt-10 shadow-inner">
  
  <h2 className="text-3xl md:text-4xl font-bold mb-10 border-b border-gray-300 pb-4">
    Contact Information
  </h2>
  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-10">

    <div className="flex animate-[float_4s_ease-in-out_infinite] items-start gap-4 p-5 rounded-2xl bg-white hover:bg-gray-50 transition-all duration-300 shadow-lg border hover:border-gray-500 border-gray-200">
      
      <div className="bg-blue-100 p-3 rounded-full">
        <MapPin className="w-6 h-6 text-blue-600" />
      </div>

      <p className="text-gray-600 leading-relaxed text-sm md:text-base">
        Asia Campus, Drive In Road, Ahmedabad-380054 Gujarat, India
      </p>
    </div>

    <div className="flex animate-[float_4s_ease-in-out_infinite] items-start gap-4 p-5 rounded-2xl bg-white hover:bg-gray-50 transition-all duration-300 hover:border-gray-500 shadow-lg border border-gray-200">

      <div className="bg-red-100 p-3 rounded-full">
        <Mail className="w-6 h-6 text-red-600" />
      </div>

      <p className="text-gray-600 leading-relaxed text-sm md:text-base">
        Official Email Id:
        <br />
        connect@jguni.in
        <br />
        admission@jguni.in
      </p>
    </div>

    <div className="flex animate-[float_4s_ease-in-out_infinite] items-start gap-4 p-5 rounded-2xl bg-white hover:bg-gray-50 transition-all duration-300 hover:border-gray-500  shadow-lg border border-gray-200">

      <div className="bg-green-100 p-3 rounded-full">
        <Phone className="w-6 h-6 text-green-600" />
      </div>

      <p className="text-gray-600 leading-relaxed text-sm md:text-base">
        Phone Number:
        <br />
        +91 7567 7567 58/59
      </p>
    </div>
  </div>

  <hr className="border-gray-300 mb-6" />

  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center md:text-left text-sm text-gray-500">

    <p className="hover:text-black transition-colors duration-300">
      Copyright ©2022 JG University All Rights Reserved
    </p>

    <p className="hover:text-black transition-colors duration-300">
      Terms and Conditions | Privacy Policy | Additional Info
    </p>

    <p className="md:text-right hover:text-black transition-colors duration-300">
      Created by: Meet Patadiya
    </p>
  </div>
</footer>
  );
};

export default Footer;
