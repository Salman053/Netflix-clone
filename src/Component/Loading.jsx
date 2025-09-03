import React from 'react'
import logo from "../assets/smlogo.png";
function Loading() {
  return (
    <div className='min-h-[100vh] loading overflow-hidden flex-col text-white font-semibold flex justify-center items-center bg-black'>
      <img src={logo} className='w-[10%]' alt="" />
      We are Ready ... Please wait for a while ..
    </div>
  )
}

export default Loading