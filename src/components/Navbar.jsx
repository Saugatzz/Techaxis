import { Text } from '@mantine/core'
import React from 'react'

function Navbar() {
  return (
   <div className="bg-[#0F4E6A] text-white p-3">
      <nav className="max-w-6xl mx-[150px] px-4 py-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold">TechAxis</h1>
        <div className=" bg-white/10 flex gap-8 border rounded-3xl px-6 py-2 mt-2">
          <a href="#">Courses</a>
          <a href="#">About</a>
          <a href="#">Gallery</a>
        </div>

        <button className="">
          Send Enquiry
        </button>
      </nav>
      </div>
    
  )
}

export default Navbar