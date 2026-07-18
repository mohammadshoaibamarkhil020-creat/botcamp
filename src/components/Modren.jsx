import React from 'react'
import { HiArrowRight } from "react-icons/hi";
import img1 from "../assets/1784187937689.png"
import img2 from "../assets/1784187927166.png"
import img3 from "../assets/1784187988821.png"
import img4 from "../assets/1784187970612.png"
import img5 from "../assets/1784188025352.png"
import img6 from "../assets/1784188076078.jpg"
function Modren() {
  return (
    <section className='my-30' >
        <div className='flex items-center justify-center gap-5 font-medium  flex-col' >
            <button   className=' bg-gray-200 px-4 py-1 rounded-3xl   flex  justify-center items-center  w-20 my-4  '  >Features</button>
            <h1 className='text-3xl' >Where Timeless Values Meet </h1>
            <h1 className='text-3xl text-gray-700'>Modern Vision</h1>
            <div className='text-gray-700 flex flex-col items-center justify-center' >
             <p >Behind every pixel, and project </p>
            <p>lies a story of dedication </p>
            </div>
            <button className=' border px-4 py-1 rounded-3xl font-medium  flex  justify-center items-center  ' >Our Methods <HiArrowRight /></button>
        </div>
        <div className='my-20 flex flex-col gap-7'>
            <div className='flex  lg:justify-between lg:flex-row flex-col gap-8 justify-center ' >
                <div className='flex flex-col gap-4 ' >
                    <button   className=' bg-gray-200 px-4 py-1 rounded-3xl font-medium  flex  justify-center items-center  w-20 my-4  '  >Materials</button>
                    <h1 className='font-medium text-2xl' >Sustainable Elegance</h1>
                    <div className='text-xl text-gray-700'>
                        <p>Thoughtfully crafted from eco-frindly</p>
                        <p>materrials this product reflects a commitment</p>
                        <p>to both style and the planet</p>
                    </div>
                </div>
                <div className='flex gap-5' >
                     <div className='w-65 h-90 bg-gray-100 flex flex-col justify-center items-center gap-2 rounded-xl text-xl font-medium' >
                        <h3>plant based</h3>
                        <img src={img1} alt="" width={230} className='rounded-xl' />
                     </div>
                     <div className='w-65 h-90 bg-gray-100 flex flex-col justify-center items-center gap-2 rounded-xl text-xl font-medium'>
                        <h3>Organic</h3>
                        <img src={img2} alt="" width={230} className='rounded-xl' />
                     </div>
                </div>
            </div>
            <div className='flex  lg:justify-between lg:flex-row flex-col gap-8 justify-center '>
                <div className='flex flex-col gap-4 ' >
                    <button   className=' bg-gray-200 px-4 py-1 rounded-3xl font-medium  flex  justify-center items-center  w-20 my-4  '  >Sources</button>
                    <h1 className='font-medium text-2xl' >Natural integrity</h1>
                    <div className='text-xl text-gray-700'>
                        <p>Thoughtfully crafted from eco-frindly</p>
                        <p>materrials this product reflects a commitment</p>
                        <p>to both style and the planet</p>
                    </div>
                </div>
                <div className='flex gap-5' >
                     <div className='w-65 h-90 bg-gray-100 flex flex-col justify-center items-center gap-2 rounded-xl text-xl font-medium' >
                        <h3>All netural </h3>
                        <img src={img3} alt="" width={230} className='rounded-xl' />
                     </div>
                     <div className='w-65 h-90 bg-gray-100 flex flex-col justify-center items-center gap-2 rounded-xl text-xl font-medium'>
                        <h3>Chemicals free</h3>
                        <img src={img4} alt="" width={230} className='rounded-xl' />
                     </div>
                </div>
            </div>
            <div className='flex  lg:justify-between lg:flex-row flex-col gap-8 justify-center '>
                <div className='flex flex-col gap-4 ' >
                    <button   className=' bg-gray-200 px-4 py-1 rounded-3xl font-medium  flex  justify-center items-center  w-20 my-4  '  >Design</button>
                    <h1 className='font-medium text-2xl' >Conscious Design</h1>
                    <div className='text-xl text-gray-700'>
                        <p>Thoughtfully crafted from eco-frindly</p>
                        <p>materrials this product reflects a commitment</p>
                        <p>to both style and the planet</p>
                    </div>
                </div>
                <div className='flex gap-5' >
                     <div className='w-65 h-90 bg-gray-100 flex flex-col justify-center items-center gap-2 rounded-xl text-xl font-medium' >
                        <h3>Handled with care</h3>
                        <img src={img5} alt="" width={230} className='rounded-xl' />
                     </div>
                     <div className='w-65 h-90 bg-gray-100 flex flex-col justify-center items-center gap-2 rounded-xl text-xl font-medium'>
                        <h3>Expert design</h3>
                        <img src={img6} alt="" width={230} className='rounded-xl' />
                     </div>
                </div>
            </div>
            
        </div>
    </section>
  )
}

export default Modren