import React from 'react'
import { HiArrowRight } from "react-icons/hi";
import img1 from "../assets/1784187740403.png"
import img2 from "../assets/1784187755941.png"
import img3 from "../assets/1784187779016.jpg"
import img4 from "../assets/1784201171103.png"
import img5 from  "../assets/1784201198223.png"
function Secondsection() {
    return (
        <section>
            <div className=' flex  flex-col gap-5 items-center lg:items-stretch ' >
                <button className=' bg-gray-200 px-4 py-1 rounded-3xl font-medium  flex  justify-center items-center  w-23 '  >Store</button>
                <h1 className=' font-medium text-2xl '>Find Product That Perfectly Match</h1>
                <div className='flex items-center justify-between flex-col lg:flex-row gap-3' >
                    <h2 className=' font-medium text-2xl text-gray-700 '>your Lifestyle</h2>
                    <button className=' border px-4 py-1 rounded-3xl font-medium  flex  justify-center items-center  ' >View All<HiArrowRight /></button>
                </div>
                <div className='flex lg:flex-row flex-col  items-center justify-between  ' >
                    <div className='flex flex-col ' >
                        <img src={img3} alt="" width={400} className='rounded-xl' />
                        <div className='flex  justify-between font-medium items-center ' >
                            <h2 className='text-xl' >Lustre dew Elixir</h2>

                            <button  className=' bg-gray-200 px-4 py-1 rounded-3xl   flex  justify-center items-center  w-40 my-4 '  >USD $109.00 </button>
                        </div>
                        <p className='text-gray-700 font-medium text-xl' >Veloure Skincare</p>
                    </div>
                    <div className='flex flex-col '>
                        <img src= {img1}  alt="" width={400} className='rounded-xl' />
                        <div className='flex  justify-between font-medium items-center ' >
                            <h2 className='text-xl' >Hydrating Day Cream</h2>

                            <button  className=' bg-gray-200 px-4 py-1 rounded-3xl   flex  justify-center items-center  w-40 my-4 '  >USD $52.00 </button>
                        </div>
                        <p className='text-gray-700 font-medium text-xl' >Aera Beauty</p>
                    </div>
                    <div>
                        <img src={img2} alt="" width={400} className='rounded-xl' />
                        <div className='flex  justify-between font-medium items-center ' >
                            <h2 className='text-xl' >Gental Fomaing Cleanser</h2>

                            <button  className=' bg-gray-200 px-4 py-1 rounded-3xl   flex  justify-center items-center  w-40 my-4 '  >USD $159.00 </button>
                        </div>
                        <p className='text-gray-700 font-medium text-xl' >Natural iris</p>
                    </div>
                </div>
                <div className='flex  items-center justify-between lg:flex-row flex-col ' >
                    <div className='flex flex-col ' >
                        <img src={img4} alt="" width={600} className='rounded-xl' />
                        <div className='flex  justify-between font-medium items-center ' >
                            <h2 className='text-xl' >Lustre dew Elixir</h2>

                            <button  className=' bg-gray-200 px-4 py-1 rounded-3xl   flex  justify-center items-center  w-40 my-4 '  >USD $109.00 </button>
                        </div>
                        <p className='text-gray-700 font-medium text-xl' >Veloure Skincare</p>
                    </div>
                    <div className='flex flex-col ' >
                        <img src={img5} alt="" width={600} height={200} className='rounded-xl ' />
                        <div className='flex  justify-between font-medium items-center ' >
                            <h2 className='text-xl' >Lustre dew Elixir</h2>

                            <button  className=' bg-gray-200 px-4 py-1 rounded-3xl   flex  justify-center items-center  w-40 my-4  '  >USD $109.00 </button>
                        </div>
                        <p className='text-gray-700 font-medium text-xl' >Veloure Skincare</p>
                    </div>
                    
                </div>
            </div>
        </section>
    )
}

export default Secondsection