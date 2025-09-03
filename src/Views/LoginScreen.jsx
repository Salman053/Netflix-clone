import React, { useState } from 'react'
import logo from '../assets/logo.png'
import bg from '../assets/heroImg.jpg'
import { SiNginx } from 'react-icons/si'
// import { login } from '../Firebase'

function LoginScreen() {
  const [AuthMode, setAuthMode] = useState('Sign Up')
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  // const user_auth = async (e) => {
  //   e.preventDefault();
  //   if (AuthMode === 'Sign In') {
  //     login(email, password);
  //   }
  //   else {
  //     console.log('jelasd')
  //   }
  // }
  return (
    <div style={{ backgroundImage: `url(${bg})` }} className='relative bgGragient select-none  min-h-[100vh]'>
      <div className="w-full h-full bg-black opacity-50 absolute top-0 left-0"></div>
      <div className="flex  justify-center items-center px-20 md:py-32 xl:py-4 md:px-12  py-12 flex-col">
        <img className='z-10   w-[70%] md:w-[40%] xl:w-[30%] ' src={logo} alt="" />
        <form  className='z-10 flex flex-col md:px-20  gap-4  formbg px-8 py-12' action="" >
          <h2 className='text-white text-3xl font-semibold'>{AuthMode}</h2>
          {AuthMode == 'Sign Up' && <input value={name} type="text" onChange={(e) => setName(e.target.value)} className='inputbg placeholder:text-gray-400 focus-within:outline-none text-white text-lg px-4 py-2 ' placeholder='Enter Name' />}

          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className='inputbg placeholder:text-gray-400 focus-within:outline-none text-white text-lg px-4 py-2 ' placeholder='Enter Email' />
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} className='inputbg placeholder:text-gray-400 focus-within:outline-none text-white text-lg px-4 py-2 ' placeholder='Enter Password' />
          <button type='submit' className={` py-2  capitalize bg-red-500 hover:bg-red-600 trans text-white text-center w-[100%] `}>{AuthMode}</button>
          <div className="flex justify-between items-center">
            <div className="flex  gap-2 items-center ">
              <input type="checkbox" id='remember' /><label htmlFor='remember' className='cursor-pointer select-none text-white text-sm'>Remember Me</label>
            </div>
            <span className='text-white text-sm cursor-pointer hover:scale-115 trans'>Need Help?</span>
          </div>
          {AuthMode == 'Sign In' &&
            <span className='text-gray-400 text-sm'>New to Netflix? <span title='Sign Up ' onClick={() => setAuthMode('Sign Up')} className='text-white text-sm hover: cursor-pointer'>Sign Up Now</span></span>
          }
          {AuthMode == 'Sign Up' &&
            <span className='text-gray-400 text-sm'>Already have account? <span title='Sign In ' onClick={() => setAuthMode('Sign In')} className='text-white text-sm hover: cursor-pointer'>Sign In Now</span></span>
          }
        </form>
      </div>
    </div>
  )
}

export default LoginScreen