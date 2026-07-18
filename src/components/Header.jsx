import React from 'react'
import Headerimg from "../assets/CM5oGp8LwxUN9ZCtLoN3bkX1nc8.jpg"
function Header() {
  return (
    <div className='flex items-center justify-between px-5 text-gray-600 h-[12vh] font-medium  border-b border-gray-400 '>
        <img src={Headerimg} alt=""  width={50} height={30}  className='rounded-xl' />
        <ul className='lg:flex hidden items-center justify-between  gap-10 ' >
            <li>Store</li>
            <li>Blog</li>
            <li>Our Metods</li>
            <li>Supprt</li>
        </ul>
        <button className='py-1 px-5 border border-gray-500 rounded-2xl' >Shop</button>
    </div>
  )
}

export default Header