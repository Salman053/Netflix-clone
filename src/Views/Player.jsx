import React, { useEffect, useState } from 'react'
import { IoArrowBackCircleSharp } from "react-icons/io5"
import { useNavigate, useParams } from 'react-router-dom';
import ScrollToTop from '../ScrollTop';
function Player() {
  ScrollToTop();
  const {id}=useParams();

  const Navigate = useNavigate();

  const [data,setData]=useState({
    name:"",
    key:'',
    published_at:"",
    typeof:''

});
  const [error,setError]=useState(false);
  useEffect(() => {


    const options = {
      method: 'GET',
      headers: {
        accept: 'application/json',
        Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI0ZDQxZDA1NmI1NGMyZDQyYmYxMTYxZTRmNTFhMzhmYSIsInN1YiI6IjY2NmQ4MDY1YjRlYTkwMzAwZGQyYTE4OSIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.CVNk_eUqa5zquH133L8Sgy2dR0KMsRr2Zb96qA3yLFo'
      }
    };

    fetch(`https://api.themoviedb.org/3/movie/${id}/videos?language=en-US`, options)
      .then(response => response.json())
      .then(response => setData(response.results[0]))
      .catch(err => setError(true));
  }, [])
  return (
        <div className='min-h-[100vh] text-white px-3 gap-2 py-4 flex flex-col justify-center items-center'>
      <IoArrowBackCircleSharp onClick={()=>Navigate('/')} className='text-4xl cursor-pointer absolute left-2 top-5 text-red-500'/>
      <iframe src={`https://www.youtube.com/embed/${data.key}`} width={'100%'} height={'90vh'} className='w-[90%] h-[80vh] ' title='trailer' allowFullScreen frameborder="2"></iframe>
      <div className="flex  items-center  md:px-12 gap-3 w-[100%] justify-between px-4 ">
        <span>{data.published_at.slice(0,10)}</span>
        <span>{data.name}</span>

      </div>
    </div>
  )
}

export default Player