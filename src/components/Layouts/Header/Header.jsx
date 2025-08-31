import React from 'react'
import logo from "../../../assets/logo.svg"

const Header = () => {
  return (
      <>
          <div className="bg-[rgb(28,30,83)] w-[100%] h-[80px]">
              <div className=" container h-[100%]">
                  <div className="flex justify-between items-center h-[100%]">
                          <img src={logo} alt="logo" />
                          <ul className='flex gap-[30px] text-[gray] items-center'>
                              <li>Home</li>
                              <li>About us</li>
                              <li>Pricing</li>
                              <li>Work</li>
                              <li>Blog</li>
                              <li>
                              <button className='text-[14px] text-white bg-transparent border-[1px] border-white rounded-[41px] px-[30px] py-[10px]'>
                                  Contact us
                              </button>
                              </li>
                          </ul>                      
                  </div>
              </div>
          </div>
      </>
  )
}

export default Header