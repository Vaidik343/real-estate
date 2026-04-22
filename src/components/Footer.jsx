import React from 'react'
import { assets } from '../assets/assets'

const Footer = () => {
  return (
    <div className='pt-10 px-4 md:px-20 lg:px-32 bg-gray-900 w-full overflow-hidden ' id='Footer'>
        <div className='container mx-auto flex flex-col'>
             <div>
               <img src={assets.logo_dark} alt=''  /> 
               <p>
                Lorem ipsum dolor sit amet consectetur adipisicing elit. In reiciendis reprehenderit sint enim adipisci totam aut harum inventore eius nostrum.
               </p>
                </div> 
             <div></div>
             <div></div>
        </div>
        <div></div>

    </div>
  )
}

export default Footer