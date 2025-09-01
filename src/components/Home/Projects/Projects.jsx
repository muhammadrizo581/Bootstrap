import React from 'react'
import img1 from "../../../assets/home1.png"
import img2 from "../../../assets/home2.png"
import img3 from "../../../assets/home3.png"

import Hero from '../Hero/Hero'

const Home = () => {
  return (
    <>
        <section className=' mt-[130px]'>
          <div className="container">
              <div className=''>
                  <div className='flex justify-between items-center'>
                    <h2 className=' text-[40px] font-semibold '>View our projects</h2>
                    <p>View More...</p>
                  </div>

                  
                  <div class="grid grid-cols-[2fr_1fr] gap-6 mt-[40px]">  
                    <div class="relative">
                        <div class="absolute w-[400px] gap-[30px] h-full overflow-hidden rounded-xl">  
                            <div class="absolute inset-0 bg-[hsla(240,100%,42%,0.27)] "></div>
                            <div class="absolute bottom-30 left-6 text-white">
                                <h2 class="text-2xl font-bold mb-2">Workhub office Webflow Design</h2>
                                <p class="text-gray-300 mb-4 max-w-xs">
                                Euismod faucibus turpis eu gravida mi. Pellentesque et velit aliquam
                                </p>
                                <a href="#" class="inline-flex items-center text-yellow-400 font-medium">
                                View project <span class="ml-2">→</span>
                                </a>
                            </div>
                        </div>
                        <img src={img1} alt="" />
                    </div>
                    <div class="grid grid-rows-2">
                        <div >
                        <img src={img2} alt="" />
                          </div>                                            
                        <div >
                        <img src={img3} alt="" />
                        </div>
                    </div>
                </div>

              </div>
          </div>
    </section>
    </>
  )
}

export default Home