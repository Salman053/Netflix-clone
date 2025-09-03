import React, { useEffect, useRef, useState } from 'react'
import logo from '../assets/logo.png'
import Button from './Button'
import { BiMenu, BiSearch } from 'react-icons/bi';
import { Link } from 'react-router-dom';
import { CgClose } from 'react-icons/cg';
function Header() {
  const [menu,setMenu]=useState(false)
  const navref = useRef();
  useEffect(() => {
    window.screenY=false
    window.addEventListener('scroll', () => {
      if (window.screenY >= 80) {
        navref.current.classList.add('dark')
      }
      else {
        navref.current.classList.remove('dark')
      }
    })
  }, [])
  return (
    <nav ref={navref} className='flex sticky left-0 xl:gap-6  z-40 py-1  justify-between items-center  px-4  w-full top-0  '>

      {/* <h3 className='text-2xl uppercase text-red-600  font-bold'>Netflix</h3> */}
      <div className="flex gap-2 items-center flex-1 ">
        <div className="">
          <BiMenu onClick={()=>setMenu(true)} className='text-white xl:hidden hover:scale-110 text-2xl md:text-5xl trans cursor-pointer' />
        </div>
        <div className="w-[40%] xl:w-[40%] md:w-[20%]">
          <img className='w-[100%]' src={logo} alt="" />
        </div>
      </div>
      <ul className="xl:flex gap-7 hidden group bg-transparent text-white text-lg">
        <li className='cursor-pointer trans hover:text-red-500'>Home</li>
        <li className=' cursor-pointer trans hover:text-red-500'>Latest Movies</li>
        <li className='cursor-pointer trans hover:text-red-500'>Top Rated Movies</li>
        <li className='cursor-pointer trans hover:text-red-500'>Incoming Movies</li>
        <li className=' cursor-pointer trans hover:text-red-500'>Adventure Movies</li>
      </ul>



      <div className=" flex gap-2  md:gap-4 bg-transparent items-center" >
        <h3 className='text-white hidden text-lg cursor-pointer trans hover:text-red-500'>Children</h3>
        <BiSearch className='text-white text-xl md:text-2xl cursor-pointer ' />
        <Link to={'/login'}>
          <Button>Login</Button>
        </Link>
        <Button className={'text-center'}>Sign Up</Button>
      </div>
      <div onClick={()=>setMenu(false)} className={`absolute translate-x-[-100%] ${menu&&'translate-x-[0]'} trans  xl:hidden min-w-[40%] top-0 min-h-[100vh] bg-black px-5 py-28 left-0  group  text-white text-lg `}>
      <div className="w-[40%] absolute top-0 left-0 md:w-[20%]">
          <img className='w-[100%]' src={logo} alt="" />
        </div>
        <CgClose onClick={()=>setMenu(false)} className='text-white absolute top-6 text-3xl cursor-pointer hover:text-red-500 trans right-12'/>
        <ul className="blacktrans z-20 w-[100vw] gap-8   px-3  flex flex-col">
          <li className='cursor-pointer trans hover:text-red-500'>Home</li>
          <li className=' cursor-pointer trans hover:text-red-500'>Latest Movies</li>
          <li className='cursor-pointer trans hover:text-red-500'>Top Rated Movies</li>
          <li className='cursor-pointer trans hover:text-red-500'>Incoming Movies</li>
          <li className=' cursor-pointer trans hover:text-red-500'>Adventure Movies</li>
        </ul>
        <div className=" absolute bottom-12 left-2  text-sm text-gray-500">
        &copy;salmankhanm859@gmail.com Netflix.Demi inc.

      </div>
      </div>
    </nav>
  )
}

export default Header