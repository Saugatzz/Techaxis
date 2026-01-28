import React from 'react'
import { CiTimer } from "react-icons/ci";
import { CiLaptop } from "react-icons/ci";
import { SiGooglescholar } from "react-icons/si";
import { Avatar } from '@mantine/core';




const content = () => {
  return (
    <div className="bg-[#0F4E6A] text-white py-3">
      <div className="max-w-6xl mx-[150px] px-4 grid grid-cols-1 gap-10">
        <div >
          <h1 className="text-4xl font-bold">
            Job-Ready IT Training Institute In Nepal
          </h1>

          <p className="mt-4 text-lg">
            Learn Practical Skills. Build Real Projects. Get Placed.
          </p>

          <p className="mt-4">
            TechAxis is a leading IT training institute in Nepal helping begginers, students, and professionals become industry-ready IT professionals through hands-on training , real-world projects, expert mentorship, and placement suuport via JobAxle.
          </p>
          <div className="flex gap-3 mt-6">
            <span className="text-white border px-3 py-1 rounded-3xl  bg-white/10">
              Internship
            </span>
            <span className=" text-white border px-3 py-1 rounded-3xl bg-white/10">
              Placement Via Jobaxle
            </span>
            <span className=" text-white border px-3 py-1 rounded-3xl bg-white/10">
              Lifetime LMS Access(JobAxle)
            </span>
          </div>
        </div>
        <div className='flex justify-between align-center mb-3 '>
            <div className='border rounded-2xl flex gap-8 justify-between align-center p-6 bg-white/10'>
                <div>
                    <CiTimer />
                    Training Excellence of <br /> <b>7+years</b>


                </div>
                <div>
                     <CiLaptop />
                     Successful IT cohorts <br /> <b>60+</b>

                </div>
                <div>
                    <SiGooglescholar />
                    Real Industry Experiences <br /> <b>Expert trainers</b>

                </div>

            </div>

        <div className="flex flex-col justify-center gap-6">
          <div className="flex items-center gap-2">
            <Avatar.Group>
      <Avatar src="image.png" />
      <Avatar src="image.png" />
      <Avatar src="image.png" />
      <Avatar>+5</Avatar>
    </Avatar.Group> <p className='text-lg font-semibold'>2,500+ Students Trained <br />
            Join our growing community</p>
          </div>

          <div className="flex gap-4">
            <button className="border text-white px-4 py-2 rounded-2xl">
              Free Consultation
            </button>
            <button className="bg-white text-blue-400 px-4 py-2 rounded-2xl">
              Browse Course
            </button>
            </div>
          </div>
        </div>
      </div>
    

    </div>
  );
}


export default content