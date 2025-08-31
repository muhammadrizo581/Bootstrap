import React from 'react'
import logo from "../../../assets/logo.svg"
import logos from "../../../assets/logoss.svg"

const Footer = () => {
  return (
      <footer className=' mt-[100px] bg-[#1C1E53]'>
          <div className="container">
              <div className='py-[90px] flex gap-[100px]'>
                  
                  <div className='flex flex-col justify-between gap-[80px]'>
                      <div className='flex flex-col gap-[30px]'>
                            <img src={logo} alt="" className='w-[160px] h-[30px]' />
                            <p className='text-[#DDDD] max-w-[400px] '>
                                We are always open to discuss your project and improve your online presence.
                            </p>
                      </div>
                      <div className='bg-[#FCD980] flex gap-[20px] p-[15px]'>
                          <div>
                              <strong>Email me at</strong>
                              <p>contact@website.com</p>
                          </div>
                          <div>
                              <strong>Call</strong>
                              <p>0927 6277 28525</p>
                          </div>
                      </div>
                  </div>

                  <div className='text-white flex flex-col gap-[25px]'>
                      <strong className='text-[48px]'>Let's Talk!</strong>
                      <p className='text-[#DDDD] max-w-[400px]'>We are always open to discuss your project, improve your online presence and help with your UX/UI design challenges.</p>
                      <div>
                          <img src={logos} alt="" />
                      </div>
                  </div>
             </div>
          </div>          
    </footer>
  )
}

export default Footer