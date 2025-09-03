import React from 'react'
import Header from '../Component/Header'
import HeroBanner from '../Component/HeroBanner'
import CardSlider from '../Component/CardSlider'
import ScrollToTop from '../ScrollTop'

function HomePage({}) {
 ScrollToTop()
  return (
    <>
 <Header/>
    <div className='relative overflow-x-hidden py-3'>

      <HeroBanner/>
      <div className="px-5 py-3 flex flex-col xl:py-1 gap-5">
      <CardSlider urlKey={'top_rated'} heading='Top Rated Movies'/>

      <CardSlider urlKey={'upcoming'} heading='UpComing Movies'/>
      <CardSlider  urlKey={'popular'} heading='Popular Movies'/>

      </div>

    </div>
    </>

  )
}

export default HomePage