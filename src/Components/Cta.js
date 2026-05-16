import React from "react";

const Cta = () => {
  return (
    <div className="flex flex-col sm:flex-row">
      <div className="sm:mx-20 w-full">
        <iframe
          className="w-full h-55 sm:h-90 rounded-2xl"
          src="https://www.youtube.com/embed/QuRupPh1kAU?si=xDTA5Xc91EsFI52Z&amp;start=1"
          title="YouTube video player"
          frameborder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerpolicy="strict-origin-when-cross-origin"
          allowfullscreen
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
  );
};

export default Cta;
