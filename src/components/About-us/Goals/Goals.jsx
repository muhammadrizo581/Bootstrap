import React from 'react'
import goals from "../../../assets/goals.jpg"

const Goals = () => {
  return (
      <>
          <section className='my-[100px]'>
              <div className="container">
                  <div className='grid grid-cols-2 gap-[50px] bg-[#F4F5F5] px-[80px] py-[96px]'>
                      <div className='flex flex-col gap-[20px]'>
                          <h2 className='text-[35px] font-bold'>Goal focussed</h2>
                          <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>                          
                      </div>
                      <div className='flex flex-col gap-[20px]'>
                          <h2 className='text-[35px] font-bold'>Continuous improvement</h2>
                          <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>
                      </div>                    
                  </div>
                  <img src={goals} className='w-[100%] h-[340px] object-cover' alt="" />
              </div>
          </section>
      </>
  )
}

export default Goals