import React from 'react'
import { HiArrowRight } from "react-icons/hi";
import img1 from "../assets/1784188313727.png"
import img2 from "../assets/1784188325235.png"
import img3 from "../assets/1784188351119.png"
import img4 from "../assets/1784188359930.png"
import img5 from "../assets/1784188388883.png"
import img6 from "../assets/1784188432091.png"
import img7 from "../assets/1784188458315.png"

function Products() {
  return (
    
    <section className='h-screen flex items-center justify-center gap-30 flex-col ' >
      <div className='flex items-center justify-center gap-15 ' >
        <img src={img1} alt="" width={90} className='border-gray-400 border-2 rounded-full hidden  lg:flex' />
        <img src={img2} alt=""  width={90} className='border-gray-400 border-2 rounded-full hidden lg:flex ' />
        <img src={img3} alt=""  width={90} className='border-gray-400 border-2 rounded-full hidden lg:flex ' />
        <img src={img4} alt=""  width={90} className='border-gray-400 border-2 rounded-full ' />
        <img src={img5} alt=""  width={90} className='border-gray-400 border-2 rounded-full ' /> 
        <img src={img6} alt=""  width={90} className='border-gray-400 border-2 rounded-full ' />
        <img src={img7} alt=""  width={90} className='border-gray-400 border-2 rounded-full ' />
      </div>
      <div className='font-medium flex flex-col items-center justify-center gap-3 ' >
        <button   className=' bg-gray-200 px-4 py-1 rounded-3xl   flex  justify-center items-center  w-20 my-4  '  >State</button>
        <h1 className='text-3xl'>1200+ Products Got</h1>
        <h1 className='text-3xl text-gray-700' >Sold Last Month</h1>
        <div className='flex flex-col items-center justify-center text-gray-700'>
          <p >"At Essential every pixel, and project </p>
          <p>lies a story of dedication "</p>
        </div>
        <button className='flex items-center gap-2 justify-center font-medium bg-black text-amber-50 py-2 px-4 rounded-3xl' >Store <HiArrowRight /></button>
      </div>
        
    </section>
  )
}

export default Products