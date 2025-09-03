import React, { useContext, useEffect, useState } from 'react'
import Card from './Card'
import { UserContext } from '../Store';

function CardSlider({heading='heading',className,headingClassName,urlKey}) {
  const [data,setData]=useState([]);
const {setLoading}=useContext(UserContext);
  const [error,setError]=useState(false);
  useEffect(() => {
    const options = {
      method: 'GET',
      headers: {
        accept: 'application/json',
        Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI0ZDQxZDA1NmI1NGMyZDQyYmYxMTYxZTRmNTFhMzhmYSIsInN1YiI6IjY2NmQ4MDY1YjRlYTkwMzAwZGQyYTE4OSIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.CVNk_eUqa5zquH133L8Sgy2dR0KMsRr2Zb96qA3yLFo'
      }
    };

    fetch(`https://api.themoviedb.org/3/movie/${urlKey?urlKey:'now_playing'}?language=en-US&page=1`, options)
      .then(response => response.json())
      .then(response => setData(response.results)
        )
      .catch((err) => setError(true)

      )
    }, [])
  return (
    <>
    <h3 className={`font-bold text-3xl mb-2  text-white capitalize ${headingClassName}`}>{heading&&heading}</h3>
    <div className={`flex w-[120%] gap-4 overflow-x-scroll noScrollbar ${className}`}>
      {data&&data.map((item,index)=>(
        <Card key={index} id={item.id} cardimg={`https://image.tmdb.org/t/p/w500/`+item.backdrop_path} cardTitle={item.original_title} />
      ))}
    </div>
    </>
  )
}

export default CardSlider