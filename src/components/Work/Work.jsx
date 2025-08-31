import React from 'react'
import icons from "../../assets/logoss2.svg"

const Work = () => {
  return (
      <section className='bg-[#F4F6FC] py-[100px]'>
          <div className="container">
              
              <div className='text-center flex flex-col gap-[20px] max-w-[700px] m-auto'>
                  <p>What we created</p>
              <h2 className='text-[48px] font-bold'>Our Work Portfolio</h2>
              <p>We help teams create great digital products by providing them with tools and technology to make the design-to-code process universally accessible.</p>
              <img src={icons} alt=""  className='m-auto'/>
              </div>
    
        </div>
    </section>
  )
}

export default Work