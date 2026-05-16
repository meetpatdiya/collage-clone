"use client"
import React,{useState} from 'react'
import { ChevronRight,ChevronLeft } from 'lucide-react'
const Testimoni = () => {
     const [index, setindex] = useState(0)
    const data = [
        {
        "name":"Aayush Thakkar",
        "qualification":"BCA - Project Accosiate ,Cognizant",
        "info":`I am immensely appreciative of the knowledge and experiences I acquired while attending JG.
         I gained a solid foundation in computer science and programming languages from the BCA programme,
          and the emphasis on practical learning through projects and assignments allowed me to use my skills.
           My work has benefited greatly from the emphasis on practical learning and my dedication to keeping up with
            the most recent developments in computer science.`,
        "imgUrl":"/first.jpg"
    },
        {
        "name":"Pooja Soni",
        "qualification":"BBA - Assistant Manager, ICICI Bank",
        "info":` JG was instrumental in shaping my career and helping me achieve my professional goals. The BBA program 
        provided me with a strong foundation in business principles and practices, and focus on experiential learning through
         internships and real-world projects. I draw upon the knowledge and skills that I gained at JG each day. I am grateful
          for the education and experiences that prepared me for the challenges and opportunities of the real world. `,
        "imgUrl":"/third.webp"
    },
        {
        "name":"Tanish Agraval",
        "qualification":"BBA - HR Trainer , Godrej pvt. ltd.",
        "info": `The Management programme offers cutting-edge course design, top-notch industry teachers, and hands-on experience projects.
         I was encouraged to uncover skills, I had no idea I possessed throughout the academic sessions. The University places a strong 
         emphasis on personality development in addition to academics, which helped me create a fulfilling profession.`,
        "imgUrl":"/second.avif"
    },
        {
        "name":"Chintan Gupta",
        "qualification":"BCOM - Sales Manager , Nexus",
        "info":` It gives me great pleasure to say with pride that I have completed my graduation from JG.
         The relationship between faculty members and students is very cordial, which gave me an opportunity
          to flourish in my studies. The years spent here were splendid and assisted both my professional and 
        personal growth. I appreciate the efforts of the faculty members and staff to support me become a Better Person. `,
        "imgUrl":"/fourth.jpg"
    },
]
const increaseIndex = ()=>{
    if(index === data.length -1) setindex(0);
    else{
        setindex(index+1)
    }
}
const decreaseIndex = ()=>{
    if(index === 0) setindex(data.length -1);
    else{
        setindex(index-1)
    }
}
  return (
  <div className='mx-5 md:mx-20  transition-all duration-500 ease-in-out' id='testimonials'>
    <h2 className='text-3xl md:text-5xl text-center my-6 font-semibold tracking-wide transition-all duration-500 hover:tracking-wider'>
      JG Testimonials
    </h2>

    <div className='bg-white rounded-3xl shadow-lg p-5 md:p-10 hover:shadow-2xl transition-all duration-500 ease-in-out'>
      
      <p className='text-sm md:text-xl leading-7 md:leading-9 min-h-62.5 md:min-h-45 transition-all duration-500 ease-in-out'>
        {data[index].info}
      </p>

      <div className='flex flex-col sm:flex-row sm:items-center mt-4 gap-4 transition-all duration-500'>
        
        <img 
  src={data[index].imgUrl} 
  className='h-15 w-15 rounded-4xl mr-4 object-cover transition-all duration-500 hover:scale-110 hover:rotate-2'  
/>
        <div>
          <p className='font-bold text-lg md:text-xl transition-all duration-300'>
            {data[index].name}
          </p>

          <p className='text-gray-600 text-sm md:text-base transition-all duration-300'>
            {data[index].qualification}
          </p>
        </div>
      </div>

      <div className='flex justify-center md:justify-end gap-4 mt-2'>
        
        <button 
  className='bg-blue-400 rounded-2xl size-7 transition-all duration-300 hover:bg-blue-500 hover:scale-110 active:scale-95'
  onClick={decreaseIndex}
>
          <ChevronLeft className='text-white size-5 md:size-6' />
        </button>

       <button 
  className='bg-blue-400 rounded-2xl size-7 transition-all duration-300 hover:bg-blue-500 hover:scale-110 active:scale-95'
  onClick={increaseIndex}
>
          <ChevronRight className='text-white size-5 md:size-6' />
        </button>
      </div>
    </div>
  </div>

  )
}

export default Testimoni
