import React from 'react'
import play from "../../assets/play-green.svg"
import play2 from "../../assets/play-gray.svg"
const Pricing = () => {
  return (
      <section className='mt-[100px]'>
          <div className="container">
              <h2 className='text-center text-[45px] font-bold'>Our Pricing Plans</h2>
              <p className='text-center max-w-[489px] mx-auto'>When you’re ready to go beyond prototyping in Figma, Webflow is ready to help you bring your designs to life — without coding them.</p>
              
              <div className='mt-[50px] gap-[30px] grid grid-cols-3'>
                  
                  <div className='flex flex-col justify-between rounded-[12px] py-[64px] px-[50px] bg-[#F4F6FC]'>
                      
                      <div>
                            <div className='flex gap-[15px]  items-center'>
                                <h2 className='text-[25px] '>$299</h2>
                                <a href="#" className='text-[#2405F2]'>Per Design</a>
                          </div>
                          <div className=' mt-[20px]'>
                                <strong>Landing Page</strong>
                                <p className='text-[#282938] max-w-[280px]'>When you’re ready to go beyond prototyping in Figma, </p>
                          </div>
                      </div>

                      <ul className='flex flex-col gap-[20px] mt-[20px]'>
                          <li className='flex gap-[10px]'>
                              <img src={[play]} alt="" className='inline'/>
                              All limited links
                          </li>
                          <li className='flex gap-[10px]'>
                              <img src={[play]} alt="" className='inline'/>
                              Own analytics platform
                          </li>
                          <li className='flex gap-[10px]'>
                              <img src={[play]} alt="" className='inline'/>
                              Chat support
                          </li>
                          <li className='flex gap-[10px]'>
                              <img src={[play2]} alt="" className='inline'/>
                              Optimize hashtags
                          </li>
                          <li className='flex gap-[10px]'>
                              <img src={[play2]} alt="" className='inline'/>
                              Unlimited users
                          </li>
                      </ul>
                    
                      <button className='bg-[#282938] text-white px-[77.5px] py-[16px] rounded-[41px]'>Get started</button>
                  </div>

                  <div className='flex flex-col justify-between rounded-[12px] py-[64px] px-[50px] bg-[#1C1E53] text-white'>
                      
                      <div>
                            <div className='flex gap-[15px]  items-center'>
                                <h2 className='text-[25px] '>$399</h2>
                                <a href="#" className='text-[#FCD980]'>Multi Design</a>
                          </div>
                          <div className=' mt-[20px]'>
                                <strong>Website Page </strong>
                                <p className=' max-w-[280px]'>When you’re ready to go beyond prototyping in Figma, Webflow’s ready to help.   </p>
                          </div>
                      </div>

                      <ul className='flex flex-col gap-[20px]'>
                          <li className='flex gap-[10px]'>
                              <img src={[play]} alt="" className='inline'/>
                              All limited links
                          </li>
                          <li className='flex gap-[10px]'>
                              <img src={[play]} alt="" className='inline'/>
                              Own analytics platform
                          </li>
                          <li className='flex gap-[10px]'>
                              <img src={[play]} alt="" className='inline'/>
                              Chat support
                          </li>
                          <li className='flex gap-[10px]'>
                              <img src={[play]} alt="" className='inline'/>
                              Optimize hashtags
                          </li>
                          <li className='flex gap-[10px]'>
                              <img src={[play]} alt="" className='inline'/>
                              Unlimited users
                          </li>
                      </ul>
                    
                      <button className='bg-[#FCD980] text-black px-[77.5px] py-[16px] rounded-[41px]'>Get started</button>
                  </div>

                  <div className='flex flex-col gap-[50px] rounded-[12px] py-[64px] px-[50px] bg-[#F4F6FC]'>
                      
                      <div>
                            <div className='flex gap-[15px]  items-center'>
                                <h2 className='text-[25px] '>$499+</h2>
                                <a href="#" className='text-[#2405F2]'>Per Design</a>
                          </div>
                          <div className='mt-[20px] '>
                                <strong>Complex Project</strong>
                                <p className='text-[#282938] max-w-[280px]'>When you’re ready to go beyond prototyping in Figma, </p>
                          </div>
                      </div>

                      <ul className='flex flex-col gap-[20px]'>
                          <li className='flex gap-[10px]'>
                              <img src={[play]} alt="" className='inline'/>
                              All limited links
                          </li>
                          <li className='flex gap-[10px]'>
                              <img src={[play]} alt="" className='inline'/>
                              Own analytics platform
                          </li>
                          <li className='flex gap-[10px]'>
                              <img src={[play]} alt="" className='inline'/>
                              Chat support
                          </li>
                          <li className='flex gap-[10px]'>
                              <img src={[play]} alt="" className='inline'/>
                              Optimize hashtags
                          </li>
                          <li className='flex gap-[10px]'>
                              <img src={[play]} alt="" className='inline'/>
                              Unlimited users
                          </li>
                          <li className='flex gap-[10px]'>
                              <img src={[play]} alt="" className='inline'/>
                              Assist and Help
                          </li>
                          
                      </ul>
                    
                      <button className='bg-[#282938] text-white px-[77.5px] py-[16px] rounded-[41px]'>Get started</button>
                  </div>
                  
              </div>
          </div>
    </section>
  )
}

export default Pricing