import React from "react";

const Cta = () => {
  return (
    <>
   
    <div className="flex flex-col sm:flex-row">
      <div className="sm:mx-20 w-full">
        <iframe
          className="w-full h-55 sm:h-90 rounded-2xl"
          src="https://www.youtube.com/embed/QuRupPh1kAU?si=xDTA5Xc91EsFI52Z&amp;start=1"
          title="YouTube video player"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        ></iframe>
      </div>
      <div className="sm:mr-20 w-full">
        <p className="leading-7">
          Our vibrant campus is designed to create an inspiring environment
          where students can learn, innovate, and grow with confidence. Equipped
          with modern classrooms, advanced laboratories, a resourceful library,
          and collaborative learning spaces, the campus encourages creativity,
          practical learning, and academic excellence. The lively atmosphere,
          cultural events, and student-driven activities make campus life
          engaging, dynamic, and memorable for every learner.
        </p> <br />
        <p className="leading-7"> Sports and
          extracurricular activities are an essential part of student life,
          promoting teamwork, discipline, leadership, and physical well-being.
          From indoor games and fitness facilities to outdoor sports tournaments
          and annual competitions, students are encouraged to actively
          participate and showcase their talents beyond academics. Our campus
          fosters a balanced lifestyle where students can excel both in
          education and in sportsmanship.   </p>
      </div>
    </div>
   <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-10 px-4 sm:px-8 lg:px-16">
  
  <div className="overflow-hidden rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500 hover:rotate-2">
    <img
      src="/edu5.jpg"
      alt=""
      className="w-full h-64 object-cover hover:scale-110 transition-transform duration-500"
    />
  </div>

  <div className="overflow-hidden rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500 hover:rotate-2">
    <img
      src="/edu7.jpg"
      alt=""
      className="w-full h-64 object-cover hover:scale-110 transition-transform duration-500"
    />
  </div>

  <div className="overflow-hidden rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500 hover:rotate-2s">
    <img
      src="/edu8.jpg"
      alt=""
      className="w-full h-64 object-cover hover:scale-110 transition-transform duration-500"
    />
  </div>

</div>
     </>
  );
};

export default Cta;
