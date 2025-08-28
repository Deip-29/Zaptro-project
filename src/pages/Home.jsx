import React from 'react'
import Caraousel from '../components/Caraousel'
import MidBanner from '../components/MidBanner'
import Features from '../components/Features'

const Home = () => {
  return (
   <>
   <div className='overflow-x-hidden'>

     <Caraousel/>  
     <MidBanner/>
     <Features/>
     </div>
   </>
  )
}

export default Home
