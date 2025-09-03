import React from 'react'
import { FaFacebook } from "react-icons/fa6";
import { TiSocialTwitter } from "react-icons/ti";
import { TiSocialYoutube } from "react-icons/ti";
import { ImGoogle } from "react-icons/im";
function Footer() {
  return (
    <footer className=' mb-3 mt-3 px-12 py-12 flex flex-col gap-8 '>
      <div className="text-white text-3xl cursor-pointer flex gap-4   ">
        <FaFacebook className='hover:text-red-700 trans'/>
        <TiSocialTwitter className='hover:text-red-700 trans'/>
        <TiSocialYoutube className='hover:text-red-700 trans'/>
        <ImGoogle className='hover:text-red-700 trans'/>
      </div>
      <div className="text-white text-sm xl:text-lg font-semibold grid grid-cols-2 md:grid-cols-4 xl:grid-cols-4 gap-5">
        <span className=' hover:text-red-600 trans cursor-pointer '>Audio Description</span>
        <span className=' hover:text-red-600 trans cursor-pointer '>Video Description</span>
        <span className=' hover:text-red-600 trans cursor-pointer '>Help Center</span>
        <span className=' hover:text-red-600 trans cursor-pointer '>Jobs</span>
        <span className=' hover:text-red-600 trans cursor-pointer '>Privacy</span>
        <span className=' hover:text-red-600 trans cursor-pointer '>Contact Us</span>
        <span className=' hover:text-red-600 trans cursor-pointer '>Legal Notices</span>
        <span className=' hover:text-red-600 trans cursor-pointer '>Terms of use</span>
        <span className=' hover:text-red-600 trans cursor-pointer '>Gift Center</span>
        <span className=' hover:text-red-600 trans cursor-pointer '>Inventor Relations</span>
        <span className=' hover:text-red-600 trans cursor-pointer '>Media Center</span>
        <span className=' hover:text-red-600 trans cursor-pointer '>Corporate Inforamtion</span>
      </div>
      <div className="  text-sm text-gray-500">
        &copy;salmankhanm859@gmail.com Netflix.Demi inc.

      </div>
    </footer>
  )
}

export default Footer