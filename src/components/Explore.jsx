import React from 'react'
import { HiArrowRight } from "react-icons/hi";
import img1 from "../assets/1784188164194.jpg"
import img2 from "../assets/1784188204776.jpg"
import img3 from "../assets/1784188228361.png"
import img4 from "../assets/1784188244817.png"
import img5 from "../assets/VQjluMNywKhZ8T1UbafuyggOpg (1).png"

function Explore() {
    return (
        <section className='flex flex-col gap-10' >
            <div className='flex flex-col  justify-center font-medium gap-2 '>
                <button className=' bg-gray-200 px-4 py-1 rounded-3xl font-medium  flex  justify-center items-center  w-20 my-4  '  >Explore</button>
                <h1 className='text-3xl'>Explore Beauty Reads Tailored to</h1>
                <div className='flex justify-between lg:flex-row flex-col gap-3 ' >
                    <h1 className='text-3xl text-gray-700'>Your Lifestyle</h1>
                    <button className=' border w-40 lg:px-4 py-1 rounded-3xl font-medium  flex gap-2  justify-center items-center  ' >Our Methods <HiArrowRight /></button>
                </div>
            </div>
            <div className=' lg:h-120 h-280 bg-gray-100 rounded-2xl overflow-hidden flex gap-6 flex-col lg:flex-row  ' >
                <img src={img1} alt="" className='lg:w-[40%] w-[950%] h-full rounded-xl  ' />
                <div className='flex flex-col justify-between px-4' >
                    <div className='flex flex-col gap-2' >
                        <button className=' bg-gray-200 px-4 py-1 rounded-3xl font-medium  flex  justify-center items-center  w-20 my-4  '  >Design</button>
                        <h1 className='text-3xl font-medium'>Expert advice and simple routines to</h1>
                        <h1 className='text-3xl font-medium'>Keep Your Skin healty and glowing</h1>
                        <h1 className='text-3xl font-medium'>every day </h1>
                        <p className='w-150 text-xl font-medium text-gray-700' >Lorem ipsum dolor sit, amet consectetur adipisicing elit. Impedit, nesciunt. Facilis nulla ipsam, vel deleniti earum ipsum dolorem cupiditate neque similique assumenda obcaecati quis sunt amet provident omnis facere ipsa.</p>

                    </div>
                    <div className='flex justify-between  items-center  w-180' >
                        <div className='flex gap-2 mb-3'>
                            <img src={img5} alt="" width={80} className='rounded-full' />
                            <div className='flex flex-col justify-center items-center text-2xl font-medium ' >
                                <h1 >Shoaib amarkhil</h1>
                                <p>visual designar</p>
                            </div>
                        </div>
                       <p className='text-xl font-medium' >.5 min read</p> 
                    </div>
                    
                </div>
            </div>
            <div className='flex justify-between lg:flex-row flex-col gap-10'>
                <div className='bg-gray-200 rounded-xl overflow-hidden  h-180 lg:h-130  ' >
                    <img src={img2} alt="" className=' w-full lg:w-100 rounded-2xl ' />
                    <button className=' bg-gray-100 px-4 py-1 rounded-3xl font-medium  flex  justify-center items-center  w-30 my-4 mx-2  '  >7 min read</button>
                    <h1 className='mx-2 text-xl font-medium' >Glow Guide</h1>
                </div>
                <div className='bg-gray-200 h-180 lg:h-130  rounded-xl overflow-hidden '>
                    <img src={img3} alt="" className=' w-full lg:w-100 rounded-2xl' />
                    <button  className=' bg-gray-100 px-4 py-1 rounded-3xl font-medium  flex  justify-center items-center  w-30 my-4 mx-2  ' >6 min read</button>
                    <h1 className='mx-2 text-xl font-medium'>Clean Beauty</h1>
                </div>
                <div className='bg-gray-200 rounded-xl overflow-hidden h-180 lg:h-130 '>
                    <img src={img4} alt="" className='w-full lg:w-100 rounded-2xl'/>
                    <button className=' bg-gray-100 px-4 py-1 rounded-3xl font-medium  flex  justify-center items-center  w-30 my-4 mx-2  '  >8 min read</button>
                    <h1 className='mx-2 text-xl font-medium'>DIY Care</h1>
                </div>
            </div>
        </section>
    )
}

export default Explore