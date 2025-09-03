import React from 'react'
import { Link } from 'react-router-dom'

function Card({cardTitle='title',cardimg,id,className,cardTitleClassName,}) {
  return (
    <Link to={`/player/${id}`} style={{backgroundImage:`url(${cardimg})`}} className={`relative min-w-[35vh] group flex bg-cover font-semibold justify-end items-end text-white px-4 py-6 rounded-lg min-h-[20vh] bg-red-500 ${className}`}>
      <h3 className={`z-10 capitalize ${cardTitleClassName}`}>{cardTitle&&cardTitle}</h3>
      <div className="w-full h-full opacity-30 group-hover:opacity-50 trans bg-black absolute top-0 left-0"></div>
    </Link>
  )
}

export default Card