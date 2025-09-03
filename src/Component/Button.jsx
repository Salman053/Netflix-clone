import React from 'react'

function Button({children=`click`,className,to}) {
  return (
    <button className={`bg-white md:text-lg  cursor-pointer flex items-center gap-1 trans font-semibold text-gray-900 hover:bg-red-500 hover:text-white py-[1px] text-sm px-2 xl:text-lg xl:px-3  rounded-sm ${className} `}>
{children}
    </button>
  )
}

export default Button