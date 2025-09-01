import React from 'react'
import img from "../../../assets/hero.png"

const Hero = () => {
  return (
      <section className=' bg-[#1C1E53] w-[100%] h-[700px]'>
          <div className='container '>
                <div className='flex w-[100%] flex-row'>
                    <div className='flex flex-raw text-white '>
                      
                      <div className='w-[50%] flex flex-col gap-[30px] justify-center'>
                        <h1 className='text-[50px]  max-w-[500px]'>Building stellar websites for early startups</h1>
                        <p className='max-w-[500px] text-[16px] text-[#DDDD]'>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt.</p>
              
                        <div className='flex gap-[20px] items-center '>
                          <button className=' bg-[#FCD980] w-[230px] h-[63px] rounded-[41px] text-black '>View our work</button>
                          <a href="#">View Pricing --></a>
                        </div>                                            
                           </div>
            
                      <div className='w-[50%] '>
                          <img src={img} alt="" />
                      </div>
                      </div>
                </div>
          </div>

    </section>
  )
}

export default Hero