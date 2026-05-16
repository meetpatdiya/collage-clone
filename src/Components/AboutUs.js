import React from 'react'
import {GraduationCap,UserRound,BadgeCheck,BookOpen  } from "lucide-react"
const AboutUs = () => {
  return (
   <div id='about' className='py-16'>
  <h2 className='text-3xl sm:text-5xl text-center font-bold'>
    Why Choose Us?
  </h2>

  <p className='text-center text-gray-500 mt-3 text-sm sm:text-lg'>
    Empowering students with quality education and successful careers
  </p>

  <div className='flex flex-col gap-6 mt-12 mx-5 sm:mx-20 md:flex-row'>

    <div className='ab-crd'>
      <GraduationCap className='ab-icn'/>
      <h3>Students</h3>
      <p>10000+</p>
    </div>

    <div className='ab-crd'>
      <UserRound className='ab-icn'/>
      <h3>Faculties</h3>
      <p>250+</p>
    </div>

    <div className='ab-crd'>
      <BadgeCheck className='ab-icn'/>
      <h3>Placement</h3>
      <p>90%</p>
    </div>

    <div className='ab-crd'>
      <BookOpen className='ab-icn'/>
      <h3>Courses</h3>
      <p>30+</p>
    </div>

  </div>
</div>
  )
}
GraduationCap
export default AboutUs
