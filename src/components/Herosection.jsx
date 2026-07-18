import React from 'react'
import { HiArrowRight } from "react-icons/hi";
import botalimg from "../assets/vvoHdHDlqRdrQ4qtsUanl5hwDtw (1).png"
import star from "../assets/download.png"
import man1 from "../assets/nT1cGEJVsEsq5BKTakwZoJjJbM.png"
import man2 from "../assets/VQjluMNywKhZ8T1UbafuyggOpg (1).png"
import man3 from "../assets/5U7azVaVT6ogBk23qZv9AtdLy5c.png"

function Herosection() {
    return (
        <section className='my-20' >
            <div className='flex items-center justify-center flex-col gap-10 ' >
                <div className='flex items-center justify-center relative '>
                    <img src={man1} alt="" width={50} height={20} className='rounded-full ' />
                    <img src={man2} alt="" width={50} height={20} className='rounded-full' />
                    <img src={man3} alt="" width={50} height={30} className='rounded-full' />
                    <div className='flex  flex-col px-3' >
                        <div className='flex '>
                            <img src={star} alt="" width={20} />
                            <img src={star} alt="" width={20} />
                            <img src={star} alt="" width={20} />
                            <img src={star} alt="" width={20} />
                            <img src={star} alt="" width={20} />
                        </div>

                        <p className='text-gray-700 font-medium'><span className="text-black">230K + </span>Happy customar </p>
                    </div>
                </div>
                <div className='flex items-center justify-center flex-col gap-5'>
                    <h1 className='text-5xl font-medium' >Built To Buy,</h1>
                    <h1 className='lg:text-5xl font-medium text-4xl '>Desighned To Delight </h1>
                    <div>
                        <p className='text-xl text-gray-700' >Natural tools and curated products</p>
                        <p className='text-xl text-gray-700'>desighned to elevate Your lifestyle</p>
                    </div>
                    <button className='flex items-center gap-2 justify-center font-medium bg-black text-amber-50 py-2 px-4 rounded-3xl' >Store <HiArrowRight /></button>
                </div>
                <img src={botalimg} alt="" width={250}   />
            </div>
            <div className='flex items-center  justify-between lg:w-229 my-10 lg:flex-row flex-col  ' >
                <button className='bg-gray-200 px-4 py-2 rounded-3xl font-medium  ' >About Us</button>
                <p className='w-90  text-gray-700 font-medium '><span className='text-black' >"At our store, we belive that good desighn shold be both beautiful.</span>That's why we curta a collection of carefully carfated eseantials-each chosen for its purpose quality, and timeless appeal"</p>

            </div>
        </section>
    )
}

export default Herosection