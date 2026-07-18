import React from 'react'
import { HiArrowRight } from "react-icons/hi";
function Question() {
  return (
    <section className='flex flex-col gap-13 items-center my-15' >
      <div className='flex flex-col gap-6 items-center justify-center'>
        <button className=' bg-gray-100 px-4 py-1 rounded-3xl font-medium  flex  justify-center items-center  w-30 my-4 mx-2  '  >FAQs</button>
        <h1 className='text-4xl font-medium'  >Your Questions <span className='text-gray-700' > Answered </span></h1>
        <div>
          <p className='text-xl text-gray-700 '>Here are the most comone question </p>
          <p className='text-xl text-gray-700 '>Customers ask before buying from us.</p>
        </div>
        <button className=' border w-40 lg:px-4 py-1 rounded-3xl font-medium  flex gap-2  justify-center items-center  ' >Get in touch <HiArrowRight /></button>
      </div>
      <div className='flex flex-col gap-3' >
        <div className=' w-110 py-2.5 px-3 rounded-2xl font-medium bg-gray-200 flex items-center justify-between' >
          <p>What products does yore store offer ?</p>
          <HiArrowRight />
        </div>
        <div className=' w-110 py-2.5 px-3 rounded-2xl font-medium bg-gray-200 flex items-center justify-between'>
          <p>What products does yore store offer ?</p>
          <HiArrowRight />
        </div>
        <div className=' w-110 py-2.5 px-3 rounded-2xl font-medium bg-gray-200 flex items-center justify-between'>
          <p>What products does yore store offer ?</p>
          <HiArrowRight />
        </div>
        <div className=' w-110 py-2.5 px-3 rounded-2xl font-medium bg-gray-200 flex items-center justify-between'>
          <p>What products does yore store offer ?</p>
          <HiArrowRight />
        </div>
        <div className=' w-110 py-2.5 px-3 rounded-2xl font-medium bg-gray-200 flex items-center justify-between'>
          <p>What products does yore store offer ?</p>
          <HiArrowRight />
        </div>

      </div>
    </section>
  )
}

export default Question