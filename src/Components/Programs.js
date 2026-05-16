"use client";
import React from "react";
import {
  BriefcaseBusiness,
  ChartNoAxesCombined,
  Scale,
  FlaskConical,
  MonitorCloud,
  Wallet,
  BadgeDollarSign,
  Database,
  Microscope,
  Cpu,
  BrainCircuit,
} from "lucide-react";
const Programs = () => {
  const ugcourse = [
    {
      name: "B.Com",
      desc: "Build strong knowledge in accounting, taxation, finance, and business operations for careers in commerce and banking.",
      duration: "3 Years • 6 Semesters",
      icon: BriefcaseBusiness,
    },
    {
      name: "BBA",
      desc: "Develop leadership, marketing, management, and entrepreneurial skills through industry-focused business education.",
      duration: "3 Years • 6 Semesters",
      icon: ChartNoAxesCombined,
    },
    {
      name: "LLB",
      desc: "Gain deep understanding of legal systems, corporate law, constitutional law, and advocacy practices.",
      duration: "3 Years • 6 Semesters",
      icon: Scale,
    },
    {
      name: "B.Sc",
      desc: "Learn scientific concepts with practical laboratory experience and research-oriented academic training.",
      duration: "3 Years • 6 Semesters",
      icon: FlaskConical,
    },
    {
      name: "BCA",
      desc: "Master programming, software development, databases, and web technologies with practical project experience.",
      duration: "3 Years • 6 Semesters",
      icon: MonitorCloud,
    },
  ];
  const pgcourse = [
    {
      name: "M.Com",
      desc: "Advance expertise in accounting, finance, taxation, auditing, and business research for professional growth.",
      duration: "2 Years • 4 Semesters",
      icon: Wallet,
    },
    {
      name: "MBA",
      desc: "Master business strategy, leadership, finance, marketing, and entrepreneurship with real-world management learning.",
      duration: "2 Years • 4 Semesters",
      icon: BadgeDollarSign,
    },
    {
      name: "MCA",
      desc: "Gain advanced knowledge in software development, cloud computing, AI, and modern programming technologies.",
      duration: "2 Years • 4 Semesters",
      icon: Database,
    },
    {
      name: "M.Sc",
      desc: "Develop specialized scientific and technical expertise through advanced practical and research-focused education.",
      duration: "2 Years • 4 Semesters",
      icon: Microscope,
    },
  ];
  const specializedcourse = [
    {
      name: "B.Tech",
      desc: "Comprehensive engineering program focused on innovation, technology, software development, and industry-ready skills.",
      duration: "4 Years • 8 Semesters",
      branches: [
        "Computer Engineering",
        "Civil Engineering",
        "Mechanical Engineering",
        "AI & ML",
        "Cloud Computing",
        "Cyber Security",
      ],
      icon: Cpu,
    },
    {
      name: "M.Tech",
      desc: "Advanced engineering program designed for technical specialization, research, and high-level industry expertise.",
      duration: "2 Years • 4 Semesters",
      branches: [
        "Data Science",
        "Software Engineering",
        "AI & ML",
        "Cloud Computing",
        "Cyber Security",
        "Mechanical Engineering",
      ],
      icon: BrainCircuit,
    },
  ];
  return (
    <div id="programs" className="py-16">
      <h1 className="text-4xl md:text-5xl font-bold text-center">
        OUR PROGRAMS
      </h1>

      <p className="text-center text-gray-600 mt-4 px-4">
        Explore industry-focused programs designed for innovation, leadership,
        and career success.
      </p>

      <div className="mt-16">
        <h2 className="text-3xl font-bold sm:px-16 px-4 mb-8">
          Undergraduate Courses
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 sm:px-16 px-4">
          {ugcourse.map((item, index) => {
            const Icon = item.icon;
            return (
              <div
                key={index}
                className="group relative overflow-hidden bg-white rounded-3xl p-6 shadow-md border border-gray-200 hover:border-cyan-400 hover:shadow-cyan-100 hover:shadow-2xl transition-all duration-500"
              >
                <div className="w-14 h-14 rounded-2xl bg-blue-100 flex items-center justify-center text-3xl mb-5">
                  <Icon />
                </div>

                <h3 className="text-2xl font-bold mb-4">{item.name}</h3>

                <p className="text-gray-600 leading-7">{item.desc}</p>

                <p className="mt-6 font-semibold text-gray-800">
                  {item.duration}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      <div className="mt-20">
        <h2 className="text-3xl font-bold sm:px-16 px-4 mb-8">
          Postgraduate Courses
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8 sm:px-16 px-4">
          {pgcourse.map((item, index) => {
            const Icon = item.icon;
            return (
              <div
                key={index}
                className="bg-white rounded-3xl p-6 shadow-md border border-gray-200 hover:border-purple-400 hover:shadow-purple-400 hover:shadow-2xl transition-all duration-500"
              >
                <div className="w-14 h-14 rounded-2xl bg-purple-100 flex items-center justify-center text-3xl mb-5">
                  <Icon />
                </div>

                <h3 className="text-2xl font-bold mb-4 ">{item.name}</h3>

                <p className="text-gray-600 leading-7">{item.desc}</p>

                <p className="mt-6 font-semibold text-gray-800">
                  {item.duration}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      <div className="mt-20">
        <h2 className="text-3xl font-bold sm:px-16 px-4 mb-8">
          Engineering Specializations
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:px-16 px-4">
          {specializedcourse.map((item, index) => {
            const Icon = item.icon;
            return (
              <div
                key={index}
                className="group relative overflow-hidden rounded-3xl border border-gray-50 p-8 bg-linear-to-br hover:border-emerald-400 hover:shadow-emerald-400/30 hover:shadow-2xl transition-all duration-500"
              >
                <div className="w-16 h-16 rounded-2xl bg-emerald-100 flex items-center justify-center text-4xl mb-6">
                  <Icon />
                </div>

                <h3 className="text-3xl font-bold mb-4 ">{item.name}</h3>

                <p className="leading-7 ">{item.desc}</p>

                <p className="mt-6 font-semibold">{item.duration}</p>

                <div className="flex flex-wrap gap-3 mt-8">
                  {item.branches.map((branch, idx) => (
                    <span
                      key={idx}
                      className="px-4 py-2 rounded-full border backdrop-blur-md text-sm font-medium hover:bg-white hover:font-bold transition-all duration-300 ease-in-out cursor-pointer"
                    >
                      {branch}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Programs;
