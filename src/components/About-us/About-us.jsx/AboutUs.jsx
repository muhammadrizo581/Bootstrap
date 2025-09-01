import React from 'react'
import aboutUs from "../../../assets/about-us.png"

const AboutUs = () => {
  return (
      <section className='mt-[100px]'>
          <div className="container">
              <div className='flex '>
                  <div className='w-[50%] flex flex-col gap-[20px]'>
                  <strong className='text-[18px]'>About us</strong>
                  <h2 className='font-bold text-[54px]'>Our designs solve problems</h2>
                  <p className='max-w-[465px]'>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam.</p>
              </div>
              <div>
                  <img src={aboutUs} alt="" />
              </div>
              </div>
          </div>
    </section>
  )
}

export default AboutUs