import React, { useEffect, useState } from 'react'
import smlogo from '../assets/smlogo.png'
import Button from './Button'
import { FaPlay } from "react-icons/fa6";
import { GrCircleInformation } from "react-icons/gr";
import CardSlider from './CardSlider';
import { Link } from 'react-router-dom';

function HeroBanner() {
  const [data, setData] = useState([]);

  const [error, setError] = useState(false);
  useEffect(() => {
    const options = {
      method: 'GET',
      headers: {
        accept: 'application/json',
        Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI0ZDQxZDA1NmI1NGMyZDQyYmYxMTYxZTRmNTFhMzhmYSIsInN1YiI6IjY2NmQ4MDY1YjRlYTkwMzAwZGQyYTE4OSIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.CVNk_eUqa5zquH133L8Sgy2dR0KMsRr2Zb96qA3yLFo'
      }
    };

    fetch(`https://api.themoviedb.org/3/movie/now_playing?language=en-US&page=1`, options)
      .then(response => response.json())
      .then(response => setData(response.results[3])
      )
      .catch((err) => {
        setError(true);
      });


  }, [])
  return (
    <div className='min-h-[100vh] bg-cover py-24 overflow-x-hidden px-5 gap-4  bgGragient flex flex-col justify-end '>
      <div className="flex flex-col gap-4 justify-center text-white ">
        <div className="flex flex-col gap-3">
          <div className="flex flex-col gap-4">
            <img src={smlogo} className='w-[20%] md:w-[13%] ' alt="" />
            <h3 className='text-xl text-white font-semibold md:text-3xl  '>{data.original_title}</h3>
          </div>
          <div className="relative    ">
            <div className="w-full h-full bg-black opacity-20 absolute top-0 left-0"></div>
            <img src={`https://image.tmdb.org/t/p/w500/` + data.backdrop_path} className='rounded-2xl xl:w-[30%] object-cover md:w-[50%] w-[70%]' alt="" />
          </div>
        </div>
        <h4 className='font-medium text-sm xl:text-xl  md:w-[65%] line-clamp-4'>{data.overview}</h4>
        <div className="flex gap-3">
          <Link  to={`/player/${data.id}`}>
            <Button className={`items-center`} ><FaPlay className='' />Play</Button>
          </Link>
          <Button className={``} ><GrCircleInformation className='' />More Info</Button>
        </div>
      </div>
      <CardSlider heading='Popular on netflix' />
    </div>
  )
}

export default HeroBanner