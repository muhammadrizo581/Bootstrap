import React from 'react'
import img from '../../../assets/24:7.svg'
import img2 from '../../../assets/pen.svg'
import img3 from '../../../assets/time.svg'



const Features = () => {
  return (
      <>
          <section className='mt-[100px] py-[100px] bg-[#F4F6FC]'>
              <div className="container">
                  <strong className='text-center block'>Features</strong>
                  <h2 className='font-bold text-[45px] text-center max-w-[525px] m-auto'>Design that solves problems, one product at a time</h2>
                  <div className='grid grid-cols-3 gap-[35px]'>
                      <div className='bg-white p-[50px] flex flex-col justify-end gap-[20px] pt-[100px]'>
                          <strong className=''>Uses Client First</strong>
                          <p className='text-[#282938]'>Euismod faucibus turpis eu gravida mi. Pellentesque et velit aliquam sed faucib turpis eu gravida mi. Pellentesque et velit aliquam sed mi. </p>
                      </div>
                      <div className='bg-white p-[50px] flex flex-col justify-end gap-[20px] pt-[100px]'>
                          <strong className=''>Two Free Revision Round</strong>
                          <p className='text-[#282938]'>Euismod faucibus turpis eu gravida mi. Pellentesque et velit aliquam sed faucib turpis eu gravida mi. Pellentesque et velit aliquam sed mi. </p>
                      </div>
                      <div className='bg-white p-[50px] flex flex-col justify-end gap-[20px] pt-[100px]'>
                          <img src={img2} alt="" className='w-[35px]' />
                          <strong className=''>Template Customization</strong>
                          <p className='text-[#282938]'>Euismod faucibus turpis eu gravida mi. Pellentesque et velit aliquam sed faucib turpis eu gravida mi. Pellentesque et velit aliquam sed mi. </p>
                      </div>
                      <div className='bg-white p-[50px] flex flex-col justify-end gap-[20px] pt-[100px]'>
                          <img src={img} alt="" className='w-[35px]' />
                          <strong className=''>24/7 Support</strong>
                          <p className='text-[#282938]'>Euismod faucibus turpis eu gravida mi. Pellentesque et velit aliquam sed faucib turpis eu gravida mi. Pellentesque et velit aliquam sed mi. </p>
                      </div>
                      <div className='bg-white p-[50px] flex flex-col justify-end gap-[20px] pt-[100px]'>
                          <img src={img3} alt="" className='w-[35px]' />
                          <strong className=''>Quick Delivery</strong>
                          <p className='text-[#282938]'>Euismod faucibus turpis eu gravida mi. Pellentesque et velit aliquam sed faucib turpis eu gravida mi. Pellentesque et velit aliquam sed mi. </p>
                      </div>
                      <div className='bg-white p-[50px] flex flex-col justify-end gap-[20px] pt-[100px]'>
                          <strong className=''>Hands-on approach</strong>
                          <p className='text-[#282938]'>Euismod faucibus turpis eu gravida mi. Pellentesque et velit aliquam sed faucib turpis eu gravida mi. Pellentesque et velit aliquam sed mi. </p>
                      </div>
                  </div>
              </div>
          </section>
      </>
  )
}

export default Features