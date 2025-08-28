import { SignedIn, SignedOut, SignInButton, UserButton } from '@clerk/clerk-react';
import { MapPin } from 'lucide-react';
import React, { useState } from 'react';
import { CgClose } from 'react-icons/cg';
import { FaCaretDown } from 'react-icons/fa';
import { IoCartOutline } from 'react-icons/io5';
import { Link, NavLink } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { HiMenuAlt1, HiMenuAlt3 } from 'react-icons/hi';
import ResponsiveMenu from './ResponsiveMenu';

const Navbar = ({location,getLocation,openDropDown,setopenDropDown}) => {

  const {cartItem}=useCart()
  const[openNav,setOpenNav]=useState(false)

 const toggleDropdown=()=>{
  setopenDropDown(!openDropDown);
 }
  return (
    <div className='bg-white py-3 shadow-2xl md:px-0'>
      <div className='max-w-6xl mx-auto flex justify-between items-center'>
        {/* logo section */}
       <div className='flex gap-7 items-center'>
            <Link to={'/'}><h1 className='font-bold text-3xl'><span className='text-red-500 font-serif'>Z</span>aptro</h1></Link>
            <div className='md:flex gap-1 cursor-pointer text-gray-700 items-center hidden '
            >
              <MapPin className='text-red-500'/><span className='font-semibold '> {location ? <div className='-space-y-2'> 
                <p>{location.county}</p>
                <p>{location.state}</p>
              </div> : "Add Address"}</span>
              <FaCaretDown onClick={toggleDropdown}/>
            </div>
            {
              openDropDown ?
               <div className='w-[250px] h-max shadow-2xl z-50 bg-white fixed top-16 left-60 border-2 p-5 border-gray-100 rounded-md'>
                 <h1 className='font-semibold mb-4 text-xl flex justify-between'>change Location <span onClick={toggleDropdown}><CgClose className='bg-red-500 rounded-full'/></span></h1>
                 <button onClick={getLocation} className='bg-red-500 text-white py-1 px-3 rounded-md hover:bg-red-300 cursor-pointer
                 '>Detect My Loaction</button>
              </div>: null

            }
       </div>
       {/* menu Section */}
       <nav className='flex gap-7 items-center'>
        <ul className='md:flex gap-7 items-center text-xl font-semibold hidden'>
           <NavLink to={"/"} className={({isActive})=> `${isActive ? "border-b-3 transition-all border-red-500" : " text-black"} cursor-pointer  `}><li>Home</li></NavLink>
           <NavLink to={'/Products'}className={({isActive})=> `${isActive ? "border-b-3 transition-all border-red-500" : " text-black"} cursor-pointer  `}><li>Products</li></NavLink>
           <NavLink to={'/About'}className={({isActive})=> `${isActive ? "border-b-3 transition-all border-red-500" : " text-black"} cursor-pointer  `}><li>About</li></NavLink>
           <NavLink to={'/Contact'}className={({isActive})=> `${isActive ? "border-b-3 transition-all border-red-500" : " text-black"} cursor-pointer  `}><li>Contact</li></NavLink>
           
           
        </ul>
        <Link to={'/cart'} className='relative'>
         <IoCartOutline className='h-7 w-7'/>
         <span className='bg-red-500 px-2 rounded-full absolute -top-3 -right-3 text-white'> {cartItem.length}</span>
         </Link>
           <div className='hidden md:block'>
           <SignedOut>
           <SignInButton className=" bg-red-500 text-white px-3 rounded-md cursor-pointer " />
          </SignedOut>
          <SignedIn >
          <UserButton />
          </SignedIn>

           </div>
         {
          openNav ? <HiMenuAlt3 onClick={()=>setOpenNav(false)} className='h-7 w-7 md:hidden'/>:<HiMenuAlt1  onClick={()=>setOpenNav(true)}/>
         }
       </nav>
      </div>
      <ResponsiveMenu openNav={openNav} setOpenNav={setOpenNav} />
    </div>
  )
}

export default Navbar
