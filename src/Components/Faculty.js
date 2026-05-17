import React from "react";
import {
  FlaskConical,
  GraduationCap,
  BookOpen,
  UserRound,
  Settings,
} from "lucide-react";

const Faculty = () => {
  const facultyData = [
    {
      name: "Dr. Rajesh Sharma",
      icon: FlaskConical,
      image: "/fac2.webp",
      role: "Professor & HOD",
      department: "Computer Science",
      experince: 15,
      color: "text-blue-500",
    },
    {
      name: "Dr. Priya Mehta",
      icon: GraduationCap,
      image: "/fac1.webp",
      role: "Associate Professor",
      department: "Electronics & Communication",
      experince: 12,
      color: "text-purple-500",
    },
    {
      name: "Mr. Anil Verma",
      icon: BookOpen,
      image: "/fac3.avif",
      role: "Assistant Professor",
      department: "Mechanical Engineering",
      experince: 9,
      color: "text-orange-500",
    },
    {
      name: "Mrs. Neha Iyar",
      icon: UserRound,
      image: "/fac4.webp",
      role: "Professor & HOD",
      department: "Information Technology",
      experince: 6,
      color: "text-pink-500",
    },
    {
      name: "Mr. Sandeep Rao",
      icon: Settings,
      image: "/fac5.webp",
      role: "Lecturer",
      department: "Business Management",
      experince: 5,
      color: "text-green-500",
    },
  ];

  return (
    <section
      id="faculty"
      className="pb-20 bg-linear-to-b from-white to-slate-100 overflow-hidden"
    >
      <div className="text-center mb-16 px-5">
        <h3 className="text-4xl md:text-5xl font-bold text-slate-900">
          Meet Our Faculty
        </h3>

        <p className="text-slate-600 mt-5 text-lg leading-relaxed">
          Learn from experienced educators who are passionate
          <br className="hidden md:block" />
          about teaching and student success
        </p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-5 gap-8 px-6 md:px-12">
        {facultyData.map((item, index) => {
          const Icon = item.icon;

          return (
            <div
              key={index}
              className="group relative bg-white rounded-[35px] p-6 border border-slate-200 shadow-sm hover:shadow-2xl transition-all duration-500 overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-blue-100 rounded-full blur-3xl opacity-0  transition duration-500"></div>

              <div className="flex justify-end">
                <div className={`${item.color} bg-slate-100 p-3 rounded-2xl`}>
                  <Icon size={22} />
                </div>
              </div>

              <div className="flex justify-center -mt-3">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-28 h-28 rounded-3xl object-cover border-4 border-white shadow-lg transition duration-500"
                />
              </div>

              <div className="text-center mt-6">
                <h3 className="text-xl font-bold text-slate-900">
                  {item.name}
                </h3>

                <p className={`${item.color} font-semibold mt-2`}>
                  {item.role}
                </p>

                <div className="w-12 h-1 bg-slate-300 rounded-full mx-auto my-4 transition-all duration-500 group-hover:w-20"></div>

                <p className="text-slate-600 text-sm leading-relaxed">
                  {item.department}
                </p>

                <p className="text-slate-500 text-sm mt-3">
                  {item.experince}+ Years Experience
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default Faculty;
