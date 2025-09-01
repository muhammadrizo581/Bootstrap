import React from 'react'
import team from "../../../assets/team1.png"
import team2 from "../../../assets/team2.png"
import team3 from "../../../assets/team3.png"
import team4 from "../../../assets/team4.png"

const Team = () => {
  return (
      <>
          <section className='my-[90px] bg-[#F4F6FC] py-[100px]'>
              <div className="container">
                  <h2 className='text-[50px] font-bold text-center'>Meet our team</h2>
                  <div className='grid grid-cols-4 gap-[25px] mt-[60px]'>
                      <div className=' bg-white px-[50px] py-[40px] text-center flex flex-col gap-[20px]'>
                          <img src={team} className='rounded-full' alt=""/>
                          <div>
                              <strong>John Smith</strong>
                                <p>CEO</p>
                          </div>
                      </div>      
                      <div className='bg-white px-[50px] py-[40px] text-center flex flex-col gap-[20px]'>
                          <img src={team2} className='rounded-full' alt=""/>
                          <div>
                              <strong>Simon Adams</strong>
                                <p>CTO</p>
                          </div>
                      </div>  
                      <div className='bg-white px-[50px] py-[40px] text-center flex flex-col gap-[20px]'>
                          <img src={team3} className='rounded-full' alt=""/>
                          <div>
                              <strong>Paul Jones</strong>
                                <p>Design Lead</p>
                          </div>
                      </div>  
                      <div className='bg-white px-[50px] py-[40px] text-center flex flex-col gap-[20px]'>
                          <img src={team4} className='rounded-full' alt=""/>
                          <div>
                              <strong>Sara Hardin</strong>
                                <p>Project Manager</p>
                          </div>
                      </div>  
                  </div>
              </div>
          </section>
      </>
  )
}

export default Team